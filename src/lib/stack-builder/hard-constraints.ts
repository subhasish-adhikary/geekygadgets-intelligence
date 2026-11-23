import type {
  HardConstraintResult,
  HardConstraintOutcome,
  BusinessContext,
  BudgetConstraints,
  GtmRequirement,
} from '@/types/stack-builder';

export interface CandidateEvaluationData {
  product_slug: string;
  product_name: string;
  category?: string | null;
  monthly_cost?: number | null;
  currency?: string | null;
  billing_interval?: 'month' | 'quarter' | 'year' | 'other' | null;
  annual_commitment_required?: boolean | null;
  supported_capabilities?: string[];
  supported_integrations?: Array<{
    target_tool_name: string;
    mechanism: 'native' | 'public_api' | 'webhook' | 'third_party_connector' | 'custom';
    status: 'supported' | 'unsupported' | 'unknown';
  }>;
  inr_billing_status?: 'supported' | 'unsupported' | 'unknown' | null;
  gst_invoicing_status?: 'supported' | 'unsupported' | 'unknown' | null;
}

export interface HardConstraintEvaluationParams {
  candidate: CandidateEvaluationData;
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
 * Evaluates all hard constraints deterministically for a candidate product.
 * Evaluated strictly before weighted suitability scoring.
 */
export function evaluateCandidateHardConstraints(
  params: HardConstraintEvaluationParams
): HardConstraintSummary {
  const { candidate, business_context, budget, requirements } = params;
  const results: HardConstraintResult[] = [];

  // ===========================================================================
  // 1. Budget Ceiling Constraint (HC_BUDGET_CEILING)
  // ===========================================================================
  let budgetOutcome: HardConstraintOutcome;
  let budgetRationale: string;

  if (candidate.monthly_cost === null || candidate.monthly_cost === undefined) {
    budgetOutcome = 'requires_verification';
    budgetRationale = `Pricing for ${candidate.product_name} is unlisted or custom quote; commercial verification required before commitment.`;
  } else {
    const maxAllowed = budget.max_recurring_budget * getBudgetMultiplier(budget.budget_flexibility);
    if (candidate.monthly_cost > maxAllowed) {
      budgetOutcome = 'fail';
      budgetRationale = `Monthly recurring cost (${candidate.monthly_cost} ${candidate.currency ?? ''}) exceeds maximum allowed budget ceiling (${maxAllowed} ${budget.currency}).`;
    } else {
      budgetOutcome = 'pass';
      budgetRationale = `Monthly recurring cost (${candidate.monthly_cost} ${candidate.currency ?? ''}) is within acceptable budget limits (${maxAllowed} ${budget.currency}).`;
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

  if (userRequiresMonthly && candidate.annual_commitment_required === true) {
    commitmentOutcome = 'fail';
    commitmentRationale = `${candidate.product_name} mandates annual commitment, violating user monthly commitment constraint.`;
  } else if (userRequiresMonthly && candidate.annual_commitment_required === null) {
    commitmentOutcome = 'requires_verification';
    commitmentRationale = `Contract commitment terms for ${candidate.product_name} are unverified in catalogue.`;
  } else {
    commitmentOutcome = 'pass';
    commitmentRationale = `Commitment requirements are satisfied or flexible.`;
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
      commitmentRationale = `Mandatory integration requirement failed: ${failedInts.join(', ')}.`;
    } else if (unverifiedInts.length > 0) {
      intOutcome = 'requires_verification';
      commitmentRationale = `Integration compatibility requires verification for: ${unverifiedInts.join(', ')}.`;
    } else {
      intOutcome = 'pass';
      commitmentRationale = 'All mandatory integration requirements are supported through acceptable mechanisms.';
    }

    results.push({
      constraint_id: 'HC_MANDATORY_INTEGRATIONS',
      constraint_name: 'Mandatory Integration Compatibility',
      outcome: intOutcome,
      rationale: commitmentRationale,
      candidate_product_slug: candidate.product_slug,
    });
  }

  // ===========================================================================
  // 4. India Regulatory & Market Suitability (HC_INDIA_REGULATORY_FIT)
  // ===========================================================================
  if (business_context.primary_geography === 'india_domestic') {
    let indiaOutcome: HardConstraintOutcome;
    let indiaRationale: string;

    const inrStatus = candidate.inr_billing_status ?? 'unknown';
    const gstStatus = candidate.gst_invoicing_status ?? 'unknown';

    if (inrStatus === 'unsupported' || gstStatus === 'unsupported') {
      indiaOutcome = 'fail';
      indiaRationale = `Domestic India operations require INR billing and GST invoicing; candidate does not support required domestic billing attributes.`;
    } else if (inrStatus === 'unknown' || gstStatus === 'unknown') {
      indiaOutcome = 'requires_verification';
      indiaRationale = `Domestic INR billing or GST invoice support for ${candidate.product_name} is unverified in catalogue.`;
    } else {
      indiaOutcome = 'pass';
      indiaRationale = 'Candidate verified for domestic INR billing and GST invoicing compliance.';
    }

    results.push({
      constraint_id: 'HC_INDIA_REGULATORY_FIT',
      constraint_name: 'India Market & Tax Suitability',
      outcome: indiaOutcome,
      rationale: indiaRationale,
      candidate_product_slug: candidate.product_slug,
    });
  } else {
    results.push({
      constraint_id: 'HC_INDIA_REGULATORY_FIT',
      constraint_name: 'India Market & Tax Suitability',
      outcome: 'not_applicable',
      rationale: `Business primary geography (${business_context.primary_geography}) does not mandate domestic India tax invoicing.`,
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
