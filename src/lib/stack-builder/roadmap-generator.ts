import { productSupports } from './capability-evidence-provider';
import { z } from 'zod';
import {
  resolveStackCatalogProvider,
  type StackCatalogMode,
  type StackCatalogProvider,
} from './catalog-provider';
import type { PublicPricingPlan, PublicProduct } from '@/types/catalogue';
import type { CapabilityId } from '@/types/capability';
import type {
  BudgetConstraints,
  CapabilityCoverageItem,
  OptimizationActionType,
  OptimizationRoadmap,
  RequirementPriority,
  RoadmapHorizon,
  UnresolvedQuestion,
} from '@/types/stack-builder';
import type {
  ActionDecisionRuleId,
  ActionResolutionSummary,
  EvaluatedPlanCandidate,
  ResolvedActionDecision,
} from './action-resolution';
import {
  ActionDecisionRuleIdSchema,
  evaluateAllPlansForProduct,
  getBudgetMultiplier,
  isWithinSingleBudgetCeiling,
} from './action-resolution';
import { getPublishedCapabilityEvidenceBySlug } from '@/lib/data/catalogue';
import type { DeterministicAuditOutput } from './deterministic-audit-engine';
import {
  ActionExplanationSchema,
  buildAllActionExplanations,
  computeCumulativeBaselineExcludingDecision,
} from './explanation-generator';
import {
  evaluateIntegrationCompatibility,
  type ExtendedIntegrationRequirement,
  type IntegrationCompatibilityReport,
} from './integration-compatibility';
import { isIntegrationToolNameMatch } from './integration-matching';
import type { NormalizedInventoryItem } from './inventory-normalization';
import {
  aggregateRecurringCosts,
  calculateCostImpactDelta,
  calculateStackCostSummary,
  evaluateInventoryItemPricing,
  evaluatePublishedPlanPricing,
  formatCurrencyAmountText,
  normalizeCurrencyCode,
  type EvaluatedPricingItem,
  type ExplicitFxRate,
  type PricingQuantityContext,
} from './pricing-engine';
import {
  OptimizationActionItemSchema,
  OptimizationRoadmapSchema,
  RoadmapHorizonSchema,
  StackCostSummarySchema,
  StackItemSourceSchema,
  UnresolvedQuestionSchema,
} from './schemas';
import { compareSuitabilityResults } from './suitability-scoring';

// =============================================================================
// 1. Version & Zod Schemas for Phase 4.4 Optimization Roadmap Generator
// =============================================================================

export const ROADMAP_GENERATOR_VERSION = '0.4.0-phase4.4-roadmap';

export const AffectedToolReferenceSchema = z.object({
  inventory_id: z.string().min(1),
  product_name: z.string().min(1),
  product_slug: z.string().nullable(),
  provenance: StackItemSourceSchema,
});
export type AffectedToolReference = z.infer<typeof AffectedToolReferenceSchema>;

export const ProposedToolReferenceSchema = z.object({
  product_slug: z.string().min(1),
  product_name: z.string().min(1),
  plan_name: z.string().nullable(),
});
export type ProposedToolReference = z.infer<typeof ProposedToolReferenceSchema>;

export const AffectedToolsPairSchema = z.object({
  existing_tool: AffectedToolReferenceSchema.nullable(),
  proposed_tool: ProposedToolReferenceSchema.nullable(),
});
export type AffectedToolsPair = z.infer<typeof AffectedToolsPairSchema>;

export const VerificationBlockersSchema = z.object({
  is_blocked: z.boolean(),
  blocking_investigation_ids: z.array(z.string().min(1)),
  unresolved_facts: z.array(z.string()),
});
export type VerificationBlockers = z.infer<typeof VerificationBlockersSchema>;

export const RoadmapActionNodeSchema = z.object({
  id: z.string().min(1),
  horizon: RoadmapHorizonSchema,
  sequence: z.number().int().min(1),
  action_item: OptimizationActionItemSchema,
  decision_rule_id: ActionDecisionRuleIdSchema,
  affected_tools: AffectedToolsPairSchema,
  affected_requirement_ids: z.array(z.string().min(1)),
  affected_capabilities: z.array(z.string()),
  expected_outcome: z.string().min(1),
  prerequisites: z.array(z.string().min(1)),
  dependents: z.array(z.string().min(1)),
  dependency_uncertainty: z.array(z.string()),
  verification_blockers: VerificationBlockersSchema,
  pricing_summary: z.string().min(1),
  integration_summary: z.string().min(1),
  evidence_references: z.array(z.string()),
  explanation: ActionExplanationSchema,
});
export type RoadmapActionNode = z.infer<typeof RoadmapActionNodeSchema>;

export const AlternativeKindSchema = z.enum([
  'candidate_product',
  'plan_tier',
  'consolidation_direction',
]);
export type AlternativeKind = z.infer<typeof AlternativeKindSchema>;

export const RoadmapAlternativeOptionSchema = z.object({
  id: z.string().min(1),
  replaces_or_modifies_action_id: z.string().min(1),
  alternative_kind: AlternativeKindSchema,
  proposed_action: OptimizationActionItemSchema,
  viability: z.string().min(1),
  trade_offs: z.array(z.string().min(1)),
  cost_implication: z.string().min(1),
  integration_implication: z.string().min(1),
  evidence: z.array(z.string()),
  preferable_when: z.array(z.string().min(1)).min(1),
});
export type RoadmapAlternativeOption = z.infer<typeof RoadmapAlternativeOptionSchema>;

export const PrimaryRoadmapBucketsSchema = z.object({
  immediate: z.array(RoadmapActionNodeSchema),
  near_term: z.array(RoadmapActionNodeSchema),
  long_term: z.array(RoadmapActionNodeSchema),
});
export type PrimaryRoadmapBuckets = z.infer<typeof PrimaryRoadmapBucketsSchema>;

export const StackOptimizationRoadmapResultSchema = z.object({
  roadmap_version: z.string().min(1),
  primary_roadmap: PrimaryRoadmapBucketsSchema,
  roadmap: OptimizationRoadmapSchema,
  ordered_actions: z.array(RoadmapActionNodeSchema),
  alternatives: z.array(RoadmapAlternativeOptionSchema),
  alternative_actions: z.array(OptimizationActionItemSchema),
  investigations: z.array(RoadmapActionNodeSchema),
  unresolved_questions: z.array(UnresolvedQuestionSchema),
  cost_summary: StackCostSummarySchema,
  assumptions: z.array(z.string()),
  evidence_limitations: z.array(z.string()),
  dependency_warnings: z.array(z.string()),
});
export type StackOptimizationRoadmapResult = z.infer<typeof StackOptimizationRoadmapResultSchema>;

// =============================================================================
// 2. Public Input Contract
// =============================================================================

export interface ExplicitDependencyConstraint {
  prerequisite_action_id: string;
  dependent_action_id: string;
  reason: string;
}

export interface RoadmapGeneratorInput {
  audit: DeterministicAuditOutput;
  action_resolution: ActionResolutionSummary;
  requirements: readonly ExtendedIntegrationRequirement[];
  budget: BudgetConstraints;
  fx_rates?: readonly ExplicitFxRate[];
  quantity_context_by_slug?: ReadonlyMap<string, PricingQuantityContext>;
  inventory_pricing_by_id?: ReadonlyMap<string, EvaluatedPricingItem>;
  integration_compatibility_by_inventory_id?: ReadonlyMap<string, IntegrationCompatibilityReport>;
  allow_annual_to_monthly_amortization?: boolean;
  explicit_dependencies?: readonly ExplicitDependencyConstraint[];
  catalog_mode?: StackCatalogMode;
}

// =============================================================================
// 3. Internal Ranking & Deterministic Helpers
// =============================================================================

const HORIZON_RANK: Record<RoadmapHorizon, number> = {
  immediate: 1,
  near_term: 2,
  long_term: 3,
};

const RANK_TO_HORIZON: Record<number, RoadmapHorizon> = {
  1: 'immediate',
  2: 'near_term',
  3: 'long_term',
};

const ACTION_TYPE_TIE_ORDER: Record<OptimizationActionType, number> = {
  investigate: 1,
  keep: 2,
  configure: 3,
  add: 4,
  consolidate: 5,
  replace: 6,
};

function getPriorityRank(priority: RequirementPriority): number {
  switch (priority) {
    case 'mandatory':
      return 1;
    case 'important':
      return 2;
    case 'optional':
      return 3;
    default:
      return 4;
  }
}

function getBaseHorizonRank(decision: ResolvedActionDecision): number {
  switch (decision.decision_rule_id) {
    case 'ACT_INVESTIGATE_INVENTORY_CONFLICT':
    case 'ACT_INVESTIGATE_USER_REPORTED_OR_UNVERIFIED':
    case 'ACT_INVESTIGATE_PRICING_OR_FX_INCOMPLETE':
    case 'ACT_INVESTIGATE_INTEGRATION_UNCERTAIN_OR_CONTRADICTED':
    case 'ACT_INVESTIGATE_NO_VERIFIED_REPLACEMENT':
    case 'ACT_INVESTIGATE_GAP_INSUFFICIENT_EVIDENCE':
    case 'ACT_KEEP_VERIFIED_TOOL':
    case 'ACT_CONFIGURE_ENABLE_CAPABILITY':
    case 'ACT_CONFIGURE_INTEGRATION_SETUP':
      return HORIZON_RANK.immediate;

    case 'ACT_INVESTIGATE_UNMAPPED_SPEND':
    case 'ACT_CONFIGURE_PLAN_UPGRADE':
    case 'ACT_ADD_FOR_SUBSTANTIATED_GAP':
      return HORIZON_RANK.near_term;

    case 'ACT_REPLACE_WITH_VERIFIED_ALTERNATIVE':
    case 'ACT_CONSOLIDATE_VERIFIED_OVERLAP':
      return HORIZON_RANK.long_term;
  }
}

function dedupeSorted(values: readonly string[]): string[] {
  return Array.from(new Set(values.map((v) => v.trim()).filter((v) => v.length > 0))).sort();
}

function getDecisionPrecedenceForConflict(decision: ResolvedActionDecision): number {
  // Lower = preferred/more conservative if duplicate contradictory decisions exist for the same inventory item
  switch (decision.action_item.action) {
    case 'investigate':
      return 1;
    case 'consolidate':
      return 2;
    case 'replace':
      return 3;
    case 'configure':
      return 4;
    case 'keep':
      return 5;
    case 'add':
      return 6;
  }
}

function deduplicateDecisions(
  decisions: readonly ResolvedActionDecision[],
  warnings: string[]
): ResolvedActionDecision[] {
  const byId = new Map<string, ResolvedActionDecision>();
  const sortedRaw = [...decisions].sort((a, b) =>
    a.action_item.id.localeCompare(b.action_item.id)
  );

  for (const dec of sortedRaw) {
    if (byId.has(dec.action_item.id)) {
      warnings.push(
        `Duplicate resolved action ID "${dec.action_item.id}" omitted; retained single primary roadmap node.`
      );
      continue;
    }
    byId.set(dec.action_item.id, dec);
  }

  // Prevent contradictory primary actions targeting the same inventory item
  const byInvId = new Map<string, ResolvedActionDecision>();
  const result: ResolvedActionDecision[] = [];

  for (const dec of byId.values()) {
    const invId = dec.action_item.target_inventory_id;
    if (!invId) {
      result.push(dec);
      continue;
    }
    const existing = byInvId.get(invId);
    if (!existing) {
      byInvId.set(invId, dec);
      result.push(dec);
      continue;
    }

    // Keep the most conservative decision deterministically and warn
    const existingRank = getDecisionPrecedenceForConflict(existing);
    const candidateRank = getDecisionPrecedenceForConflict(dec);
    warnings.push(
      `Conflicting primary actions detected for inventory item "${invId}" (${existing.action_item.id} vs ${dec.action_item.id}); suppressed secondary contradictory action.`
    );
    if (candidateRank < existingRank) {
      const idx = result.indexOf(existing);
      if (idx >= 0) result[idx] = dec;
      byInvId.set(invId, dec);
    }
  }

  return result.sort((a, b) => a.action_item.id.localeCompare(b.action_item.id));
}

function buildExpectedOutcome(
  decision: ResolvedActionDecision,
  invItem: NormalizedInventoryItem | null,
  proposedProd: PublicProduct | null
): string {
  const toolName = invItem?.product_name ?? decision.action_item.target_inventory_id ?? 'target tool';
  const proposedName = proposedProd?.name ?? decision.action_item.recommended_product_slug ?? 'cleared alternative';
  const planName = decision.action_item.recommended_plan_name;
  const caps = decision.action_item.affected_capabilities.join(', ') || 'targeted GTM scope';

  switch (decision.decision_rule_id) {
    case 'ACT_KEEP_VERIFIED_TOOL':
      return `Retain ${toolName} to continue covering ${caps} without migration disruption.`;
    case 'ACT_CONFIGURE_ENABLE_CAPABILITY':
      return `Enable verified capability configuration on ${toolName} for ${caps} within current platform footprint.`;
    case 'ACT_CONFIGURE_INTEGRATION_SETUP':
      return `Configure verified non-native connector(s) on ${toolName} without replacing the core subscription.`;
    case 'ACT_CONFIGURE_PLAN_UPGRADE':
      return `Upgrade ${toolName} to "${planName ?? 'eligible tier'}" to unlock verified mandatory integration support at lowest comparable cost.`;
    case 'ACT_CONSOLIDATE_VERIFIED_OVERLAP':
      return `Consolidate redundant tool ${toolName} into ${proposedName} while preserving required capabilities (${caps}).`;
    case 'ACT_REPLACE_WITH_VERIFIED_ALTERNATIVE':
      return `Replace ${toolName} with ${proposedName}${planName ? ` (${planName})` : ''} to resolve verified constraint failure across ${caps}.`;
    case 'ACT_ADD_FOR_SUBSTANTIATED_GAP':
      return `Add ${proposedName}${planName ? ` (${planName})` : ''} to close identified capability gap (${caps}) within cumulative budget limits.`;
    case 'ACT_INVESTIGATE_INVENTORY_CONFLICT':
      return `Resolve conflicting duplicate inventory commercial metadata for ${toolName} before financial or consolidation decisions.`;
    case 'ACT_INVESTIGATE_USER_REPORTED_OR_UNVERIFIED':
      return `Verify real production capabilities, commercial terms, and integrations for ${toolName} before retaining or replacing it.`;
    case 'ACT_INVESTIGATE_PRICING_OR_FX_INCOMPLETE':
      return `Obtain missing currency, interval, commitment, quantity, or FX evidence for ${toolName} to enable budget comparison.`;
    case 'ACT_INVESTIGATE_INTEGRATION_UNCERTAIN_OR_CONTRADICTED':
      return `Confirm or reconcile mandatory integration mechanism, directionality, trigger model, or plan tier for ${toolName}.`;
    case 'ACT_INVESTIGATE_NO_VERIFIED_REPLACEMENT':
      return `Identify and verify a compliant replacement candidate for failing tool ${toolName} (${caps}).`;
    case 'ACT_INVESTIGATE_GAP_INSUFFICIENT_EVIDENCE':
      return `Acquire verified product/pricing evidence or verify incumbent claims for gap (${caps}) before software procurement.`;
    case 'ACT_INVESTIGATE_UNMAPPED_SPEND':
      return `Confirm active operational utilization of ${toolName} and assign requirements or plan retirement prior to renewal.`;
  }
}

function summarizeNodePricing(
  decision: ResolvedActionDecision,
  itemPricing: EvaluatedPricingItem | null,
  proposedPricing: EvaluatedPricingItem | null
): string {
  const active = proposedPricing ?? itemPricing;
  const delta = decision.action_item.estimated_cost_impact;
  if (!active && !delta) {
    return 'Pricing unquantified; no verified recurring spend established (implementation/migration excluded).';
  }
  const commitmentText = active
    ? active.annual_commitment === true
      ? 'annual commitment'
      : active.annual_commitment === false
        ? 'no annual commitment'
        : 'commitment unspecified'
    : null;
  const basePart = active
    ? active.pricing_state === 'free'
      ? `Free ($0 / ${active.original_currency ?? 'USD'}, basis=${active.normalized_billing_basis})`
      : active.pricing_state === 'quantified_comparable' && active.period_recurring_cost !== null
      ? `${active.period_recurring_cost} ${active.original_currency ?? 'unknown'}/${active.normalized_billing_interval} (${active.normalized_billing_basis}, ${commitmentText})`
      : `Non-quantifiable (${active.pricing_state}, ${active.original_currency ?? 'missing currency'}/${active.normalized_billing_interval})`
    : 'Pricing state unavailable';
  const deltaPart =
    delta && delta.comparable && delta.monthly_delta !== null
      ? `; monthly impact: ${delta.monthly_delta > 0 ? `+${delta.monthly_delta}` : delta.monthly_delta} ${delta.currency}/mo`
      : delta
      ? `; delta uncomparable against ${delta.currency}`
      : '';
  return `${basePart}${deltaPart} (recurring software only; migration/implementation excluded).`;
}

function summarizeNodeIntegrations(
  invItem: NormalizedInventoryItem | null,
  report: IntegrationCompatibilityReport | null,
  affectedReqs: readonly ExtendedIntegrationRequirement[]
): string {
  const reqWithInt = affectedReqs.filter((r) => Boolean(r.required_integration));
  if (report && report.entries.length > 0) {
    const summaryEntries = report.entries
      .map(
        (e) =>
          `${e.target_tool_name}:${e.compatibility_item.status}(${e.documented_directionality}/${e.documented_trigger_model})`
      )
      .join(', ');
    return `Outcome=${report.hard_constraint_outcome}; ${summaryEntries}${report.user_reported_claims.length > 0 ? `; unverified user claims=${report.user_reported_claims.length}` : ''}.`;
  }
  if (reqWithInt.length > 0) {
    return `Unverified/unevaluated integration requirement(s): ${reqWithInt.map((r) => `${r.required_integration!.target_tool_name} [${r.id}]`).join(', ')}.`;
  }
  if (invItem && invItem.user_reported_integrations.length > 0) {
    return `Only unverified user-reported integration claims recorded (${invItem.user_reported_integrations.join(', ')}).`;
  }
  return 'No mandatory cross-tool integration dependency triggered for this decision.';
}

function findMatchingInventoryForToolName(
  targetName: string,
  inventory: readonly NormalizedInventoryItem[],
  excludeInvId: string | null
): NormalizedInventoryItem | null {
  const matches = inventory
    .filter((inv) => {
      if (excludeInvId && inv.id === excludeInvId) return false;
      if (isIntegrationToolNameMatch(targetName, inv.product_name)) return true;
      if (inv.product_slug && isIntegrationToolNameMatch(targetName, inv.product_slug)) return true;
      return false;
    })
    .sort((a, b) => a.id.localeCompare(b.id));
  return matches[0] ?? null;
}

function resolveDecisionHighestPriorityRank(
  decision: ResolvedActionDecision,
  reqById: ReadonlyMap<string, ExtendedIntegrationRequirement>
): number {
  let best = 4;
  for (const rid of decision.affected_requirement_ids) {
    const r = reqById.get(rid);
    if (r) {
      const rank = getPriorityRank(r.priority);
      if (rank < best) best = rank;
    }
  }
  return best;
}

function getComparableMonthlySpendOrNull(
  pricing: EvaluatedPricingItem,
  budgetCurrency: string,
  allowAmortization: boolean,
  fxRates: readonly ExplicitFxRate[] = []
): number | null {
  const agg = aggregateRecurringCosts([pricing], {
    target_currency: budgetCurrency,
    target_interval: 'month',
    fx_rates: fxRates,
    allow_annual_to_monthly_amortization: allowAmortization,
  });
  return agg.is_complete && agg.comparable_total !== null ? agg.comparable_total : null;
}

// =============================================================================
// 4. Evidence-Backed Alternative Generator
// =============================================================================

function arePlanTermsSubstantivelyDifferent(a: PublicPricingPlan, b: PublicPricingPlan): boolean {
  if ((a.annual_commitment ?? null) !== (b.annual_commitment ?? null)) return true;
  if ((a.billing_interval ?? '').toLowerCase() !== (b.billing_interval ?? '').toLowerCase()) return true;
  if ((a.billing_basis ?? '').toLowerCase() !== (b.billing_basis ?? '').toLowerCase()) return true;
  if ((a.usage_limits ?? null) !== (b.usage_limits ?? null) && (a.usage_limits || b.usage_limits)) {
    return true;
  }
  return false;
}

function generateEvidenceBackedAlternatives(params: {
  orderedDecisions: readonly ResolvedActionDecision[];
  audit: DeterministicAuditOutput;
  requirements: readonly ExtendedIntegrationRequirement[];
  budget: BudgetConstraints;
  trustedProductsBySlug: ReadonlyMap<string, PublicProduct>;
  inventoryPricingById: ReadonlyMap<string, EvaluatedPricingItem>;
  itemPricingByActionId: ReadonlyMap<string, EvaluatedPricingItem | null>;
  proposedPricingByActionId: ReadonlyMap<string, EvaluatedPricingItem | null>;
  horizonByActionId: ReadonlyMap<string, RoadmapHorizon>;
  fxRates: readonly ExplicitFxRate[];
  quantityContextBySlug?: ReadonlyMap<string, PricingQuantityContext>;
  allowAnnualAmortization: boolean;
  catalogProvider: StackCatalogProvider;
}): {
  alternatives: RoadmapAlternativeOption[];
  exclusionNotesByActionId: Map<string, string[]>;
} {
  const {
    orderedDecisions,
    audit,
    requirements,
    budget,
    trustedProductsBySlug,
    inventoryPricingById,
    itemPricingByActionId,
    proposedPricingByActionId,
    horizonByActionId,
    fxRates,
    quantityContextBySlug,
    allowAnnualAmortization,
    catalogProvider,
  } = params;

  const budgetCurrency = normalizeCurrencyCode(budget.currency) ?? 'USD';
  const maxAllowed = budget.max_recurring_budget * getBudgetMultiplier(budget.budget_flexibility);
  const reqById = new Map(requirements.map((r) => [r.id, r]));
  const reqIdByCap = new Map<string, CapabilityId>();
  for (const r of requirements) {
    if (r.capability_id && !reqIdByCap.has(r.capability)) {
      reqIdByCap.set(r.capability, r.capability_id);
    }
  }
  const invById = new Map(audit.normalized_inventory.map((i) => [i.id, i]));
  const evalBySlug = new Map(
    audit.candidate_evaluations.map((c) => [c.candidate_product_slug.toLowerCase(), c])
  );
  const scoreBySlug = new Map(
    audit.ranked_candidates.map((s) => [s.candidate_product_slug.toLowerCase(), s])
  );

  // Build non-eliminated incumbent slugs set for 'add' exclusions
  const consolidatedInvIds = new Set(
    orderedDecisions
      .filter((d) => d.action_item.action === 'consolidate' && d.action_item.target_inventory_id)
      .map((d) => d.action_item.target_inventory_id!)
  );
  const retainedSlugs = new Set<string>();
  for (const inv of audit.normalized_inventory) {
    if (!consolidatedInvIds.has(inv.id) && inv.product_slug) {
      retainedSlugs.add(inv.product_slug.toLowerCase());
    }
  }
  const addedSlugs = new Set(
    orderedDecisions
      .filter((d) => d.action_item.action === 'add' && d.action_item.recommended_product_slug)
      .map((d) => d.action_item.recommended_product_slug!.toLowerCase())
  );

  const alternatives: RoadmapAlternativeOption[] = [];
  const exclusionNotesByActionId = new Map<string, string[]>();
  const addExclusionNote = (actionId: string, note: string) => {
    const existing = exclusionNotesByActionId.get(actionId) ?? [];
    if (!existing.includes(note)) {
      existing.push(note);
      exclusionNotesByActionId.set(actionId, existing);
    }
  };
  const sortedScoring = [...audit.ranked_candidates].sort(compareSuitabilityResults);

  for (const dec of orderedDecisions) {
    const act = dec.action_item;
    const assignedHorizon = horizonByActionId.get(act.id) ?? act.priority;
    const invItem = act.target_inventory_id ? invById.get(act.target_inventory_id) ?? null : null;
    const currentItemPricing = itemPricingByActionId.get(act.id) ?? null;
    const selectedProposedPricing = proposedPricingByActionId.get(act.id) ?? null;

    const affectedReqs = dec.affected_requirement_ids
      .map((id) => reqById.get(id))
      .filter((r): r is ExtendedIntegrationRequirement => Boolean(r));
    const targetIntReqs =
      dec.decision_rule_id === 'ACT_CONFIGURE_PLAN_UPGRADE'
        ? requirements.filter((r) => Boolean(r.required_integration) && r.priority === 'mandatory')
        : affectedReqs.filter((r) => Boolean(r.required_integration));
    const requiredCaps =
      act.affected_capabilities.length > 0
        ? act.affected_capabilities
        : affectedReqs.map((r) => r.capability);

    const supportsCandidateOrTierAlternatives =
      act.action === 'add' ||
      act.action === 'replace' ||
      dec.decision_rule_id === 'ACT_CONFIGURE_PLAN_UPGRADE';

    if (supportsCandidateOrTierAlternatives) {
      const baseline = computeCumulativeBaselineExcludingDecision({
        target_decision: dec,
        all_decisions: orderedDecisions,
        item_pricing_by_action_id: itemPricingByActionId,
        proposed_pricing_by_action_id: proposedPricingByActionId,
        budget_currency: budgetCurrency,
        fx_rates: fxRates,
        allow_annual_to_monthly_amortization: allowAnnualAmortization,
      });

      if (!baseline.comparable || baseline.baseline_monthly_spend === null) {
        addExclusionNote(
          act.id,
          `Suppressed candidate and plan-tier alternatives for "${act.id}": cumulative stack budget eligibility cannot be established (${baseline.incomparable_reason}).`
        );
        continue;
      }

      const baselineMonthly = baseline.baseline_monthly_spend;

      // ---------------------------------------------------------------------
      // 1. Candidate product runner-ups for 'add' and 'replace'
      // ---------------------------------------------------------------------
      if ((act.action === 'add' || act.action === 'replace') && act.recommended_product_slug) {
        const winnerSlugLower = act.recommended_product_slug.toLowerCase();
        const winnerProd = trustedProductsBySlug.get(winnerSlugLower) ?? null;
        const winnerScore = scoreBySlug.get(winnerSlugLower) ?? null;
        const winnerIndia = winnerProd ? catalogProvider.getPublishedIndiaSuitability(winnerProd.slug) : null;

        for (const candScore of sortedScoring) {
          const candSlugLower = candScore.candidate_product_slug.toLowerCase();
          if (candSlugLower === winnerSlugLower) continue;
          if (act.action === 'replace' && invItem?.product_slug?.toLowerCase() === candSlugLower) continue;
          if (act.action === 'add' && (retainedSlugs.has(candSlugLower) || addedSlugs.has(candSlugLower))) {
            continue;
          }

          const candProd = trustedProductsBySlug.get(candSlugLower);
          const candEval = evalBySlug.get(candSlugLower);
          if (!candProd || !candEval) continue;
          if (candEval.hard_constraints.has_failure || candScore.status !== 'evaluated') continue;

          const candEvidence = getPublishedCapabilityEvidenceBySlug(candProd.slug);
          if (!candEvidence || candEvidence.claims.length === 0) continue;

          const requiredCapabilityIds = requiredCaps
            .map((cap) => reqIdByCap.get(cap))
            .filter((id): id is CapabilityId => Boolean(id));
          const requireVerifiedAlt = act.action === 'replace';
          if (
            requiredCapabilityIds.length === 0 ||
            !requiredCapabilityIds.every((capId) =>
              productSupports(
                candProd.slug,
                capId,
                [{ capability: capId, capability_id: capId }],
                { requireVerified: requireVerifiedAlt }
              )
            )
          ) {
            continue;
          }

          const candPlans = catalogProvider.getPublishedPricingPlans(candProd.slug);
          if (candPlans.length === 0) continue;
          if (candPlans.length === 1 && candEval.hard_constraints.overall_outcome !== 'pass') continue;

          const qtyCtx =
            quantityContextBySlug?.get(candProd.slug) ??
            quantityContextBySlug?.get(candSlugLower) ??
            null;
          const planEval = evaluateAllPlansForProduct({
            product: candProd,
            plans: candPlans,
            targetReqs: targetIntReqs,
            publishedInts: catalogProvider.getPublishedIntegrations(candProd.slug),
            budget,
            fxRates,
            qtyCtx,
            allowAnnualAmortization,
            baseMonthlyRetainedSpend: baselineMonthly,
            baseSpendComparable: true,
          });

          if (planEval.comparablePassing.length === 0) {
            const cumRej = planEval.rejectedPlans.find(
              (r) => r.rejection_category === 'cumulative_budget_exceeded'
            );
            if (cumRej) {
              addExclusionNote(
                act.id,
                `Excluded alternative candidate "${candProd.name}" (${cumRej.plan.plan_name}): ${cumRej.reason}`
              );
            }
            continue;
          }
          const bestCandPlan: EvaluatedPlanCandidate = planEval.comparablePassing[0]!;

          const delta = calculateCostImpactDelta(
            act.action === 'replace' && currentItemPricing ? [currentItemPricing] : [],
            [bestCandPlan.pricing],
            budgetCurrency,
            { fx_rates: fxRates, allow_annual_to_monthly_amortization: allowAnnualAmortization }
          );

          const candIndia = catalogProvider.getPublishedIndiaSuitability(candProd.slug);
          const tradeOffs: string[] = [];
          const preferableWhen: string[] = [];

          if (winnerScore?.weighted_total !== null && winnerScore?.weighted_total !== undefined && candScore.weighted_total !== null) {
            tradeOffs.push(
              `Lower weighted suitability score (${candScore.weighted_total} vs primary ${winnerScore.weighted_total}).`
            );
          }

          const winnerMonthly =
            selectedProposedPricing &&
            getComparableMonthlySpendOrNull(
              selectedProposedPricing,
              budgetCurrency,
              allowAnnualAmortization,
              fxRates
            );
          if (winnerMonthly !== null && bestCandPlan.comparableMonthlyAmount !== null) {
            const diff = Math.round((bestCandPlan.comparableMonthlyAmount - winnerMonthly) * 100) / 100;
            if (diff < 0) {
              tradeOffs.push(
                `Saves ${Math.abs(diff)} ${budgetCurrency}/mo in recurring software spend versus primary recommendation.`
              );
              preferableWhen.push(
                `Cost sensitivity outweighs the suitability score margin (${Math.abs(diff)} ${budgetCurrency}/mo recurring savings).`
              );
            } else if (diff > 0) {
              tradeOffs.push(
                `Costs ${diff} ${budgetCurrency}/mo more in recurring software spend than primary recommendation.`
              );
            } else {
              tradeOffs.push(`Matches primary recurring monthly software cost (${bestCandPlan.comparableMonthlyAmount} ${budgetCurrency}/mo).`);
            }
          }

          if (
            candIndia?.inr_billing_status === 'confirmed' &&
            winnerIndia?.inr_billing_status !== 'confirmed'
          ) {
            tradeOffs.push('Confirmed INR domestic billing while primary lacks confirmed INR billing.');
            preferableWhen.push('Domestic INR payment / local contracting is operationally preferred.');
          }
          if (
            candIndia?.gst_invoice_status === 'confirmed' &&
            winnerIndia?.gst_invoice_status !== 'confirmed'
          ) {
            preferableWhen.push('GST tax invoice confirmation is prioritized for finance workflows.');
          }

          if (preferableWhen.length === 0) {
            preferableWhen.push(
              `Procurement, vendor evaluation, or existing team familiarity favors ${candProd.name} (${bestCandPlan.plan.plan_name}) over ${winnerProd?.name ?? act.recommended_product_slug}.`
            );
          }

          const proposedAction = OptimizationActionItemSchema.parse({
            id: `alt-${act.id}-${candProd.slug}`,
            action: act.action,
            priority: assignedHorizon,
            target_inventory_id: act.target_inventory_id ?? null,
            recommended_product_slug: candProd.slug,
            recommended_plan_name: bestCandPlan.plan.plan_name,
            rationale: `Alternative candidate ${candProd.name} (${bestCandPlan.plan.plan_name}): passes hard constraints and cumulative budget ceiling with evaluated suitability (${candScore.weighted_total ?? 'n/a'}).`,
            affected_capabilities: act.affected_capabilities,
            estimated_cost_impact: delta,
            risks_and_dependencies: dedupeSorted([
              ...act.risks_and_dependencies,
              ...bestCandPlan.pricing.notes,
            ]),
          });

          alternatives.push(
            RoadmapAlternativeOptionSchema.parse({
              id: `alt-${act.id}-cand-${candProd.slug}`,
              replaces_or_modifies_action_id: act.id,
              alternative_kind: 'candidate_product',
              proposed_action: proposedAction,
              viability: `Layer 4 cleared product "${candProd.name}" (plan "${bestCandPlan.plan.plan_name}") passed hard constraints, cumulative stack budget (${formatCurrencyAmountText(baselineMonthly + (bestCandPlan.comparableMonthlyAmount ?? 0))} <= ${formatCurrencyAmountText(maxAllowed)} ${budgetCurrency}), and achieved evaluated suitability rank (${candScore.weighted_total ?? 'n/a'}).`,
              trade_offs: tradeOffs,
              cost_implication:
                delta.comparable && delta.monthly_delta !== null
                  ? `Net recurring delta ${delta.monthly_delta > 0 ? `+${delta.monthly_delta}` : delta.monthly_delta} ${delta.currency}/month (non-recurring migration/implementation excluded).`
                  : `Recurring spend delta in ${delta.currency} is uncomparable; original plan currency/interval preserved.`,
              integration_implication: `Hard constraint outcome=${bestCandPlan.integrationReport.hard_constraint_outcome}; verified_exact=${bestCandPlan.integrationReport.verified_exact_count}, verified_partial=${bestCandPlan.integrationReport.verified_partial_count}.`,
              evidence: dedupeSorted([
                `catalogue:published:${candProd.slug}`,
                `plan:${bestCandPlan.plan.plan_name}`,
                `scoring:${candScore.scoring_config_version}`,
                `pricing:${bestCandPlan.pricing.pricing_state}`,
              ]),
              preferable_when: preferableWhen,
            })
          );
        }
      }

      // ---------------------------------------------------------------------
      // 2. Plan tier alternatives for same product when multiple eligible tiers exist with distinct terms
      // ---------------------------------------------------------------------
      const planProductSlug =
        act.recommended_product_slug ??
        (dec.decision_rule_id === 'ACT_CONFIGURE_PLAN_UPGRADE' ? invItem?.product_slug ?? null : null);

      if (planProductSlug) {
        const prod = trustedProductsBySlug.get(planProductSlug.toLowerCase());
        if (prod) {
          const plans = catalogProvider.getPublishedPricingPlans(prod.slug);
          if (plans.length > 1) {
            const qtyCtx =
              quantityContextBySlug?.get(prod.slug) ??
              quantityContextBySlug?.get(prod.slug.toLowerCase()) ??
              null;
            const allPlanEval = evaluateAllPlansForProduct({
              product: prod,
              plans,
              targetReqs: targetIntReqs,
              publishedInts: catalogProvider.getPublishedIntegrations(prod.slug),
              budget,
              fxRates,
              qtyCtx,
              allowAnnualAmortization,
              excludePlanName:
                dec.decision_rule_id === 'ACT_CONFIGURE_PLAN_UPGRADE'
                  ? invItem?.current_plan ?? null
                  : null,
              baseMonthlyRetainedSpend: baselineMonthly,
              baseSpendComparable: true,
            });

            for (const cumRej of allPlanEval.rejectedPlans) {
              if (cumRej.rejection_category === 'cumulative_budget_exceeded') {
                addExclusionNote(
                  act.id,
                  `Excluded alternative plan tier "${cumRej.plan.plan_name}" on ${prod.name}: ${cumRej.reason}`
                );
              }
            }

            const winnerPlan = allPlanEval.comparablePassing[0] ?? null;
            if (winnerPlan && allPlanEval.comparablePassing.length > 1) {
              for (const tierOption of allPlanEval.comparablePassing.slice(1)) {
                if (!arePlanTermsSubstantivelyDifferent(winnerPlan.plan, tierOption.plan)) {
                  continue;
                }
                const delta = calculateCostImpactDelta(
                  (act.action === 'replace' || dec.decision_rule_id === 'ACT_CONFIGURE_PLAN_UPGRADE') &&
                    currentItemPricing
                    ? [currentItemPricing]
                    : [],
                  [tierOption.pricing],
                  budgetCurrency,
                  { fx_rates: fxRates, allow_annual_to_monthly_amortization: allowAnnualAmortization }
                );

                const tradeOffs: string[] = [];
                const preferableWhen: string[] = [];
                const priceDiff =
                  Math.round(
                    ((tierOption.comparableMonthlyAmount ?? 0) -
                      (winnerPlan.comparableMonthlyAmount ?? 0)) *
                      100
                  ) / 100;
                if (priceDiff > 0) {
                  tradeOffs.push(
                    `Higher recurring cost (+${priceDiff} ${budgetCurrency}/mo) than selected lowest-cost plan "${winnerPlan.plan.plan_name}".`
                  );
                }
                if (winnerPlan.plan.annual_commitment && !tierOption.plan.annual_commitment) {
                  tradeOffs.push('Eliminates annual lock-in commitment.');
                  preferableWhen.push('Contractual monthly cancellation flexibility is required despite higher rate.');
                }
                if (tierOption.plan.usage_limits && tierOption.plan.usage_limits !== winnerPlan.plan.usage_limits) {
                  tradeOffs.push(`Different documented usage allowance: "${tierOption.plan.usage_limits}".`);
                  preferableWhen.push(`Higher usage headroom (${tierOption.plan.usage_limits}) is required before next review cycle.`);
                }
                if (preferableWhen.length === 0) {
                  preferableWhen.push(
                    `Billing basis ("${tierOption.pricing.normalized_billing_basis}") or interval ("${tierOption.pricing.normalized_billing_interval}") matches procurement preferences.`
                  );
                }

                const proposedAction = OptimizationActionItemSchema.parse({
                  id: `alt-${act.id}-plan-${tierOption.plan.plan_name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
                  action: act.action,
                  priority: assignedHorizon,
                  target_inventory_id: act.target_inventory_id ?? null,
                  recommended_product_slug: prod.slug,
                  recommended_plan_name: tierOption.plan.plan_name,
                  rationale: `Alternative eligible plan "${tierOption.plan.plan_name}" on ${prod.name}: satisfies integration, commitment, single, and cumulative stack budget constraints with differing commercial terms.`,
                  affected_capabilities: act.affected_capabilities,
                  estimated_cost_impact: delta,
                  risks_and_dependencies: dedupeSorted(tierOption.pricing.notes),
                });

                alternatives.push(
                  RoadmapAlternativeOptionSchema.parse({
                    id: `alt-${act.id}-tier-${tierOption.plan.plan_name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
                    replaces_or_modifies_action_id: act.id,
                    alternative_kind: 'plan_tier',
                    proposed_action: proposedAction,
                    viability: `Plan "${tierOption.plan.plan_name}" on ${prod.name} passes integration, commitment, and cumulative budget checks (${formatCurrencyAmountText(baselineMonthly + (tierOption.comparableMonthlyAmount ?? 0))} <= ${formatCurrencyAmountText(maxAllowed)} ${budgetCurrency}).`,
                    trade_offs: tradeOffs,
                    cost_implication:
                      delta.comparable && delta.monthly_delta !== null
                        ? `Monthly cost impact: ${delta.monthly_delta > 0 ? `+${delta.monthly_delta}` : delta.monthly_delta} ${delta.currency}/month.`
                        : `Pricing (${tierOption.pricing.pricing_state}) has incomparable currency/interval against ${delta.currency}.`,
                    integration_implication: `Integration outcome under "${tierOption.plan.plan_name}": ${tierOption.integrationReport.hard_constraint_outcome}.`,
                    evidence: dedupeSorted([
                      `catalogue:published:${prod.slug}`,
                      `plan:${tierOption.plan.plan_name}`,
                      `pricing:${tierOption.pricing.pricing_state}`,
                    ]),
                    preferable_when: preferableWhen,
                  })
                );
              }
            }
          }
        }
      }
    }

    // -----------------------------------------------------------------------
    // 3. Consolidation direction reversal (strict capability + cumulative constraint verified only)
    // -----------------------------------------------------------------------
    if (dec.decision_rule_id === 'ACT_CONSOLIDATE_VERIFIED_OVERLAP' && invItem?.product_slug) {
      const survivorRef = dec.evidence_references.find((r) => r.startsWith('survivor:'));
      const survivorId = survivorRef ? survivorRef.slice('survivor:'.length) : null;
      const survivorItem = survivorId ? invById.get(survivorId) ?? null : null;
      const redundantProd = trustedProductsBySlug.get(invItem.product_slug.toLowerCase()) ?? null;

      if (survivorItem?.product_slug && redundantProd && (invItem.conflicts?.length ?? 0) === 0) {
        const survivorReqs = audit.capability_coverage.filter(
          (c) =>
            c.covering_inventory_ids.includes(survivorItem.id) &&
            (c.priority === 'mandatory' || c.priority === 'important')
        );
        const redundantPreservesAll = survivorReqs.every((cov) => {
          if (cov.status !== 'covered') return false;
          if (!cov.capability_id) return false;
          return productSupports(redundantProd.slug, cov.capability, [cov], {
            requireVerified: true,
          });
        });

        const redundantPricing = inventoryPricingById.get(invItem.id) ?? null;
        const redundantBudgetCheck = redundantPricing
          ? isWithinSingleBudgetCeiling(
              redundantPricing,
              budget,
              fxRates,
              allowAnnualAmortization
            )
          : null;

        const survivorPricing = inventoryPricingById.get(survivorItem.id) ?? null;
        const redundantPlans = catalogProvider.getPublishedPricingPlans(redundantProd.slug);
        const redundantCurrentPlanObj = invItem.current_plan
          ? redundantPlans.find(
              (p) => p.plan_name.toLowerCase() === invItem.current_plan!.toLowerCase()
            ) ?? null
          : redundantPlans.length === 1
          ? redundantPlans[0]!
          : null;
        const redundantInts = evaluateIntegrationCompatibility({
          source_tool_name: redundantProd.name,
          source_product_slug: redundantProd.slug,
          requirements: targetIntReqs,
          published_integrations: catalogProvider.getPublishedIntegrations(redundantProd.slug),
          candidate_plan: redundantCurrentPlanObj,
          inventory_item: invItem,
        });

        const pairBaseline = computeCumulativeBaselineExcludingDecision({
          target_decision: dec,
          all_decisions: orderedDecisions,
          item_pricing_by_action_id: itemPricingByActionId,
          proposed_pricing_by_action_id: proposedPricingByActionId,
          budget_currency: budgetCurrency,
          fx_rates: fxRates,
          allow_annual_to_monthly_amortization: allowAnnualAmortization,
          also_exclude_inventory_id: survivorItem.id,
        });

        const redMonthly = redundantPricing
          ? getComparableMonthlySpendOrNull(
              redundantPricing,
              budgetCurrency,
              allowAnnualAmortization,
              fxRates
            )
          : null;

        if (!pairBaseline.comparable || pairBaseline.baseline_monthly_spend === null) {
          addExclusionNote(
            act.id,
            `Excluded reverse consolidation alternative retaining ${invItem.product_name}: cumulative stack budget eligibility cannot be established (${pairBaseline.incomparable_reason}).`
          );
        } else if (redMonthly === null) {
          addExclusionNote(
            act.id,
            `Excluded reverse consolidation alternative retaining ${invItem.product_name}: retained tool recurring cost is incomplete or incomparable against ${budgetCurrency} budget.`
          );
        } else if (pairBaseline.baseline_monthly_spend + redMonthly > maxAllowed) {
          addExclusionNote(
            act.id,
            `Excluded reverse consolidation alternative retaining ${invItem.product_name}: remaining stack spend (${formatCurrencyAmountText(pairBaseline.baseline_monthly_spend)} ${budgetCurrency}) plus ${invItem.product_name} (${formatCurrencyAmountText(redMonthly)} ${budgetCurrency}) exceeds cumulative budget ceiling (${formatCurrencyAmountText(maxAllowed)} ${budgetCurrency}).`
          );
        } else if (
          redundantPreservesAll &&
          (!redundantBudgetCheck || redundantBudgetCheck.outcome !== 'fail') &&
          !redundantInts.has_contradictions &&
          !redundantInts.has_hard_incompatibility &&
          redundantInts.hard_constraint_outcome !== 'fail'
        ) {
          const reverseDelta = calculateCostImpactDelta(
            survivorPricing ? [survivorPricing] : [],
            [],
            budgetCurrency,
            { fx_rates: fxRates, allow_annual_to_monthly_amortization: allowAnnualAmortization }
          );

          const tradeOffs: string[] = [
            `Retains ${invItem.product_name} and consolidates ${survivorItem.product_name} instead of the default survivor direction.`,
          ];
          const preferableWhen: string[] = [
            `Team workflows or custom configurations are more deeply embedded in ${invItem.product_name}.`,
          ];

          const survMonthly = survivorPricing
            ? getComparableMonthlySpendOrNull(
                survivorPricing,
                budgetCurrency,
                allowAnnualAmortization,
                fxRates
              )
            : null;

          if (survMonthly !== null && redMonthly < survMonthly) {
            const extraSavings = Math.round((survMonthly - redMonthly) * 100) / 100;
            tradeOffs.push(
              `Keeping ${invItem.product_name} lowers retained spend by an additional ${extraSavings} ${budgetCurrency}/mo.`
            );
            preferableWhen.push(
              `Maximizing recurring savings (${extraSavings} ${budgetCurrency}/mo lower ongoing cost) outweighs switching to ${survivorItem.product_name}.`
            );
          }

          const proposedAction = OptimizationActionItemSchema.parse({
            id: `alt-${act.id}-reverse-${survivorItem.id}`,
            action: 'consolidate',
            priority: assignedHorizon,
            target_inventory_id: survivorItem.id,
            recommended_product_slug: invItem.product_slug,
            recommended_plan_name: invItem.current_plan ?? null,
            rationale: `Reverse consolidation direction: retain cleared ${invItem.product_name} and consolidate ${survivorItem.product_name} into it; preserves required capabilities within cumulative budget.`,
            affected_capabilities: act.affected_capabilities,
            estimated_cost_impact: reverseDelta,
            risks_and_dependencies: dedupeSorted([
              `Consolidating ${survivorItem.product_name} into ${invItem.product_name} requires data migration verification; migration effort excluded from v1 recurring total.`,
            ]),
          });

          alternatives.push(
            RoadmapAlternativeOptionSchema.parse({
              id: `alt-${act.id}-dir-${survivorItem.id}`,
              replaces_or_modifies_action_id: act.id,
              alternative_kind: 'consolidation_direction',
              proposed_action: proposedAction,
              viability: `Layer 4 cleared ${invItem.product_name} also preserves all mandatory/important capabilities (${survivorReqs.map((r) => r.capability).join(', ') || 'mapped scope'}) within cumulative stack budget (${formatCurrencyAmountText(pairBaseline.baseline_monthly_spend + redMonthly)} <= ${formatCurrencyAmountText(maxAllowed)} ${budgetCurrency}).`,
              trade_offs: tradeOffs,
              cost_implication:
                reverseDelta.comparable && reverseDelta.monthly_delta !== null
                  ? `Consolidating ${survivorItem.product_name} changes recurring spend by ${reverseDelta.monthly_delta} ${reverseDelta.currency}/month (migration excluded).`
                  : `Cost difference is uncomparable against ${reverseDelta.currency} budget.`,
              integration_implication: `Retained tool integration outcome=${redundantInts.hard_constraint_outcome}.`,
              evidence: dedupeSorted([
                `catalogue:published:${invItem.product_slug}`,
                `inventory:${survivorItem.id}`,
                ...dec.evidence_references.filter((r) => r.startsWith('overlap:')),
              ]),
              preferable_when: preferableWhen,
            })
          );
        }
      }
    }
  }

  return {
    alternatives: alternatives.sort((a, b) => a.id.localeCompare(b.id)),
    exclusionNotesByActionId,
  };
}

/**
 * Verifies whether an integration target marked for consolidation has a resolved,
 * Layer 4 cleared surviving endpoint whose integration compatibility and transition
 * sequence are established by evidence on the dependent action's effective product/plan.
 */
function verifyConsolidatedSurvivingEndpoint(params: {
  decision: ResolvedActionDecision;
  invItem: NormalizedInventoryItem | null;
  req: ExtendedIntegrationRequirement;
  consolidationDecision: ResolvedActionDecision;
  decisionByInvId: ReadonlyMap<string, ResolvedActionDecision>;
  invById: ReadonlyMap<string, NormalizedInventoryItem>;
  trustedProductsBySlug: ReadonlyMap<string, PublicProduct>;
  catalogProvider: StackCatalogProvider;
}):
  | { resolved: true; survivorId: string; survivorName: string }
  | { resolved: false; reason: string } {
  const {
    decision,
    invItem,
    req,
    consolidationDecision,
    decisionByInvId,
    invById,
    trustedProductsBySlug,
    catalogProvider,
  } = params;
  const act = decision.action_item;

  const survivorRef = consolidationDecision.evidence_references.find((r) =>
    r.startsWith('survivor:')
  );
  const survivorId = survivorRef ? survivorRef.slice('survivor:'.length) : null;
  const survivorItem = survivorId ? invById.get(survivorId) ?? null : null;

  if (
    !survivorItem ||
    survivorItem.source !== 'published_catalogue' ||
    !survivorItem.product_slug ||
    (survivorItem.conflicts?.length ?? 0) > 0
  ) {
    return {
      resolved: false,
      reason: `Consolidation "${consolidationDecision.action_item.id}" does not establish a Layer 4 cleared surviving endpoint without inventory conflicts.`,
    };
  }

  const survivorProd = trustedProductsBySlug.get(survivorItem.product_slug.toLowerCase()) ?? null;
  const survivorDec = decisionByInvId.get(survivorItem.id);
  if (
    !survivorProd ||
    !survivorDec ||
    survivorDec.action_item.action === 'investigate' ||
    survivorDec.action_item.action === 'replace'
  ) {
    return {
      resolved: false,
      reason: `Surviving consolidation endpoint "${survivorItem.product_name}" is under investigation, pending replacement, or lacks Layer 4 clearance.`,
    };
  }

  const sourceSlug =
    act.recommended_product_slug ??
    (invItem?.source === 'published_catalogue' ? invItem.product_slug : null);
  const sourceProd = sourceSlug ? trustedProductsBySlug.get(sourceSlug.toLowerCase()) ?? null : null;
  if (!sourceProd) {
    return {
      resolved: false,
      reason: `Action "${act.id}" lacks a Layer 4 cleared product record to verify integration compatibility with surviving endpoint "${survivorItem.product_name}".`,
    };
  }

  const sourcePlans = catalogProvider.getPublishedPricingPlans(sourceProd.slug);
  const effectivePlanName = act.recommended_plan_name ?? invItem?.current_plan ?? null;
  const sourcePlan = effectivePlanName
    ? sourcePlans.find((p) => p.plan_name.toLowerCase() === effectivePlanName.toLowerCase()) ??
      (sourcePlans.length === 1 ? sourcePlans[0]! : null)
    : sourcePlans.length === 1
    ? sourcePlans[0]!
    : null;

  const compatWithSurvivor = evaluateIntegrationCompatibility({
    source_tool_name: sourceProd.name,
    source_product_slug: sourceProd.slug,
    requirements: [
      {
        ...req,
        required_integration: {
          ...req.required_integration!,
          target_tool_name: survivorItem.product_name,
        },
      },
    ],
    published_integrations: catalogProvider.getPublishedIntegrations(sourceProd.slug),
    candidate_plan: sourcePlan,
  });

  if (
    compatWithSurvivor.hard_constraint_outcome !== 'pass' ||
    compatWithSurvivor.has_contradictions ||
    compatWithSurvivor.has_hard_incompatibility ||
    compatWithSurvivor.has_unverified_requirements
  ) {
    return {
      resolved: false,
      reason: `Verified compatible integration between "${sourceProd.name}" and surviving endpoint "${survivorItem.product_name}" is not established (outcome=${compatWithSurvivor.hard_constraint_outcome}).`,
    };
  }

  return {
    resolved: true,
    survivorId: survivorItem.id,
    survivorName: survivorItem.product_name,
  };
}

/**
 * Deterministic Tarjan Strongly Connected Components (SCC) discovery so downstream
 * nodes waiting on a cycle are never misclassified as direct cycle participants.
 */
function findStronglyConnectedComponents(
  nodeIds: readonly string[],
  adj: ReadonlyMap<string, ReadonlySet<string>>
): string[][] {
  let index = 0;
  const indices = new Map<string, number>();
  const lowlink = new Map<string, number>();
  const onStack = new Set<string>();
  const stack: string[] = [];
  const sccs: string[][] = [];

  const strongConnect = (v: string) => {
    indices.set(v, index);
    lowlink.set(v, index);
    index++;
    stack.push(v);
    onStack.add(v);

    const neighbors = Array.from(adj.get(v) ?? []).sort();
    for (const w of neighbors) {
      if (!indices.has(w)) {
        strongConnect(w);
        lowlink.set(v, Math.min(lowlink.get(v)!, lowlink.get(w)!));
      } else if (onStack.has(w)) {
        lowlink.set(v, Math.min(lowlink.get(v)!, indices.get(w)!));
      }
    }

    if (lowlink.get(v) === indices.get(v)) {
      const scc: string[] = [];
      let w: string;
      do {
        w = stack.pop()!;
        onStack.delete(w);
        scc.push(w);
      } while (w !== v);
      sccs.push(scc);
    }
  };

  for (const id of [...nodeIds].sort()) {
    if (!indices.has(id)) {
      strongConnect(id);
    }
  }

  return sccs;
}

// =============================================================================
// 5. Primary Public Roadmap Generator
// =============================================================================

/**
 * Generates a single dependency-aware, deterministic Optimization Roadmap
 * (Immediate, Near-Term, Long-Term) with evidence-grounded explanations,
 * strict verification blockers, and constrained alternatives.
 */
export function generateOptimizationRoadmap(
  input: RoadmapGeneratorInput
): StackOptimizationRoadmapResult {
  const {
    audit,
    action_resolution,
    requirements,
    budget,
    fx_rates = [],
    quantity_context_by_slug,
    inventory_pricing_by_id,
    integration_compatibility_by_inventory_id,
    allow_annual_to_monthly_amortization = false,
    explicit_dependencies = [],
    catalog_mode,
  } = input;

  const budgetCurrency = normalizeCurrencyCode(budget.currency) ?? 'USD';
  const maxAllowed = budget.max_recurring_budget * getBudgetMultiplier(budget.budget_flexibility);
  const dependencyWarnings: string[] = [];

  const catalogProvider = resolveStackCatalogProvider(catalog_mode);
  const trustedProducts = catalogProvider.getPublishedProducts();
  const trustedProductsBySlug = new Map(trustedProducts.map((p) => [p.slug.toLowerCase(), p]));
  const invById = new Map(audit.normalized_inventory.map((i) => [i.id, i]));
  const reqById = new Map(requirements.map((r) => [r.id, r]));

  // 1. Deduplicate and guard against contradictory actions on same inventory item
  const uniqueDecisions = deduplicateDecisions(action_resolution.decisions, dependencyWarnings);
  const decisionById = new Map(uniqueDecisions.map((d) => [d.action_item.id, d]));

  // 2. Evaluate item and proposed pricing + integration reports consistently
  const inventoryPricingById = new Map<string, EvaluatedPricingItem>();
  for (const inv of audit.normalized_inventory) {
    const p =
      inventory_pricing_by_id?.get(inv.id) ??
      evaluateInventoryItemPricing(inv, {
        target_currency: budgetCurrency,
        fx_rates,
        allow_annual_to_monthly_amortization,
      });
    inventoryPricingById.set(inv.id, p);
  }

  const itemPricingByActionId = new Map<string, EvaluatedPricingItem | null>();
  const proposedPricingByActionId = new Map<string, EvaluatedPricingItem | null>();
  const itemIntByActionId = new Map<string, IntegrationCompatibilityReport | null>();
  const proposedIntByActionId = new Map<string, IntegrationCompatibilityReport | null>();

  for (const dec of uniqueDecisions) {
    const act = dec.action_item;
    const invItem = act.target_inventory_id ? invById.get(act.target_inventory_id) ?? null : null;
    const itemP = invItem ? inventoryPricingById.get(invItem.id) ?? null : null;
    itemPricingByActionId.set(act.id, itemP);

    if (invItem) {
      let itemInt = integration_compatibility_by_inventory_id?.get(invItem.id) ?? null;
      if (!itemInt) {
        const isCleared = Boolean(
          invItem.source === 'published_catalogue' &&
            invItem.product_slug &&
            trustedProductsBySlug.has(invItem.product_slug.toLowerCase())
        );
        const pubInts =
          isCleared && invItem.product_slug ? catalogProvider.getPublishedIntegrations(invItem.product_slug) : [];
        const pubPlans =
          isCleared && invItem.product_slug ? catalogProvider.getPublishedPricingPlans(invItem.product_slug) : [];
        const currPlan = invItem.current_plan
          ? pubPlans.find(
              (p) => p.plan_name.toLowerCase() === invItem.current_plan!.toLowerCase()
            ) ?? (pubPlans.length === 1 ? pubPlans[0]! : null)
          : pubPlans.length === 1
          ? pubPlans[0]!
          : null;
        itemInt = evaluateIntegrationCompatibility({
          source_tool_name: invItem.product_name,
          source_product_slug: invItem.product_slug,
          requirements: requirements.filter((r) => Boolean(r.required_integration)),
          published_integrations: pubInts,
          candidate_plan: currPlan,
          user_reported_integrations: invItem.user_reported_integrations,
          inventory_item: invItem,
        });
      }
      itemIntByActionId.set(act.id, itemInt);
    } else {
      itemIntByActionId.set(act.id, null);
    }

    let propP: EvaluatedPricingItem | null = null;
    let propInt: IntegrationCompatibilityReport | null = null;
    if (
      act.recommended_product_slug &&
      (act.action === 'add' ||
        act.action === 'replace' ||
        dec.decision_rule_id === 'ACT_CONFIGURE_PLAN_UPGRADE')
    ) {
      const prod = trustedProductsBySlug.get(act.recommended_product_slug.toLowerCase()) ?? null;
      if (prod) {
        const plans = catalogProvider.getPublishedPricingPlans(prod.slug);
        const plan = act.recommended_plan_name
          ? plans.find(
              (p) => p.plan_name.toLowerCase() === act.recommended_plan_name!.toLowerCase()
            ) ?? null
          : plans.length === 1
          ? plans[0]!
          : null;
        if (plan) {
          const qtyCtx =
            quantity_context_by_slug?.get(prod.slug) ??
            quantity_context_by_slug?.get(prod.slug.toLowerCase()) ??
            null;
          propP = evaluatePublishedPlanPricing(plan, prod.name, qtyCtx, {
            target_currency: budgetCurrency,
            fx_rates,
            allow_annual_to_monthly_amortization,
          });
        }
        const intReqs =
          dec.decision_rule_id === 'ACT_CONFIGURE_PLAN_UPGRADE'
            ? requirements.filter(
                (r) => Boolean(r.required_integration) && r.priority === 'mandatory'
              )
            : dec.affected_requirement_ids
                .map((id) => reqById.get(id))
                .filter((r): r is ExtendedIntegrationRequirement => Boolean(r?.required_integration));
        if (intReqs.length > 0) {
          propInt = evaluateIntegrationCompatibility({
            source_tool_name: prod.name,
            source_product_slug: prod.slug,
            requirements: intReqs,
            published_integrations: catalogProvider.getPublishedIntegrations(prod.slug),
            candidate_plan: plan,
          });
        }
      }
    }
    proposedPricingByActionId.set(act.id, propP);
    proposedIntByActionId.set(act.id, propInt);
  }

  // 3. Calculate complete StackCostSummary across current vs proposed stack
  const currentCostItems: EvaluatedPricingItem[] = audit.normalized_inventory.map(
    (inv) => inventoryPricingById.get(inv.id)!
  );
  const proposedCostItems: EvaluatedPricingItem[] = [];
  for (const dec of uniqueDecisions) {
    const act = dec.action_item;
    if (act.action === 'consolidate') {
      continue; // Redundant tool eliminated into survivor
    }
    if (act.action === 'add' || act.action === 'replace') {
      const p = proposedPricingByActionId.get(act.id);
      if (p) proposedCostItems.push(p);
      continue;
    }
    if (dec.decision_rule_id === 'ACT_CONFIGURE_PLAN_UPGRADE') {
      const upgraded = proposedPricingByActionId.get(act.id) ?? itemPricingByActionId.get(act.id);
      if (upgraded) proposedCostItems.push(upgraded);
      continue;
    }
    const existingP = itemPricingByActionId.get(act.id);
    if (existingP) proposedCostItems.push(existingP);
  }
  const {
    summary: costSummary,
    current_aggregation: currentAgg,
    proposed_aggregation: proposedAgg,
  } = calculateStackCostSummary(currentCostItems, proposedCostItems, budget, {
    target_currency: budgetCurrency,
    fx_rates,
    allow_annual_to_monthly_amortization,
  });

  // Compute baseline retained spend (including adds/retained) for headroom and alternative checks
  const retainedOnlyItems: EvaluatedPricingItem[] = [];
  for (const dec of uniqueDecisions) {
    const act = dec.action_item;
    if (act.action === 'add' || act.action === 'consolidate') continue;
    if (act.action === 'replace') {
      const p = proposedPricingByActionId.get(act.id);
      if (p) retainedOnlyItems.push(p);
    } else if (dec.decision_rule_id === 'ACT_CONFIGURE_PLAN_UPGRADE') {
      const p = proposedPricingByActionId.get(act.id) ?? itemPricingByActionId.get(act.id);
      if (p) retainedOnlyItems.push(p);
    } else {
      const p = itemPricingByActionId.get(act.id);
      if (p) retainedOnlyItems.push(p);
    }
  }
  const retainedAgg = aggregateRecurringCosts(retainedOnlyItems, {
    target_currency: budgetCurrency,
    target_interval: 'month',
    fx_rates,
    allow_annual_to_monthly_amortization,
  });

  // 4. Generate grounded deterministic explanations
  const explanationByActionId = buildAllActionExplanations({
    audit,
    action_resolution: {
      ...action_resolution,
      decisions: uniqueDecisions,
      actions: uniqueDecisions.map((d) => d.action_item),
    },
    requirements,
    budget,
    fx_rates,
    quantity_context_by_slug,
    inventory_pricing_by_id,
    integration_compatibility_by_inventory_id,
    allow_annual_to_monthly_amortization,
    catalog_mode,
  });

  // 5. Extract strictly evidence-grounded prerequisite edges (P -> D)
  const prereqsMap = new Map<string, Set<string>>();
  const dependentsMap = new Map<string, Set<string>>();
  const uncertaintyByActionId = new Map<string, string[]>();
  const unresolvedEndpointTransitionIds = new Set<string>();
  const endpointReasonsByActionId = new Map<string, string[]>();

  for (const dec of uniqueDecisions) {
    prereqsMap.set(dec.action_item.id, new Set<string>());
    dependentsMap.set(dec.action_item.id, new Set<string>());
    uncertaintyByActionId.set(dec.action_item.id, []);
  }

  const addDependencyEdge = (prereqId: string, depId: string) => {
    if (prereqId === depId) return;
    if (!decisionById.has(prereqId) || !decisionById.has(depId)) return;
    prereqsMap.get(depId)!.add(prereqId);
    dependentsMap.get(prereqId)!.add(depId);
  };

  const decisionByInvId = new Map<string, ResolvedActionDecision>();
  for (const dec of uniqueDecisions) {
    if (dec.action_item.target_inventory_id) {
      decisionByInvId.set(dec.action_item.target_inventory_id, dec);
    }
  }

  // Index additions/replacements by slug/name for integration target matching
  const additionsAndReplacements = uniqueDecisions.filter(
    (d) =>
      (d.action_item.action === 'add' || d.action_item.action === 'replace') &&
      Boolean(d.action_item.recommended_product_slug)
  );

  for (const dec of uniqueDecisions) {
    const act = dec.action_item;
    const invItem = act.target_inventory_id ? invById.get(act.target_inventory_id) ?? null : null;

    // D1: Configure / investigate surviving tool BEFORE consolidating redundant tool
    if (dec.decision_rule_id === 'ACT_CONSOLIDATE_VERIFIED_OVERLAP') {
      const survivorRef = dec.evidence_references.find((r) => r.startsWith('survivor:'));
      const survivorId = survivorRef ? survivorRef.slice('survivor:'.length) : null;
      if (!survivorId || !invById.has(survivorId)) {
        const msg = `Consolidation action "${act.id}" lacks resolved surviving inventory reference "${survivorId ?? 'missing'}".`;
        uncertaintyByActionId.get(act.id)!.push(msg);
        dependencyWarnings.push(msg);
      } else {
        const survivorDec = decisionByInvId.get(survivorId);
        if (
          survivorDec &&
          (survivorDec.action_item.action === 'configure' ||
            survivorDec.action_item.action === 'investigate')
        ) {
          addDependencyEdge(survivorDec.action_item.id, act.id);
        }
      }
    }

    // Validate missing target inventory reference
    if (act.target_inventory_id && !invItem) {
      const msg = `Action "${act.id}" references missing inventory item "${act.target_inventory_id}".`;
      uncertaintyByActionId.get(act.id)!.push(msg);
      dependencyWarnings.push(msg);
    }

    // D2: Required integration target dependency check
    const intReqsForDec =
      dec.decision_rule_id === 'ACT_CONFIGURE_PLAN_UPGRADE'
        ? requirements.filter(
            (r) => Boolean(r.required_integration) && r.priority === 'mandatory'
          )
        : dec.affected_requirement_ids
            .map((id) => reqById.get(id))
            .filter((r): r is ExtendedIntegrationRequirement => Boolean(r?.required_integration));

    for (const req of intReqsForDec) {
      const targetName = req.required_integration?.target_tool_name;
      if (!targetName) continue;

      // Skip self-targeting edge
      if (
        invItem &&
        (isIntegrationToolNameMatch(targetName, invItem.product_name) ||
          (invItem.product_slug && isIntegrationToolNameMatch(targetName, invItem.product_slug)))
      ) {
        continue;
      }

      const matchedInv = findMatchingInventoryForToolName(
        targetName,
        audit.normalized_inventory,
        invItem?.id ?? null
      );

      if (matchedInv) {
        const targetDec = decisionByInvId.get(matchedInv.id);
        if (targetDec && targetDec.action_item.id !== act.id) {
          if (
            targetDec.action_item.action === 'investigate' ||
            targetDec.action_item.action === 'replace' ||
            targetDec.decision_rule_id === 'ACT_CONFIGURE_PLAN_UPGRADE'
          ) {
            addDependencyEdge(targetDec.action_item.id, act.id);
          } else if (targetDec.action_item.action === 'consolidate') {
            const verification = verifyConsolidatedSurvivingEndpoint({
              decision: dec,
              invItem,
              req,
              consolidationDecision: targetDec,
              decisionByInvId,
              invById,
              trustedProductsBySlug,
              catalogProvider,
            });
            if (verification.resolved) {
              addDependencyEdge(targetDec.action_item.id, act.id);
            } else {
              const msg = `Action "${act.id}" depends on integration target "${targetName}", which is marked for consolidation into "${targetDec.action_item.recommended_product_slug ?? 'survivor'}": ${verification.reason} Transition readiness cannot be established without fabricating a dependency edge.`;
              uncertaintyByActionId.get(act.id)!.push(msg);
              dependencyWarnings.push(msg);
              unresolvedEndpointTransitionIds.add(act.id);
              const bucket = endpointReasonsByActionId.get(act.id) ?? [];
              bucket.push(msg);
              endpointReasonsByActionId.set(act.id, bucket);
            }
          }
        }
        continue;
      }

      const matchedAddOrReplace = additionsAndReplacements
        .filter((cand) => {
          if (cand.action_item.id === act.id) return false;
          const slug = cand.action_item.recommended_product_slug!;
          const prod = trustedProductsBySlug.get(slug.toLowerCase());
          return (
            isIntegrationToolNameMatch(targetName, slug) ||
            (prod ? isIntegrationToolNameMatch(targetName, prod.name) : false)
          );
        })
        .sort((a, b) => a.action_item.id.localeCompare(b.action_item.id));

      if (matchedAddOrReplace.length > 0) {
        addDependencyEdge(matchedAddOrReplace[0]!.action_item.id, act.id);
      } else {
        const msg = `Integration target "${targetName}" for requirement "${req.id}" on action "${act.id}" is outside the audited existing stack and planned additions; verify target availability independently.`;
        uncertaintyByActionId.get(act.id)!.push(msg);
        dependencyWarnings.push(msg);
      }
    }

    // D3: Category/coverage investigation prerequisite before gap 'add'
    if (act.action === 'add') {
      const addCovs = dec.affected_requirement_ids
        .map((id) => audit.capability_coverage.find((c) => c.requirement_id === id))
        .filter((c): c is CapabilityCoverageItem => Boolean(c));
      const addCategories = new Set(
        addCovs.map((c) => c.category).filter((c): c is NonNullable<typeof c> => Boolean(c))
      );

      for (const other of uniqueDecisions) {
        if (other.action_item.id === act.id) continue;
        if (
          other.action_item.action !== 'investigate' ||
          other.decision_rule_id === 'ACT_INVESTIGATE_UNMAPPED_SPEND'
        ) {
          continue;
        }
        const otherInv = other.action_item.target_inventory_id
          ? invById.get(other.action_item.target_inventory_id) ?? null
          : null;
        if (!otherInv) continue;

        const sameCategory = Boolean(otherInv.category && addCategories.has(otherInv.category));
        const sharedCov = addCovs.some((c) => c.covering_inventory_ids.includes(otherInv.id));
        if (sameCategory || sharedCov) {
          addDependencyEdge(other.action_item.id, act.id);
        }
      }
    }
  }

  // D4: Replacement/consolidation savings prerequisite when gap 'add' relies on freed headroom
  const savingsActions = uniqueDecisions.filter(
    (d) =>
      (d.action_item.action === 'replace' || d.action_item.action === 'consolidate') &&
      d.action_item.estimated_cost_impact?.comparable === true &&
      (d.action_item.estimated_cost_impact.monthly_delta ?? 0) < 0
  );

  if (savingsActions.length > 0) {
    // Baseline spend BEFORE replace/consolidate savings (keeps outgoing replace/consolidate costs)
    const preSavingsItems: EvaluatedPricingItem[] = [];
    for (const dec of uniqueDecisions) {
      const act = dec.action_item;
      if (act.action === 'add') continue;
      if (dec.decision_rule_id === 'ACT_CONFIGURE_PLAN_UPGRADE') {
        const up = proposedPricingByActionId.get(act.id) ?? itemPricingByActionId.get(act.id);
        if (up) preSavingsItems.push(up);
      } else {
        const curr = itemPricingByActionId.get(act.id);
        if (curr) preSavingsItems.push(curr);
      }
    }
    const preSavingsAgg = aggregateRecurringCosts(preSavingsItems, {
      target_currency: budgetCurrency,
      target_interval: 'month',
      fx_rates,
      allow_annual_to_monthly_amortization,
    });

    if (
      preSavingsAgg.is_complete &&
      preSavingsAgg.comparable_total !== null &&
      retainedAgg.is_complete &&
      retainedAgg.comparable_total !== null
    ) {
      for (const addDec of uniqueDecisions) {
        if (addDec.action_item.action !== 'add') continue;
        const addDelta = addDec.action_item.estimated_cost_impact;
        if (!addDelta?.comparable || addDelta.monthly_delta === null) continue;

        const spendWithoutSavings = preSavingsAgg.comparable_total + addDelta.monthly_delta;
        const spendWithSavings = retainedAgg.comparable_total + addDelta.monthly_delta;
        if (spendWithoutSavings > maxAllowed && spendWithSavings <= maxAllowed) {
          for (const sav of savingsActions) {
            addDependencyEdge(sav.action_item.id, addDec.action_item.id);
          }
        }
      }
    }
  }

  // Optional validated explicit caller dependencies
  for (const exp of explicit_dependencies) {
    if (!decisionById.has(exp.prerequisite_action_id) || !decisionById.has(exp.dependent_action_id)) {
      const msg = `Explicit dependency (${exp.prerequisite_action_id} -> ${exp.dependent_action_id}) references missing action ID (${exp.reason}).`;
      dependencyWarnings.push(msg);
      if (uncertaintyByActionId.has(exp.dependent_action_id)) {
        uncertaintyByActionId.get(exp.dependent_action_id)!.push(msg);
      }
      continue;
    }
    if (exp.prerequisite_action_id === exp.dependent_action_id) {
      const msg = `Self-referential dependency detected on "${exp.prerequisite_action_id}" (${exp.reason}).`;
      dependencyWarnings.push(msg);
      uncertaintyByActionId.get(exp.dependent_action_id)!.push(msg);
      continue;
    }
    addDependencyEdge(exp.prerequisite_action_id, exp.dependent_action_id);
  }

  // 6. Tarjan SCC cycle detection + deterministic topological linearization (Kahn's algorithm)
  const compareTieNodes = (idA: string, idB: string, horizonMap?: ReadonlyMap<string, number>): number => {
    const dA = decisionById.get(idA)!;
    const dB = decisionById.get(idB)!;
    const hA = horizonMap?.get(idA) ?? getBaseHorizonRank(dA);
    const hB = horizonMap?.get(idB) ?? getBaseHorizonRank(dB);
    if (hA !== hB) return hA - hB;
    const pA = resolveDecisionHighestPriorityRank(dA, reqById);
    const pB = resolveDecisionHighestPriorityRank(dB, reqById);
    if (pA !== pB) return pA - pB;
    const tA = ACTION_TYPE_TIE_ORDER[dA.action_item.action];
    const tB = ACTION_TYPE_TIE_ORDER[dB.action_item.action];
    if (tA !== tB) return tA - tB;
    return idA.localeCompare(idB);
  };

  const allNodeIds = uniqueDecisions.map((d) => d.action_item.id);
  const rawSccs = findStronglyConnectedComponents(allNodeIds, dependentsMap);
  const cyclicSccs: string[][] = [];
  const cycleParticipantIds = new Set<string>();
  const sccByNodeId = new Map<string, string[]>();
  const posInScc = new Map<string, number>();

  for (const rawScc of rawSccs) {
    if (rawScc.length > 1) {
      const sortedScc = [...rawScc].sort((a, b) => compareTieNodes(a, b));
      cyclicSccs.push(sortedScc);
      sortedScc.forEach((id, idx) => {
        cycleParticipantIds.add(id);
        sccByNodeId.set(id, sortedScc);
        posInScc.set(id, idx);
      });
    }
  }

  cyclicSccs.sort((a, b) => compareTieNodes(a[0]!, b[0]!));
  for (const sortedScc of cyclicSccs) {
    dependencyWarnings.push(
      `Circular dependency detected across actions [${sortedScc.join(', ')}]; automatic sequencing preserves explicit conflict uncertainty and blocks implementation readiness until reconciled.`
    );
    for (const id of sortedScc) {
      const partners = sortedScc.filter(
        (other) =>
          other !== id && (prereqsMap.get(id)!.has(other) || dependentsMap.get(id)!.has(other))
      );
      uncertaintyByActionId
        .get(id)!
        .push(
          `Direct participant in circular dependency cycle [${sortedScc.join(', ')}] (edges involving ${partners.join(', ')}); manual dependency resolution required.`
        );
    }
  }

  // Construct working acyclic graph by dropping ONLY backward intra-SCC edges.
  // All inter-SCC edges (including cycle -> downstream nodes) are preserved intact.
  const acyclicEdges = new Map<string, Set<string>>();
  const workingInDegree = new Map<string, number>();
  for (const id of allNodeIds) {
    acyclicEdges.set(id, new Set());
    workingInDegree.set(id, 0);
  }
  for (const u of allNodeIds) {
    const uScc = sccByNodeId.get(u);
    for (const v of dependentsMap.get(u)!) {
      if (uScc && sccByNodeId.get(v) === uScc) {
        if (posInScc.get(u)! < posInScc.get(v)!) {
          acyclicEdges.get(u)!.add(v);
          workingInDegree.set(v, workingInDegree.get(v)! + 1);
        }
      } else {
        acyclicEdges.get(u)!.add(v);
        workingInDegree.set(v, workingInDegree.get(v)! + 1);
      }
    }
  }

  const initialQueue = allNodeIds
    .filter((id) => workingInDegree.get(id) === 0)
    .sort((a, b) => compareTieNodes(a, b));

  const forwardOrder: string[] = [];
  while (initialQueue.length > 0) {
    initialQueue.sort((a, b) => compareTieNodes(a, b));
    const current = initialQueue.shift()!;
    forwardOrder.push(current);

    for (const dep of acyclicEdges.get(current) ?? []) {
      const nextDeg = (workingInDegree.get(dep) ?? 1) - 1;
      workingInDegree.set(dep, nextDeg);
      if (nextDeg === 0) {
        initialQueue.push(dep);
      }
    }
  }

  // 7. Horizon Monotonicity & Verification Blocker Propagation along condensed dependency graph
  const horizonRankById = new Map<string, number>();
  const isBlockedById = new Map<string, boolean>();
  const blockingInvIdsByAction = new Map<string, Set<string>>();
  const unresolvedFactsSetByAction = new Map<string, Set<string>>();

  for (const dec of uniqueDecisions) {
    const id = dec.action_item.id;
    const selfIsInvestigation = dec.action_item.action === 'investigate';
    const inCycle = cycleParticipantIds.has(id);
    const hasUnresolvedEndpoint = unresolvedEndpointTransitionIds.has(id);
    let initialHorizon = getBaseHorizonRank(dec);
    if ((inCycle || hasUnresolvedEndpoint) && !selfIsInvestigation) {
      initialHorizon = Math.max(initialHorizon, HORIZON_RANK.near_term);
    }
    horizonRankById.set(id, initialHorizon);
    isBlockedById.set(id, selfIsInvestigation || inCycle || hasUnresolvedEndpoint);
    blockingInvIdsByAction.set(id, new Set<string>());

    const expl = explanationByActionId.get(id)!;
    const factSet = new Set<string>(
      selfIsInvestigation
        ? expl.known_limitations.length > 0
          ? expl.known_limitations
          : [dec.action_item.rationale]
        : []
    );
    if (inCycle) {
      factSet.add('Blocked directly due to circular dependency cycle requiring manual resolution.');
    }
    if (hasUnresolvedEndpoint) {
      for (const reason of endpointReasonsByActionId.get(id) ?? []) {
        factSet.add(reason);
      }
    }
    unresolvedFactsSetByAction.set(id, factSet);
  }

  // Fixed-point propagation preserves intra-SCC mutual blockers/horizons and guarantees
  // transitive propagation into all downstream nodes (without misclassifying them as cyclic).
  let propagatedChanged = true;
  while (propagatedChanged) {
    propagatedChanged = false;
    for (const u of forwardOrder) {
      const uDec = decisionById.get(u)!;
      const uHorizon = horizonRankById.get(u)!;
      const uIsInvestigation = uDec.action_item.action === 'investigate';
      const uBlocked = isBlockedById.get(u)!;
      const uBlockers = blockingInvIdsByAction.get(u)!;

      for (const v of dependentsMap.get(u)!) {
        const vDec = decisionById.get(v)!;
        const isBackEdge = !acyclicEdges.get(u)!.has(v);

        if (!isBackEdge || vDec.action_item.action !== 'investigate') {
          const currentVHorizon = horizonRankById.get(v)!;
          let nextVHorizon = Math.max(currentVHorizon, uHorizon);
          if ((uIsInvestigation || uBlocked) && vDec.action_item.action !== 'investigate') {
            nextVHorizon = Math.max(nextVHorizon, HORIZON_RANK.near_term);
          }
          if (nextVHorizon > currentVHorizon) {
            horizonRankById.set(v, nextVHorizon);
            propagatedChanged = true;
          }
        }

        if (uIsInvestigation || uBlocked) {
          if (!isBlockedById.get(v)!) {
            isBlockedById.set(v, true);
            propagatedChanged = true;
          }
          const vBlockers = blockingInvIdsByAction.get(v)!;
          if (uIsInvestigation && !vBlockers.has(u)) {
            vBlockers.add(u);
            propagatedChanged = true;
          }
          for (const bid of uBlockers) {
            if (!vBlockers.has(bid)) {
              vBlockers.add(bid);
              propagatedChanged = true;
            }
          }
          const vFacts = unresolvedFactsSetByAction.get(v)!;
          const blockMsg = `Blocked pending resolution of prerequisite "${u}" (${uDec.decision_rule_id}).`;
          if (!vFacts.has(blockMsg)) {
            vFacts.add(blockMsg);
            propagatedChanged = true;
          }
        }
      }
    }
  }

  const unresolvedFactsByAction = new Map<string, string[]>();
  for (const [id, factSet] of unresolvedFactsSetByAction.entries()) {
    unresolvedFactsByAction.set(id, Array.from(factSet));
  }

  // 8. Final deterministic Kahn topological sort using propagated monotonic horizons
  const finalInDegree = new Map<string, number>();
  const finalAcyclicPrereqs = new Map<string, Set<string>>();
  for (const dec of uniqueDecisions) {
    finalAcyclicPrereqs.set(dec.action_item.id, new Set());
  }
  for (const [u, outs] of acyclicEdges.entries()) {
    for (const v of outs) {
      finalAcyclicPrereqs.get(v)!.add(u);
    }
  }
  for (const [id, prs] of finalAcyclicPrereqs.entries()) {
    finalInDegree.set(id, prs.size);
  }

  const finalQueue = uniqueDecisions
    .map((d) => d.action_item.id)
    .filter((id) => finalInDegree.get(id) === 0)
    .sort((a, b) => compareTieNodes(a, b, horizonRankById));

  const finalOrderedIds: string[] = [];
  while (finalQueue.length > 0) {
    finalQueue.sort((a, b) => compareTieNodes(a, b, horizonRankById));
    const curr = finalQueue.shift()!;
    finalOrderedIds.push(curr);
    for (const dep of acyclicEdges.get(curr) ?? []) {
      const nd = (finalInDegree.get(dep) ?? 1) - 1;
      finalInDegree.set(dep, nd);
      if (nd === 0) {
        finalQueue.push(dep);
      }
    }
  }

  const horizonByActionId = new Map<string, RoadmapHorizon>();
  for (const id of finalOrderedIds) {
    const horizonRank = horizonRankById.get(id)!;
    horizonByActionId.set(id, RANK_TO_HORIZON[horizonRank] ?? 'immediate');
  }

  // 9. Generate strictly evidence-backed alternatives with per-decision cumulative budget checks
  const { alternatives, exclusionNotesByActionId } = generateEvidenceBackedAlternatives({
    orderedDecisions: finalOrderedIds.map((id) => decisionById.get(id)!),
    audit,
    requirements,
    budget,
    trustedProductsBySlug,
    inventoryPricingById,
    itemPricingByActionId,
    proposedPricingByActionId,
    horizonByActionId,
    fxRates: fx_rates,
    quantityContextBySlug: quantity_context_by_slug,
    allowAnnualAmortization: allow_annual_to_monthly_amortization,
    catalogProvider,
  });

  const alternativeActions = alternatives.map((a) => a.proposed_action);

  // 10. Materialize ordered action nodes and legacy Phase 4.1 OptimizationRoadmap projection
  const orderedActions: RoadmapActionNode[] = [];
  const immediateNodes: RoadmapActionNode[] = [];
  const nearTermNodes: RoadmapActionNode[] = [];
  const longTermNodes: RoadmapActionNode[] = [];

  for (let idx = 0; idx < finalOrderedIds.length; idx++) {
    const id = finalOrderedIds[idx]!;
    const dec = decisionById.get(id)!;
    const horizon = horizonByActionId.get(id)!;

    const syncedActionItem = OptimizationActionItemSchema.parse({
      ...dec.action_item,
      priority: horizon,
    });

    const invItem = dec.action_item.target_inventory_id
      ? invById.get(dec.action_item.target_inventory_id) ?? null
      : null;
    const proposedProd = dec.action_item.recommended_product_slug
      ? trustedProductsBySlug.get(dec.action_item.recommended_product_slug.toLowerCase()) ?? null
      : null;

    const affectedReqs = dec.affected_requirement_ids
      .map((rid) => reqById.get(rid))
      .filter((r): r is ExtendedIntegrationRequirement => Boolean(r));

    const itemPricing = itemPricingByActionId.get(id) ?? null;
    const propPricing = proposedPricingByActionId.get(id) ?? null;
    const activeIntReport = proposedIntByActionId.get(id) ?? itemIntByActionId.get(id) ?? null;

    const baseExplanation = explanationByActionId.get(id)!;
    const exclusionNotes = exclusionNotesByActionId.get(id) ?? [];
    const nodeExplanation =
      exclusionNotes.length > 0
        ? {
            ...baseExplanation,
            known_limitations: dedupeSorted([
              ...baseExplanation.known_limitations,
              ...exclusionNotes,
            ]),
          }
        : baseExplanation;

    const node = RoadmapActionNodeSchema.parse({
      id,
      horizon,
      sequence: idx + 1,
      action_item: syncedActionItem,
      decision_rule_id: dec.decision_rule_id,
      affected_tools: {
        existing_tool: invItem
          ? {
              inventory_id: invItem.id,
              product_name: invItem.product_name,
              product_slug: invItem.product_slug,
              provenance: invItem.source,
            }
          : null,
        proposed_tool: dec.action_item.recommended_product_slug
          ? {
              product_slug: dec.action_item.recommended_product_slug,
              product_name: proposedProd?.name ?? dec.action_item.recommended_product_slug,
              plan_name: dec.action_item.recommended_plan_name ?? null,
            }
          : null,
      },
      affected_requirement_ids: [...dec.affected_requirement_ids].sort(),
      affected_capabilities: [...dec.action_item.affected_capabilities].sort(),
      expected_outcome: buildExpectedOutcome(dec, invItem, proposedProd),
      prerequisites: Array.from(prereqsMap.get(id)!).sort(),
      dependents: Array.from(dependentsMap.get(id)!).sort(),
      dependency_uncertainty: dedupeSorted(uncertaintyByActionId.get(id)!),
      verification_blockers: {
        is_blocked: isBlockedById.get(id)!,
        blocking_investigation_ids: Array.from(blockingInvIdsByAction.get(id)!).sort(),
        unresolved_facts: dedupeSorted(unresolvedFactsByAction.get(id)!),
      },
      pricing_summary: summarizeNodePricing(dec, itemPricing, propPricing),
      integration_summary: summarizeNodeIntegrations(invItem, activeIntReport, affectedReqs),
      evidence_references: dedupeSorted(dec.evidence_references),
      explanation: nodeExplanation,
    });

    orderedActions.push(node);
    if (horizon === 'immediate') {
      immediateNodes.push(node);
    } else if (horizon === 'near_term') {
      nearTermNodes.push(node);
    } else {
      longTermNodes.push(node);
    }
  }

  const roadmap: OptimizationRoadmap = OptimizationRoadmapSchema.parse({
    immediate: immediateNodes.map((n) => n.action_item),
    near_term: nearTermNodes.map((n) => n.action_item),
    long_term: longTermNodes.map((n) => n.action_item),
  });

  // 11. Extract investigations & UnresolvedQuestion items explicitly
  const investigations = orderedActions.filter((n) => n.action_item.action === 'investigate');
  const unresolvedQuestions: UnresolvedQuestion[] = [];
  const seenQuestionIds = new Set<string>();
  const pushQuestion = (q: UnresolvedQuestion) => {
    const parsed = UnresolvedQuestionSchema.parse(q);
    if (!seenQuestionIds.has(parsed.id)) {
      seenQuestionIds.add(parsed.id);
      unresolvedQuestions.push(parsed);
    }
  };

  for (const invNode of investigations) {
    const dimMap: Record<ActionDecisionRuleId, string> = {
      ACT_INVESTIGATE_INVENTORY_CONFLICT: 'inventory_normalization',
      ACT_INVESTIGATE_USER_REPORTED_OR_UNVERIFIED: 'evidence_provenance',
      ACT_INVESTIGATE_PRICING_OR_FX_INCOMPLETE: 'pricing_and_currency',
      ACT_INVESTIGATE_INTEGRATION_UNCERTAIN_OR_CONTRADICTED: 'integration_compatibility',
      ACT_INVESTIGATE_NO_VERIFIED_REPLACEMENT: 'candidate_eligibility',
      ACT_INVESTIGATE_GAP_INSUFFICIENT_EVIDENCE: 'capability_coverage',
      ACT_INVESTIGATE_UNMAPPED_SPEND: 'stack_utilization',
      ACT_KEEP_VERIFIED_TOOL: 'general',
      ACT_CONFIGURE_ENABLE_CAPABILITY: 'capability_coverage',
      ACT_CONFIGURE_INTEGRATION_SETUP: 'integration_compatibility',
      ACT_CONFIGURE_PLAN_UPGRADE: 'pricing_and_currency',
      ACT_CONSOLIDATE_VERIFIED_OVERLAP: 'functional_overlap',
      ACT_REPLACE_WITH_VERIFIED_ALTERNATIVE: 'candidate_eligibility',
      ACT_ADD_FOR_SUBSTANTIATED_GAP: 'capability_coverage',
    };
    const subject =
      invNode.affected_tools.existing_tool?.product_name ??
      invNode.affected_capabilities.join(', ') ??
      invNode.id;
    pushQuestion({
      id: `uq-${invNode.id}`,
      subject: subject || invNode.id,
      description: `${invNode.expected_outcome} (${invNode.explanation.known_limitations.slice(0, 2).join(' ') || invNode.action_item.rationale})`,
      affected_dimension: dimMap[invNode.decision_rule_id],
    });
  }

  if (!costSummary.currency_comparable || costSummary.current_recurring_spend.unpriced_tool_count > 0 || costSummary.proposed_recurring_spend.unpriced_tool_count > 0) {
    pushQuestion({
      id: 'uq-cost-comparability',
      subject: 'Recurring stack spend comparability',
      description: costSummary.potential_recurring_difference.explanation,
      affected_dimension: 'pricing_and_currency',
    });
  }

  if (costSummary.annual_commitment_exposure.unspecified_commitments) {
    pushQuestion({
      id: 'uq-commitment-terms',
      subject: 'Unspecified contract commitments',
      description:
        'One or more tools or plans lack confirmed annual_commitment terms; contract lock-in risk cannot be verified.',
      affected_dimension: 'pricing_and_currency',
    });
  }

  if (dependencyWarnings.length > 0) {
    pushQuestion({
      id: 'uq-dependency-warnings',
      subject: 'Cross-tool dependency verification',
      description: dedupeSorted(dependencyWarnings).join(' '),
      affected_dimension: 'roadmap_sequencing',
    });
  }

  unresolvedQuestions.sort((a, b) => a.id.localeCompare(b.id));

  // 12. Explicit assumptions and combined evidence limitations
  const fxDescriptions = [...currentAgg.fx_conversions_applied, ...proposedAgg.fx_conversions_applied].map(
    (fx) =>
      `Applied sourced FX conversion ${fx.from_currency}->${fx.to_currency} @ ${fx.rate} (source: ${fx.source}, as_of: ${fx.as_of_timestamp}).`
  );
  const rawAssumptions: string[] = [
    'All Phase 4.4 roadmap sequencing uses relative horizons (immediate, near_term, long_term) rather than calendar completion dates or effort estimates.',
    'Only recurring software subscription charges are included in quantified spend totals; implementation, migration, and maintenance costs remain outside quantified totals.',
    `Budget ceiling evaluated in ${budgetCurrency} with flexibility "${budget.budget_flexibility}" (max recurring ceiling ${formatCurrencyAmountText(maxAllowed)} ${budgetCurrency}) and commitment limit "${budget.max_acceptable_commitment}".`,
    `User budget tax treatment preference: tax_inclusive=${String(budget.tax_inclusive)}; catalogue/inventory taxes are never fabricated.`,
    allow_annual_to_monthly_amortization
      ? 'Explicit annual-to-monthly amortization (annual total / 12) enabled for annual total pricing records.'
      : 'Annual billing is preserved separately without dividing into monthly figures.',
    ...fxDescriptions,
  ];
  if (fx_rates.length === 0) {
    rawAssumptions.push('No explicit sourced FX rates provided; cross-currency amounts are kept separated.');
  }

  const allEvidenceLimitations = dedupeSorted([
    ...audit.evidence_limitations,
    ...action_resolution.evidence_limitations,
    ...currentAgg.limitations,
    ...proposedAgg.limitations,
    ...orderedActions.flatMap((n) => n.explanation.known_limitations),
  ]);

  return StackOptimizationRoadmapResultSchema.parse({
    roadmap_version: ROADMAP_GENERATOR_VERSION,
    primary_roadmap: {
      immediate: immediateNodes,
      near_term: nearTermNodes,
      long_term: longTermNodes,
    },
    roadmap,
    ordered_actions: orderedActions,
    alternatives,
    alternative_actions: alternativeActions,
    investigations,
    unresolved_questions: unresolvedQuestions,
    cost_summary: costSummary,
    assumptions: dedupeSorted(rawAssumptions),
    evidence_limitations: allEvidenceLimitations,
    dependency_warnings: dedupeSorted(dependencyWarnings),
  });
}
