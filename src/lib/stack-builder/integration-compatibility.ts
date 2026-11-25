import { z } from 'zod';
import type { PublicIntegration, PublicPricingPlan } from '@/types/catalogue';
import type {
  GtmRequirement,
  IntegrationCompatibilityItem,
  IntegrationCompatibilityStatus,
  IntegrationMechanism,
  HardConstraintOutcome,
} from '@/types/stack-builder';
import type { NormalizedInventoryItem } from './inventory-normalization';
import {
  evaluateAllIntegrationRequirements,
  evaluateSingleIntegrationRequirement,
  isIntegrationMechanism,
  isPlanDependencySatisfied,
  isRecordTargetMatch,
  normalizePlanTokens,
  roundScorePrecision,
  type IntegrationMatchOutcome,
  type SingleIntegrationEvaluationResult,
} from './integration-matching';
import {
  IntegrationCompatibilityItemSchema,
  GtmRequirementSchema,
} from './schemas';
import {
  DimensionEvaluationSchema,
  type DimensionEvaluation,
} from './suitability-scoring';

// =============================================================================
// 1. Schemas & Domain Contracts for Phase 4.3 Integration Compatibility
// =============================================================================

export const DirectionalityConstraintSchema = z.enum([
  'bidirectional',
  'inbound',
  'outbound',
  'unknown',
]);
export type CanonicalDirectionality = z.infer<typeof DirectionalityConstraintSchema>;

export const TriggerModelConstraintSchema = z.enum([
  'real_time',
  'event_driven',
  'scheduled',
  'manual',
  'unknown',
]);
export type CanonicalTriggerModel = z.infer<typeof TriggerModelConstraintSchema>;

export const ExtendedIntegrationRequirementSchema = GtmRequirementSchema.extend({
  required_directionality: DirectionalityConstraintSchema.nullish(),
  required_trigger_model: TriggerModelConstraintSchema.nullish(),
});
export type ExtendedIntegrationRequirement = z.infer<
  typeof ExtendedIntegrationRequirementSchema
>;

export type CompatibilityOutcome =
  | IntegrationMatchOutcome
  | 'contradictory_evidence'
  | 'directionality_incompatible'
  | 'directionality_unknown'
  | 'trigger_model_incompatible'
  | 'trigger_model_unknown';

export interface IntegrationContradiction {
  target_tool_name: string;
  contradiction_type:
    | 'conflicting_catalogue_status'
    | 'conflicting_directionality'
    | 'conflicting_trigger_model'
    | 'user_claim_conflicts_with_catalogue';
  description: string;
  conflicting_values: string[];
}

export interface UserReportedIntegrationAssertion {
  source_inventory_id: string;
  source_tool_name: string;
  claimed_target: string;
  provenance: 'user_reported';
  verified: false;
  compatibility_item: IntegrationCompatibilityItem;
  contradicts_catalogue: boolean;
  contradiction_note: string | null;
}

export interface EvaluatedIntegrationCompatibilityEntry {
  requirement_id: string;
  source_tool_name: string;
  target_tool_name: string;
  base_match: SingleIntegrationEvaluationResult;
  compatibility_outcome: CompatibilityOutcome;
  compatibility_item: IntegrationCompatibilityItem;
  documented_directionality: CanonicalDirectionality;
  documented_trigger_model: CanonicalTriggerModel;
  has_contradiction: boolean;
  is_verified_compatible: boolean;
  is_partial_compatible: boolean;
  is_hard_incompatible: boolean;
  is_unverified: boolean;
  plan_dependency_ambiguity: boolean;
}

export interface IntegrationCompatibilityReport {
  source_tool_name: string;
  source_product_slug: string | null;
  entries: EvaluatedIntegrationCompatibilityEntry[];
  compatibility_items: IntegrationCompatibilityItem[];
  user_reported_claims: UserReportedIntegrationAssertion[];
  contradictions: IntegrationContradiction[];
  has_contradictions: boolean;
  has_hard_incompatibility: boolean;
  has_unverified_requirements: boolean;
  total_requirements: number;
  verified_exact_count: number;
  verified_partial_count: number;
  verified_signals: number;
  compatibility_score: number | null;
  evidence_status: 'sufficient' | 'partial' | 'insufficient';
  hard_constraint_outcome: HardConstraintOutcome;
  hard_constraint_rationale: string;
  suitability_dimension: DimensionEvaluation;
  limitations: string[];
}

// =============================================================================
// 2. Normalization Helpers for Directionality & Trigger Model
// =============================================================================

export function normalizeDirectionality(raw: string | null | undefined): CanonicalDirectionality {
  if (!raw || raw.trim().length === 0) return 'unknown';
  const norm = raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s_-]/g, ' ')
    .replace(/[\s_-]+/g, ' ');

  if (
    norm.includes('bidirectional') ||
    norm.includes('bi directional') ||
    norm.includes('two way') ||
    norm.includes('2 way') ||
    norm === 'both'
  ) {
    return 'bidirectional';
  }
  if (norm.includes('inbound') || norm === 'pull' || norm === 'read') {
    return 'inbound';
  }
  if (norm.includes('outbound') || norm === 'push' || norm === 'write') {
    return 'outbound';
  }
  return 'unknown';
}

export function normalizeTriggerModel(raw: string | null | undefined): CanonicalTriggerModel {
  if (!raw || raw.trim().length === 0) return 'unknown';
  const norm = raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s_-]/g, ' ')
    .replace(/[\s_-]+/g, ' ');

  if (norm.includes('real time') || norm.includes('realtime') || norm.includes('instant') || norm.includes('streaming')) {
    return 'real_time';
  }
  if (norm.includes('event driven') || norm.includes('webhook') || norm === 'event') {
    return 'event_driven';
  }
  if (
    norm.includes('scheduled') ||
    norm.includes('batch') ||
    norm.includes('poll') ||
    norm.includes('periodic') ||
    norm.includes('cron')
  ) {
    return 'scheduled';
  }
  if (norm.includes('manual') || norm.includes('on demand') || norm.includes('csv')) {
    return 'manual';
  }
  return 'unknown';
}

export function checkDirectionalityRequirement(
  required: CanonicalDirectionality | null | undefined,
  documented: CanonicalDirectionality
): 'pass' | 'incompatible' | 'unknown' | 'not_applicable' {
  if (!required || required === 'unknown') return 'not_applicable';
  if (documented === 'unknown') return 'unknown';

  if (required === 'bidirectional') {
    return documented === 'bidirectional' ? 'pass' : 'incompatible';
  }
  if (required === 'inbound') {
    return documented === 'inbound' || documented === 'bidirectional' ? 'pass' : 'incompatible';
  }
  if (required === 'outbound') {
    return documented === 'outbound' || documented === 'bidirectional' ? 'pass' : 'incompatible';
  }
  return 'unknown';
}

export function checkTriggerModelRequirement(
  required: CanonicalTriggerModel | null | undefined,
  documented: CanonicalTriggerModel
): 'pass' | 'incompatible' | 'unknown' | 'not_applicable' {
  if (!required || required === 'unknown') return 'not_applicable';
  if (documented === 'unknown') return 'unknown';

  if (required === 'real_time') {
    return documented === 'real_time' || documented === 'event_driven' ? 'pass' : 'incompatible';
  }
  if (required === 'event_driven') {
    return documented === 'event_driven' || documented === 'real_time' ? 'pass' : 'incompatible';
  }
  if (required === 'scheduled') {
    return documented === 'scheduled' || documented === 'real_time' || documented === 'event_driven'
      ? 'pass'
      : 'incompatible';
  }
  if (required === 'manual') {
    return 'pass';
  }
  return 'unknown';
}

// =============================================================================
// 3. Contradiction Detection Across Catalogue Evidence
// =============================================================================

const CONFLICTING_VERIFICATION_STATUSES = new Set([
  'contradicted',
  'disputed',
  'conflicting',
  'deprecated',
  'not_supported',
  'unavailable',
]);

/**
 * Detects genuine contradictions among catalogue records matching a target tool.
 * Distinct mechanisms (e.g. native + webhook) or distinct plans (e.g. Free + Enterprise)
 * are valid multi-option records and do NOT trigger contradictions.
 * Contradictions occur when the SAME (mechanism, normalized_plan) has conflicting verification
 * states, conflicting directions (e.g. inbound only vs outbound only), or conflicting triggers.
 */
export function detectCatalogueRecordContradictions(
  targetName: string,
  matchingRecords: readonly PublicIntegration[]
): IntegrationContradiction[] {
  if (matchingRecords.length < 2) {
    return [];
  }

  const contradictions: IntegrationContradiction[] = [];

  // Group by (resolved_mechanism, normalized_plan_key)
  const groups = new Map<string, PublicIntegration[]>();
  for (const rec of matchingRecords) {
    const rawType = rec.integration_type?.toLowerCase().trim();
    const mech = isIntegrationMechanism(rawType) ? rawType : 'unknown';
    const planKey = normalizePlanTokens(rec.plan_dependency ?? '').sort().join('+');
    const groupKey = `${mech}::${planKey}`;
    const existing = groups.get(groupKey) ?? [];
    existing.push(rec);
    groups.set(groupKey, existing);
  }

  const sortedGroupKeys = Array.from(groups.keys()).sort();

  for (const gKey of sortedGroupKeys) {
    const recs = groups.get(gKey) ?? [];
    if (recs.length < 2) continue;

    // 1. Check verification status conflict within identical (mechanism, plan) group
    const statuses = recs.map((r) => (r.verification_status ?? 'unknown').toLowerCase().trim());
    const hasVerified = statuses.some((s) => s === 'verified');
    const hasConflictingNegative = statuses.some((s) => CONFLICTING_VERIFICATION_STATUSES.has(s));
    if (hasVerified && hasConflictingNegative) {
      const uniqueStatuses = Array.from(new Set(statuses)).sort();
      contradictions.push({
        target_tool_name: targetName,
        contradiction_type: 'conflicting_catalogue_status',
        description: `Catalogue contains contradictory verification statuses for ${targetName} (${uniqueStatuses.join(' vs ')}) on identical mechanism/tier (${gKey}).`,
        conflicting_values: uniqueStatuses,
      });
    }

    // Compare operational attributes across verified records in this group
    const verifiedRecs = recs.filter((r) => r.verification_status?.toLowerCase().trim() === 'verified');
    if (verifiedRecs.length < 2) continue;

    // 2. Directionality contradictions among verified records for identical (mechanism, plan)
    const dirs = Array.from(
      new Set(
        verifiedRecs
          .map((r) => normalizeDirectionality(r.data_flow_direction))
          .filter((d) => d !== 'unknown')
      )
    ).sort();

    if (dirs.length > 1) {
      // Genuine contradiction if one claims inbound & another outbound without bidirectional,
      // or bidirectional conflicts with restricted one-way claims for the exact same tier/mechanism
      contradictions.push({
        target_tool_name: targetName,
        contradiction_type: 'conflicting_directionality',
        description: `Verified records for ${targetName} (${gKey}) state conflicting data flow directions: ${dirs.join(' vs ')}.`,
        conflicting_values: dirs,
      });
    }

    // 3. Trigger model contradictions among verified records for identical (mechanism, plan)
    const triggers = Array.from(
      new Set(
        verifiedRecs
          .map((r) => normalizeTriggerModel(r.trigger_model))
          .filter((t) => t !== 'unknown')
      )
    ).sort();

    if (triggers.length > 1) {
      // Incompatible triggers on same mechanism & plan (e.g. real_time vs scheduled/manual)
      const isCompatibleRealtimeAlias =
        triggers.length === 2 && triggers.includes('event_driven') && triggers.includes('real_time');
      if (!isCompatibleRealtimeAlias) {
        contradictions.push({
          target_tool_name: targetName,
          contradiction_type: 'conflicting_trigger_model',
          description: `Verified records for ${targetName} (${gKey}) state conflicting trigger models: ${triggers.join(' vs ')}.`,
          conflicting_values: triggers,
        });
      }
    }
  }

  return contradictions;
}

// =============================================================================
// 4. Outcome -> IntegrationCompatibilityStatus Mapping
// =============================================================================

function mapMechanismToSupportedStatus(
  mech: IntegrationMechanism | 'unknown'
): IntegrationCompatibilityStatus {
  switch (mech) {
    case 'native':
      return 'supported_native';
    case 'public_api':
      return 'supported_api';
    case 'webhook':
      return 'supported_webhook';
    case 'third_party_connector':
      return 'supported_third_party';
    case 'custom':
      return 'custom_required';
    default:
      return 'unknown';
  }
}

// =============================================================================
// 5. Primary Integration Compatibility Evaluator
// =============================================================================

export interface EvaluateCompatibilityParams {
  source_tool_name: string;
  source_product_slug?: string | null;
  requirements: readonly ExtendedIntegrationRequirement[];
  /**
   * ONLY Layer 4 cleared PublicIntegration records for source_product_slug.
   * Empty if tool is user_reported or uncleared.
   */
  published_integrations: readonly PublicIntegration[];
  candidate_plan?: PublicPricingPlan | null;
  /**
   * User-reported integration claims (from StackInventoryItem.user_reported_integrations).
   * Strictly isolated from verified catalogue matching and never promoted to verified compatibility.
   */
  user_reported_integrations?: readonly string[];
  inventory_item?: NormalizedInventoryItem | null;
}

/**
 * Evaluates full integration compatibility reusing Phase 4.2 `integration-matching.ts`
 * directly while incorporating directionality, trigger model, contradiction detection,
 * and strict user-reported assertion segregation.
 * 
 * Ensures hard constraints and suitability scoring receive 100% consistent outcomes.
 */
export function evaluateIntegrationCompatibility(
  params: EvaluateCompatibilityParams
): IntegrationCompatibilityReport {
  const sourceName = params.source_tool_name;
  const sourceSlug = params.source_product_slug ?? null;
  const parsedReqs = params.requirements.map((r) => ExtendedIntegrationRequirementSchema.parse(r));
  const reqsWithIntegration = parsedReqs.filter((r) => Boolean(r.required_integration));

  // Reuse Phase 4.2 shared deterministic integration evaluation engine directly
  const baseSummary = evaluateAllIntegrationRequirements(
    reqsWithIntegration,
    params.published_integrations,
    params.candidate_plan
  );

  const entries: EvaluatedIntegrationCompatibilityEntry[] = [];
  const compatibility_items: IntegrationCompatibilityItem[] = [];
  const allContradictions: IntegrationContradiction[] = [];
  const limitations: string[] = [];

  let verified_exact_count = 0;
  let verified_partial_count = 0;
  let incompatible_count = 0;
  let unverified_count = 0;

  for (const req of reqsWithIntegration) {
    const spec = req.required_integration!;
    const targetName = spec.target_tool_name;

    // Locate corresponding Phase 4.2 single requirement evaluation
    let baseMatch =
      baseSummary.evaluations.find((ev) => ev.requirement_id === req.id) ??
      evaluateSingleIntegrationRequirement(req, params.published_integrations, params.candidate_plan);

    // Check matching records via Phase 4.2 target matcher for contradiction inspection
    const matchingRecords = params.published_integrations.filter((pi) =>
      isRecordTargetMatch(targetName, pi)
    );
    const reqContradictions = detectCatalogueRecordContradictions(targetName, matchingRecords);
    const has_contradiction = reqContradictions.length > 0;
    if (has_contradiction) {
      allContradictions.push(...reqContradictions);
    }

    // If operational directionality or trigger constraints are specified and the top matched record
    // fails or lacks them while another acceptable record explicitly satisfies them, re-evaluate over qualifying records
    // using Phase 4.2's shared evaluateSingleIntegrationRequirement.
    if (
      !has_contradiction &&
      (req.required_directionality || req.required_trigger_model) &&
      (baseMatch.outcome === 'exact_verified_match' || baseMatch.outcome === 'verified_partial_match')
    ) {
      const topDir = normalizeDirectionality(baseMatch.matched_record?.data_flow_direction);
      const topTrig = normalizeTriggerModel(baseMatch.matched_record?.trigger_model);
      const topDirCheck = checkDirectionalityRequirement(req.required_directionality, topDir);
      const topTrigCheck = checkTriggerModelRequirement(req.required_trigger_model, topTrig);

      if (
        topDirCheck === 'incompatible' ||
        topDirCheck === 'unknown' ||
        topTrigCheck === 'incompatible' ||
        topTrigCheck === 'unknown'
      ) {
        const qualifyingRecords = matchingRecords.filter((rec) => {
          const recDir = normalizeDirectionality(rec.data_flow_direction);
          const recTrig = normalizeTriggerModel(rec.trigger_model);
          const dOk = checkDirectionalityRequirement(req.required_directionality, recDir);
          const tOk = checkTriggerModelRequirement(req.required_trigger_model, recTrig);
          return (
            (dOk === 'pass' || dOk === 'not_applicable') &&
            (tOk === 'pass' || tOk === 'not_applicable')
          );
        });
        if (qualifyingRecords.length > 0) {
          baseMatch = evaluateSingleIntegrationRequirement(req, qualifyingRecords, params.candidate_plan);
        }
      }
    }

    const documented_directionality = normalizeDirectionality(baseMatch.matched_record?.data_flow_direction);
    const documented_trigger_model = normalizeTriggerModel(baseMatch.matched_record?.trigger_model);

    let finalOutcome: CompatibilityOutcome = baseMatch.outcome;
    let compatStatus: IntegrationCompatibilityStatus;
    let rationale = baseMatch.rationale;
    let planAmbiguity = false;

    if (baseMatch.outcome === 'plan_dependent' && baseMatch.plan_dependency) {
      planAmbiguity = isPlanDependencySatisfied(
        baseMatch.plan_dependency,
        params.candidate_plan
      ).isAmbiguous;
    }

    if (has_contradiction) {
      finalOutcome = 'contradictory_evidence';
      compatStatus = 'unknown';
      rationale = `Contradictory catalogue integration evidence detected for ${targetName}: ${reqContradictions.map((c) => c.description).join(' ')}`;
      limitations.push(rationale);
    } else if (baseMatch.outcome === 'exact_verified_match' || baseMatch.outcome === 'verified_partial_match') {
      // Check optional directionality and trigger model requirements
      const dirCheck = checkDirectionalityRequirement(req.required_directionality, documented_directionality);
      const trigCheck = checkTriggerModelRequirement(req.required_trigger_model, documented_trigger_model);

      if (dirCheck === 'incompatible') {
        finalOutcome = 'directionality_incompatible';
        compatStatus = 'incompatible';
        rationale = `Verified integration for ${targetName} supports "${documented_directionality}" flow only, incompatible with required "${req.required_directionality}" directionality.`;
        limitations.push(rationale);
      } else if (trigCheck === 'incompatible') {
        finalOutcome = 'trigger_model_incompatible';
        compatStatus = 'incompatible';
        rationale = `Verified integration for ${targetName} supports "${documented_trigger_model}" triggers only, incompatible with required "${req.required_trigger_model}" trigger model.`;
        limitations.push(rationale);
      } else if (dirCheck === 'unknown') {
        finalOutcome = 'directionality_unknown';
        compatStatus = 'unknown';
        rationale = `Verified integration mechanism exists for ${targetName}, but data flow directionality is undocumented ("unknown"); cannot confirm required "${req.required_directionality}".`;
        limitations.push(rationale);
      } else if (trigCheck === 'unknown') {
        finalOutcome = 'trigger_model_unknown';
        compatStatus = 'unknown';
        rationale = `Verified integration mechanism exists for ${targetName}, but trigger model is undocumented ("unknown"); cannot confirm required "${req.required_trigger_model}".`;
        limitations.push(rationale);
      } else {
        // Fully confirmed compatible!
        compatStatus = mapMechanismToSupportedStatus(baseMatch.resolved_mechanism);
      }
    } else if (baseMatch.outcome === 'verified_incompatible') {
      compatStatus = 'incompatible';
      limitations.push(rationale);
    } else {
      // plan_dependent, unknown_mechanism, no_matching_evidence
      compatStatus = 'unknown';
      limitations.push(rationale);
    }

    const is_verified_compatible =
      !has_contradiction &&
      finalOutcome === 'exact_verified_match' &&
      compatStatus === 'supported_native';

    const is_partial_compatible =
      !has_contradiction &&
      finalOutcome === 'verified_partial_match' &&
      compatStatus !== 'unknown' &&
      compatStatus !== 'incompatible';

    const is_hard_incompatible =
      finalOutcome === 'verified_incompatible' ||
      finalOutcome === 'directionality_incompatible' ||
      finalOutcome === 'trigger_model_incompatible';

    const is_unverified = !is_verified_compatible && !is_partial_compatible && !is_hard_incompatible;

    if (is_verified_compatible) {
      verified_exact_count++;
    } else if (is_partial_compatible) {
      verified_partial_count++;
    } else if (is_hard_incompatible) {
      incompatible_count++;
    } else {
      unverified_count++;
    }

    const compatItem = IntegrationCompatibilityItemSchema.parse({
      source_tool_name: sourceName,
      target_tool_name: targetName,
      status: compatStatus,
      mechanism: baseMatch.resolved_mechanism,
      plan_dependency: baseMatch.plan_dependency ?? null,
      directionality:
        documented_directionality !== 'unknown'
          ? documented_directionality
          : baseMatch.matched_record?.data_flow_direction ?? null,
      notes: rationale,
    });

    compatibility_items.push(compatItem);
    entries.push({
      requirement_id: req.id,
      source_tool_name: sourceName,
      target_tool_name: targetName,
      base_match: baseMatch,
      compatibility_outcome: finalOutcome,
      compatibility_item: compatItem,
      documented_directionality,
      documented_trigger_model,
      has_contradiction,
      is_verified_compatible,
      is_partial_compatible,
      is_hard_incompatible,
      is_unverified,
      plan_dependency_ambiguity: planAmbiguity,
    });
  }

  // Evaluate user-reported integration claims strictly in isolation (never promoted to supported_*)
  const userReportedList = params.user_reported_integrations ?? params.inventory_item?.user_reported_integrations ?? [];
  const sortedUserClaims = Array.from(new Set(userReportedList.map((u) => u.trim()).filter(Boolean))).sort();
  const user_reported_claims: UserReportedIntegrationAssertion[] = [];

  for (const claimedTarget of sortedUserClaims) {
    // Check if verified catalogue evidence directly contradicts this user claim
    const fakeReq: GtmRequirement = {
      id: `user-claim-${claimedTarget}`,
      capability: `Integration with ${claimedTarget}`,
      priority: 'optional',
      source: 'user_defined',
      required_integration: {
        target_tool_name: claimedTarget,
        acceptable_mechanisms: ['native', 'public_api', 'webhook', 'third_party_connector'],
      },
    };
    const catCheck = evaluateSingleIntegrationRequirement(
      fakeReq,
      params.published_integrations,
      params.candidate_plan
    );

    let contradicts_catalogue = false;
    let contradiction_note: string | null = null;

    if (catCheck.outcome === 'verified_incompatible') {
      contradicts_catalogue = true;
      contradiction_note = `User claims integration with ${claimedTarget}, but verified catalogue evidence shows incompatible mechanism (${catCheck.resolved_mechanism}).`;
    } else if (catCheck.outcome === 'plan_dependent' && params.candidate_plan) {
      contradicts_catalogue = true;
      contradiction_note = `User claims integration with ${claimedTarget} on plan "${params.candidate_plan.plan_name}", but catalogue restricts this integration to "${catCheck.plan_dependency}".`;
    }

    if (contradicts_catalogue && contradiction_note) {
      allContradictions.push({
        target_tool_name: claimedTarget,
        contradiction_type: 'user_claim_conflicts_with_catalogue',
        description: contradiction_note,
        conflicting_values: ['user_reported:claimed', `catalogue:${catCheck.outcome}`],
      });
      limitations.push(contradiction_note);
    }

    const userCompatItem = IntegrationCompatibilityItemSchema.parse({
      source_tool_name: sourceName,
      target_tool_name: claimedTarget,
      // Invariant: User-reported claims NEVER produce supported_*; remain strictly 'unknown'
      status: 'unknown',
      mechanism: 'unknown',
      plan_dependency: null,
      directionality: null,
      notes:
        contradiction_note ??
        `User-reported integration claim for ${claimedTarget} (unverified; not verified Layer 4 catalogue evidence).`,
    });

    user_reported_claims.push({
      source_inventory_id: params.inventory_item?.id ?? sourceName,
      source_tool_name: sourceName,
      claimed_target: claimedTarget,
      provenance: 'user_reported',
      verified: false,
      compatibility_item: userCompatItem,
      contradicts_catalogue,
      contradiction_note,
    });
  }

  // Deterministic summary scoring matching Phase 4.2 approved weights (exact=1.0, partial=0.5)
  const total_requirements = reqsWithIntegration.length;
  const verified_signals = verified_exact_count + verified_partial_count;

  let compatibility_score: number | null = null;
  let evidence_status: 'sufficient' | 'partial' | 'insufficient';

  if (total_requirements === 0) {
    compatibility_score = null;
    evidence_status = 'insufficient';
  } else if (verified_exact_count === total_requirements) {
    compatibility_score = 100;
    evidence_status = 'sufficient';
  } else if (verified_signals > 0) {
    const rawScore = ((verified_exact_count * 1.0 + verified_partial_count * 0.5) / total_requirements) * 100;
    compatibility_score = roundScorePrecision(rawScore);
    evidence_status = 'partial';
  } else {
    compatibility_score = 0;
    evidence_status = 'insufficient';
  }

  // Consistent hard constraint & suitability projection
  const mandatoryEntries = entries.filter((_, idx) => reqsWithIntegration[idx]?.priority === 'mandatory');
  const mandatoryIncompatible = mandatoryEntries.some((e) => e.is_hard_incompatible);
  const mandatoryUnverified = mandatoryEntries.some((e) => e.is_unverified);

  let hard_constraint_outcome: HardConstraintOutcome;
  let hard_constraint_rationale: string;

  if (mandatoryEntries.length === 0) {
    hard_constraint_outcome = 'not_applicable';
    hard_constraint_rationale = 'No mandatory integration constraints specified.';
  } else if (mandatoryIncompatible) {
    hard_constraint_outcome = 'fail';
    const failedTargets = mandatoryEntries
      .filter((e) => e.is_hard_incompatible)
      .map((e) => `${e.target_tool_name} (${e.compatibility_outcome})`);
    hard_constraint_rationale = `Mandatory integration requirement failed: ${failedTargets.join(', ')}.`;
  } else if (mandatoryUnverified) {
    hard_constraint_outcome = 'requires_verification';
    const unvTargets = mandatoryEntries
      .filter((e) => e.is_unverified)
      .map((e) => `${e.target_tool_name} (${e.compatibility_outcome})`);
    hard_constraint_rationale = `Mandatory integration compatibility requires verification for: ${unvTargets.join(', ')}.`;
  } else {
    hard_constraint_outcome = 'pass';
    hard_constraint_rationale = 'All mandatory integration requirements verified through acceptable mechanisms.';
  }

  const suitability_dimension = DimensionEvaluationSchema.parse({
    score: compatibility_score,
    evidence_status,
    total_signals: total_requirements > 0 ? total_requirements : 1,
    verified_signals,
    notes: limitations.length > 0 ? Array.from(new Set(limitations)).join(' | ') : null,
  });

  // Sort entries and compatibility items deterministically by requirement_id & target_tool_name
  entries.sort((a, b) => a.requirement_id.localeCompare(b.requirement_id));
  compatibility_items.sort((a, b) => a.target_tool_name.localeCompare(b.target_tool_name));

  return {
    source_tool_name: sourceName,
    source_product_slug: sourceSlug,
    entries,
    compatibility_items,
    user_reported_claims,
    contradictions: allContradictions,
    has_contradictions: allContradictions.length > 0,
    has_hard_incompatibility: incompatible_count > 0,
    has_unverified_requirements: unverified_count > 0,
    total_requirements,
    verified_exact_count,
    verified_partial_count,
    verified_signals,
    compatibility_score,
    evidence_status,
    hard_constraint_outcome,
    hard_constraint_rationale,
    suitability_dimension,
    limitations: Array.from(new Set(limitations)).sort(),
  };
}
