import { z } from 'zod';
import type {
  HardConstraintResult,
  HardConstraintOutcome,
  BusinessContext,
  BudgetConstraints,
  GtmRequirement,
} from '@/types/stack-builder';
import {
  BusinessContextSchema,
  BudgetConstraintsSchema,
  GtmRequirementSchema,
} from './schemas';
import type { PublicIntegration } from '@/types/catalogue';
import { evaluateAllIntegrationRequirements } from './integration-matching';
import { formatCurrencyAmountText } from './pricing-engine';

export const PricingPlanSummarySchema = z.object({
  plan_name: z.string(),
  listed_price: z.number().finite('Price must be a finite number').min(0, 'Price cannot be negative').nullish(),
  currency: z.string().min(1).nullish(),
  billing_interval: z.string().nullish(),
  billing_basis: z.string().nullish(),
  minimum_seats: z.number().int().min(1).nullish(),
  max_users: z.number().int().min(1).nullish(),
  usage_limits: z.string().nullish(),
  annual_commitment: z.boolean().nullish(),
  tax_treatment: z.string().nullish(),
  pricing_status: z.string().nullish(),
});

export type PricingPlanSummary = z.infer<typeof PricingPlanSummarySchema>;

// Runtime validation schema for candidate evaluation input preserving complete pricing evidence
export const CandidateEvaluationDataSchema = z.object({
  product_slug: z.string().min(1, 'Candidate product slug is required'),
  product_name: z.string().min(1, 'Candidate product name is required'),
  category: z.string().nullish(),
  // Complete pricing plan evidence preserved
  plan_name: z.string().nullish(),
  listed_price: z.number().finite('Price must be a finite number').min(0, 'Price cannot be negative').nullish(),
  monthly_cost: z.number().finite('Monthly cost must be a finite number').min(0, 'Monthly cost cannot be negative').nullish(),
  currency: z.string().min(1, 'Currency cannot be empty string').nullish(),
  billing_interval: z.string().nullish(),
  billing_basis: z.string().nullish(),
  minimum_seats: z.number().int().min(1).nullish(),
  max_users: z.number().int().min(1).nullish(),
  usage_limits: z.string().nullish(),
  annual_commitment: z.boolean().nullish(),
  annual_commitment_required: z.boolean().nullish(),
  tax_treatment: z.string().nullish(),
  pricing_status: z.string().nullish(),
  pricing_plans: z.array(PricingPlanSummarySchema).default([]),
  licensed_seats_confirmed: z.number().int().min(1).nullish(),
  is_account_total_confirmed: z.boolean().nullish(),
  has_multiple_plans: z.boolean().nullish(),
  pricing_ambiguity: z.string().nullish(),
  supported_capabilities: z.array(z.string()).default([]),
  supported_integrations: z
    .array(
      z.object({
        target_tool_name: z.string().min(1),
        mechanism: z.enum(['native', 'public_api', 'webhook', 'third_party_connector', 'custom', 'unknown']),
        status: z.enum(['supported', 'unsupported', 'unknown']),
        plan_dependency: z.string().nullish(),
        verification_status: z.string().nullish(),
      })
    )
    .default([]),
});

export type CandidateEvaluationInput = z.input<typeof CandidateEvaluationDataSchema>;
export type CandidateEvaluationData = z.infer<typeof CandidateEvaluationDataSchema>;

export interface HardConstraintEvaluationParams {
  candidate: CandidateEvaluationInput;
  business_context: BusinessContext;
  budget: BudgetConstraints;
  requirements: readonly GtmRequirement[];
  required_seats?: number | null;
}

export interface HardConstraintSummary {
  results: HardConstraintResult[];
  overall_outcome: 'pass' | 'fail' | 'requires_verification';
  has_failure: boolean;
  has_unverified: boolean;
}

/**
 * Calculates allowable budget multiplier based on flexibility tier.
 */
function getBudgetMultiplier(flexibility: BudgetConstraints['budget_flexibility']): number {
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

/**
 * Evaluates all approved hard constraints deterministically for a candidate product.
 * Evaluated strictly before weighted suitability scoring.
 * 
 * Strict boundary rules:
 * 1. Currencies must match explicitly; differing or missing currencies produce requires_verification.
 * 2. Missing commitment terms (null or undefined) produce requires_verification.
 * 3. Only approved hard constraints (budget ceiling, commitment tolerance, mandatory integrations) are evaluated.
 */
export function evaluateCandidateHardConstraints(
  params: HardConstraintEvaluationParams
): HardConstraintSummary {
  // Runtime validation of inputs
  const candidate = CandidateEvaluationDataSchema.parse(params.candidate);
  const _business_context = BusinessContextSchema.parse(params.business_context);
  void _business_context; // Schema validation conformance
  const budget = BudgetConstraintsSchema.parse(params.budget);
  const requirements = z.array(GtmRequirementSchema).parse(params.requirements);

  const results: HardConstraintResult[] = [];

  // ===========================================================================
  // 1. Budget Ceiling Constraint (HC_BUDGET_CEILING) - Currency, Interval & Basis-Safe
  // ===========================================================================
  let budgetOutcome: HardConstraintOutcome;
  let budgetRationale: string;

  const candidateCurrency = candidate.currency?.trim().toUpperCase();
  const budgetCurrency = budget.currency.trim().toUpperCase();
  const rawInterval = candidate.billing_interval?.trim().toLowerCase();
  const isMonthlyInterval = rawInterval === 'monthly' || rawInterval === 'month';
  const rawBasis = candidate.billing_basis?.trim().toLowerCase();
  const effectivePrice = candidate.listed_price ?? candidate.monthly_cost;

  if (candidate.has_multiple_plans || candidate.pricing_ambiguity) {
    budgetOutcome = 'requires_verification';
    budgetRationale =
      candidate.pricing_ambiguity ??
      `Multiple pricing plans published for ${candidate.product_name}; plan tier relevance is ambiguous without specific tier requirements. Requires commercial verification.`;
  } else if (!candidateCurrency) {
    budgetOutcome = 'requires_verification';
    budgetRationale = `Currency is missing or unverified for ${candidate.product_name}; cannot confirm budget compliance without verified currency.`;
  } else if (candidateCurrency !== budgetCurrency) {
    budgetOutcome = 'requires_verification';
    budgetRationale = `Candidate pricing currency (${candidate.currency}) differs from budget currency (${budget.currency}); automated currency conversion is not permitted. Requires explicit FX verification.`;
  } else if (effectivePrice === null || effectivePrice === undefined) {
    budgetOutcome = 'requires_verification';
    budgetRationale = `Pricing for ${candidate.product_name} is unlisted or custom quote; commercial verification required before confirming budget ceiling compliance.`;
  } else if (
    candidate.pricing_status &&
    ['custom_quote', 'contact_sales', 'unlisted', 'quote_based', 'call_for_pricing'].includes(
      candidate.pricing_status.toLowerCase().trim()
    )
  ) {
    budgetOutcome = 'requires_verification';
    budgetRationale = `Pricing status for ${candidate.product_name} is "${candidate.pricing_status}"; custom or unlisted pricing requires commercial verification.`;
  } else if (!rawInterval) {
    budgetOutcome = 'requires_verification';
    budgetRationale = `Billing interval is missing or unverified for ${candidate.product_name}; cannot confirm monthly budget ceiling compliance without verified billing interval.`;
  } else if (!isMonthlyInterval) {
    budgetOutcome = 'requires_verification';
    budgetRationale = `Candidate billing interval is ${candidate.billing_interval}; non-monthly billing intervals cannot be treated as monthly amounts without an approved deterministic normalization schedule. Requires commercial verification.`;
  } else if (
    !rawBasis ||
    rawBasis === '' ||
    rawBasis === 'unknown' ||
    rawBasis === 'other' ||
    !['flat', 'seat', 'user', 'account', 'usage'].includes(rawBasis)
  ) {
    // Missing, empty, 'other', or unrecognized billing basis: return requires_verification (no permissive fallback)
    budgetOutcome = 'requires_verification';
    budgetRationale = `Billing basis is missing, empty, or unrecognized ("${candidate.billing_basis ?? 'unspecified'}") for ${candidate.product_name}; cannot confirm budget compliance without verified billing basis.`;
  } else if (rawBasis === 'usage') {
    // Usage: require verified usage quantities and supported calculation
    budgetOutcome = 'requires_verification';
    budgetRationale = `${candidate.product_name} uses usage-based pricing; verified usage quantities and calculation models require commercial verification before confirming budget ceiling compliance.`;
  } else if (rawBasis === 'seat' || rawBasis === 'user') {
    // Seat / user: require a defensible licence quantity. Do not assume GTM team size equals licensed seats.
    if (candidate.licensed_seats_confirmed === null || candidate.licensed_seats_confirmed === undefined) {
      budgetOutcome = 'requires_verification';
      budgetRationale = `${candidate.product_name} uses per-seat pricing (${effectivePrice} ${candidate.currency}/seat); license seat quantity is not confirmed (cannot assume GTM team size equals licensed seats). Requires commercial verification.`;
    } else {
      const licensedSeats = candidate.licensed_seats_confirmed;
      const totalMonthlyCost = effectivePrice * licensedSeats;
      const maxAllowed = budget.max_recurring_budget * getBudgetMultiplier(budget.budget_flexibility);
      if (totalMonthlyCost > maxAllowed) {
        budgetOutcome = 'fail';
        budgetRationale = `Total monthly recurring cost (${formatCurrencyAmountText(totalMonthlyCost)} ${candidate.currency} for ${licensedSeats} confirmed seats @ ${effectivePrice}/seat) exceeds maximum allowed budget ceiling (${formatCurrencyAmountText(maxAllowed)} ${budget.currency}).`;
      } else {
        budgetOutcome = 'pass';
        budgetRationale = `Total monthly recurring cost (${formatCurrencyAmountText(totalMonthlyCost)} ${candidate.currency} for ${licensedSeats} confirmed seats @ ${effectivePrice}/seat) is within acceptable budget limits (${formatCurrencyAmountText(maxAllowed)} ${budget.currency}).`;
      }
    }
  } else if (rawBasis === 'account') {
    // Account: require evidence that the amount is the total account-level recurring charge
    if (!candidate.is_account_total_confirmed) {
      budgetOutcome = 'requires_verification';
      budgetRationale = `Account-level pricing for ${candidate.product_name} lacks confirmation that listed amount is the complete total recurring charge without usage or user add-ons. Requires commercial verification.`;
    } else {
      const maxAllowed = budget.max_recurring_budget * getBudgetMultiplier(budget.budget_flexibility);
      if (effectivePrice > maxAllowed) {
        budgetOutcome = 'fail';
        budgetRationale = `Total account monthly recurring cost (${formatCurrencyAmountText(effectivePrice)} ${candidate.currency}) exceeds maximum allowed budget ceiling (${formatCurrencyAmountText(maxAllowed)} ${budget.currency}).`;
      } else {
        budgetOutcome = 'pass';
        budgetRationale = `Total account monthly recurring cost (${formatCurrencyAmountText(effectivePrice)} ${candidate.currency}) is within acceptable budget limits (${formatCurrencyAmountText(maxAllowed)} ${budget.currency}).`;
      }
    }
  } else {
    // Flat: compare only when the source establishes a comparable recurring total
    const maxAllowed = budget.max_recurring_budget * getBudgetMultiplier(budget.budget_flexibility);
    if (effectivePrice > maxAllowed) {
      budgetOutcome = 'fail';
      budgetRationale = `Monthly recurring cost (${formatCurrencyAmountText(effectivePrice)} ${candidate.currency}) exceeds maximum allowed budget ceiling (${formatCurrencyAmountText(maxAllowed)} ${budget.currency}).`;
    } else {
      budgetOutcome = 'pass';
      budgetRationale = `Monthly recurring cost (${formatCurrencyAmountText(effectivePrice)} ${candidate.currency}) is within acceptable budget limits (${formatCurrencyAmountText(maxAllowed)} ${budget.currency}).`;
    }
  }

  results.push({
    constraint_id: 'HC_BUDGET_CEILING',
    constraint_name: 'Budget Ceiling Compliance',
    outcome: budgetOutcome,
    rationale: budgetRationale,
    candidate_product_slug: candidate.product_slug,
  });

  // ===========================================================================
  // 2. Max Users Constraint (HC_MAX_USERS)
  // ===========================================================================
  let maxUsersOutcome: HardConstraintOutcome;
  let maxUsersRationale: string;

  const requiredSeats = params.required_seats ?? null;
  const candidateMaxUsers = candidate.max_users ?? null;

  if (requiredSeats === null || requiredSeats === undefined) {
    maxUsersOutcome = 'not_applicable';
    maxUsersRationale = 'No required seat count provided; max_users constraint not applicable.';
  } else if (candidateMaxUsers === null || candidateMaxUsers === undefined) {
    maxUsersOutcome = 'requires_verification';
    maxUsersRationale = `${candidate.product_name} does not publish a maximum user limit; cannot verify it supports ${requiredSeats} required seats. Requires commercial verification.`;
  } else if (candidateMaxUsers < requiredSeats) {
    maxUsersOutcome = 'fail';
    maxUsersRationale = `${candidate.product_name} maximum user limit (${candidateMaxUsers}) is below required seat count (${requiredSeats}); candidate cannot satisfy seat requirement.`;
  } else {
    maxUsersOutcome = 'pass';
    maxUsersRationale = `${candidate.product_name} maximum user limit (${candidateMaxUsers}) satisfies required seat count (${requiredSeats}).`;
  }

  results.push({
    constraint_id: 'HC_MAX_USERS',
    constraint_name: 'Maximum User Limit Compliance',
    outcome: maxUsersOutcome,
    rationale: maxUsersRationale,
    candidate_product_slug: candidate.product_slug,
  });

  // ===========================================================================
  // 3. Commitment Constraint (HC_COMMITMENT_TOLERANCE)
  // ===========================================================================
  let commitmentOutcome: HardConstraintOutcome;
  let commitmentRationale: string;

  const userRequiresMonthly =
    budget.max_acceptable_commitment === 'none' ||
    budget.max_acceptable_commitment === 'monthly' ||
    budget.billing_preference === 'monthly';

  const commitmentData = candidate.annual_commitment ?? candidate.annual_commitment_required;

  if (commitmentData === true) {
    if (userRequiresMonthly) {
      commitmentOutcome = 'fail';
      commitmentRationale = `${candidate.product_name} mandates annual commitment, violating user monthly commitment constraint.`;
    } else {
      commitmentOutcome = 'pass';
      commitmentRationale = `${candidate.product_name} requires annual commitment, which is acceptable under user commitment preferences.`;
    }
  } else if (commitmentData === false) {
    commitmentOutcome = 'pass';
    commitmentRationale = `${candidate.product_name} supports monthly commitment without mandatory annual lock-in.`;
  } else {
    // Both null and undefined must yield requires_verification
    commitmentOutcome = 'requires_verification';
    commitmentRationale = `Contract commitment terms for ${candidate.product_name} are unverified in catalogue (commitment information is missing or unconfirmed).`;
  }

  results.push({
    constraint_id: 'HC_COMMITMENT_TOLERANCE',
    constraint_name: 'Commitment Terms Tolerance',
    outcome: commitmentOutcome,
    rationale: commitmentRationale,
    candidate_product_slug: candidate.product_slug,
  });

  // ===========================================================================
  // 4. Mandatory Integration Constraint (HC_MANDATORY_INTEGRATIONS)
  // ===========================================================================
  const mandatoryIntegrationReqs = requirements.filter(
    (req) => req.priority === 'mandatory' && req.required_integration
  );

  if (mandatoryIntegrationReqs.length === 0) {
    results.push({
      constraint_id: 'HC_MANDATORY_INTEGRATIONS',
      constraint_name: 'Mandatory Integration Compatibility',
      outcome: 'not_applicable',
      rationale: 'No mandatory integration constraints specified by user.',
      candidate_product_slug: candidate.product_slug,
    });
  } else {
    const pubIntegrations: PublicIntegration[] = candidate.supported_integrations.map((si) => ({
      product_slug: candidate.product_slug,
      target_name: si.target_tool_name,
      target_product_name: si.target_tool_name,
      integration_type: si.mechanism,
      verification_status: si.verification_status ?? (si.status === 'supported' ? 'verified' : 'unverified'),
      plan_dependency: si.plan_dependency ?? undefined,
    }));

    const matchingSummary = evaluateAllIntegrationRequirements(
      mandatoryIntegrationReqs,
      pubIntegrations,
      candidate.plan_name ? { product_slug: candidate.product_slug, plan_name: candidate.plan_name } : null
    );

    let intOutcome: HardConstraintOutcome;
    let intRationale: string;

    if (matchingSummary.has_hard_failure) {
      intOutcome = 'fail';
      const incompEv = matchingSummary.evaluations.find((e) => e.outcome === 'verified_incompatible');
      intRationale = `Mandatory integration requirement failed: ${matchingSummary.incompatible_targets.join(', ')} (unsupported mechanism: ${incompEv?.resolved_mechanism ?? 'incompatible'}).`;
    } else if (matchingSummary.has_unverified) {
      intOutcome = 'requires_verification';
      const unverifiedItems = matchingSummary.unverified_targets.concat(matchingSummary.unmatched_targets);
      intRationale = `Integration compatibility requires verification for: ${unverifiedItems.join(', ')}.`;
    } else {
      intOutcome = 'pass';
      intRationale = 'All mandatory integration requirements are supported through acceptable mechanisms.';
    }

    results.push({
      constraint_id: 'HC_MANDATORY_INTEGRATIONS',
      constraint_name: 'Mandatory Integration Compatibility',
      outcome: intOutcome,
      rationale: intRationale,
      candidate_product_slug: candidate.product_slug,
    });
  }

  // Sort constraints deterministically by constraint_id
  results.sort((a, b) => a.constraint_id.localeCompare(b.constraint_id));

  const has_failure = results.some((r) => r.outcome === 'fail');
  const has_unverified = results.some((r) => r.outcome === 'requires_verification');

  let overall_outcome: HardConstraintSummary['overall_outcome'];
  if (has_failure) {
    overall_outcome = 'fail';
  } else if (has_unverified) {
    overall_outcome = 'requires_verification';
  } else {
    overall_outcome = 'pass';
  }

  return {
    results,
    overall_outcome,
    has_failure,
    has_unverified,
  };
}
