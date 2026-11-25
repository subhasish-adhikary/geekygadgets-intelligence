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
 * Evaluates whether a published integration record matches the target tool name.
 * Evaluates both `target_product_name` and `target_name` independently when present.
 * A record matches if either field matches.
 */
export function isRecordTargetMatch(targetName: string, record: PublicIntegration): boolean {
  if (!targetName || !record) return false;
  const matchProductName = record.target_product_name
    ? isIntegrationToolNameMatch(targetName, record.target_product_name)
    : false;
  const matchTargetName = record.target_name
    ? isIntegrationToolNameMatch(targetName, record.target_name)
    : false;
  return matchProductName || matchTargetName;
}

// Common plan filler words stripped during plan token normalization
const PLAN_FILLER_WORDS = new Set([
  'tier',
  'plan',
  'plans',
  'required',
  'requires',
  'requirement',
  'level',
  'edition',
  'package',
  'subscription',
  'available',
  'on',
  'only',
  'and',
  'or',
  'with',
  'monthly',
  'annual',
  'annually',
  'yearly',
  'billed',
]);

const PLAN_SYNONYMS: Record<string, string> = {
  professional: 'pro',
  scaleup: 'scale',
  teams: 'team',
};

/**
 * Normalizes plan tier strings for deterministic, collision-safe comparison.
 * Strips generic filler tokens ("tier", "plan", "required") and resolves canonical synonyms.
 */
export function normalizePlanTokens(raw: string): string[] {
  if (!raw) return [];
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter((token) => token.length > 0 && !PLAN_FILLER_WORDS.has(token))
    .map((token) => PLAN_SYNONYMS[token] ?? token);
}

// Explicit multi-word phrases that indicate ambiguity or custom commercial negotiations
const AMBIGUOUS_PLAN_PHRASES: readonly string[] = [
  'contact sales',
  'talk to sales',
  'call sales',
  'reach out to sales',
  'contact vendor',
  'contact us',
  'custom quote',
  'custom pricing',
  'custom plan',
  'negotiated pricing',
  'negotiated agreement',
  'negotiated contract',
  'pricing on request',
  'quote required',
  'quote on request',
  'call for pricing',
  'add on required',
  'addon required',
  'add on',
  'addon',
  'add-on',
] as const;

// Tokens that individually indicate non-standard / custom agreement
// Note: 'sales' is NOT an ambiguous token on its own (prevents collision with Salesforce, Sales Rep, Point of Sale)
const AMBIGUOUS_PLAN_TOKENS = new Set([
  'custom',
  'quote',
  'negotiated',
  'addon',
  'addons',
  'unspecified',
]);

/**
 * Checks whether a plan dependency string is ambiguous or denotes custom/negotiated pricing.
 * Uses exact phrase matching and whole-token checking to strictly avoid false positives on
 * product names (e.g. "Salesforce", "Sales Rep Plan", "Point of Sale").
 */
export function isAmbiguousPlanDependency(raw: string): boolean {
  if (!raw || raw.trim().length === 0) return false;
  const lower = raw.toLowerCase().trim();
  const normalizedText = lower.replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ');

  // 1. Check multi-word ambiguous phrases (word-bounded)
  for (const phrase of AMBIGUOUS_PLAN_PHRASES) {
    const cleanPhrase = phrase.replace(/[^a-z0-9\s]/g, ' ').trim();
    const regex = new RegExp(`(^|\\s)${cleanPhrase}(\\s|$)`);
    if (regex.test(normalizedText)) {
      return true;
    }
  }

  // 2. Token-level indicators (whole tokens only; 'sales' is NOT an ambiguous token on its own)
  const tokens = normalizedText.split(' ').filter(Boolean);
  for (const token of tokens) {
    if (AMBIGUOUS_PLAN_TOKENS.has(token)) {
      return true;
    }
  }

  return false;
}

/**
 * Splits alternative tier specifications in a plan dependency string.
 * (e.g. "Available on Pro or Enterprise", "Basic, Professional, Organization", "Pro / Enterprise")
 */
function splitPlanAlternatives(raw: string): string[] {
  return raw
    .split(/\s+(?:or|and)\s+|\s*[/,]\s*/i)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

export interface PlanDependencyCheckResult {
  isSatisfied: boolean;
  isAmbiguous: boolean;
  rationale: string;
}

/**
 * Computes frequency map for an array of tokens.
 */
export function getTokenFrequencyMap(tokens: readonly string[]): Map<string, number> {
  const map = new Map<string, number>();
  for (const t of tokens) {
    map.set(t, (map.get(t) ?? 0) + 1);
  }
  return map;
}

/**
 * Checks whether two arrays of normalized tokens represent identical multisets
 * (same elements with identical multiplicity, order-independent).
 */
export function areTokenMultisetsEqual(
  tokensA: readonly string[],
  tokensB: readonly string[]
): boolean {
  if (tokensA.length !== tokensB.length) return false;
  const sortedA = [...tokensA].sort();
  const sortedB = [...tokensB].sort();
  return sortedA.every((t, i) => t === sortedB[i]);
}

/**
 * Deterministically checks if a candidate plan satisfies an integration's plan dependency.
 * 
 * Safety invariants:
 * 1. If dependency is empty, null, or explicit non-restriction ("none", "n/a", "-") -> satisfied.
 * 2. If dependency denotes "all plans" or "all tiers" -> satisfied.
 * 3. Ambiguous dependencies requiring custom quotes or add-ons return unsatisfied and ambiguous.
 * 4. Filler-only dependency (e.g. "Plan", "Tier") without tier identity is flagged as ambiguous.
 * 5. If dependency is present but candidate plan is missing/unestablished -> unsatisfied.
 * 6. Enforces token multiset equality: repeated tokens cannot substitute for missing tier identity.
 * 7. Word-order independence and approved synonyms (e.g. Professional -> Pro) are preserved.
 * 8. Additional or conflicting tier qualifiers (e.g. Enterprise vs Enterprise Lite) are treated
 *    as unconfirmed/ambiguous rather than automatically satisfied.
 */
export function isPlanDependencySatisfied(
  planDependency: string | null | undefined,
  candidatePlan?: PublicPricingPlan | null
): PlanDependencyCheckResult {
  if (!planDependency || planDependency.trim().length === 0) {
    return {
      isSatisfied: true,
      isAmbiguous: false,
      rationale: 'No plan dependency required.',
    };
  }

  const trimmedDep = planDependency.trim();
  const lowerDep = trimmedDep.toLowerCase();

  // Explicit non-restrictive keywords
  if (['none', 'n/a', 'na', '-', 'nil'].includes(lowerDep)) {
    return {
      isSatisfied: true,
      isAmbiguous: false,
      rationale: 'No plan dependency required.',
    };
  }

  // Check for ambiguous dependencies requiring custom commercial agreements
  if (isAmbiguousPlanDependency(trimmedDep)) {
    return {
      isSatisfied: false,
      isAmbiguous: true,
      rationale: `Plan dependency "${trimmedDep}" is ambiguous or requires custom commercial arrangement.`,
    };
  }

  // Check for "all plans" or "all tiers" (unrestricted)
  if (lowerDep.startsWith('all plans') || lowerDep.startsWith('all tiers')) {
    return {
      isSatisfied: true,
      isAmbiguous: false,
      rationale: `Plan dependency "${trimmedDep}" is available on all plans.`,
    };
  }

  const depTokens = normalizePlanTokens(trimmedDep);
  if (depTokens.length === 0) {
    return {
      isSatisfied: false,
      isAmbiguous: true,
      rationale: `Plan dependency "${trimmedDep}" lacks specific tier identity or requires verification.`,
    };
  }

  if (!candidatePlan || !candidatePlan.plan_name || candidatePlan.plan_name.trim().length === 0) {
    return {
      isSatisfied: false,
      isAmbiguous: false,
      rationale: `requires ${trimmedDep}; candidate plan tier is not established.`,
    };
  }

  const candTokens = normalizePlanTokens(candidatePlan.plan_name);
  if (candTokens.length === 0) {
    return {
      isSatisfied: false,
      isAmbiguous: false,
      rationale: `requires ${trimmedDep}; candidate plan "${candidatePlan.plan_name}" cannot be matched to dependency.`,
    };
  }

  // Parse alternative options from dependency (e.g. "Available on Pro or Enterprise", "Basic, Professional, Organization")
  const branches = splitPlanAlternatives(trimmedDep);
  const validAlternatives: string[][] = [];
  for (const b of branches) {
    const bTokens = normalizePlanTokens(b);
    if (bTokens.length > 0) {
      validAlternatives.push(bTokens);
    }
  }

  // If alternatives parsing yielded no valid tokens, fallback to the full depTokens
  if (validAlternatives.length === 0) {
    validAlternatives.push(depTokens);
  }

  // 1. Check for complete tier multiset identity match against any valid alternative
  for (const alt of validAlternatives) {
    if (areTokenMultisetsEqual(candTokens, alt)) {
      return {
        isSatisfied: true,
        isAmbiguous: false,
        rationale: `Plan dependency "${trimmedDep}" satisfied by candidate plan "${candidatePlan.plan_name}".`,
      };
    }
  }

  // 2. Check for conflicting or additional tier qualifiers
  // If candidate shares tokens with any alternative but does not match the complete tier multiset identity
  for (const alt of validAlternatives) {
    const sharedTokens = candTokens.filter((t) => alt.includes(t));
    if (sharedTokens.length > 0) {
      const mapCand = getTokenFrequencyMap(candTokens);
      const mapAlt = getTokenFrequencyMap(alt);
      const allTokens = new Set([...mapCand.keys(), ...mapAlt.keys()]);
      const diffTokens: string[] = [];
      for (const token of allTokens) {
        const countCand = mapCand.get(token) ?? 0;
        const countAlt = mapAlt.get(token) ?? 0;
        if (countCand !== countAlt) {
          diffTokens.push(token);
        }
      }
      return {
        isSatisfied: false,
        isAmbiguous: true,
        rationale: `Plan dependency "${trimmedDep}" does not match candidate plan "${candidatePlan.plan_name}" (conflicting tier qualifiers: ${diffTokens.sort().join(', ')}); requires verification.`,
      };
    }
  }

  // 3. No shared tokens at all: candidate plan is simply an incompatible/different tier
  return {
    isSatisfied: false,
    isAmbiguous: false,
    rationale: `requires ${trimmedDep}; not supported on candidate plan "${candidatePlan.plan_name}".`,
  };
}

/**
 * Deterministic outcome precedence ranking:
 * 1. exact_verified_match: verified native integration with satisfied plan dependency
 * 2. verified_partial_match: verified acceptable non-native mechanism with satisfied plan dependency
 * 3. plan_dependent: acceptable mechanism whose required plan has not been established
 * 4. verified_incompatible: verified mechanism incompatible with acceptable mechanisms
 * 5. unknown_mechanism: unverified matching record or unrecognized mechanism
 * 6. no_matching_evidence: no matching published record
 */
export const OUTCOME_PRECEDENCE: Record<IntegrationMatchOutcome, number> = {
  exact_verified_match: 1,
  verified_partial_match: 2,
  plan_dependent: 3,
  verified_incompatible: 4,
  unknown_mechanism: 5,
  no_matching_evidence: 6,
};

/**
 * Deterministic mechanism precedence ranking:
 * native (1) > public_api (2) > webhook (3) > third_party_connector (4) > custom (5) > unknown (6)
 */
export const MECHANISM_PRECEDENCE: Record<IntegrationMechanism | 'unknown', number> = {
  native: 1,
  public_api: 2,
  webhook: 3,
  third_party_connector: 4,
  custom: 5,
  unknown: 6,
};

/**
 * Builds an unambiguous canonical tie-breaking string incorporating all 9 fields of a PublicIntegration record.
 * Uses JSON array serialization to prevent delimiter collisions between field values.
 */
export function buildCanonicalTieBreakKey(record: PublicIntegration | null): string {
  if (!record) return '';
  return JSON.stringify([
    record.product_slug ?? '',
    record.target_name ?? '',
    record.target_product_name ?? '',
    record.integration_type ?? '',
    record.plan_dependency ?? '',
    record.data_flow_direction ?? '',
    record.trigger_model ?? '',
    record.api_documentation_url ?? '',
    record.verification_status ?? '',
  ]);
}

/**
 * Evaluates a single integration requirement against all available published integration records.
 * 
 * Strict invariants:
 * 1. Evaluates all relevant matching records (does not stop at the first .find()).
 * 2. Checks both target_product_name and target_name independently when present.
 * 3. Resolves best defensible outcome by deterministic precedence (exact > partial > plan_dep > incompatible > unknown > absent).
 * 4. A later exact verified match is never hidden by an earlier plan-dependent record.
 * 5. A later verified acceptable match is never hidden by an earlier incompatible record.
 * 6. An unverified or unknown record never overrides a valid verified match.
 * 7. Evaluates plan dependencies with collision-safe token normalization.
 * 8. Outcome is 100% independent of record ordering in publishedIntegrations.
 */
export function evaluateSingleIntegrationRequirement(
  req: GtmRequirement,
  publishedIntegrations: readonly PublicIntegration[],
  candidatePlan?: PublicPricingPlan | null
): SingleIntegrationEvaluationResult {
  const spec = req.required_integration;
  const targetName = spec?.target_tool_name ?? req.capability;
  const acceptable = spec?.acceptable_mechanisms ?? ['native', 'public_api'];

  // 1. Find all matching records evaluating both target_product_name and target_name independently
  const matchingRecords = publishedIntegrations.filter((pi) =>
    isRecordTargetMatch(targetName, pi)
  );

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

  // 2. Evaluate every matching record independently into a candidate result
  const recordEvaluations: SingleIntegrationEvaluationResult[] = matchingRecords.map((record) => {
    const rawType = record.integration_type?.toLowerCase().trim();
    const isMech = isIntegrationMechanism(rawType);
    const resolvedMech = isMech ? rawType : 'unknown';

    // If record is not verified in catalogue:
    if (record.verification_status !== 'verified') {
      return {
        requirement_id: req.id,
        target_tool_name: targetName,
        acceptable_mechanisms: acceptable,
        outcome: 'unknown_mechanism',
        matched_record: record,
        resolved_mechanism: resolvedMech,
        is_verified: false,
        plan_dependency: record.plan_dependency ?? null,
        rationale: `Published integration record for ${targetName} is unverified in catalogue; requires operational verification.`,
      };
    }

    // Record is verified, but mechanism is unknown / unrecognized:
    if (resolvedMech === 'unknown') {
      return {
        requirement_id: req.id,
        target_tool_name: targetName,
        acceptable_mechanisms: acceptable,
        outcome: 'unknown_mechanism',
        matched_record: record,
        resolved_mechanism: 'unknown',
        is_verified: true,
        plan_dependency: record.plan_dependency ?? null,
        rationale: `Verified integration record exists for ${targetName}, but mechanism (${record.integration_type ?? 'unspecified'}) is unrecognized; requires verification.`,
      };
    }

    // Mechanism is recognized. Check if acceptable:
    if (!acceptable.includes(resolvedMech)) {
      return {
        requirement_id: req.id,
        target_tool_name: targetName,
        acceptable_mechanisms: acceptable,
        outcome: 'verified_incompatible',
        matched_record: record,
        resolved_mechanism: resolvedMech,
        is_verified: true,
        plan_dependency: record.plan_dependency ?? null,
        rationale: `Verified integration for ${targetName} uses mechanism "${resolvedMech}", which is incompatible with acceptable mechanisms (${acceptable.join(', ')}).`,
      };
    }

    // Mechanism is acceptable. Check plan dependency:
    const planCheck = isPlanDependencySatisfied(record.plan_dependency, candidatePlan);
    if (!planCheck.isSatisfied) {
      return {
        requirement_id: req.id,
        target_tool_name: targetName,
        acceptable_mechanisms: acceptable,
        outcome: 'plan_dependent',
        matched_record: record,
        resolved_mechanism: resolvedMech,
        is_verified: true,
        plan_dependency: record.plan_dependency ?? null,
        rationale: `Verified ${resolvedMech} integration for ${targetName} requires ${record.plan_dependency}; plan availability requires verification.`,
      };
    }

    // Plan dependency is satisfied (or none).
    // Native -> exact_verified_match; Acceptable non-native -> verified_partial_match:
    if (resolvedMech === 'native') {
      return {
        requirement_id: req.id,
        target_tool_name: targetName,
        acceptable_mechanisms: acceptable,
        outcome: 'exact_verified_match',
        matched_record: record,
        resolved_mechanism: 'native',
        is_verified: true,
        plan_dependency: record.plan_dependency ?? null,
        rationale: record.plan_dependency
          ? `Verified native integration for ${targetName} supported on confirmed plan ${candidatePlan?.plan_name}.`
          : `Verified native integration for ${targetName} supported through acceptable mechanism.`,
      };
    }

    return {
      requirement_id: req.id,
      target_tool_name: targetName,
      acceptable_mechanisms: acceptable,
      outcome: 'verified_partial_match',
      matched_record: record,
      resolved_mechanism: resolvedMech,
      is_verified: true,
      plan_dependency: record.plan_dependency ?? null,
      rationale: record.plan_dependency
        ? `Verified ${resolvedMech} integration for ${targetName} supported on confirmed plan ${candidatePlan?.plan_name} through acceptable non-native mechanism.`
        : `Verified ${resolvedMech} integration for ${targetName} supported through acceptable non-native mechanism.`,
    };
  });

  // 3. Resolve best defensible outcome by deterministic precedence and canonical tie-breaking
  recordEvaluations.sort((a, b) => {
    // 1. Outcome precedence
    const rankDiff = OUTCOME_PRECEDENCE[a.outcome] - OUTCOME_PRECEDENCE[b.outcome];
    if (rankDiff !== 0) return rankDiff;

    // 2. Fewer commercial restrictions (no plan dependency first)
    const aHasPlan = Boolean(a.plan_dependency && a.plan_dependency.trim().length > 0);
    const bHasPlan = Boolean(b.plan_dependency && b.plan_dependency.trim().length > 0);
    if (!aHasPlan && bHasPlan) return -1;
    if (aHasPlan && !bHasPlan) return 1;

    // 3. Mechanism rank: native (1) > public_api (2) > webhook (3) > third_party_connector (4) > custom (5) > unknown (6)
    const mechDiff =
      (MECHANISM_PRECEDENCE[a.resolved_mechanism] ?? 99) -
      (MECHANISM_PRECEDENCE[b.resolved_mechanism] ?? 99);
    if (mechDiff !== 0) return mechDiff;

    // 4. Complete canonical tie-break key (all 9 fields)
    const keyA = buildCanonicalTieBreakKey(a.matched_record);
    const keyB = buildCanonicalTieBreakKey(b.matched_record);
    return keyA.localeCompare(keyB);
  });

  const best = recordEvaluations[0]!;

  // If winning outcome is plan_dependent and multiple records have conflicting unconfirmed dependencies:
  if (best.outcome === 'plan_dependent') {
    const planDeps = Array.from(
      new Set(
        recordEvaluations
          .filter((e) => e.outcome === 'plan_dependent' && e.plan_dependency)
          .map((e) => e.plan_dependency!)
      )
    ).sort();

    if (planDeps.length > 1) {
      return {
        ...best,
        rationale: `Verified integration for ${targetName} has conflicting plan dependencies (${planDeps.join(', ')}); plan availability requires verification.`,
      };
    }
  }

  return best;
}

/**
 * Deterministically rounds a score with 4 decimal places of precision for ordinary scores.
 * If four-decimal rounding would turn a positive input into zero (e.g. microscopic partial scores
 * under huge requirement counts), the original positive value is retained rather than applying
 * an arbitrary minimum or allowing it to collapse to zero.
 * Preserves zero and negative inputs strictly as 0.
 */
export function roundScorePrecision(val: number): number {
  if (val <= 0) return 0;
  const rounded = Math.round((val + Number.EPSILON) * 10000) / 10000;
  if (rounded === 0 && val > 0) {
    return val;
  }
  return rounded;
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

  // Scoring and evidence invariants:
  // 1. Both exact and partial verified matches constitute verified evidence.
  // 2. Incompatible, plan-dependent, unknown, and absent evidence earn ZERO score credit and ZERO verified signals.
  // 3. verified_signals = exact_verified_count + partial_verified_count.
  // 4. If exact_verified_count === total_requirements, evidence is sufficient and score is 100.
  // 5. If verified_signals > 0 but exact_verified_count < total_requirements, evidence is partial and score reflects weighted verified credit.
  // 6. If verified_signals === 0, evidence is insufficient and score is 0.
  const verified_signals = exact_verified_count + partial_verified_count;
  const total_signals = total_requirements;

  let overall_score: number | null = null;
  let evidence_status: 'sufficient' | 'partial' | 'insufficient';

  if (exact_verified_count === total_requirements) {
    overall_score = 100;
    evidence_status = 'sufficient';
  } else if (verified_signals > 0) {
    const rawScore =
      ((exact_verified_count * 1.0 + partial_verified_count * 0.5) / total_requirements) * 100;
    overall_score = roundScorePrecision(rawScore);
    evidence_status = 'partial';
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
