import { z } from 'zod';
import {
  getPublishedIntegrations,
  getPublishedPricingPlans,
  getPublishedProducts,
} from '@/lib/data/catalogue';
import type { PublicPricingPlan, PublicProduct } from '@/types/catalogue';
import type {
  BudgetConstraints,
  CapabilityCoverageItem,
  FunctionalOverlapItem,
} from '@/types/stack-builder';
import type {
  ActionDecisionRuleId,
  ActionResolutionSummary,
  EvaluatedAllPlansResult,
  ResolvedActionDecision,
} from './action-resolution';
import {
  ActionDecisionRuleIdSchema,
  capabilityMatchesProduct,
  evaluateAllPlansForProduct,
} from './action-resolution';
import type {
  CandidateAuditResult,
  DeterministicAuditOutput,
} from './deterministic-audit-engine';
import {
  evaluateIntegrationCompatibility,
  type ExtendedIntegrationRequirement,
  type IntegrationCompatibilityReport,
} from './integration-compatibility';
import type { NormalizedInventoryItem } from './inventory-normalization';
import {
  evaluateInventoryItemPricing,
  evaluatePublishedPlanPricing,
  normalizeCurrencyCode,
  type EvaluatedPricingItem,
  type ExplicitFxRate,
  type PricingQuantityContext,
} from './pricing-engine';
import { compareSuitabilityResults, type DetailedScoringResult } from './suitability-scoring';

// =============================================================================
// 1. Version & Schemas for Phase 4.4 Deterministic Explanation Generator
// =============================================================================

export const EXPLANATION_GENERATOR_VERSION = '0.4.0-phase4.4-explanation';

export const RejectedAlternativeReasonCodeSchema = z.enum([
  'hard_constraint_failure',
  'plan_dependency_unmet',
  'pricing_uncomparable_or_over_budget',
  'insufficient_evidence',
  'lower_suitability_score',
  'missing_capability_coverage',
]);
export type RejectedAlternativeReasonCode = z.infer<typeof RejectedAlternativeReasonCodeSchema>;

export const RejectedAlternativeSchema = z.object({
  candidate_slug: z.string().nullable(),
  candidate_name: z.string().min(1),
  plan_name: z.string().nullable(),
  rejection_reason_code: RejectedAlternativeReasonCodeSchema,
  reason: z.string().min(1),
});
export type RejectedAlternative = z.infer<typeof RejectedAlternativeSchema>;

export const ActionExplanationSchema = z.object({
  action_id: z.string().min(1),
  decision_rule_id: ActionDecisionRuleIdSchema,
  problem_addressed: z.string().min(1),
  audit_summary: z.string().min(1),
  supporting_evidence: z.array(z.string()),
  action_rationale: z.string().min(1),
  pricing_implications: z.array(z.string()),
  integration_implications: z.array(z.string()),
  known_limitations: z.array(z.string()),
  rejected_alternatives: z.array(RejectedAlternativeSchema),
});
export type ActionExplanation = z.infer<typeof ActionExplanationSchema>;

// =============================================================================
// 2. Public Interfaces
// =============================================================================

export interface ActionExplanationContext {
  decision: ResolvedActionDecision;
  audit: DeterministicAuditOutput;
  requirements: readonly ExtendedIntegrationRequirement[];
  budget: BudgetConstraints;
  inventory_item?: NormalizedInventoryItem | null;
  item_pricing?: EvaluatedPricingItem | null;
  proposed_pricing?: EvaluatedPricingItem | null;
  item_integration_report?: IntegrationCompatibilityReport | null;
  proposed_integration_report?: IntegrationCompatibilityReport | null;
  fx_rates?: readonly ExplicitFxRate[];
  quantity_context_by_slug?: ReadonlyMap<string, PricingQuantityContext>;
  allow_annual_to_monthly_amortization?: boolean;
  excluded_candidate_slugs?: ReadonlySet<string>;
  base_monthly_retained_spend?: number | null;
  base_spend_comparable?: boolean;
}

export interface BatchExplanationParams {
  audit: DeterministicAuditOutput;
  action_resolution: ActionResolutionSummary;
  requirements: readonly ExtendedIntegrationRequirement[];
  budget: BudgetConstraints;
  fx_rates?: readonly ExplicitFxRate[];
  quantity_context_by_slug?: ReadonlyMap<string, PricingQuantityContext>;
  inventory_pricing_by_id?: ReadonlyMap<string, EvaluatedPricingItem>;
  integration_compatibility_by_inventory_id?: ReadonlyMap<string, IntegrationCompatibilityReport>;
  allow_annual_to_monthly_amortization?: boolean;
}

// =============================================================================
// 3. Deterministic Helper Functions
// =============================================================================

function dedupeSorted(values: readonly string[]): string[] {
  return Array.from(new Set(values.map((v) => v.trim()).filter((v) => v.length > 0))).sort();
}

function buildRuleRationale(
  ruleId: ActionDecisionRuleId,
  decision: ResolvedActionDecision,
  invItem: NormalizedInventoryItem | null,
  proposedProduct: PublicProduct | null
): string {
  const toolLabel = invItem?.product_name ?? decision.action_item.target_inventory_id ?? 'target stack item';
  const targetLabel =
    proposedProduct?.name ?? decision.action_item.recommended_product_slug ?? 'recommended option';
  const planLabel = decision.action_item.recommended_plan_name;

  switch (ruleId) {
    case 'ACT_KEEP_VERIFIED_TOOL':
      return `Selected "keep" (${ruleId}) because ${toolLabel} is backed by cleared catalogue evidence, satisfies mapped requirements within budget and commitment constraints, and avoids unnecessary migration disruption.`;
    case 'ACT_CONFIGURE_ENABLE_CAPABILITY':
      return `Selected "configure" (${ruleId}) because ${toolLabel} already supports verified partial capabilities that can be enabled without replacing an established stack tool.`;
    case 'ACT_CONFIGURE_INTEGRATION_SETUP':
      return `Selected "configure" (${ruleId}) because verified non-native integration mechanisms exist on ${toolLabel}, allowing connector setup rather than vendor replacement.`;
    case 'ACT_CONFIGURE_PLAN_UPGRADE':
      return `Selected "configure" (${ruleId}) to upgrade ${toolLabel}${planLabel ? ` to plan "${planLabel}"` : ''} because mandatory integrations depend strictly on a verified higher tier on the same product and remain within budget at lowest comparable eligible cost.`;
    case 'ACT_CONSOLIDATE_VERIFIED_OVERLAP':
      return `Selected "consolidate" (${ruleId}) because verified overlap establishes that mandatory and important capabilities on ${toolLabel} are preserved by surviving cleared tool ${targetLabel}.`;
    case 'ACT_REPLACE_WITH_VERIFIED_ALTERNATIVE':
      return `Selected "replace" (${ruleId}) only after verified material constraints failed on ${toolLabel} and cleared catalogue candidate ${targetLabel}${planLabel ? ` (plan "${planLabel}")` : ''} satisfied all hard constraints and lowest-cost eligible tier checks.`;
    case 'ACT_ADD_FOR_SUBSTANTIATED_GAP':
      return `Selected "add" (${ruleId}) because a substantiated capability gap cannot be met by current stack tools and cleared product ${targetLabel}${planLabel ? ` (plan "${planLabel}")` : ''} fits all requirements within cumulative budget headroom.`;
    case 'ACT_INVESTIGATE_INVENTORY_CONFLICT':
      return `Selected "investigate" (${ruleId}) because duplicate inventory records for ${toolLabel} contain conflicting commercial or plan metadata that must be reconciled before making spend or replacement decisions.`;
    case 'ACT_INVESTIGATE_USER_REPORTED_OR_UNVERIFIED':
      return `Selected "investigate" (${ruleId}) because ${toolLabel} relies on user-reported assertions or an uncleared catalogue reference; unverified claims cannot establish capability coverage or justify replacement.`;
    case 'ACT_INVESTIGATE_PRICING_OR_FX_INCOMPLETE':
      return `Selected "investigate" (${ruleId}) because commercial cost, contract commitment, quantity, interval, or FX conversion cannot be compared against budget without fabricating missing financial inputs.`;
    case 'ACT_INVESTIGATE_INTEGRATION_UNCERTAIN_OR_CONTRADICTED':
      return `Selected "investigate" (${ruleId}) because mandatory integration evidence for ${toolLabel} is contradictory, unverified, plan-ambiguous, or lacks an eligible tier.`;
    case 'ACT_INVESTIGATE_NO_VERIFIED_REPLACEMENT':
      return `Selected "investigate" (${ruleId}) because verified failures affect ${toolLabel}, yet zero Layer 4 cleared catalogue candidates satisfy all capability, integration, and budget constraints.`;
    case 'ACT_INVESTIGATE_GAP_INSUFFICIENT_EVIDENCE':
      return `Selected "investigate" (${ruleId}) because required capability gaps lack sufficient verified catalogue or tool evidence to recommend a confirmed addition or confirm existing user assertions.`;
    case 'ACT_INVESTIGATE_UNMAPPED_SPEND':
      return `Selected "investigate" (${ruleId}) because ${toolLabel} carries quantified recurring spend with zero mapped GTM requirements; verify active business necessity prior to renewal or retirement.`;
  }
}

function buildProblemAddressed(
  decision: ResolvedActionDecision,
  affectedCovs: readonly CapabilityCoverageItem[],
  matchingOverlaps: readonly FunctionalOverlapItem[],
  invItem: NormalizedInventoryItem | null
): string {
  const { decision_rule_id: ruleId, affected_requirement_ids: reqIds } = decision;

  if (affectedCovs.length > 0) {
    const details = affectedCovs
      .map((c) => `${c.capability} [${c.requirement_id}, ${c.priority}, coverage=${c.status}]`)
      .join('; ');
    if (ruleId === 'ACT_CONSOLIDATE_VERIFIED_OVERLAP' && matchingOverlaps.length > 0) {
      return `Redundant functional overlap across [${matchingOverlaps.map((o) => o.id).join(', ')}] affecting requirements: ${details}.`;
    }
    return `GTM requirement coverage/compliance for: ${details}.`;
  }

  if (reqIds.length > 0) {
    return `GTM requirement(s): ${reqIds.join(', ')}.`;
  }

  if (ruleId === 'ACT_INVESTIGATE_UNMAPPED_SPEND' && invItem) {
    return `Unmapped recurring software expenditure for "${invItem.product_name}" (${invItem.id}) with zero mapped requirements.`;
  }

  if (ruleId === 'ACT_INVESTIGATE_INVENTORY_CONFLICT' && invItem) {
    return `Conflicting duplicate inventory records detected for "${invItem.product_name}" (${invItem.id}).`;
  }

  if (matchingOverlaps.length > 0) {
    return `Functional overlap detected in overlap record(s): ${matchingOverlaps.map((o) => o.id).join(', ')}.`;
  }

  return `Stack evaluation item "${invItem?.product_name ?? decision.action_item.target_inventory_id ?? decision.action_item.id}": ${decision.action_item.rationale}`;
}

function buildAuditSummary(
  decision: ResolvedActionDecision,
  audit: DeterministicAuditOutput,
  invItem: NormalizedInventoryItem | null,
  isClearedCatalogueItem: boolean,
  affectedCovs: readonly CapabilityCoverageItem[],
  matchingOverlaps: readonly FunctionalOverlapItem[],
  proposedCandidateEval: CandidateAuditResult | null,
  proposedScore: DetailedScoringResult | null,
  intReport: IntegrationCompatibilityReport | null
): string {
  const parts: string[] = [];

  if (invItem) {
    if (invItem.source === 'user_reported') {
      parts.push(
        `Existing item "${invItem.product_name}" (${invItem.id}) has source "user_reported" (unverified assertions; excluded from verified catalogue evidence).`
      );
    } else if (!isClearedCatalogueItem) {
      parts.push(
        `Existing item "${invItem.product_name}" (${invItem.id}) references slug "${invItem.product_slug ?? 'none'}", which is NOT cleared under Layer 4 publication governance.`
      );
    } else {
      parts.push(
        `Existing item "${invItem.product_name}" (${invItem.id}) resolves to Layer 4 cleared product "${invItem.product_slug}".`
      );
    }

    if ((invItem.conflicts?.length ?? 0) > 0) {
      const fields = invItem.conflicts!.map((c) => c.field).join(', ');
      parts.push(`Duplicate inventory resolution detected conflicting fields: ${fields}.`);
    }
  } else {
    parts.push('No existing stack inventory item currently fulfills the target capability gap cleanly.');
  }

  if (affectedCovs.length > 0) {
    const statusSummary = affectedCovs
      .map((c) => `${c.requirement_id}: ${c.status}`)
      .join(', ');
    parts.push(`Capability coverage states: ${statusSummary}.`);
  }

  if (matchingOverlaps.length > 0) {
    const overlapSummary = matchingOverlaps
      .map(
        (o) =>
          `${o.id} (${o.overlap_type}; shared: ${o.shared_capabilities.join(', ') || 'none documented'})`
      )
      .join('; ');
    parts.push(`Overlap findings: ${overlapSummary}.`);
  }

  if (proposedCandidateEval) {
    const hc = proposedCandidateEval.hard_constraints;
    const scorePart =
      proposedScore && proposedScore.weighted_total !== null
        ? `weighted suitability score ${proposedScore.weighted_total} (status: ${proposedScore.status})`
        : `suitability status: ${proposedScore?.status ?? 'unavailable'}`;
    parts.push(
      `Proposed candidate "${proposedCandidateEval.product_name}" (${proposedCandidateEval.candidate_product_slug}): hard constraints ${hc.overall_outcome}, ${scorePart}.`
    );
  }

  if (intReport && intReport.total_requirements > 0) {
    parts.push(
      `Integration compatibility evaluation: hard_constraint_outcome=${intReport.hard_constraint_outcome}, verified_exact=${intReport.verified_exact_count}, verified_partial=${intReport.verified_partial_count}, contradictions=${intReport.contradictions.length}.`
    );
  }

  if (audit.candidate_evaluations.length === 0 && decision.action_item.action === 'investigate') {
    parts.push('Public cleared catalogue currently contains zero eligible candidate products.');
  }

  return parts.join(' ');
}

function formatSinglePricingLine(
  roleLabel: string,
  pricing: EvaluatedPricingItem,
  targetCurr: string,
  allowAmortization: boolean
): string[] {
  const lines: string[] = [];
  const commitmentLabel =
    pricing.annual_commitment === true
      ? 'annual commitment required'
      : pricing.annual_commitment === false
      ? 'no annual commitment required'
      : 'annual commitment unverified/unspecified';

  if (pricing.pricing_state === 'free') {
    lines.push(
      `${roleLabel} pricing for ${pricing.product_name}${pricing.plan_name ? ` (${pricing.plan_name})` : ''}: explicitly free (0 ${pricing.original_currency ?? targetCurr}); ${commitmentLabel}.`
    );
  } else if (pricing.pricing_state === 'quantified_comparable' && pricing.period_recurring_cost !== null) {
    const unitInfo =
      pricing.original_unit_price !== null
        ? `unit=${pricing.original_unit_price} ${pricing.original_currency ?? 'unknown'} per ${pricing.normalized_billing_basis}`
        : `recurring=${pricing.period_recurring_cost} ${pricing.original_currency ?? 'unknown'}`;
    const qtyInfo =
      pricing.effective_billable_quantity !== null
        ? `, effective_quantity=${pricing.effective_billable_quantity}`
        : '';
    lines.push(
      `${roleLabel} original recurring pricing for ${pricing.product_name}${pricing.plan_name ? ` (${pricing.plan_name})` : ''}: ${pricing.period_recurring_cost} ${pricing.original_currency ?? 'unknown'} per ${pricing.normalized_billing_interval} (${unitInfo}${qtyInfo}; billing basis: ${pricing.normalized_billing_basis}; ${commitmentLabel}).`
    );
  } else {
    lines.push(
      `${roleLabel} recurring cost for ${pricing.product_name}${pricing.plan_name ? ` (${pricing.plan_name})` : ''} is non-quantifiable (pricing_state=${pricing.pricing_state}, currency=${pricing.original_currency ?? 'missing'}, interval=${pricing.normalized_billing_interval}, basis=${pricing.normalized_billing_basis}; ${commitmentLabel}); zero numeric figure invented.`
    );
  }

  if (pricing.fx_conversion) {
    lines.push(
      `Derived FX conversion applied separately (${roleLabel.toLowerCase()}): ${pricing.fx_conversion.from_currency} -> ${pricing.fx_conversion.to_currency} @ ${pricing.fx_conversion.rate} = ${pricing.fx_conversion.converted_recurring_cost} (source: ${pricing.fx_conversion.source}, as_of: ${pricing.fx_conversion.as_of_timestamp}).`
    );
  } else if (pricing.fx_missing_for_target) {
    lines.push(
      `Original currency (${pricing.original_currency ?? 'unknown'}) differs from budget currency (${targetCurr}) without an explicit sourced FX rate; currency conversion withheld.`
    );
  }

  if (pricing.normalized_billing_interval === 'year' && !allowAmortization) {
    lines.push('Annual billing is preserved verbatim and not divided into monthly equivalents because annual amortization is disabled.');
  }

  if (pricing.excluded_non_recurring_fees.length > 0) {
    lines.push(
      `Excluded non-recurring fees (${pricing.excluded_non_recurring_fees.map((f) => `${f.category}: ${f.amount} ${f.currency ?? 'unknown'}`).join(', ')}) remain outside recurring software cost totals.`
    );
  }

  return lines;
}

function formatPricingImplications(
  decision: ResolvedActionDecision,
  itemPricing: EvaluatedPricingItem | null,
  proposedPricing: EvaluatedPricingItem | null,
  budget: BudgetConstraints,
  allowAmortization: boolean
): string[] {
  const lines: string[] = [];
  const delta = decision.action_item.estimated_cost_impact;
  const targetCurr = normalizeCurrencyCode(budget.currency) ?? 'USD';

  if (itemPricing && proposedPricing) {
    lines.push(...formatSinglePricingLine('Current', itemPricing, targetCurr, allowAmortization));
    lines.push(...formatSinglePricingLine('Proposed', proposedPricing, targetCurr, allowAmortization));
  } else {
    const singlePricing = proposedPricing ?? itemPricing;
    if (singlePricing) {
      const label = proposedPricing ? 'Proposed' : 'Current';
      lines.push(...formatSinglePricingLine(label, singlePricing, targetCurr, allowAmortization));
    }
  }

  const taxRefPricing = proposedPricing ?? itemPricing;
  if (taxRefPricing?.tax_treatment) {
    lines.push(`Documented tax treatment: ${taxRefPricing.tax_treatment}. User budget tax_inclusive=${String(budget.tax_inclusive)}.`);
  } else if (taxRefPricing) {
    lines.push(`Tax treatment unspecified on pricing record; user budget expects tax_inclusive=${String(budget.tax_inclusive)} without fabricated tax assumptions.`);
  }

  if (delta) {
    if (delta.comparable && delta.monthly_delta !== null) {
      lines.push(
        `Estimated recurring monthly impact: ${delta.monthly_delta > 0 ? `+${delta.monthly_delta}` : delta.monthly_delta} ${delta.currency}/month (comparable=true).`
      );
    } else {
      lines.push(
        `Recurring monthly delta against ${delta.currency} budget cannot be numerically compared (comparable=false, unpriced_items=${String(delta.unpriced_items)}).`
      );
    }
  } else if (decision.action_item.action === 'investigate') {
    lines.push('No recurring cost impact delta quantified while required financial or integration verification remains open.');
  }

  lines.push(
    'Implementation, data migration, and ongoing maintenance effort/fees remain strictly excluded from quantified recurring software totals.'
  );

  return dedupeSorted(lines);
}

function formatIntegrationImplications(
  invItem: NormalizedInventoryItem | null,
  report: IntegrationCompatibilityReport | null,
  affectedReqs: readonly ExtendedIntegrationRequirement[]
): string[] {
  const lines: string[] = [];

  if (report && report.entries.length > 0) {
    for (const entry of report.entries) {
      const item = entry.compatibility_item;
      const planDep = item.plan_dependency
        ? `, plan_dependency="${item.plan_dependency}"${entry.plan_dependency_ambiguity ? ' (ambiguous/unconfirmed)' : ''}`
        : '';
      lines.push(
        `Target "${entry.target_tool_name}" [${entry.requirement_id}]: outcome=${entry.compatibility_outcome}, status=${item.status}, mechanism=${item.mechanism}, directionality=${entry.documented_directionality}, trigger_model=${entry.documented_trigger_model}${planDep}.`
      );
    }
    for (const contradiction of report.contradictions) {
      lines.push(
        `Contradictory integration evidence for "${contradiction.target_tool_name}": ${contradiction.description}`
      );
    }
    for (const claim of report.user_reported_claims) {
      lines.push(
        `User-reported integration claim to "${claim.claimed_target}" on "${claim.source_tool_name}" (provenance=${claim.provenance}, verified=false)${claim.contradicts_catalogue && claim.contradiction_note ? `: ${claim.contradiction_note}` : ' remains unverified.'}`
      );
    }
  } else {
    const intReqs = affectedReqs.filter((r) => Boolean(r.required_integration));
    if (intReqs.length > 0) {
      for (const req of intReqs) {
        lines.push(
          `Integration requirement [${req.id}] for target "${req.required_integration!.target_tool_name}" requires mechanisms [${req.required_integration!.acceptable_mechanisms.join(', ')}] with unknown/unevaluated compatibility.`
        );
      }
    } else if (invItem && invItem.user_reported_integrations.length > 0) {
      lines.push(
        `User-reported integrations (${invItem.user_reported_integrations.join(', ')}) are unverified assertions.`
      );
    } else {
      lines.push('No mandatory integration requirement was implicated for this decision.');
    }
  }

  return dedupeSorted(lines);
}

function collectRejectedAlternatives(params: {
  decision: ResolvedActionDecision;
  audit: DeterministicAuditOutput;
  requirements: readonly ExtendedIntegrationRequirement[];
  budget: BudgetConstraints;
  invItem: NormalizedInventoryItem | null;
  trustedProductsBySlug: ReadonlyMap<string, PublicProduct>;
  fxRates: readonly ExplicitFxRate[];
  quantityContextBySlug?: ReadonlyMap<string, PricingQuantityContext>;
  allowAnnualAmortization: boolean;
  excludedCandidateSlugs: ReadonlySet<string>;
  baseMonthlyRetainedSpend: number | null;
  baseSpendComparable: boolean;
}): RejectedAlternative[] {
  const {
    decision,
    audit,
    requirements,
    budget,
    invItem,
    trustedProductsBySlug,
    fxRates,
    quantityContextBySlug,
    allowAnnualAmortization,
    excludedCandidateSlugs,
    baseMonthlyRetainedSpend,
    baseSpendComparable,
  } = params;

  const { action_item: act, decision_rule_id: ruleId, affected_requirement_ids: affectedReqIds } = decision;

  // Rejections apply only where tier or candidate product evaluation/selection actually occurs
  const supportsCandidateOrTierComparison =
    act.action === 'add' ||
    act.action === 'replace' ||
    ruleId === 'ACT_CONFIGURE_PLAN_UPGRADE' ||
    ruleId === 'ACT_INVESTIGATE_NO_VERIFIED_REPLACEMENT' ||
    ruleId === 'ACT_INVESTIGATE_GAP_INSUFFICIENT_EVIDENCE' ||
    ruleId === 'ACT_INVESTIGATE_PRICING_OR_FX_INCOMPLETE' ||
    ruleId === 'ACT_INVESTIGATE_INTEGRATION_UNCERTAIN_OR_CONTRADICTED';

  if (!supportsCandidateOrTierComparison) {
    return [];
  }

  const rejections: RejectedAlternative[] = [];
  const seenKeys = new Set<string>();
  const addRejection = (entry: RejectedAlternative) => {
    const key = `${entry.candidate_slug ?? ''}|${entry.candidate_name}|${entry.plan_name ?? ''}|${entry.rejection_reason_code}`;
    if (!seenKeys.has(key)) {
      seenKeys.add(key);
      rejections.push(entry);
    }
  };

  const reqById = new Map(requirements.map((r) => [r.id, r]));
  const affectedReqs = affectedReqIds
    .map((id) => reqById.get(id))
    .filter((r): r is ExtendedIntegrationRequirement => Boolean(r));
  const targetIntReqs = affectedReqs.filter((r) => Boolean(r.required_integration));
  const mandatoryUpgradeReqs = requirements.filter(
    (r) => Boolean(r.required_integration) && r.priority === 'mandatory'
  );
  const affectedCaps =
    act.affected_capabilities.length > 0
      ? act.affected_capabilities
      : affectedReqs.map((r) => r.capability);
  const affectedCategories = new Set(
    affectedReqs.map((r) => r.category).filter((c): c is NonNullable<typeof c> => Boolean(c))
  );

  // 1. Inspect plan tiers of the selected or target published product
  const inspectedPlanSlug =
    act.recommended_product_slug ??
    (ruleId === 'ACT_CONFIGURE_PLAN_UPGRADE' ||
    ruleId === 'ACT_INVESTIGATE_PRICING_OR_FX_INCOMPLETE' ||
    ruleId === 'ACT_INVESTIGATE_INTEGRATION_UNCERTAIN_OR_CONTRADICTED'
      ? invItem?.product_slug ?? null
      : null);

  if (inspectedPlanSlug) {
    const prod = trustedProductsBySlug.get(inspectedPlanSlug.toLowerCase());
    if (prod) {
      const plans = getPublishedPricingPlans(prod.slug);
      const ints = getPublishedIntegrations(prod.slug);
      if (plans.length > 1 || act.recommended_plan_name) {
        const qtyCtx =
          quantityContextBySlug?.get(prod.slug) ??
          quantityContextBySlug?.get(prod.slug.toLowerCase()) ??
          null;
        const planReqs =
          ruleId === 'ACT_CONFIGURE_PLAN_UPGRADE' ? mandatoryUpgradeReqs : targetIntReqs;
        const evalResult: EvaluatedAllPlansResult = evaluateAllPlansForProduct({
          product: prod,
          plans,
          targetReqs: planReqs,
          publishedInts: ints,
          budget,
          fxRates,
          qtyCtx,
          allowAnnualAmortization,
          excludePlanName:
            ruleId === 'ACT_CONFIGURE_PLAN_UPGRADE' ? invItem?.current_plan ?? null : null,
          baseMonthlyRetainedSpend: act.action === 'add' ? baseMonthlyRetainedSpend : null,
          baseSpendComparable: act.action === 'add' ? baseSpendComparable : false,
        });

        for (const rej of evalResult.rejectedPlans) {
          if (rej.rejection_category === 'excluded_current_plan') continue;
          const code: RejectedAlternativeReasonCode =
            rej.rejection_category === 'integration_incompatible_or_unverified'
              ? rej.reason.toLowerCase().includes('plan') || rej.reason.toLowerCase().includes('tier')
                ? 'plan_dependency_unmet'
                : 'hard_constraint_failure'
              : rej.rejection_category === 'annual_commitment_disallowed'
              ? 'hard_constraint_failure'
              : 'pricing_uncomparable_or_over_budget';
          addRejection({
            candidate_slug: prod.slug,
            candidate_name: prod.name,
            plan_name: rej.plan.plan_name,
            rejection_reason_code: code,
            reason: rej.reason,
          });
        }

        for (const uncomp of evalResult.incomparableOrUnverified) {
          addRejection({
            candidate_slug: prod.slug,
            candidate_name: prod.name,
            plan_name: uncomp.plan.plan_name,
            rejection_reason_code: 'pricing_uncomparable_or_over_budget',
            reason:
              uncomp.incomparableReason ??
              `Plan "${uncomp.plan.plan_name}" has incomparable or unverified cost.`,
          });
        }

        // Higher-cost passing tiers rejected in favor of lower comparable cost winner
        if (evalResult.comparablePassing.length > 1 && act.recommended_plan_name) {
          const winner = evalResult.comparablePassing[0]!;
          for (const runnerUpPlan of evalResult.comparablePassing.slice(1)) {
            if (runnerUpPlan.plan.plan_name === act.recommended_plan_name) continue;
            addRejection({
              candidate_slug: prod.slug,
              candidate_name: prod.name,
              plan_name: runnerUpPlan.plan.plan_name,
              rejection_reason_code: 'pricing_uncomparable_or_over_budget',
              reason: `Plan "${runnerUpPlan.plan.plan_name}" (${runnerUpPlan.comparableMonthlyAmount ?? 'unknown'} comparable monthly cost) costs more than selected lowest-cost eligible tier "${winner.plan.plan_name}" (${winner.comparableMonthlyAmount ?? 'unknown'}).`,
            });
          }
        }
      }
    }
  }

  // 2. Inspect other Layer 4 candidate products in the audit run (for add / replace / no-replacement / insufficient-evidence)
  const shouldInspectCompetingCandidates =
    act.action === 'add' ||
    act.action === 'replace' ||
    ruleId === 'ACT_INVESTIGATE_NO_VERIFIED_REPLACEMENT' ||
    ruleId === 'ACT_INVESTIGATE_GAP_INSUFFICIENT_EVIDENCE';

  if (shouldInspectCompetingCandidates) {
    const scoreBySlug = new Map<string, DetailedScoringResult>(
      audit.ranked_candidates.map((s) => [s.candidate_product_slug.toLowerCase(), s])
    );
    const winnerScore = act.recommended_product_slug
      ? scoreBySlug.get(act.recommended_product_slug.toLowerCase()) ?? null
      : null;

    const evalBySlug = new Map(
      audit.candidate_evaluations.map((c) => [c.candidate_product_slug.toLowerCase(), c])
    );
    const sortedCandidateSlugs = Array.from(evalBySlug.keys()).sort();

    for (const slugLower of sortedCandidateSlugs) {
      if (act.recommended_product_slug && slugLower === act.recommended_product_slug.toLowerCase()) {
        continue;
      }
      if (excludedCandidateSlugs.has(slugLower)) continue;
      if (invItem?.product_slug && invItem.product_slug.toLowerCase() === slugLower) continue;

      const prod = trustedProductsBySlug.get(slugLower);
      const evalRes = evalBySlug.get(slugLower)!;
      const scoreRes = scoreBySlug.get(slugLower) ?? evalRes.suitability_score ?? null;

      if (!prod) continue;

      const matchesCap =
        affectedCaps.length > 0 &&
        affectedCaps.some((cap) => capabilityMatchesProduct(cap, prod.primary_use_cases ?? []));
      const sameCategory = affectedCategories.has(prod.category);

      if (!matchesCap && !sameCategory) continue;

      if (evalRes.hard_constraints.has_failure) {
        const failedReasons = evalRes.hard_constraints.results
          .filter((r) => r.outcome === 'fail')
          .map((r) => `${r.constraint_name}: ${r.rationale}`)
          .join(' ');
        addRejection({
          candidate_slug: prod.slug,
          candidate_name: prod.name,
          plan_name: null,
          rejection_reason_code: 'hard_constraint_failure',
          reason: failedReasons || `Candidate "${prod.name}" failed hard constraint evaluation.`,
        });
        continue;
      }

      if (!scoreRes || scoreRes.status !== 'evaluated') {
        addRejection({
          candidate_slug: prod.slug,
          candidate_name: prod.name,
          plan_name: null,
          rejection_reason_code: 'insufficient_evidence',
          reason: `Candidate "${prod.name}" has suitability status "${scoreRes?.status ?? 'unavailable'}" with insufficient verified evidence to support selection.`,
        });
        continue;
      }

      const coversAllCaps =
        affectedCaps.length === 0 ||
        affectedCaps.every((cap) => capabilityMatchesProduct(cap, prod.primary_use_cases ?? []));
      if (!coversAllCaps) {
        const missingCaps = affectedCaps.filter(
          (cap) => !capabilityMatchesProduct(cap, prod.primary_use_cases ?? [])
        );
        addRejection({
          candidate_slug: prod.slug,
          candidate_name: prod.name,
          plan_name: null,
          rejection_reason_code: 'missing_capability_coverage',
          reason: `Candidate "${prod.name}" does not cover required capabilities in verified Layer 4 data: ${missingCaps.join(', ')}.`,
        });
        continue;
      }

      const plans = getPublishedPricingPlans(prod.slug);
      if (plans.length === 0) {
        addRejection({
          candidate_slug: prod.slug,
          candidate_name: prod.name,
          plan_name: null,
          rejection_reason_code: 'insufficient_evidence',
          reason: `Candidate "${prod.name}" has zero published pricing plans.`,
        });
        continue;
      }

      const qtyCtx =
        quantityContextBySlug?.get(prod.slug) ??
        quantityContextBySlug?.get(slugLower) ??
        null;
      const planEval = evaluateAllPlansForProduct({
        product: prod,
        plans,
        targetReqs: targetIntReqs,
        publishedInts: getPublishedIntegrations(prod.slug),
        budget,
        fxRates,
        qtyCtx,
        allowAnnualAmortization,
        baseMonthlyRetainedSpend: act.action === 'add' ? baseMonthlyRetainedSpend : null,
        baseSpendComparable: act.action === 'add' ? baseSpendComparable : false,
      });

      if (planEval.comparablePassing.length === 0) {
        if (planEval.incomparableOrUnverified.length > 0) {
          addRejection({
            candidate_slug: prod.slug,
            candidate_name: prod.name,
            plan_name: planEval.incomparableOrUnverified[0]!.plan.plan_name,
            rejection_reason_code: 'pricing_uncomparable_or_over_budget',
            reason:
              planEval.incomparableOrUnverified[0]!.incomparableReason ??
              `Candidate "${prod.name}" lacks comparable budget-verified pricing.`,
          });
        } else if (planEval.rejectedPlans.length > 0) {
          const firstRej = planEval.rejectedPlans[0]!;
          const code: RejectedAlternativeReasonCode =
            firstRej.rejection_category === 'integration_incompatible_or_unverified'
              ? 'plan_dependency_unmet'
              : firstRej.rejection_category === 'annual_commitment_disallowed'
              ? 'hard_constraint_failure'
              : 'pricing_uncomparable_or_over_budget';
          addRejection({
            candidate_slug: prod.slug,
            candidate_name: prod.name,
            plan_name: firstRej.plan.plan_name,
            rejection_reason_code: code,
            reason: firstRej.reason,
          });
        }
        continue;
      }

      if (winnerScore && compareSuitabilityResults(winnerScore, scoreRes) < 0) {
        const bestPlan = planEval.comparablePassing[0]!;
        addRejection({
          candidate_slug: prod.slug,
          candidate_name: prod.name,
          plan_name: bestPlan.plan.plan_name,
          rejection_reason_code: 'lower_suitability_score',
          reason: `Eligible candidate "${prod.name}" (plan "${bestPlan.plan.plan_name}", suitability ${scoreRes.weighted_total ?? 'n/a'}) ranked below selected product "${act.recommended_product_slug}" (suitability ${winnerScore.weighted_total ?? 'n/a'}).`,
        });
      }
    }
  }

  return rejections.sort((a, b) => {
    const codeDiff = a.rejection_reason_code.localeCompare(b.rejection_reason_code);
    if (codeDiff !== 0) return codeDiff;
    const nameDiff = a.candidate_name.localeCompare(b.candidate_name);
    if (nameDiff !== 0) return nameDiff;
    return (a.plan_name ?? '').localeCompare(b.plan_name ?? '');
  });
}

// =============================================================================
// 4. Primary Public Explanation Generator Functions
// =============================================================================

/**
 * Builds a deterministic, schema-validated explanation for a single resolved stack action
 * grounded strictly in Phase 4.2 audit output, Phase 4.3 pricing/integration evidence,
 * and Layer 4 published catalogue data.
 */
export function buildActionExplanation(ctx: ActionExplanationContext): ActionExplanation {
  const {
    decision,
    audit,
    requirements,
    budget,
    inventory_item = null,
    item_pricing = null,
    proposed_pricing = null,
    item_integration_report = null,
    proposed_integration_report = null,
    fx_rates = [],
    quantity_context_by_slug,
    allow_annual_to_monthly_amortization = false,
    excluded_candidate_slugs = new Set<string>(),
    base_monthly_retained_spend = null,
    base_spend_comparable = false,
  } = ctx;

  const trustedProducts = getPublishedProducts();
  const trustedProductsBySlug = new Map(trustedProducts.map((p) => [p.slug.toLowerCase(), p]));

  const resolvedInvItem =
    inventory_item ??
    (decision.action_item.target_inventory_id
      ? audit.normalized_inventory.find(
          (i) => i.id === decision.action_item.target_inventory_id
        ) ?? null
      : null);

  const isClearedCatalogueItem = Boolean(
    resolvedInvItem &&
      resolvedInvItem.source === 'published_catalogue' &&
      resolvedInvItem.product_slug &&
      trustedProductsBySlug.has(resolvedInvItem.product_slug.toLowerCase())
  );

  const proposedProduct = decision.action_item.recommended_product_slug
    ? trustedProductsBySlug.get(decision.action_item.recommended_product_slug.toLowerCase()) ?? null
    : null;

  const covByReqId = new Map(audit.capability_coverage.map((c) => [c.requirement_id, c]));
  const affectedCovs = decision.affected_requirement_ids
    .map((id) => covByReqId.get(id))
    .filter((c): c is CapabilityCoverageItem => Boolean(c));

  const reqById = new Map(requirements.map((r) => [r.id, r]));
  const affectedReqs = decision.affected_requirement_ids
    .map((id) => reqById.get(id))
    .filter((r): r is ExtendedIntegrationRequirement => Boolean(r));

  const matchingOverlaps = audit.overlaps.filter(
    (o) =>
      (resolvedInvItem && o.inventory_ids.includes(resolvedInvItem.id)) ||
      decision.evidence_references.includes(`overlap:${o.id}`)
  );

  const proposedCandidateEval = decision.action_item.recommended_product_slug
    ? audit.candidate_evaluations.find(
        (c) =>
          c.candidate_product_slug.toLowerCase() ===
          decision.action_item.recommended_product_slug!.toLowerCase()
      ) ?? null
    : null;
  const proposedScore = decision.action_item.recommended_product_slug
    ? audit.ranked_candidates.find(
        (c) =>
          c.candidate_product_slug.toLowerCase() ===
          decision.action_item.recommended_product_slug!.toLowerCase()
      ) ?? null
    : null;

  const activePricing = proposed_pricing ?? item_pricing;
  const activeIntReport = proposed_integration_report ?? item_integration_report;

  const evidenceRefs: string[] = [...decision.evidence_references];
  if (resolvedInvItem) {
    if (resolvedInvItem.source === 'user_reported') {
      evidenceRefs.push(`provenance:user_reported:unverified:${resolvedInvItem.id}`);
    } else if (!isClearedCatalogueItem) {
      evidenceRefs.push(`provenance:catalogue_uncleared:${resolvedInvItem.product_slug ?? 'none'}`);
    } else if (resolvedInvItem.product_slug) {
      evidenceRefs.push(`catalogue:published:${resolvedInvItem.product_slug}`);
    }
  }
  if (proposedProduct) {
    evidenceRefs.push(`catalogue:published:${proposedProduct.slug}`);
  }
  if (decision.action_item.recommended_plan_name) {
    evidenceRefs.push(`plan:${decision.action_item.recommended_plan_name}`);
  }
  if (activePricing) {
    evidenceRefs.push(`pricing:${activePricing.pricing_state}`);
  }

  const rawLimitations: string[] = [
    ...decision.action_item.risks_and_dependencies,
    ...(item_pricing?.notes ?? []),
    ...(proposed_pricing?.notes ?? []),
    ...(item_integration_report?.limitations ?? []),
    ...(proposed_integration_report?.limitations ?? []),
  ];

  if (resolvedInvItem?.source === 'user_reported') {
    rawLimitations.push(
      `User-reported assertions for "${resolvedInvItem.product_name}" remain unverified and must not be treated as catalogue facts.`
    );
  } else if (resolvedInvItem && !isClearedCatalogueItem) {
    rawLimitations.push(
      `Catalogue reference "${resolvedInvItem.product_slug ?? 'none'}" lacks Layer 4 publication clearance.`
    );
  }
  if ((resolvedInvItem?.conflicts?.length ?? 0) > 0) {
    rawLimitations.push(
      `Unresolved duplicate inventory metadata conflict on fields: ${resolvedInvItem!.conflicts!.map((c) => c.field).join(', ')}.`
    );
  }
  if (decision.action_item.action === 'investigate') {
    rawLimitations.push(
      'Open investigation must be resolved before treating dependent optimization changes as implementation-ready.'
    );
  }

  const rejectedAlternatives = collectRejectedAlternatives({
    decision,
    audit,
    requirements,
    budget,
    invItem: resolvedInvItem,
    trustedProductsBySlug,
    fxRates: fx_rates,
    quantityContextBySlug: quantity_context_by_slug,
    allowAnnualAmortization: allow_annual_to_monthly_amortization,
    excludedCandidateSlugs: excluded_candidate_slugs,
    baseMonthlyRetainedSpend: base_monthly_retained_spend,
    baseSpendComparable: base_spend_comparable,
  });

  return ActionExplanationSchema.parse({
    action_id: decision.action_item.id,
    decision_rule_id: decision.decision_rule_id,
    problem_addressed: buildProblemAddressed(
      decision,
      affectedCovs,
      matchingOverlaps,
      resolvedInvItem
    ),
    audit_summary: buildAuditSummary(
      decision,
      audit,
      resolvedInvItem,
      isClearedCatalogueItem,
      affectedCovs,
      matchingOverlaps,
      proposedCandidateEval,
      proposedScore,
      activeIntReport
    ),
    supporting_evidence: dedupeSorted(evidenceRefs),
    action_rationale: buildRuleRationale(
      decision.decision_rule_id,
      decision,
      resolvedInvItem,
      proposedProduct
    ),
    pricing_implications: formatPricingImplications(
      decision,
      item_pricing,
      proposed_pricing,
      budget,
      allow_annual_to_monthly_amortization
    ),
    integration_implications: formatIntegrationImplications(
      resolvedInvItem,
      activeIntReport,
      affectedReqs
    ),
    known_limitations: dedupeSorted(rawLimitations),
    rejected_alternatives: rejectedAlternatives,
  });
}

/**
 * Generates deterministic ActionExplanation records keyed by action_item.id
 * across every resolved decision in an ActionResolutionSummary.
 */
export function buildAllActionExplanations(
  params: BatchExplanationParams
): Map<string, ActionExplanation> {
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
  } = params;

  const targetCurrency = normalizeCurrencyCode(budget.currency) ?? 'USD';
  const trustedProducts = getPublishedProducts();
  const trustedProductsBySlug = new Map(trustedProducts.map((p) => [p.slug.toLowerCase(), p]));
  const invById = new Map(audit.normalized_inventory.map((i) => [i.id, i]));
  const reqById = new Map(requirements.map((r) => [r.id, r]));

  const sortedDecisions = [...action_resolution.decisions].sort((a, b) =>
    a.action_item.id.localeCompare(b.action_item.id)
  );

  // Track retained tool slugs so competing-candidate comparisons exclude non-eliminated incumbent slugs
  const retainedSlugs = new Set<string>();
  const consolidatedInvIds = new Set(
    sortedDecisions
      .filter((d) => d.action_item.action === 'consolidate' && d.action_item.target_inventory_id)
      .map((d) => d.action_item.target_inventory_id!)
  );
  for (const inv of audit.normalized_inventory) {
    if (!consolidatedInvIds.has(inv.id) && inv.product_slug) {
      retainedSlugs.add(inv.product_slug.toLowerCase());
    }
  }

  const explanationByActionId = new Map<string, ActionExplanation>();

  for (const decision of sortedDecisions) {
    const invItem = decision.action_item.target_inventory_id
      ? invById.get(decision.action_item.target_inventory_id) ?? null
      : null;

    const itemPricing = invItem
      ? inventory_pricing_by_id?.get(invItem.id) ??
        evaluateInventoryItemPricing(invItem, {
          target_currency: targetCurrency,
          fx_rates,
          allow_annual_to_monthly_amortization,
        })
      : null;

    let proposedPricing: EvaluatedPricingItem | null = null;
    let proposedIntReport: IntegrationCompatibilityReport | null = null;

    const recSlug = decision.action_item.recommended_product_slug;
    const recPlanName = decision.action_item.recommended_plan_name;
    const recProd = recSlug ? trustedProductsBySlug.get(recSlug.toLowerCase()) ?? null : null;

    if (recProd) {
      const plans = getPublishedPricingPlans(recProd.slug);
      const matchedPlan: PublicPricingPlan | null = recPlanName
        ? plans.find((p) => p.plan_name.toLowerCase() === recPlanName.toLowerCase()) ?? null
        : plans.length === 1
        ? plans[0]!
        : null;

      if (matchedPlan && (decision.action_item.action === 'add' || decision.action_item.action === 'replace' || decision.decision_rule_id === 'ACT_CONFIGURE_PLAN_UPGRADE')) {
        const qtyCtx =
          quantity_context_by_slug?.get(recProd.slug) ??
          quantity_context_by_slug?.get(recProd.slug.toLowerCase()) ??
          null;
        proposedPricing = evaluatePublishedPlanPricing(matchedPlan, recProd.name, qtyCtx, {
          target_currency: targetCurrency,
          fx_rates,
          allow_annual_to_monthly_amortization,
        });
      }

      const affectedIntReqs =
        decision.decision_rule_id === 'ACT_CONFIGURE_PLAN_UPGRADE'
          ? requirements.filter(
              (r) => Boolean(r.required_integration) && r.priority === 'mandatory'
            )
          : decision.affected_requirement_ids
              .map((id) => reqById.get(id))
              .filter((r): r is ExtendedIntegrationRequirement => Boolean(r?.required_integration));
      if (affectedIntReqs.length > 0 && (decision.action_item.action === 'add' || decision.action_item.action === 'replace' || decision.decision_rule_id === 'ACT_CONFIGURE_PLAN_UPGRADE')) {
        proposedIntReport = evaluateIntegrationCompatibility({
          source_tool_name: recProd.name,
          source_product_slug: recProd.slug,
          requirements: affectedIntReqs,
          published_integrations: getPublishedIntegrations(recProd.slug),
          candidate_plan: matchedPlan,
        });
      }
    }

    let itemIntReport: IntegrationCompatibilityReport | null = null;
    if (invItem) {
      itemIntReport = integration_compatibility_by_inventory_id?.get(invItem.id) ?? null;
      if (!itemIntReport) {
        const isCleared = Boolean(
          invItem.source === 'published_catalogue' &&
            invItem.product_slug &&
            trustedProductsBySlug.has(invItem.product_slug.toLowerCase())
        );
        const pubInts = isCleared && invItem.product_slug ? getPublishedIntegrations(invItem.product_slug) : [];
        const pubPlans = isCleared && invItem.product_slug ? getPublishedPricingPlans(invItem.product_slug) : [];
        const currPlan = invItem.current_plan
          ? pubPlans.find((p) => p.plan_name.toLowerCase() === invItem.current_plan!.toLowerCase()) ??
            (pubPlans.length === 1 ? pubPlans[0]! : null)
          : pubPlans.length === 1
          ? pubPlans[0]!
          : null;
        itemIntReport = evaluateIntegrationCompatibility({
          source_tool_name: invItem.product_name,
          source_product_slug: invItem.product_slug,
          requirements: requirements.filter((r) => Boolean(r.required_integration)),
          published_integrations: pubInts,
          candidate_plan: currPlan,
          user_reported_integrations: invItem.user_reported_integrations,
          inventory_item: invItem,
        });
      }
    }

    const explanation = buildActionExplanation({
      decision,
      audit,
      requirements,
      budget,
      inventory_item: invItem,
      item_pricing: itemPricing,
      proposed_pricing: proposedPricing,
      item_integration_report: itemIntReport,
      proposed_integration_report: proposedIntReport,
      fx_rates,
      quantity_context_by_slug,
      allow_annual_to_monthly_amortization,
      excluded_candidate_slugs: retainedSlugs,
    });

    explanationByActionId.set(decision.action_item.id, explanation);
  }

  return explanationByActionId;
}
