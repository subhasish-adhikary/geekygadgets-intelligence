import { z } from 'zod';
import {
  resolveStackCatalogProvider,
  type StackCatalogMode,
  type StackCatalogProvider,
} from './catalog-provider';
import { getPublishedCapabilityEvidenceBySlug } from '@/lib/data/catalogue';
import type { PublicIntegration, PublicPricingPlan, PublicProduct } from '@/types/catalogue';
import type { CapabilityId } from '@/types/capability';
import { isCapabilityId } from './capability-taxonomy';
import type {
  BudgetConstraints,
  BusinessContext,
  CapabilityCoverageItem,
  CapabilityCoverageStatus,
  FunctionalOverlapItem,
  OptimizationActionItem,
  OptimizationActionType,
  RequirementPriority,
  RoadmapHorizon,
  StackItemStatus,
} from '@/types/stack-builder';
import type { CandidateAuditResult } from './deterministic-audit-engine';
import {
  normalizeCapabilityToken,
  type NormalizedInventoryItem,
} from './inventory-normalization';
import {
  aggregateRecurringCosts,
  calculateCostImpactDelta,
  convertCurrencyWithExplicitFx,
  evaluateInventoryItemPricing,
  evaluatePublishedPlanPricing,
  formatCurrencyAmountText,
  normalizeCurrencyCode,
  type EvaluatedPricingItem,
  type ExplicitFxRate,
  type PricingQuantityContext,
} from './pricing-engine';
import {
  evaluateIntegrationCompatibility,
  type ExtendedIntegrationRequirement,
  type IntegrationCompatibilityReport,
} from './integration-compatibility';
import { OptimizationActionItemSchema } from './schemas';
import {
  compareSuitabilityResults,
  type DetailedScoringResult,
} from './suitability-scoring';

// =============================================================================
// 1. Schemas & Domain Contracts for Phase 4.3 Action Resolution Engine
// =============================================================================

function isUnverifiedOrUnknownCoverage(status: CapabilityCoverageStatus): boolean {
  return status === 'unverified' || status === 'unknown';
}

export const ActionDecisionRuleIdSchema = z.enum([
  'ACT_KEEP_VERIFIED_TOOL',
  'ACT_CONFIGURE_ENABLE_CAPABILITY',
  'ACT_CONFIGURE_INTEGRATION_SETUP',
  'ACT_CONFIGURE_PLAN_UPGRADE',
  'ACT_CONSOLIDATE_VERIFIED_OVERLAP',
  'ACT_REPLACE_WITH_VERIFIED_ALTERNATIVE',
  'ACT_ADD_FOR_SUBSTANTIATED_GAP',
  'ACT_INVESTIGATE_INVENTORY_CONFLICT',
  'ACT_INVESTIGATE_USER_REPORTED_OR_UNVERIFIED',
  'ACT_INVESTIGATE_PRICING_OR_FX_INCOMPLETE',
  'ACT_INVESTIGATE_INTEGRATION_UNCERTAIN_OR_CONTRADICTED',
  'ACT_INVESTIGATE_NO_VERIFIED_REPLACEMENT',
  'ACT_INVESTIGATE_GAP_INSUFFICIENT_EVIDENCE',
  'ACT_INVESTIGATE_UNMAPPED_SPEND',
]);
export type ActionDecisionRuleId = z.infer<typeof ActionDecisionRuleIdSchema>;

export interface ResolvedActionDecision {
  action_item: OptimizationActionItem;
  decision_rule_id: ActionDecisionRuleId;
  affected_requirement_ids: string[];
  evidence_references: string[];
}

export interface ActionResolutionSummary {
  total_decisions: number;
  counts_by_action: Record<OptimizationActionType, number>;
  decisions: ResolvedActionDecision[];
  actions: OptimizationActionItem[];
  unresolved_gaps_count: number;
  evidence_limitations: string[];
}

export interface ActionResolutionInput {
  business_context: BusinessContext;
  normalized_inventory: readonly NormalizedInventoryItem[];
  requirements: readonly ExtendedIntegrationRequirement[];
  capability_coverage: readonly CapabilityCoverageItem[];
  overlaps: readonly FunctionalOverlapItem[];
  candidate_evaluations: readonly CandidateAuditResult[];
  ranked_candidates: readonly DetailedScoringResult[];
  budget: BudgetConstraints;
  /**
   * Optional explicit FX rates with source and timestamp for cross-currency spend deltas.
   */
  fx_rates?: readonly ExplicitFxRate[];
  /**
   * Optional per-product confirmed quantity context for unit-priced catalogue plans.
   */
  quantity_context_by_slug?: ReadonlyMap<string, PricingQuantityContext>;
  /**
   * Pre-computed or caller-supplied pricing map for inventory items (falls back to Pricing Engine).
   */
  inventory_pricing_by_id?: ReadonlyMap<string, EvaluatedPricingItem>;
  /**
   * Optional pre-computed integration compatibility reports keyed by source_tool_name / inventory id.
   * When evaluating catalogue products, the engine always verifies integrations directly from Layer 4 getPublishedIntegrations.
   */
  integration_compatibility_by_inventory_id?: ReadonlyMap<string, IntegrationCompatibilityReport>;
  /**
   * Explicit flag allowing deterministic annual total / 12 amortization in delta comparisons.
   */
  allow_annual_to_monthly_amortization?: boolean;
  /**
   * Server-side catalogue data provider mode (`'published'` default, or `'prototype_demo'`).
   */
  catalog_mode?: StackCatalogMode;
}

// =============================================================================
// 2. Internal Deterministic Helpers
// =============================================================================

function getStatusRank(status: StackItemStatus): number {
  switch (status) {
    case 'essential':
      return 3;
    case 'under_evaluation':
      return 2;
    case 'optional':
      return 1;
    default:
      return 0;
  }
}

function getPrioritySortRank(priority: RequirementPriority): number {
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

function mapRequirementPriorityToHorizon(priority: RequirementPriority): RoadmapHorizon {
  switch (priority) {
    case 'mandatory':
      return 'immediate';
    case 'important':
      return 'near_term';
    default:
      return 'long_term';
  }
}

export function getBudgetMultiplier(flexibility: BudgetConstraints['budget_flexibility']): number {
  switch (flexibility) {
    case 'strict':
      return 1.0;
    case 'moderate_10_percent':
      return 1.1;
    case 'flexible_20_percent':
      return 1.2;
    default:
      return 1.0;
  }
}

export function isWithinSingleBudgetCeiling(
  pricing: EvaluatedPricingItem,
  budget: BudgetConstraints,
  fxRates: readonly ExplicitFxRate[] = [],
  allowAnnualAmortization = false
): { outcome: 'pass' | 'fail' | 'requires_verification'; reason: string } {
  const maxAllowed = budget.max_recurring_budget * getBudgetMultiplier(budget.budget_flexibility);
  const budgetCurrency = normalizeCurrencyCode(budget.currency) ?? 'USD';

  // Commitment check first
  const userMonthlyOnly =
    budget.max_acceptable_commitment === 'none' ||
    budget.max_acceptable_commitment === 'monthly' ||
    budget.billing_preference === 'monthly';

  if (pricing.annual_commitment === true && userMonthlyOnly) {
    return {
      outcome: 'fail',
      reason: `Tool requires annual commitment, violating user monthly commitment constraint.`,
    };
  }

  if (pricing.pricing_state === 'free' || pricing.period_recurring_cost === 0) {
    return { outcome: 'pass', reason: 'Explicit $0 / Free plan fits within budget.' };
  }

  if (pricing.pricing_state !== 'quantified_comparable' || pricing.period_recurring_cost === null) {
    return {
      outcome: 'requires_verification',
      reason: `Pricing state is "${pricing.pricing_state}"; cannot confirm budget ceiling compliance.`,
    };
  }

  if (!pricing.original_currency) {
    return {
      outcome: 'requires_verification',
      reason: 'Original currency missing; cannot compare against budget.',
    };
  }

  // Interval comparability check
  let effectiveMonthlyAmount: number | null = null;
  if (pricing.normalized_billing_interval === 'month') {
    effectiveMonthlyAmount = pricing.period_recurring_cost;
  } else if (
    pricing.normalized_billing_interval === 'year' &&
    allowAnnualAmortization &&
    pricing.is_annual_total_amount === true
  ) {
    effectiveMonthlyAmount = pricing.period_recurring_cost / 12;
  } else {
    return {
      outcome: 'requires_verification',
      reason: `Billing interval "${pricing.normalized_billing_interval}" is not directly comparable against monthly budget without explicit schedule.`,
    };
  }

  // Currency comparability check (using explicit sourced FX if needed)
  let comparableMonthlyAmount: number | null = effectiveMonthlyAmount;
  if (pricing.original_currency !== budgetCurrency) {
    const fxAttempt = convertCurrencyWithExplicitFx(
      effectiveMonthlyAmount,
      pricing.original_currency,
      budgetCurrency,
      fxRates
    );
    if (fxAttempt.fx_missing || fxAttempt.converted_amount === null) {
      return {
        outcome: 'requires_verification',
        reason: `Currency ${pricing.original_currency} differs from budget currency ${budgetCurrency} without an explicit sourced FX rate.`,
      };
    }
    comparableMonthlyAmount = fxAttempt.converted_amount;
  }

  if (comparableMonthlyAmount > maxAllowed) {
    return {
      outcome: 'fail',
      reason: `Comparable monthly cost (${formatCurrencyAmountText(comparableMonthlyAmount)} ${budgetCurrency}) exceeds maximum allowed budget ceiling (${formatCurrencyAmountText(maxAllowed)} ${budgetCurrency}).`,
    };
  }

  return {
    outcome: 'pass',
    reason: `Comparable monthly cost (${formatCurrencyAmountText(comparableMonthlyAmount)} ${budgetCurrency}) is within budget ceiling (${formatCurrencyAmountText(maxAllowed)} ${budgetCurrency}).`,
  };
}

/**
 * Selects the deterministic surviving primary tool in an established verified overlap pair.
 * Rank order:
 * 1. StackItemStatus ('essential' > 'under_evaluation' > 'optional')
 * 2. More verified covered mandatory/important requirements
 * 3. Lower quantified comparable cost (only if directly comparable)
 * 4. Inventory ID ascending (deterministic tie-breaker)
 */
function selectOverlapSurvivor(
  toolA: NormalizedInventoryItem,
  toolB: NormalizedInventoryItem,
  coverageByItemId: ReadonlyMap<string, CapabilityCoverageItem[]>,
  pricingByItemId: ReadonlyMap<string, EvaluatedPricingItem>,
  budget: BudgetConstraints,
  fxRates: readonly ExplicitFxRate[]
): { survivor: NormalizedInventoryItem; redundant: NormalizedInventoryItem } {
  const statusDiff = getStatusRank(toolB.status) - getStatusRank(toolA.status);
  if (statusDiff !== 0) {
    return statusDiff > 0
      ? { survivor: toolB, redundant: toolA }
      : { survivor: toolA, redundant: toolB };
  }

  const covCount = (id: string): number =>
    (coverageByItemId.get(id) ?? []).filter(
      (c) => (c.status === 'covered' || c.status === 'partially_covered') && c.priority !== 'optional'
    ).length;

  const covDiff = covCount(toolB.id) - covCount(toolA.id);
  if (covDiff !== 0) {
    return covDiff > 0
      ? { survivor: toolB, redundant: toolA }
      : { survivor: toolA, redundant: toolB };
  }

  const priceA = pricingByItemId.get(toolA.id);
  const priceB = pricingByItemId.get(toolB.id);
  if (priceA && priceB) {
    const delta = calculateCostImpactDelta([priceA], [priceB], budget.currency, { fx_rates: fxRates });
    if (delta.comparable && delta.monthly_delta !== null && delta.monthly_delta !== 0) {
      // delta = priceB - priceA; if delta > 0 then priceA < priceB (A is cheaper)
      return delta.monthly_delta > 0
        ? { survivor: toolA, redundant: toolB }
        : { survivor: toolB, redundant: toolA };
    }
  }

  return toolA.id.localeCompare(toolB.id) <= 0
    ? { survivor: toolA, redundant: toolB }
    : { survivor: toolB, redundant: toolA };
}

// =============================================================================
// 3. Shared Lowest-Cost Eligible Plan Selector & Alternative Finder
// =============================================================================

export interface EvaluatedPlanCandidate {
  plan: PublicPricingPlan;
  pricing: EvaluatedPricingItem;
  integrationReport: IntegrationCompatibilityReport;
  comparableMonthlyAmount: number | null;
  incomparableReason: string | null;
}

export type RejectedPlanCategory =
  | 'excluded_current_plan'
  | 'integration_incompatible_or_unverified'
  | 'annual_commitment_disallowed'
  | 'over_budget_ceiling'
  | 'cumulative_budget_exceeded';

export interface RejectedPlanEvaluation {
  plan: PublicPricingPlan;
  rejection_category: RejectedPlanCategory;
  reason: string;
}

export interface EvaluatedAllPlansResult {
  comparablePassing: EvaluatedPlanCandidate[];
  incomparableOrUnverified: EvaluatedPlanCandidate[];
  rejectedPlans: RejectedPlanEvaluation[];
  integrationEligibleCount: number;
  hardRejectedCount: number;
}

export interface PlanSelectionResult {
  selectedPlan: PublicPricingPlan | null;
  pricing: EvaluatedPricingItem | null;
  integrationReport: IntegrationCompatibilityReport | null;
  selectionMode:
    | 'single_comparable'
    | 'lowest_comparable_cost'
    | 'conservative_fallback_uncomparable'
    | 'no_eligible_plan';
  limitations: string[];
}

export function evaluateAllPlansForProduct(params: {
  product: PublicProduct;
  plans: readonly PublicPricingPlan[];
  targetReqs: readonly ExtendedIntegrationRequirement[];
  publishedInts: PublicIntegration[];
  budget: BudgetConstraints;
  fxRates: readonly ExplicitFxRate[];
  qtyCtx: PricingQuantityContext | null;
  allowAnnualAmortization: boolean;
  excludePlanName?: string | null;
  baseMonthlyRetainedSpend?: number | null;
  baseSpendComparable?: boolean;
}): EvaluatedAllPlansResult {
  const {
    product,
    plans,
    targetReqs,
    publishedInts,
    budget,
    fxRates,
    qtyCtx,
    allowAnnualAmortization,
    excludePlanName,
    baseMonthlyRetainedSpend,
    baseSpendComparable,
  } = params;

  const budgetCurrency = normalizeCurrencyCode(budget.currency) ?? 'USD';
  const maxAllowed = budget.max_recurring_budget * getBudgetMultiplier(budget.budget_flexibility);
  const userMonthlyOnly =
    budget.max_acceptable_commitment === 'none' ||
    budget.max_acceptable_commitment === 'monthly' ||
    budget.billing_preference === 'monthly';

  const comparablePassing: EvaluatedPlanCandidate[] = [];
  const incomparableOrUnverified: EvaluatedPlanCandidate[] = [];
  const rejectedPlans: RejectedPlanEvaluation[] = [];
  let integrationEligibleCount = 0;
  let hardRejectedCount = 0;

  // Evaluate ALL plans deterministically rather than stopping at first alphabetical match
  const sortedPlans = [...plans].sort((a, b) => a.plan_name.localeCompare(b.plan_name));

  for (const planOption of sortedPlans) {
    if (excludePlanName && planOption.plan_name.toLowerCase() === excludePlanName.toLowerCase()) {
      rejectedPlans.push({
        plan: planOption,
        rejection_category: 'excluded_current_plan',
        reason: `Plan "${planOption.plan_name}" is the existing current plan.`,
      });
      continue;
    }

    // 1. Evaluate integration compatibility under this specific plan tier
    const planIntReport = evaluateIntegrationCompatibility({
      source_tool_name: product.name,
      source_product_slug: product.slug,
      requirements: targetReqs,
      published_integrations: publishedInts,
      candidate_plan: planOption,
    });

    if (
      planIntReport.has_contradictions ||
      planIntReport.has_hard_incompatibility ||
      planIntReport.hard_constraint_outcome === 'fail' ||
      planIntReport.hard_constraint_outcome === 'requires_verification'
    ) {
      rejectedPlans.push({
        plan: planOption,
        rejection_category: 'integration_incompatible_or_unverified',
        reason: planIntReport.hard_constraint_rationale,
      });
      continue;
    }

    integrationEligibleCount++;

    // 2. Check commitment constraint explicitly (missing null/undefined commitment cannot verify compliance)
    if (planOption.annual_commitment === null || planOption.annual_commitment === undefined) {
      const dummyPrice = evaluatePublishedPlanPricing(planOption, product.name, qtyCtx, {
        target_currency: budgetCurrency,
        fx_rates: fxRates,
        allow_annual_to_monthly_amortization: allowAnnualAmortization,
      });
      incomparableOrUnverified.push({
        plan: planOption,
        pricing: dummyPrice,
        integrationReport: planIntReport,
        comparableMonthlyAmount: null,
        incomparableReason: `Plan "${planOption.plan_name}" has unverified contract commitment terms.`,
      });
      continue;
    }

    if (planOption.annual_commitment === true && userMonthlyOnly) {
      hardRejectedCount++;
      rejectedPlans.push({
        plan: planOption,
        rejection_category: 'annual_commitment_disallowed',
        reason: `Plan "${planOption.plan_name}" requires annual commitment, conflicting with monthly-only commitment preference.`,
      });
      continue;
    }

    // 3. Evaluate pricing via Phase 4.3 Pricing Engine
    const planPriceEval = evaluatePublishedPlanPricing(planOption, product.name, qtyCtx, {
      target_currency: budgetCurrency,
      fx_rates: fxRates,
      allow_annual_to_monthly_amortization: allowAnnualAmortization,
    });

    const singleBudgetCheck = isWithinSingleBudgetCeiling(
      planPriceEval,
      budget,
      fxRates,
      allowAnnualAmortization
    );

    if (singleBudgetCheck.outcome === 'fail') {
      hardRejectedCount++;
      rejectedPlans.push({
        plan: planOption,
        rejection_category: 'over_budget_ceiling',
        reason: singleBudgetCheck.reason,
      });
      continue;
    }

    if (
      singleBudgetCheck.outcome === 'requires_verification' ||
      (planPriceEval.pricing_state !== 'quantified_comparable' && planPriceEval.pricing_state !== 'free')
    ) {
      incomparableOrUnverified.push({
        plan: planOption,
        pricing: planPriceEval,
        integrationReport: planIntReport,
        comparableMonthlyAmount: null,
        incomparableReason: singleBudgetCheck.reason,
      });
      continue;
    }

    // Extract comparable recurring monthly figure in budgetCurrency
    let comparableMonthlyAmount = 0;
    if (planPriceEval.pricing_state === 'quantified_comparable' && planPriceEval.period_recurring_cost !== null) {
      if (planPriceEval.normalized_billing_interval === 'month') {
        comparableMonthlyAmount = planPriceEval.period_recurring_cost;
      } else if (
        planPriceEval.normalized_billing_interval === 'year' &&
        allowAnnualAmortization &&
        planPriceEval.is_annual_total_amount === true
      ) {
        comparableMonthlyAmount = planPriceEval.period_recurring_cost / 12;
      } else {
        incomparableOrUnverified.push({
          plan: planOption,
          pricing: planPriceEval,
          integrationReport: planIntReport,
          comparableMonthlyAmount: null,
          incomparableReason: `Billing interval "${planPriceEval.normalized_billing_interval}" on "${planOption.plan_name}" is not comparable to monthly budget.`,
        });
        continue;
      }

      if (planPriceEval.original_currency !== budgetCurrency) {
        if (planPriceEval.fx_conversion) {
          comparableMonthlyAmount =
            planPriceEval.normalized_billing_interval === 'month'
              ? planPriceEval.fx_conversion.converted_recurring_cost
              : (planPriceEval.period_recurring_cost / 12) * planPriceEval.fx_conversion.rate;
        } else {
          incomparableOrUnverified.push({
            plan: planOption,
            pricing: planPriceEval,
            integrationReport: planIntReport,
            comparableMonthlyAmount: null,
            incomparableReason: `Currency ${planPriceEval.original_currency ?? 'unknown'} on "${planOption.plan_name}" is incomparable with ${budgetCurrency} without sourced FX rate.`,
          });
          continue;
        }
      }
    }

    // 4. Cumulative budget check when retained baseline spend is established
    if (
      baseSpendComparable &&
      baseMonthlyRetainedSpend !== null &&
      baseMonthlyRetainedSpend !== undefined &&
      baseMonthlyRetainedSpend + comparableMonthlyAmount > maxAllowed
    ) {
      hardRejectedCount++;
      rejectedPlans.push({
        plan: planOption,
        rejection_category: 'cumulative_budget_exceeded',
        reason: `Retained spend (${formatCurrencyAmountText(baseMonthlyRetainedSpend)} ${budgetCurrency}) plus plan "${planOption.plan_name}" (${formatCurrencyAmountText(comparableMonthlyAmount)} ${budgetCurrency}) exceeds cumulative ceiling (${formatCurrencyAmountText(maxAllowed)} ${budgetCurrency}).`,
      });
      continue;
    }

    comparablePassing.push({
      plan: planOption,
      pricing: planPriceEval,
      integrationReport: planIntReport,
      comparableMonthlyAmount,
      incomparableReason: null,
    });
  }

  // Sort passing plans strictly by lowest comparable recurring cost first; tie-break by plan_name
  comparablePassing.sort((a, b) => {
    const diff = (a.comparableMonthlyAmount ?? 0) - (b.comparableMonthlyAmount ?? 0);
    if (diff !== 0) return diff;
    return a.plan.plan_name.localeCompare(b.plan.plan_name);
  });

  return {
    comparablePassing,
    incomparableOrUnverified,
    rejectedPlans,
    integrationEligibleCount,
    hardRejectedCount,
  };
}

export function selectLowestCostEligiblePlan(params: {
  product: PublicProduct;
  plans: readonly PublicPricingPlan[];
  targetReqs: readonly ExtendedIntegrationRequirement[];
  publishedInts: PublicIntegration[];
  budget: BudgetConstraints;
  fxRates: readonly ExplicitFxRate[];
  qtyCtx: PricingQuantityContext | null;
  allowAnnualAmortization: boolean;
  excludePlanName?: string | null;
  baseMonthlyRetainedSpend?: number | null;
  baseSpendComparable?: boolean;
}): PlanSelectionResult {
  const { product, plans, budget } = params;
  const budgetCurrency = normalizeCurrencyCode(budget.currency) ?? 'USD';
  const sortedPlans = [...plans].sort((a, b) => a.plan_name.localeCompare(b.plan_name));

  const {
    comparablePassing,
    incomparableOrUnverified,
    integrationEligibleCount,
    hardRejectedCount,
  } = evaluateAllPlansForProduct(params);

  // Case A: At least one plan has genuinely comparable verified pricing passing all constraints
  if (comparablePassing.length > 0) {
    const winner = comparablePassing[0]!;
    const limitations: string[] = [];

    if (incomparableOrUnverified.length > 0) {
      const skippedNames = incomparableOrUnverified.map((e) => e.plan.plan_name).join(', ');
      limitations.push(
        `Selected lowest comparable verified plan "${winner.plan.plan_name}" on ${product.name}; excluded ${incomparableOrUnverified.length} eligible plan(s) (${skippedNames}) whose pricing/commitment was incomparable or unverified.`
      );
    }

    return {
      selectedPlan: winner.plan,
      pricing: winner.pricing,
      integrationReport: winner.integrationReport,
      selectionMode: sortedPlans.length === 1 ? 'single_comparable' : 'lowest_comparable_cost',
      limitations,
    };
  }

  // Case B: Integration-eligible plans exist, but none have comparable budget-verified costs
  if (incomparableOrUnverified.length > 0) {
    const names = incomparableOrUnverified.map((e) => e.plan.plan_name).join(', ');
    const reasons = Array.from(
      new Set(incomparableOrUnverified.map((e) => e.incomparableReason).filter(Boolean))
    ).join(' ');
    return {
      selectedPlan: null,
      pricing: null,
      integrationReport: null,
      selectionMode: 'conservative_fallback_uncomparable',
      limitations: [
        `Conservative fallback for ${product.name}: integration-eligible plan(s) (${names}) lack comparable cost or commitment verification against ${budgetCurrency} budget (${reasons}).`,
      ],
    };
  }

  // Case C: Zero integration-eligible or budget-compatible plans exist
  const reasonNote =
    integrationEligibleCount === 0
      ? `No published plan for ${product.name} satisfies mandatory integration requirements.`
      : `All ${hardRejectedCount} integration-eligible plan(s) for ${product.name} fail budget or commitment limits.`;

  return {
    selectedPlan: null,
    pricing: null,
    integrationReport: null,
    selectionMode: 'no_eligible_plan',
    limitations: [reasonNote],
  };
}

interface EvaluatedAlternativeCandidate {
  product: PublicProduct;
  auditResult: CandidateAuditResult;
  scoringResult: DetailedScoringResult;
  plans: PublicPricingPlan[];
  selectedPlan: PublicPricingPlan;
  pricing: EvaluatedPricingItem;
  integrationReport: IntegrationCompatibilityReport;
  planLimitations: string[];
}

function findDefensibleAlternativeCandidate(
  requiredCapabilities: readonly string[],
  targetReqs: readonly ExtendedIntegrationRequirement[],
  excludeSlugs: ReadonlySet<string>,
  trustedProductsBySlug: ReadonlyMap<string, PublicProduct>,
  candidateEvaluationsBySlug: ReadonlyMap<string, CandidateAuditResult>,
  rankedCandidates: readonly DetailedScoringResult[],
  budget: BudgetConstraints,
  fxRates: readonly ExplicitFxRate[],
  quantityBySlug?: ReadonlyMap<string, PricingQuantityContext>,
  baseMonthlyRetainedSpend?: number | null,
  baseSpendComparable?: boolean,
  allowAnnualAmortization = false,
  outLimitations?: string[],
  catalogProvider: StackCatalogProvider = resolveStackCatalogProvider('published')
): EvaluatedAlternativeCandidate | null {
  // Ensure candidates strictly follow deterministic suitability ranking
  const sortedScoring = [...rankedCandidates].sort(compareSuitabilityResults);

  for (const scoreRes of sortedScoring) {
    const slug = scoreRes.candidate_product_slug;
    const slugLower = slug.toLowerCase();

    if (excludeSlugs.has(slugLower)) continue;

    // Crucial Layer 4 Governance Check: Product MUST exist in cleared getPublishedProducts()
    const pubProduct = trustedProductsBySlug.get(slugLower);
    if (!pubProduct) continue;

    const evalRes = candidateEvaluationsBySlug.get(slugLower);
    if (!evalRes) continue;

    // Hard constraint failures and insufficient-evidence suitability candidates are strictly ineligible
    if (evalRes.hard_constraints.has_failure) continue;
    if (scoreRes.status !== 'evaluated') continue;

    // Resolve capability names to canonical capability IDs from target requirements
    const reqIdByCap = new Map<string, CapabilityId>();
    for (const r of targetReqs) {
      if (r.capability_id && !reqIdByCap.has(r.capability)) {
        reqIdByCap.set(r.capability, r.capability_id);
      }
    }
    const requiredCapabilityIds = requiredCapabilities
      .map((cap) => {
        // If the capability is already a canonical capability_id, use it directly
        if (isCapabilityId(cap)) return cap;
        // Otherwise resolve from targetReqs
        return reqIdByCap.get(cap);
      })
      .filter((id): id is CapabilityId => Boolean(id));

    // Verify Layer 4 published capability evidence covers all target required capabilities
    // by canonical capability_id equality. No fuzzy text matching on primary_use_cases.
    const pubEvidence = getPublishedCapabilityEvidenceBySlug(pubProduct.slug);
    if (!pubEvidence || pubEvidence.claims.length === 0) continue;

    const coversAll =
      requiredCapabilityIds.length > 0 &&
      requiredCapabilityIds.every((capId) =>
        pubEvidence.claims.some(
          (c) => c.capability_id === capId && c.verification_status !== 'unverified'
        )
      );
    if (!coversAll) continue;

    const pubPlans = catalogProvider.getPublishedPricingPlans(pubProduct.slug);
    const pubInts = catalogProvider.getPublishedIntegrations(pubProduct.slug);

    if (pubPlans.length === 0) {
      outLimitations?.push(
        `Candidate ${pubProduct.name} (${pubProduct.slug}) has no published pricing plans; pricing verification required.`
      );
      continue;
    }

    // For single-plan products, Phase 4.2 hard constraints must also pass strictly
    if (pubPlans.length === 1 && evalRes.hard_constraints.overall_outcome !== 'pass') {
      continue;
    }

    const qtyCtx = quantityBySlug?.get(pubProduct.slug) ?? quantityBySlug?.get(slugLower) ?? null;

    // Evaluate all plans deterministically and pick lowest comparable eligible cost
    const planSelection = selectLowestCostEligiblePlan({
      product: pubProduct,
      plans: pubPlans,
      targetReqs,
      publishedInts: pubInts,
      budget,
      fxRates,
      qtyCtx,
      allowAnnualAmortization,
      baseMonthlyRetainedSpend,
      baseSpendComparable,
    });

    if (planSelection.limitations.length > 0) {
      outLimitations?.push(...planSelection.limitations);
    }

    if (!planSelection.selectedPlan || !planSelection.pricing || !planSelection.integrationReport) {
      continue;
    }

    return {
      product: pubProduct,
      auditResult: evalRes,
      scoringResult: scoreRes,
      plans: pubPlans,
      selectedPlan: planSelection.selectedPlan,
      pricing: planSelection.pricing,
      integrationReport: planSelection.integrationReport,
      planLimitations: planSelection.limitations,
    };
  }

  return null;
}

// =============================================================================
// 4. Primary Action Resolution Engine
// =============================================================================

/**
 * Deterministically resolves the six approved GTM Stack Builder optimization actions:
 * keep | configure | consolidate | replace | add | investigate
 * 
 * Invariants:
 * 1. Consumes normalized inventory, requirements, Phase 4.2 audit results, Phase 4.3 pricing,
 *    and Phase 4.3 integration compatibility results.
 * 2. Enforces Layer 4 governance internally via getPublishedProducts() / pricing / integrations:
 *    never invents products, capabilities, or pricing.
 * 3. Keeps explanations traceable to requirement IDs, evidence references, and rule IDs.
 * 4. Preserves 100% deterministic outputs across reordered input arrays.
 * 5. Does NOT generate a phased roadmap (roadmap orchestration belongs strictly to Phase 4.4).
 */
export function resolveStackActions(input: ActionResolutionInput): ActionResolutionSummary {
  const budgetCurrency = normalizeCurrencyCode(input.budget.currency) ?? 'USD';
  const fxRates = input.fx_rates ?? [];
  const allowAnnualAmortization = input.allow_annual_to_monthly_amortization ?? false;

  // 1. Resolve Layer 4 cleared public catalogue directly inside engine boundary
  const catalogProvider = resolveStackCatalogProvider(input.catalog_mode);
  const publishedProducts = catalogProvider.getPublishedProducts();
  const trustedProductsBySlug = new Map<string, PublicProduct>();
  for (const prod of publishedProducts) {
    trustedProductsBySlug.set(prod.slug.toLowerCase(), prod);
  }

  // Sort inputs deterministically so output never depends on caller ordering
  const sortedInventory = [...input.normalized_inventory].sort((a, b) => a.id.localeCompare(b.id));
  const sortedReqs = [...input.requirements].sort((a, b) => {
    const pDiff = getPrioritySortRank(a.priority) - getPrioritySortRank(b.priority);
    if (pDiff !== 0) return pDiff;
    return a.id.localeCompare(b.id);
  });
  const sortedCoverage = [...input.capability_coverage].sort((a, b) => {
    const pDiff = getPrioritySortRank(a.priority) - getPrioritySortRank(b.priority);
    if (pDiff !== 0) return pDiff;
    return a.requirement_id.localeCompare(b.requirement_id);
  });
  const sortedOverlaps = [...input.overlaps].sort((a, b) => a.id.localeCompare(b.id));

  const candidateEvalsBySlug = new Map<string, CandidateAuditResult>();
  for (const ce of input.candidate_evaluations) {
    candidateEvalsBySlug.set(ce.candidate_product_slug.toLowerCase(), ce);
  }

  // Map requirements & capability coverage per inventory item
  const reqById = new Map<string, ExtendedIntegrationRequirement>();
  for (const r of sortedReqs) {
    reqById.set(r.id, r);
  }

  const coverageByItemId = new Map<string, CapabilityCoverageItem[]>();
  for (const item of sortedInventory) {
    coverageByItemId.set(item.id, []);
  }
  for (const cov of sortedCoverage) {
    for (const invId of cov.covering_inventory_ids) {
      const list = coverageByItemId.get(invId) ?? [];
      list.push(cov);
      coverageByItemId.set(invId, list);
    }
  }

  // Evaluate Pricing & Integration Compatibility per inventory item using Phase 4.3 engines
  const inventoryPricingById = new Map<string, EvaluatedPricingItem>();
  const inventoryIntegrationById = new Map<string, IntegrationCompatibilityReport>();

  for (const item of sortedInventory) {
    const pricing =
      input.inventory_pricing_by_id?.get(item.id) ??
      evaluateInventoryItemPricing(item, {
        target_currency: budgetCurrency,
        fx_rates: fxRates,
        allow_annual_to_monthly_amortization: allowAnnualAmortization,
      });
    inventoryPricingById.set(item.id, pricing);

    const existingIntReport = input.integration_compatibility_by_inventory_id?.get(item.id);
    if (existingIntReport) {
      inventoryIntegrationById.set(item.id, existingIntReport);
    } else {
      const pubInts =
        item.source === 'published_catalogue' && item.product_slug && trustedProductsBySlug.has(item.product_slug.toLowerCase())
          ? catalogProvider.getPublishedIntegrations(item.product_slug)
          : [];
      const pubPlans =
        item.source === 'published_catalogue' && item.product_slug && trustedProductsBySlug.has(item.product_slug.toLowerCase())
          ? catalogProvider.getPublishedPricingPlans(item.product_slug)
          : [];
      const matchedPlan = item.current_plan
        ? pubPlans.find((p) => p.plan_name.toLowerCase() === item.current_plan?.toLowerCase()) ??
          (pubPlans.length === 1 ? pubPlans[0] : null)
        : pubPlans.length === 1
        ? pubPlans[0]
        : null;

      // Filter requirements targeting tools relevant to this item or its claimed category
      const itemIntReport = evaluateIntegrationCompatibility({
        source_tool_name: item.product_name,
        source_product_slug: item.product_slug,
        requirements: sortedReqs.filter((r) => Boolean(r.required_integration)),
        published_integrations: pubInts,
        candidate_plan: matchedPlan,
        user_reported_integrations: item.user_reported_integrations,
        inventory_item: item,
      });
      inventoryIntegrationById.set(item.id, itemIntReport);
    }
  }

  // Identify clear verified consolidation candidates up front deterministically
  const consolidationDirectives = new Map<
    string,
    { survivor: NormalizedInventoryItem; overlap: FunctionalOverlapItem }
  >();

  for (const overlap of sortedOverlaps) {
    // Requirement: Recommend consolidation ONLY when meaningful functional overlap is verified
    // and NEVER for 'unverified' or 'complementary' overlaps
    if (overlap.overlap_type !== 'direct' && overlap.overlap_type !== 'partial') {
      continue;
    }

    const itemA = sortedInventory.find((i) => i.id === overlap.inventory_ids[0]);
    const itemB = sortedInventory.find((i) => i.id === overlap.inventory_ids[1]);
    if (!itemA || !itemB) continue;

    // Neither item may have unresolved duplicate conflicts
    if ((itemA.conflicts?.length ?? 0) > 0 || (itemB.conflicts?.length ?? 0) > 0) continue;

    // Both tools must be Layer 4 cleared published products for verified consolidation safety
    const clearedA = itemA.source === 'published_catalogue' && itemA.product_slug && trustedProductsBySlug.has(itemA.product_slug.toLowerCase());
    const clearedB = itemB.source === 'published_catalogue' && itemB.product_slug && trustedProductsBySlug.has(itemB.product_slug.toLowerCase());
    if (!clearedA || !clearedB) continue;

    const { survivor, redundant } = selectOverlapSurvivor(
      itemA,
      itemB,
      coverageByItemId,
      inventoryPricingById,
      input.budget,
      fxRates
    );

    if (consolidationDirectives.has(redundant.id)) continue;

    // Capability preservation check: every mandatory/important capability tied to `redundant`
    // MUST be verifiably covered by `survivor` via canonical capability_id evidence claims.
    const redundantCovs = (coverageByItemId.get(redundant.id) ?? []).filter(
      (c) => c.priority === 'mandatory' || c.priority === 'important'
    );
    const survivorProduct = trustedProductsBySlug.get(survivor.product_slug!.toLowerCase());
    const survivorEvidence = survivorProduct ? getPublishedCapabilityEvidenceBySlug(survivorProduct.slug) : null;

    const allRequiredPreserved = redundantCovs.every((cov) => {
      if (cov.status !== 'covered') return false;
      if (!cov.capability_id) return false;
      if (!survivorEvidence) return false;
      return survivorEvidence.claims.some(
        (c) => c.capability_id === cov.capability_id && c.verification_status !== 'unverified'
      );
    });

    if (!allRequiredPreserved) continue;

    // Survivor must not have hard budget/constraint failures
    const survivorPricing = inventoryPricingById.get(survivor.id);
    if (survivorPricing) {
      const sBudget = isWithinSingleBudgetCeiling(survivorPricing, input.budget, fxRates, allowAnnualAmortization);
      if (sBudget.outcome === 'fail') continue;
    }

    consolidationDirectives.set(redundant.id, { survivor, overlap });
  }

  const decisions: ResolvedActionDecision[] = [];
  const limitations: string[] = [];
  const addressedRequirementIds = new Set<string>();
  const retainedToolSlugs = new Set<string>();
  const retainedPricingItems: EvaluatedPricingItem[] = [];

  // Pre-track existing tool slugs that aren't immediately eliminated so replacement/additions respect existing stack
  for (const item of sortedInventory) {
    if (!consolidationDirectives.has(item.id) && item.product_slug) {
      retainedToolSlugs.add(item.product_slug.toLowerCase());
    }
  }

  // ===========================================================================
  // Phase A: Resolve Per-Inventory-Item Decisions
  // ===========================================================================
  for (const item of sortedInventory) {
    const itemPricing = inventoryPricingById.get(item.id)!;
    const itemIntReport = inventoryIntegrationById.get(item.id)!;
    const itemCovs = coverageByItemId.get(item.id) ?? [];

    const isPublishedCleared = Boolean(
      item.source === 'published_catalogue' &&
        item.product_slug &&
        trustedProductsBySlug.has(item.product_slug.toLowerCase())
    );
    const pubProduct =
      isPublishedCleared && item.product_slug
        ? trustedProductsBySlug.get(item.product_slug.toLowerCase()) ?? null
        : null;

    const affectedReqIds = Array.from(new Set(itemCovs.map((c) => c.requirement_id))).sort();
    const affectedCapabilities = Array.from(new Set(itemCovs.map((c) => c.capability))).sort();

    const highestPriority = itemCovs.reduce<RequirementPriority>(
      (best, curr) =>
        getPrioritySortRank(curr.priority) < getPrioritySortRank(best) ? curr.priority : best,
      'optional'
    );

    // -------------------------------------------------------------------------
    // Rule 1: Consolidate redundant verified tool
    // -------------------------------------------------------------------------
    const consolidatePlan = consolidationDirectives.get(item.id);
    if (consolidatePlan) {
      const { survivor, overlap } = consolidatePlan;
      const delta = calculateCostImpactDelta([itemPricing], [], budgetCurrency, {
        fx_rates: fxRates,
        allow_annual_to_monthly_amortization: allowAnnualAmortization,
      });

      const risks: string[] = [
        `Consolidating ${item.product_name} into ${survivor.product_name} requires data export and workflow migration verification.`,
        'One-time migration effort is excluded from v1 recurring cost delta.',
      ];
      if (!delta.comparable) {
        risks.push('Cost savings delta cannot be fully quantified due to incomplete pricing or currency/interval mismatch.');
      }

      const actionItem = OptimizationActionItemSchema.parse({
        id: `act-consolidate-${item.id}`,
        action: 'consolidate',
        priority: mapRequirementPriorityToHorizon(highestPriority),
        target_inventory_id: item.id,
        recommended_product_slug: survivor.product_slug,
        recommended_plan_name: survivor.current_plan ?? null,
        rationale: `Consolidate ${item.product_name} into ${survivor.product_name}: verified ${overlap.overlap_type} functional overlap (${overlap.shared_capabilities.join(', ')}) established with all required capabilities preserved by ${survivor.product_name}.`,
        affected_capabilities:
          affectedCapabilities.length > 0 ? affectedCapabilities : [...overlap.shared_capabilities],
        estimated_cost_impact: delta,
        risks_and_dependencies: risks.sort(),
      });

      decisions.push({
        action_item: actionItem,
        decision_rule_id: 'ACT_CONSOLIDATE_VERIFIED_OVERLAP',
        affected_requirement_ids: affectedReqIds,
        evidence_references: [`overlap:${overlap.id}`, `inventory:${item.id}`, `survivor:${survivor.id}`],
      });
      continue;
    }

    // Track if this item has explicit unverified/conflicting conditions requiring Investigation
    const hasDuplicateConflict = (item.conflicts?.length ?? 0) > 0;
    const hasIntegrationContradiction = itemIntReport.has_contradictions;
    const hasUnverifiedOrUnknownClaims = itemCovs.some(
      (c) =>
        isUnverifiedOrUnknownCoverage(c.status) &&
        (c.priority === 'mandatory' || c.priority === 'important')
    );

    // Explicitly absent requirements directly tied to item, OR category-level absence when item covers no requirements cleanly
    const itemHasAnyVerifiedCovered = itemCovs.some((c) => c.status === 'covered');
    const categoryAbsentMandatoryCovs = !itemHasAnyVerifiedCovered
      ? sortedCoverage.filter(
          (c) =>
            c.status === 'not_covered' &&
            c.priority === 'mandatory' &&
            c.covering_inventory_ids.length === 0 &&
            Boolean(c.category && item.category && c.category === item.category)
        )
      : [];

    const hasExplicitMandatoryAbsence =
      itemCovs.some((c) => c.status === 'not_covered' && c.priority === 'mandatory') ||
      categoryAbsentMandatoryCovs.length > 0;
    const hasPartialCoverage = itemCovs.some((c) => c.status === 'partially_covered');

    const budgetCheck = isWithinSingleBudgetCeiling(
      itemPricing,
      input.budget,
      fxRates,
      allowAnnualAmortization
    );

    const hasVerifiedBudgetOrCommitmentFailure = budgetCheck.outcome === 'fail';
    const hasVerifiedIncompatibleMandatoryInt = itemIntReport.hard_constraint_outcome === 'fail';

    // Determine unverified vs contradicted states strictly BEFORE keep/replace
    if (hasDuplicateConflict) {
      const actionItem = OptimizationActionItemSchema.parse({
        id: `act-investigate-${item.id}`,
        action: 'investigate',
        priority: 'immediate',
        target_inventory_id: item.id,
        recommended_product_slug: null,
        recommended_plan_name: null,
        rationale: `Investigate unresolved duplicate inventory conflicts for ${item.product_name}: conflicting commercial/plan metadata detected (${item.conflicts!.map((c) => c.field).join(', ')}).`,
        affected_capabilities: affectedCapabilities,
        estimated_cost_impact: null,
        risks_and_dependencies: [
          'Verify exact billing amount, currency, interval, and plan tier across duplicate entries before optimizing.',
        ],
      });
      decisions.push({
        action_item: actionItem,
        decision_rule_id: 'ACT_INVESTIGATE_INVENTORY_CONFLICT',
        affected_requirement_ids: affectedReqIds,
        evidence_references: [`inventory_conflicts:${item.id}`],
      });
      continue;
    }

    if (hasIntegrationContradiction) {
      const actionItem = OptimizationActionItemSchema.parse({
        id: `act-investigate-${item.id}`,
        action: 'investigate',
        priority: 'immediate',
        target_inventory_id: item.id,
        recommended_product_slug: null,
        recommended_plan_name: null,
        rationale: `Investigate contradictory integration evidence for ${item.product_name}: ${itemIntReport.contradictions.map((c) => c.description).join(' ')}`,
        affected_capabilities: affectedCapabilities,
        estimated_cost_impact: null,
        risks_and_dependencies: itemIntReport.contradictions.map((c) => c.description).sort(),
      });
      decisions.push({
        action_item: actionItem,
        decision_rule_id: 'ACT_INVESTIGATE_INTEGRATION_UNCERTAIN_OR_CONTRADICTED',
        affected_requirement_ids: affectedReqIds,
        evidence_references: [`integration_contradiction:${item.id}`],
      });
      continue;
    }

    // Rule 2: User-reported tool OR uncleared catalogue reference relying on unverified capabilities
    // (Scenario 11 & Scenario 12 safety gate: user assertions must never auto-verify or force blind replacement without verification)
    if (
      item.source === 'user_reported' ||
      !isPublishedCleared ||
      hasUnverifiedOrUnknownClaims
    ) {
      // Wait: if verified explicit material failure ALSO exists alongside a cleared candidate replacement,
      // check whether user-reported conflict exists first!
      const conflictUnverifiedNotes: string[] = [];
      if (item.source === 'user_reported') {
        conflictUnverifiedNotes.push(
          `Tool "${item.product_name}" is user-reported with no Layer 4 verified catalogue record.`
        );
      } else if (!isPublishedCleared) {
        conflictUnverifiedNotes.push(
          `Catalogue reference "${item.product_slug ?? 'none'}" is not cleared under Layer 4 publication governance.`
        );
      }
      if (hasUnverifiedOrUnknownClaims) {
        conflictUnverifiedNotes.push(
          'Mandatory/important capabilities rely on unverified assertions or missing catalogue verification.'
        );
      }
      if (item.user_reported_integrations.length > 0) {
        conflictUnverifiedNotes.push(
          `User-reported integrations (${item.user_reported_integrations.join(', ')}) remain unverified assertions.`
        );
      }

      const actionItem = OptimizationActionItemSchema.parse({
        id: `act-investigate-${item.id}`,
        action: 'investigate',
        priority: mapRequirementPriorityToHorizon(highestPriority),
        target_inventory_id: item.id,
        recommended_product_slug: null,
        recommended_plan_name: null,
        rationale: `Investigate ${item.product_name}: ${conflictUnverifiedNotes.join(' ')} Confirm production capabilities, pricing, and integrations before retaining or replacing.`,
        affected_capabilities: affectedCapabilities,
        estimated_cost_impact: null,
        risks_and_dependencies: conflictUnverifiedNotes.sort(),
      });
      decisions.push({
        action_item: actionItem,
        decision_rule_id: 'ACT_INVESTIGATE_USER_REPORTED_OR_UNVERIFIED',
        affected_requirement_ids: affectedReqIds,
        evidence_references: [`provenance:${item.source}`, `inventory:${item.id}`],
      });
      continue;
    }

    // Check unverified pricing or missing FX rates before making financial retain/replace decisions
    if (budgetCheck.outcome === 'requires_verification') {
      const actionItem = OptimizationActionItemSchema.parse({
        id: `act-investigate-${item.id}`,
        action: 'investigate',
        priority: 'immediate',
        target_inventory_id: item.id,
        recommended_product_slug: null,
        recommended_plan_name: null,
        rationale: `Investigate pricing/currency verification for ${item.product_name}: ${budgetCheck.reason}`,
        affected_capabilities: affectedCapabilities,
        estimated_cost_impact: null,
        risks_and_dependencies: [...itemPricing.notes, budgetCheck.reason].sort(),
      });
      decisions.push({
        action_item: actionItem,
        decision_rule_id: 'ACT_INVESTIGATE_PRICING_OR_FX_INCOMPLETE',
        affected_requirement_ids: affectedReqIds,
        evidence_references: [`pricing:${itemPricing.pricing_state}`, `inventory:${item.id}`],
      });
      continue;
    }

    // -------------------------------------------------------------------------
    // Rule 3: Material verified failure -> Replace ONLY when defensible alternative exists
    // -------------------------------------------------------------------------
    if (
      hasVerifiedBudgetOrCommitmentFailure ||
      hasVerifiedIncompatibleMandatoryInt ||
      hasExplicitMandatoryAbsence
    ) {
      const failureReasons: string[] = [];
      if (hasVerifiedBudgetOrCommitmentFailure) failureReasons.push(budgetCheck.reason);
      if (hasVerifiedIncompatibleMandatoryInt) failureReasons.push(itemIntReport.hard_constraint_rationale);
      if (hasExplicitMandatoryAbsence) {
        const missingCaps = [
          ...itemCovs.filter((c) => c.status === 'not_covered' && c.priority === 'mandatory'),
          ...categoryAbsentMandatoryCovs,
        ].map((c) => c.capability);
        failureReasons.push(`Verified absence of mandatory capability: ${Array.from(new Set(missingCaps)).join(', ')}.`);
      }

      const requiredForReplacement = Array.from(
       new Set([
           ...itemCovs
             .filter((c) => c.priority === 'mandatory' || c.priority === 'important')
             .map((c) => c.capability_id ?? c.capability),
          ...categoryAbsentMandatoryCovs.map((c) => c.capability),
        ])
      );
      const targetIntReqs = sortedReqs.filter(
        (r) =>
          Boolean(r.required_integration) &&
          (affectedReqIds.includes(r.id) || r.priority === 'mandatory')
      );

      // Mark absent category requirements addressed if replacement covers them
      const replacementReqIds = Array.from(
        new Set([...affectedReqIds, ...categoryAbsentMandatoryCovs.map((c) => c.requirement_id)])
      ).sort();
      const replacementCapabilities = Array.from(
        new Set([...affectedCapabilities, ...categoryAbsentMandatoryCovs.map((c) => c.capability)])
      ).sort();

      // Find defensible Layer 4 cleared alternative evaluating all eligible plans deterministically
      const replacePlanLimitations: string[] = [];
      const alternative = findDefensibleAlternativeCandidate(
        requiredForReplacement,
        targetIntReqs,
        new Set(item.product_slug ? [item.product_slug.toLowerCase()] : []),
        trustedProductsBySlug,
        candidateEvalsBySlug,
        input.ranked_candidates,
        input.budget,
        fxRates,
        input.quantity_context_by_slug,
        null,
        false,
        allowAnnualAmortization,
        replacePlanLimitations,
        catalogProvider
      );

      if (replacePlanLimitations.length > 0) {
        limitations.push(...replacePlanLimitations);
      }

      if (alternative) {
        const delta = calculateCostImpactDelta([itemPricing], [alternative.pricing], budgetCurrency, {
          fx_rates: fxRates,
          allow_annual_to_monthly_amortization: allowAnnualAmortization,
        });

        for (const rid of replacementReqIds) addressedRequirementIds.add(rid);
        retainedToolSlugs.add(alternative.product.slug.toLowerCase());
        retainedPricingItems.push(alternative.pricing);

        const risks: string[] = [
          `Replacing ${item.product_name} with ${alternative.product.name} incurs one-time migration and implementation effort excluded from v1 recurring cost delta.`,
          ...alternative.planLimitations,
        ];
        if (!delta.comparable) {
          risks.push('Recurring cost comparison delta could not be fully quantified (incomplete pricing, missing FX rate, or interval mismatch).');
        }

        const actionItem = OptimizationActionItemSchema.parse({
          id: `act-replace-${item.id}`,
          action: 'replace',
          priority: 'immediate',
          target_inventory_id: item.id,
          recommended_product_slug: alternative.product.slug,
          recommended_plan_name: alternative.selectedPlan.plan_name,
          rationale: `Replace ${item.product_name} with verified catalogue alternative ${alternative.product.name}: ${failureReasons.join(' ')} Alternative passes hard constraints and verified suitability evaluation.`,
          affected_capabilities: replacementCapabilities,
          estimated_cost_impact: delta,
          risks_and_dependencies: Array.from(new Set(risks)).sort(),
        });

        decisions.push({
          action_item: actionItem,
          decision_rule_id: 'ACT_REPLACE_WITH_VERIFIED_ALTERNATIVE',
          affected_requirement_ids: replacementReqIds,
          evidence_references: [
            `inventory:${item.id}`,
            `candidate:${alternative.product.slug}`,
            `scoring:${alternative.scoringResult.scoring_config_version}`,
          ],
        });
      } else {
        // Guard: Never invent a replacement when no cleared alternative meets all constraints
        limitations.push(
          `Material issue identified for ${item.product_name}, but zero Layer 4 cleared catalogue alternatives pass all constraints.`
        );
        const actionItem = OptimizationActionItemSchema.parse({
          id: `act-investigate-${item.id}`,
          action: 'investigate',
          priority: 'immediate',
          target_inventory_id: item.id,
          recommended_product_slug: null,
          recommended_plan_name: null,
          rationale: `Investigate replacement options for ${item.product_name}: ${failureReasons.join(' ')} No verified Layer 4 catalogue candidate currently satisfies all requirements and budget constraints.${replacePlanLimitations.length > 0 ? ` ${replacePlanLimitations.join(' ')}` : ''}`,
          affected_capabilities: replacementCapabilities,
          estimated_cost_impact: null,
          risks_and_dependencies: Array.from(
            new Set([
              ...failureReasons,
              'No cleared catalogue replacement candidate verified.',
              ...replacePlanLimitations,
            ])
          ).sort(),
        });
        decisions.push({
          action_item: actionItem,
          decision_rule_id: 'ACT_INVESTIGATE_NO_VERIFIED_REPLACEMENT',
          affected_requirement_ids: replacementReqIds,
          evidence_references: [`inventory:${item.id}`, 'catalogue:no_eligible_replacement'],
        });
      }
      continue;
    }

    // -------------------------------------------------------------------------
    // Rule 4: Integration unverified / unknown mechanism without hard fail -> check same-product tier upgrade OR Investigate
    // -------------------------------------------------------------------------
    if (itemIntReport.hard_constraint_outcome === 'requires_verification') {
      // Check if failure is ONLY plan_dependent AND same product publishes an eligible upgrade tier within budget!
      const onlyPlanDependent =
        itemIntReport.entries.length > 0 &&
        itemIntReport.entries
          .filter((e) => e.is_unverified)
          .every((e) => e.compatibility_outcome === 'plan_dependent');

      let upgradeSelection: PlanSelectionResult | null = null;

      if (onlyPlanDependent && pubProduct) {
        const allPlans = catalogProvider.getPublishedPricingPlans(pubProduct.slug);
        const mandatoryIntReqs = sortedReqs.filter(
          (r) => Boolean(r.required_integration) && r.priority === 'mandatory'
        );
        const qtyCtx =
          input.quantity_context_by_slug?.get(pubProduct.slug) ??
          (item.billing_basis === 'seat'
            ? { confirmed_seats: item.seat_count ?? null }
            : item.billing_basis === 'user'
            ? { confirmed_users: item.seat_count ?? null }
            : null);

        upgradeSelection = selectLowestCostEligiblePlan({
          product: pubProduct,
          plans: allPlans,
          targetReqs: mandatoryIntReqs,
          publishedInts: catalogProvider.getPublishedIntegrations(pubProduct.slug),
          budget: input.budget,
          fxRates,
          qtyCtx,
          allowAnnualAmortization,
          excludePlanName: item.current_plan ?? null,
        });

        if (upgradeSelection.limitations.length > 0) {
          limitations.push(...upgradeSelection.limitations);
        }
      }

      if (upgradeSelection?.selectedPlan && upgradeSelection.pricing) {
        const upgradePlan = upgradeSelection.selectedPlan;
        const upgradePrice = upgradeSelection.pricing;
        const delta = calculateCostImpactDelta([itemPricing], [upgradePrice], budgetCurrency, {
          fx_rates: fxRates,
          allow_annual_to_monthly_amortization: allowAnnualAmortization,
        });
        for (const rid of affectedReqIds) addressedRequirementIds.add(rid);
        retainedPricingItems.push(upgradePrice);

        const upgradeRisks = [
          'Requires plan tier upgrade on existing subscription rather than full platform migration.',
          ...upgradeSelection.limitations,
        ];

        const actionItem = OptimizationActionItemSchema.parse({
          id: `act-configure-${item.id}`,
          action: 'configure',
          priority: mapRequirementPriorityToHorizon(highestPriority),
          target_inventory_id: item.id,
          recommended_product_slug: item.product_slug,
          recommended_plan_name: upgradePlan.plan_name,
          rationale: `Configure / upgrade existing ${item.product_name} to "${upgradePlan.plan_name}" tier: unlocks verified mandatory integration compatibility at lowest comparable cost while remaining within budget limits.`,
          affected_capabilities: affectedCapabilities,
          estimated_cost_impact: delta,
          risks_and_dependencies: Array.from(new Set(upgradeRisks)).sort(),
        });
        decisions.push({
          action_item: actionItem,
          decision_rule_id: 'ACT_CONFIGURE_PLAN_UPGRADE',
          affected_requirement_ids: affectedReqIds,
          evidence_references: [`inventory:${item.id}`, `plan_upgrade:${upgradePlan.plan_name}`],
        });
      } else {
        const extraLimitationNotes = upgradeSelection?.limitations ?? [];
        const upgradeRuleId: ActionDecisionRuleId =
          upgradeSelection?.selectionMode === 'conservative_fallback_uncomparable'
            ? 'ACT_INVESTIGATE_PRICING_OR_FX_INCOMPLETE'
            : 'ACT_INVESTIGATE_INTEGRATION_UNCERTAIN_OR_CONTRADICTED';
        const actionItem = OptimizationActionItemSchema.parse({
          id: `act-investigate-${item.id}`,
          action: 'investigate',
          priority: mapRequirementPriorityToHorizon(highestPriority),
          target_inventory_id: item.id,
          recommended_product_slug: null,
          recommended_plan_name: null,
          rationale: `Investigate unverified integration compatibility for ${item.product_name}: ${itemIntReport.hard_constraint_rationale}${extraLimitationNotes.length > 0 ? ` ${extraLimitationNotes.join(' ')}` : ''}`,
          affected_capabilities: affectedCapabilities,
          estimated_cost_impact: null,
          risks_and_dependencies: Array.from(new Set([...itemIntReport.limitations, ...extraLimitationNotes])).sort(),
        });
        decisions.push({
          action_item: actionItem,
          decision_rule_id: upgradeRuleId,
          affected_requirement_ids: affectedReqIds,
          evidence_references: [`integration_unverified:${item.id}`],
        });
      }
      continue;
    }

    // -------------------------------------------------------------------------
    // Rule 5: Configure or improve (verified partial integration setup OR partial capability coverage)
    // -------------------------------------------------------------------------
    const hasPartialIntegrationSetup =
      itemIntReport.verified_partial_count > 0 && itemIntReport.hard_constraint_outcome === 'pass';

    if (hasPartialIntegrationSetup || hasPartialCoverage) {
      for (const rid of affectedReqIds) addressedRequirementIds.add(rid);
      retainedPricingItems.push(itemPricing);

      const ruleId: ActionDecisionRuleId = hasPartialIntegrationSetup
        ? 'ACT_CONFIGURE_INTEGRATION_SETUP'
        : 'ACT_CONFIGURE_ENABLE_CAPABILITY';

      const detailParts: string[] = [];
      if (hasPartialIntegrationSetup) {
        const setupTargets = itemIntReport.entries
          .filter((e) => e.is_partial_compatible)
          .map((e) => `${e.target_tool_name} (${e.compatibility_item.mechanism})`);
        detailParts.push(`Configure verified non-native integration connectors: ${setupTargets.join(', ')}.`);
      }
      if (hasPartialCoverage) {
        const partialCaps = itemCovs
          .filter((c) => c.status === 'partially_covered')
          .map((c) => c.capability);
        detailParts.push(`Enable or configure verified partial capabilities: ${partialCaps.join(', ')}.`);
      }

      const actionItem = OptimizationActionItemSchema.parse({
        id: `act-configure-${item.id}`,
        action: 'configure',
        priority: mapRequirementPriorityToHorizon(highestPriority),
        target_inventory_id: item.id,
        recommended_product_slug: item.product_slug,
        recommended_plan_name: item.current_plan ?? null,
        rationale: `Configure and improve existing ${item.product_name}: ${detailParts.join(' ')} Retains current viable software spend.`,
        affected_capabilities: affectedCapabilities,
        estimated_cost_impact: calculateCostImpactDelta([itemPricing], [itemPricing], budgetCurrency, {
          fx_rates: fxRates,
          allow_annual_to_monthly_amortization: allowAnnualAmortization,
        }),
        risks_and_dependencies: ['Implementation configuration effort required; no vendor replacement needed.'],
      });
      decisions.push({
        action_item: actionItem,
        decision_rule_id: ruleId,
        affected_requirement_ids: affectedReqIds,
        evidence_references: [`inventory:${item.id}`, `catalogue:published:${item.product_slug}`],
      });
      continue;
    }

    // -------------------------------------------------------------------------
    // Rule 6: Unused paid tool with zero mapped requirements -> Investigate waste
    // -------------------------------------------------------------------------
    if (
      affectedReqIds.length === 0 &&
      sortedReqs.length > 0 &&
      itemPricing.pricing_state === 'quantified_comparable' &&
      (itemPricing.period_recurring_cost ?? 0) > 0
    ) {
      const actionItem = OptimizationActionItemSchema.parse({
        id: `act-investigate-${item.id}`,
        action: 'investigate',
        priority: 'near_term',
        target_inventory_id: item.id,
        recommended_product_slug: null,
        recommended_plan_name: null,
        rationale: `Investigate utilization of ${item.product_name}: incurs recurring spend (${itemPricing.period_recurring_cost} ${itemPricing.original_currency}/${itemPricing.normalized_billing_interval}) with zero mapped GTM requirements.`,
        affected_capabilities: [],
        estimated_cost_impact: null,
        risks_and_dependencies: ['Verify active team usage before renewal or retirement.'],
      });
      decisions.push({
        action_item: actionItem,
        decision_rule_id: 'ACT_INVESTIGATE_UNMAPPED_SPEND',
        affected_requirement_ids: [],
        evidence_references: [`inventory:${item.id}`, 'requirements:unmapped'],
      });
      continue;
    }

    // -------------------------------------------------------------------------
    // Rule 7: Keep verified viable tool
    // -------------------------------------------------------------------------
    for (const rid of affectedReqIds) addressedRequirementIds.add(rid);
    retainedPricingItems.push(itemPricing);

    const actionItem = OptimizationActionItemSchema.parse({
      id: `act-keep-${item.id}`,
      action: 'keep',
      priority: mapRequirementPriorityToHorizon(highestPriority),
      target_inventory_id: item.id,
      recommended_product_slug: item.product_slug,
      recommended_plan_name: item.current_plan ?? null,
      rationale: `Retain existing ${item.product_name}: verified catalogue evidence supports covered capabilities (${affectedCapabilities.join(', ') || 'aligned role'}), fits budget/commitment limits, and avoids unnecessary migration cost.`,
      affected_capabilities: affectedCapabilities,
      estimated_cost_impact: calculateCostImpactDelta([itemPricing], [itemPricing], budgetCurrency, {
        fx_rates: fxRates,
        allow_annual_to_monthly_amortization: allowAnnualAmortization,
      }),
      risks_and_dependencies: [],
    });

    decisions.push({
      action_item: actionItem,
      decision_rule_id: 'ACT_KEEP_VERIFIED_TOOL',
      affected_requirement_ids: affectedReqIds,
      evidence_references: [
        `inventory:${item.id}`,
        ...(item.product_slug ? [`catalogue:published:${item.product_slug}`] : []),
        `pricing:${itemPricing.pricing_state}`,
      ],
    });
  }

  // ===========================================================================
  // Phase B: Resolve Remaining Unaddressed Capability Gaps ('add' vs 'investigate')
  // ===========================================================================
  const unaddressedGaps = sortedCoverage.filter(
    (cov) => cov.status !== 'covered' && !addressedRequirementIds.has(cov.requirement_id)
  );

  // Compute current comparable retained monthly spend for cumulative budget checking
  const retainedAgg = aggregateRecurringCosts(retainedPricingItems, {
    target_currency: budgetCurrency,
    fx_rates: fxRates,
    allow_annual_to_monthly_amortization: allowAnnualAmortization,
  });

  // Track capabilities fulfilled by additions added during this loop
  const gapRequirementsCoveredByAdds = new Map<
    string,
    {
      candidate: EvaluatedAlternativeCandidate;
      requirements: CapabilityCoverageItem[];
    }
  >();
  const unresolvedGaps: Array<{ gap: CapabilityCoverageItem; planLimitations: string[] }> = [];
  const investigatedReqIdsFromInventory = new Set<string>(
    decisions
      .filter((d) => d.action_item.action === 'investigate')
      .flatMap((d) => d.affected_requirement_ids)
  );

  // Re-evaluate cumulative spend as verified 'add' choices accrue
  let runningMonthlySpend = retainedAgg.comparable_total;
  const runningSpendComparable = retainedAgg.is_complete && retainedAgg.comparable_total !== null;

  for (const gap of unaddressedGaps) {
    // Check whether existing stack tools already claim or touch this requirement/category unverified
    const existingClaimOrOverlapExists = sortedInventory.some(
      (inv) =>
        gap.covering_inventory_ids.includes(inv.id) ||
(inv.source === 'user_reported' &&
          gap.category &&
          inv.category === gap.category &&
          isUnverifiedOrUnknownCoverage(gap.status))
    );

    if (existingClaimOrOverlapExists && isUnverifiedOrUnknownCoverage(gap.status)) {
      // Unverified claim in existing stack -> NEVER recommend adding duplicate; resolve to Investigate!
      unresolvedGaps.push({ gap, planLimitations: [] });
      continue;
    }

    // Substantiated gap: either explicit absence ('not_covered') OR zero existing tools claiming capability/category
    const reqSpec = reqById.get(gap.requirement_id);
    const targetReqs = reqSpec ? [reqSpec] : [];

    // Try selecting from already-added candidates in this audit run first (multi-role consolidation)
    let matchedAlreadyAdded: EvaluatedAlternativeCandidate | null = null;
    for (const addedEntry of gapRequirementsCoveredByAdds.values()) {
      const addedEvidence = getPublishedCapabilityEvidenceBySlug(addedEntry.candidate.product.slug);
      const gapCapId = gap.capability_id ?? null;
      if (
        gapCapId &&
        addedEvidence &&
        addedEvidence.claims.some(
          (c) => c.capability_id === gapCapId && c.verification_status !== 'unverified'
        )
      ) {
        // Also verify integrations for this gap requirement
        const extraInt = evaluateIntegrationCompatibility({
          source_tool_name: addedEntry.candidate.product.name,
          source_product_slug: addedEntry.candidate.product.slug,
          requirements: targetReqs,
          published_integrations: catalogProvider.getPublishedIntegrations(addedEntry.candidate.product.slug),
          candidate_plan: addedEntry.candidate.selectedPlan,
        });
        if (extraInt.hard_constraint_outcome === 'pass' || extraInt.hard_constraint_outcome === 'not_applicable') {
          matchedAlreadyAdded = addedEntry.candidate;
          break;
        }
      }
    }

    if (matchedAlreadyAdded) {
      const slug = matchedAlreadyAdded.product.slug;
      const existing = gapRequirementsCoveredByAdds.get(slug)!;
      existing.requirements.push(gap);
      addressedRequirementIds.add(gap.requirement_id);
      continue;
    }

    // Search Layer 4 cleared candidate pool for substantiated capability gap evaluating all plans
    const gapFallbackLimitations: string[] = [];
    const candidate = findDefensibleAlternativeCandidate(
      [gap.capability_id ?? gap.capability],
      targetReqs,
      retainedToolSlugs,
      trustedProductsBySlug,
      candidateEvalsBySlug,
      input.ranked_candidates,
      input.budget,
      fxRates,
      input.quantity_context_by_slug,
      runningMonthlySpend,
      runningSpendComparable,
      allowAnnualAmortization,
      gapFallbackLimitations,
      catalogProvider
    );

    if (gapFallbackLimitations.length > 0) {
      limitations.push(...gapFallbackLimitations);
    }

    if (candidate) {
      const slug = candidate.product.slug;
      gapRequirementsCoveredByAdds.set(slug, {
        candidate,
        requirements: [gap],
      });
      retainedToolSlugs.add(slug.toLowerCase());
      addressedRequirementIds.add(gap.requirement_id);

      // Update running monthly spend when quantified & comparable
      if (runningSpendComparable && runningMonthlySpend !== null) {
        if (candidate.pricing.pricing_state === 'quantified_comparable' && candidate.pricing.period_recurring_cost !== null) {
          let addAmount = candidate.pricing.period_recurring_cost;
          if (candidate.pricing.original_currency !== budgetCurrency && candidate.pricing.fx_conversion) {
            addAmount = candidate.pricing.fx_conversion.converted_recurring_cost;
          } else if (candidate.pricing.normalized_billing_interval === 'year' && allowAnnualAmortization) {
            addAmount = candidate.pricing.period_recurring_cost / 12;
          }
          if (candidate.pricing.original_currency === budgetCurrency || candidate.pricing.fx_conversion) {
            runningMonthlySpend += addAmount;
          }
        }
      }
    } else {
      // Substantiated gap OR unverified gap with no cleared candidate satisfying constraints -> Investigate!
      unresolvedGaps.push({ gap, planLimitations: gapFallbackLimitations });
    }
  }

  // Emit grouped 'add' actions sorted deterministically by candidate slug
  const sortedAddSlugs = Array.from(gapRequirementsCoveredByAdds.keys()).sort();
  for (const slug of sortedAddSlugs) {
    const entry = gapRequirementsCoveredByAdds.get(slug)!;
    const { candidate, requirements: coveredGaps } = entry;

    const topPriority = coveredGaps.reduce<RequirementPriority>(
      (best, curr) =>
        getPrioritySortRank(curr.priority) < getPrioritySortRank(best) ? curr.priority : best,
      'optional'
    );

    const gapReqIds = coveredGaps.map((g) => g.requirement_id).sort();
    const gapCaps = coveredGaps.map((g) => g.capability).sort();

    const delta = calculateCostImpactDelta([], [candidate.pricing], budgetCurrency, {
      fx_rates: fxRates,
      allow_annual_to_monthly_amortization: allowAnnualAmortization,
    });

    const actionItem = OptimizationActionItemSchema.parse({
      id: `act-add-${slug}`,
      action: 'add',
      priority: mapRequirementPriorityToHorizon(topPriority),
      target_inventory_id: null,
      recommended_product_slug: slug,
      recommended_plan_name: candidate.selectedPlan.plan_name,
      rationale: `Add verified catalogue product ${candidate.product.name} (${candidate.selectedPlan.plan_name}) to address substantiated capability gap(s): ${gapCaps.join(', ')}. Satisfies hard constraints and achieved evaluated suitability rank.`,
      affected_capabilities: gapCaps,
      estimated_cost_impact: delta,
      risks_and_dependencies: Array.from(
        new Set([
          'Verify implementation timeline and onboarding effort outside v1 recurring spend.',
          ...candidate.pricing.notes,
          ...candidate.planLimitations,
        ])
      ).sort(),
    });

    decisions.push({
      action_item: actionItem,
      decision_rule_id: 'ACT_ADD_FOR_SUBSTANTIATED_GAP',
      affected_requirement_ids: gapReqIds,
      evidence_references: [
        `catalogue:published:${slug}`,
        `scoring:${candidate.scoringResult.scoring_config_version}`,
      ],
    });
  }

  // Emit 'investigate' actions for unresolved gaps with insufficient/missing candidate or tool evidence
  // Avoid duplicate investigate decisions when the Phase A inventory decision already investigates this requirement
  for (const { gap, planLimitations } of unresolvedGaps) {
    if (investigatedReqIdsFromInventory.has(gap.requirement_id)) {
      continue;
    }
    const reasonText =
      publishedProducts.length === 0
        ? `Capability gap "${gap.capability}" cannot be resolved with a product addition because the approved public catalogue contains 0 Layer 4 cleared products.`
        : isUnverifiedOrUnknownCoverage(gap.status)
        ? `Existing stack tools in category or user assertions make "${gap.capability}" coverage unverified; confirm current capabilities before adding software.`
        : `No Layer 4 cleared catalogue product with verified evidence passes all constraints and budget limits for capability gap "${gap.capability}".`;

    const actionItem = OptimizationActionItemSchema.parse({
      id: `act-investigate-gap-${gap.requirement_id}`,
      action: 'investigate',
      priority: mapRequirementPriorityToHorizon(gap.priority),
      target_inventory_id: gap.covering_inventory_ids[0] ?? null,
      recommended_product_slug: null,
      recommended_plan_name: null,
      rationale: `Investigate gap for "${gap.capability}": ${reasonText}${planLimitations.length > 0 ? ` ${planLimitations.join(' ')}` : ''}`,
      affected_capabilities: [gap.capability],
      estimated_cost_impact: null,
      risks_and_dependencies: Array.from(
        new Set([
          reasonText,
          'Manual verification or additional Layer 4 cleared product evidence required.',
          ...planLimitations,
        ])
      ).sort(),
    });

    decisions.push({
      action_item: actionItem,
      decision_rule_id: 'ACT_INVESTIGATE_GAP_INSUFFICIENT_EVIDENCE',
      affected_requirement_ids: [gap.requirement_id],
      evidence_references: [`gap:${gap.requirement_id}`, `status:${gap.status}`],
    });
  }

  // Deterministic action sorting across reordered input arrays
  const ACTION_ORDER: Record<OptimizationActionType, number> = {
    replace: 1,
    consolidate: 2,
    configure: 3,
    keep: 4,
    add: 5,
    investigate: 6,
  };

  decisions.sort((a, b) => {
    const pDiff =
      getPrioritySortRank(a.action_item.priority === 'immediate' ? 'mandatory' : a.action_item.priority === 'near_term' ? 'important' : 'optional') -
      getPrioritySortRank(b.action_item.priority === 'immediate' ? 'mandatory' : b.action_item.priority === 'near_term' ? 'important' : 'optional');
    if (pDiff !== 0) return pDiff;

    const actDiff = ACTION_ORDER[a.action_item.action] - ACTION_ORDER[b.action_item.action];
    if (actDiff !== 0) return actDiff;

    return a.action_item.id.localeCompare(b.action_item.id);
  });

  const counts_by_action: Record<OptimizationActionType, number> = {
    keep: 0,
    configure: 0,
    consolidate: 0,
    replace: 0,
    add: 0,
    investigate: 0,
  };
  for (const d of decisions) {
    counts_by_action[d.action_item.action]++;
  }

  return {
    total_decisions: decisions.length,
    counts_by_action,
    decisions,
    actions: decisions.map((d) => d.action_item),
    unresolved_gaps_count: unresolvedGaps.length,
    evidence_limitations: Array.from(new Set(limitations)).sort(),
  };
}
