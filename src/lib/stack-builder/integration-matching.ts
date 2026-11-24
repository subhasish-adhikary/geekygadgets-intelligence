import type { GtmRequirement, IntegrationMechanism } from '@/types/stack-builder';
import type { PublicIntegration, PublicPricingPlan } from '@/types/catalogue';

export type IntegrationMatchOutcome =
  | 'exact_verified_match'
  | 'verified_partial_match'
  | 'verified_incompatible'
  | 'plan_dependent'
  | 'unknown_mechanism'
  | 'no_matching_evidence';

export interface SingleIntegrationEvaluationResult {
  requirement_id: string;
  target_tool_name: string;
  acceptable_mechanisms: IntegrationMechanism[];
  outcome: IntegrationMatchOutcome;
  matched_record: PublicIntegration | null;
  resolved_mechanism: IntegrationMechanism | 'unknown';
  is_verified: boolean;
  plan_dependency: string | null;
  rationale: string;
}

export interface IntegrationEvaluationSummary {
  evaluations: SingleIntegrationEvaluationResult[];
  total_requirements: number;
  exact_verified_count: number;
  partial_verified_count: number;
  incompatible_count: number;
  plan_dependent_count: number;
  unknown_mechanism_count: number;
  no_matching_evidence_count: number;
  overall_score: number | null;
  evidence_status: 'sufficient' | 'partial' | 'insufficient';
  verified_signals: number;
  total_signals: number;
  has_hard_failure: boolean;
  has_unverified: boolean;
  unmatched_targets: string[];
  incompatible_targets: string[];
  unverified_targets: string[];
  limitations: string[];
}

const VALID_MECHANISMS: readonly IntegrationMechanism[] = [
  'native',
  'public_api',
  'webhook',
  'third_party_connector',
  'custom',
] as const;

export function isIntegrationMechanism(val: string | undefined): val is IntegrationMechanism {
  return Boolean(val && (VALID_MECHANISMS as readonly string[]).includes(val));
}

/**
 * Normalizes an integration tool name for deterministic, collision-safe comparison.
 * Trims whitespace, lowercases, strips noise punctuation, and splits into distinct alphanumeric tokens.
 */
export function normalizeIntegrationTokens(name: string): string[] {
  if (!name) return [];
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter((t) => t.length > 0);
}

/**
 * Deterministically checks if two tool names refer to the same target software.
 * 
 * Safe matching invariants:
 * 1. Exact string match after normalization -> match.
 * 2. Word-order-independent token set match (e.g. "HubSpot CRM" and "CRM HubSpot") -> match.
 * 3. Safe containment: only when all tokens of the shorter name exist as whole tokens in the longer name
 *    AND the shorter name is at least 3 characters and not a generic single word ("crm", "tool", "app").
 * 4. Strictly forbids unsafe subword substring matches (e.g. "Hub" matching "HubSpot", or "SuperHub" matching "HubSpot").
 */
export function isIntegrationToolNameMatch(nameA: string, nameB: string): boolean {
  if (!nameA || !nameB) return false;
  const tokensA = normalizeIntegrationTokens(nameA);
  const tokensB = normalizeIntegrationTokens(nameB);
  if (tokensA.length === 0 || tokensB.length === 0) return false;

  const strA = tokensA.join(' ');
  const strB = tokensB.join(' ');
  if (strA === strB) return true;

  // Order-independent token equality
  const setA = new Set(tokensA);
  const setB = new Set(tokensB);
  if (tokensA.length === tokensB.length && tokensA.every((t) => setB.has(t))) {
    return true;
  }

  // Safe subset matching: e.g. "hubspot" matches "hubspot crm", but generic tokens like "crm" do not match "hubspot crm"
  const genericTokens = new Set(['crm', 'app', 'tool', 'platform', 'cloud', 'software', 'suite', 'v1', 'v2']);
  
  if (tokensA.length < tokensB.length) {
    const nonGenericA = tokensA.filter((t) => !genericTokens.has(t));
    if (nonGenericA.length > 0 && nonGenericA.every((t) => setB.has(t))) {
      return true;
    }
  } else if (tokensB.length < tokensA.length) {
    const nonGenericB = tokensB.filter((t) => !genericTokens.has(t));
    if (nonGenericB.length > 0 && nonGenericB.every((t) => setA.has(t))) {
      return true;
    }
  }

  return false;
}

/**
 * Evaluates a single integration requirement against all available published integration records.
 * 
 * Strict invariants:
 * 1. Evaluates all relevant matching records (does not stop at the first .find()).
 * 2. An earlier unverified record never hides a later verified record.
 * 3. Incompatible mechanisms are preserved and never earn positive suitability credit.
 * 4. Plan dependencies are verified against candidate plan or flagged for verification.
 * 5. Unknown mechanisms are preserved as 'unknown' and never defaulted to 'native'.
 */
export function evaluateSingleIntegrationRequirement(
  req: GtmRequirement,
  publishedIntegrations: readonly PublicIntegration[],
  candidatePlan?: PublicPricingPlan | null
): SingleIntegrationEvaluationResult {
  const spec = req.required_integration;
  const targetName = spec?.target_tool_name ?? req.capability;
  const acceptable = spec?.acceptable_mechanisms ?? ['native', 'public_api'];

  // 1. Find all matching records across both target_product_name and target_name
  const matchingRecords = publishedIntegrations.filter((pi) => {
    const candidateTargetName = pi.target_product_name ?? pi.target_name;
    return isIntegrationToolNameMatch(targetName, candidateTargetName);
  });

  if (matchingRecords.length === 0) {
    return {
      requirement_id: req.id,
      target_tool_name: targetName,
      acceptable_mechanisms: acceptable,
      outcome: 'no_matching_evidence',
      matched_record: null,
      resolved_mechanism: 'unknown',
      is_verified: false,
      plan_dependency: null,
      rationale: `No published integration records exist in approved catalogue for ${targetName}.`,
    };
  }

  // 2. Separate verified records from unverified records
  const verifiedRecords = matchingRecords.filter((r) => r.verification_status === 'verified');

  // If no verified records exist, matching records are unverified user/claim assertions
  if (verifiedRecords.length === 0) {
    const sampleRecord = matchingRecords[0]!;
    const rawType = sampleRecord.integration_type?.toLowerCase().trim();
    const mechanism = isIntegrationMechanism(rawType) ? rawType : 'unknown';
    return {
      requirement_id: req.id,
      target_tool_name: targetName,
      acceptable_mechanisms: acceptable,
      outcome: 'unknown_mechanism',
      matched_record: sampleRecord,
      resolved_mechanism: mechanism,
      is_verified: false,
      plan_dependency: sampleRecord.plan_dependency ?? null,
      rationale: `Published integration record for ${targetName} is unverified in catalogue; requires operational verification.`,
    };
  }

  // 3. Among verified records, evaluate mechanism compatibility and plan dependencies
  // Check for an exact verified match with acceptable mechanism and satisfied plan dependency
  for (const vr of verifiedRecords) {
    const rawType = vr.integration_type?.toLowerCase().trim();
    const mechanism = isIntegrationMechanism(rawType) ? rawType : 'unknown';

    if (mechanism !== 'unknown' && acceptable.includes(mechanism)) {
      // Check plan dependency
      if (vr.plan_dependency && vr.plan_dependency.trim().length > 0) {
        // If a specific plan is established and matches the dependency
        const planNameNorm = candidatePlan?.plan_name?.toLowerCase().trim();
        const depNorm = vr.plan_dependency.toLowerCase().trim();
        const isPlanEstablished = planNameNorm && depNorm.includes(planNameNorm);

        if (isPlanEstablished) {
          return {
            requirement_id: req.id,
            target_tool_name: targetName,
            acceptable_mechanisms: acceptable,
            outcome: 'exact_verified_match',
            matched_record: vr,
            resolved_mechanism: mechanism,
            is_verified: true,
            plan_dependency: vr.plan_dependency,
            rationale: `Verified ${mechanism} integration for ${targetName} supported on confirmed plan ${candidatePlan?.plan_name}.`,
          };
        }

        // Plan dependency exists but plan availability is unconfirmed
        return {
          requirement_id: req.id,
          target_tool_name: targetName,
          acceptable_mechanisms: acceptable,
          outcome: 'plan_dependent',
          matched_record: vr,
          resolved_mechanism: mechanism,
          is_verified: true,
          plan_dependency: vr.plan_dependency,
          rationale: `Verified ${mechanism} integration for ${targetName} requires ${vr.plan_dependency}; plan availability requires verification.`,
        };
      }

      // No plan dependency, exact verified match!
      return {
        requirement_id: req.id,
        target_tool_name: targetName,
        acceptable_mechanisms: acceptable,
        outcome: 'exact_verified_match',
        matched_record: vr,
        resolved_mechanism: mechanism,
        is_verified: true,
        plan_dependency: null,
        rationale: `Verified ${mechanism} integration for ${targetName} supported through acceptable mechanism.`,
      };
    }
  }

  // Check if any verified record has an unknown mechanism
  const unknownMechRecord = verifiedRecords.find((vr) => {
    const rawType = vr.integration_type?.toLowerCase().trim();
    return !isIntegrationMechanism(rawType);
  });
  if (unknownMechRecord) {
    return {
      requirement_id: req.id,
      target_tool_name: targetName,
      acceptable_mechanisms: acceptable,
      outcome: 'unknown_mechanism',
      matched_record: unknownMechRecord,
      resolved_mechanism: 'unknown',
      is_verified: true,
      plan_dependency: unknownMechRecord.plan_dependency ?? null,
      rationale: `Verified integration record exists for ${targetName}, but mechanism (${unknownMechRecord.integration_type ?? 'unspecified'}) is unrecognized; requires verification.`,
    };
  }

  // All verified records exist but their mechanisms are incompatible with acceptable_mechanisms
  const incompatibleRecord = verifiedRecords[0]!;
  const rawType = incompatibleRecord.integration_type?.toLowerCase().trim();
  const mechanism = isIntegrationMechanism(rawType) ? rawType : 'unknown';

  return {
    requirement_id: req.id,
    target_tool_name: targetName,
    acceptable_mechanisms: acceptable,
    outcome: 'verified_incompatible',
    matched_record: incompatibleRecord,
    resolved_mechanism: mechanism,
    is_verified: true,
    plan_dependency: incompatibleRecord.plan_dependency ?? null,
    rationale: `Verified integration for ${targetName} uses mechanism "${mechanism}", which is incompatible with acceptable mechanisms (${acceptable.join(', ')}).`,
  };
}

/**
 * Shared deterministic integration evaluation utility.
 * Used by BOTH suitability scoring and mandatory hard constraints to ensure zero divergence.
 */
export function evaluateAllIntegrationRequirements(
  requirements: readonly GtmRequirement[],
  publishedIntegrations: readonly PublicIntegration[],
  candidatePlan?: PublicPricingPlan | null
): IntegrationEvaluationSummary {
  const reqsWithIntegration = requirements.filter((r) => r.required_integration);
  const total_requirements = reqsWithIntegration.length;

  if (total_requirements === 0) {
    return {
      evaluations: [],
      total_requirements: 0,
      exact_verified_count: 0,
      partial_verified_count: 0,
      incompatible_count: 0,
      plan_dependent_count: 0,
      unknown_mechanism_count: 0,
      no_matching_evidence_count: 0,
      overall_score: null,
      evidence_status: 'insufficient',
      verified_signals: 0,
      total_signals: 0,
      has_hard_failure: false,
      has_unverified: false,
      unmatched_targets: [],
      incompatible_targets: [],
      unverified_targets: [],
      limitations: [],
    };
  }

  const evaluations: SingleIntegrationEvaluationResult[] = [];
  let exact_verified_count = 0;
  let partial_verified_count = 0;
  let incompatible_count = 0;
  let plan_dependent_count = 0;
  let unknown_mechanism_count = 0;
  let no_matching_evidence_count = 0;

  const unmatched_targets: string[] = [];
  const incompatible_targets: string[] = [];
  const unverified_targets: string[] = [];
  const limitations: string[] = [];

  for (const req of reqsWithIntegration) {
    const evalRes = evaluateSingleIntegrationRequirement(req, publishedIntegrations, candidatePlan);
    evaluations.push(evalRes);

    switch (evalRes.outcome) {
      case 'exact_verified_match':
        exact_verified_count++;
        break;
      case 'verified_partial_match':
        partial_verified_count++;
        break;
      case 'verified_incompatible':
        incompatible_count++;
        incompatible_targets.push(evalRes.target_tool_name);
        limitations.push(evalRes.rationale);
        break;
      case 'plan_dependent':
        plan_dependent_count++;
        unverified_targets.push(`${evalRes.target_tool_name} (requires ${evalRes.plan_dependency})`);
        limitations.push(evalRes.rationale);
        break;
      case 'unknown_mechanism':
        unknown_mechanism_count++;
        unverified_targets.push(`${evalRes.target_tool_name} (unknown integration mechanism)`);
        limitations.push(evalRes.rationale);
        break;
      case 'no_matching_evidence':
        no_matching_evidence_count++;
        unmatched_targets.push(evalRes.target_tool_name);
        limitations.push(evalRes.rationale);
        break;
    }
  }

  // Scoring invariants:
  // 1. Incompatible integrations NEVER earn positive suitability credit (score contribution = 0).
  // 2. Plan-dependent and unknown mechanisms earn ZERO verified credit.
  // 3. Score reflects ONLY exact verified matches and qualified partial matches.
  // 4. Zero verified matches strictly produces score 0 (or null) and insufficient status.
  const verified_signals = exact_verified_count;
  const total_signals = total_requirements;

  let overall_score: number | null = null;
  let evidence_status: 'sufficient' | 'partial' | 'insufficient';

  if (exact_verified_count === total_requirements) {
    overall_score = 100;
    evidence_status = 'sufficient';
  } else if (exact_verified_count > 0 || partial_verified_count > 0) {
    overall_score = Math.round(
      ((exact_verified_count * 1.0 + partial_verified_count * 0.5) / total_requirements) * 100
    );
    evidence_status = exact_verified_count > 0 ? 'partial' : 'insufficient';
  } else {
    // Zero verified matches: score is 0, status is insufficient, verified signals is 0
    overall_score = 0;
    evidence_status = 'insufficient';
  }

  // Hard constraint outcome mapping:
  const has_hard_failure = incompatible_count > 0;
  const has_unverified =
    plan_dependent_count > 0 || unknown_mechanism_count > 0 || no_matching_evidence_count > 0;

  return {
    evaluations,
    total_requirements,
    exact_verified_count,
    partial_verified_count,
    incompatible_count,
    plan_dependent_count,
    unknown_mechanism_count,
    no_matching_evidence_count,
    overall_score,
    evidence_status,
    verified_signals,
    total_signals,
    has_hard_failure,
    has_unverified,
    unmatched_targets,
    incompatible_targets,
    unverified_targets,
    limitations,
  };
}
