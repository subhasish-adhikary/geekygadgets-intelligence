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

// Runtime validation schema for candidate evaluation input
export const CandidateEvaluationDataSchema = z.object({
  product_slug: z.string().min(1, 'Candidate product slug is required'),
  product_name: z.string().min(1, 'Candidate product name is required'),
  category: z.string().nullish(),
  monthly_cost: z.number().finite('Monthly cost must be a finite number').min(0, 'Monthly cost cannot be negative').nullish(),
  currency: z.string().min(1, 'Currency cannot be empty string').nullish(),
  billing_interval: z.string().nullish(),
  billing_basis: z.string().nullish(),
  minimum_seats: z.number().int().min(1).nullish(),
  annual_commitment_required: z.boolean().nullish(),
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
  } else if (candidate.monthly_cost === null || candidate.monthly_cost === undefined) {
    budgetOutcome = 'requires_verification';
    budgetRationale = `Pricing for ${candidate.product_name} is unlisted or custom quote; commercial verification required before confirming budget ceiling compliance.`;
  } else if (!rawInterval) {
    budgetOutcome = 'requires_verification';
    budgetRationale = `Billing interval is missing or unverified for ${candidate.product_name}; cannot confirm monthly budget ceiling compliance without verified billing interval.`;
  } else if (!isMonthlyInterval) {
    budgetOutcome = 'requires_verification';
    budgetRationale = `Candidate billing interval is ${candidate.billing_interval}; non-monthly billing intervals cannot be treated as monthly amounts without an approved deterministic normalization schedule. Requires commercial verification.`;
  } else if (rawBasis === 'unknown' || rawBasis === 'other') {
    budgetOutcome = 'requires_verification';
    budgetRationale = `Billing basis is unknown or unverified for ${candidate.product_name}; cannot calculate total recurring spend without verified billing basis.`;
  } else if (rawBasis === 'seat' || rawBasis === 'user') {
    // Per-seat pricing: do NOT compare per-seat unit price directly against company budget
    if (candidate.minimum_seats === null || candidate.minimum_seats === undefined) {
      budgetOutcome = 'requires_verification';
      budgetRationale = `${candidate.product_name} uses per-seat pricing (${candidate.monthly_cost} ${candidate.currency}/seat) with missing minimum-seat information; cannot calculate total recurring spend without seat parameters.`;
    } else {
      const teamSize = params.business_context.gtm_team_size;
      const effectiveSeats = Math.max(teamSize, candidate.minimum_seats);
      const totalMonthlyCost = candidate.monthly_cost * effectiveSeats;
      const maxAllowed = budget.max_recurring_budget * getBudgetMultiplier(budget.budget_flexibility);
      if (totalMonthlyCost > maxAllowed) {
        budgetOutcome = 'fail';
        budgetRationale = `Total monthly recurring cost (${totalMonthlyCost} ${candidate.currency} for ${effectiveSeats} seats @ ${candidate.monthly_cost}/seat) exceeds maximum allowed budget ceiling (${maxAllowed} ${budget.currency}).`;
      } else {
        budgetOutcome = 'pass';
        budgetRationale = `Total monthly recurring cost (${totalMonthlyCost} ${candidate.currency} for ${effectiveSeats} seats @ ${candidate.monthly_cost}/seat) is within acceptable budget limits (${maxAllowed} ${budget.currency}).`;
      }
    }
  } else {
    // Both currency and monthly billing interval are confirmed for flat or account fee
    const maxAllowed = budget.max_recurring_budget * getBudgetMultiplier(budget.budget_flexibility);
    if (candidate.monthly_cost > maxAllowed) {
      budgetOutcome = 'fail';
      budgetRationale = `Monthly recurring cost (${candidate.monthly_cost} ${candidate.currency}) exceeds maximum allowed budget ceiling (${maxAllowed} ${budget.currency}).`;
    } else {
      budgetOutcome = 'pass';
      budgetRationale = `Monthly recurring cost (${candidate.monthly_cost} ${candidate.currency}) is within acceptable budget limits (${maxAllowed} ${budget.currency}).`;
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
  // 2. Commitment Constraint (HC_COMMITMENT_TOLERANCE)
  // ===========================================================================
  let commitmentOutcome: HardConstraintOutcome;
  let commitmentRationale: string;

  const userRequiresMonthly =
    budget.max_acceptable_commitment === 'none' ||
    budget.max_acceptable_commitment === 'monthly' ||
    budget.billing_preference === 'monthly';

  const commitmentData = candidate.annual_commitment_required;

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
  // 3. Mandatory Integration Constraint (HC_MANDATORY_INTEGRATIONS)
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
    let intOutcome: HardConstraintOutcome = 'pass';
    let intRationale = '';
    const failedInts: string[] = [];
    const unverifiedInts: string[] = [];

    for (const req of mandatoryIntegrationReqs) {
      const spec = req.required_integration!;
      const targetNameLower = spec.target_tool_name.toLowerCase();

      const candidateInt = candidate.supported_integrations?.find((ci) =>
        ci.target_tool_name.toLowerCase().includes(targetNameLower)
      );

      if (!candidateInt || candidateInt.status === 'unknown') {
        unverifiedInts.push(spec.target_tool_name);
      } else if (candidateInt.mechanism === 'unknown') {
        unverifiedInts.push(`${spec.target_tool_name} (unknown integration mechanism)`);
      } else if (candidateInt.plan_dependency) {
        unverifiedInts.push(`${spec.target_tool_name} (requires ${candidateInt.plan_dependency})`);
      } else if (
        candidateInt.status === 'unsupported' ||
        !spec.acceptable_mechanisms.includes(candidateInt.mechanism)
      ) {
        failedInts.push(
          `${spec.target_tool_name} (unsupported mechanism: ${candidateInt.mechanism})`
        );
      }
    }

    if (failedInts.length > 0) {
      intOutcome = 'fail';
      intRationale = `Mandatory integration requirement failed: ${failedInts.join(', ')}.`;
    } else if (unverifiedInts.length > 0) {
      intOutcome = 'requires_verification';
      intRationale = `Integration compatibility requires verification for: ${unverifiedInts.join(', ')}.`;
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
