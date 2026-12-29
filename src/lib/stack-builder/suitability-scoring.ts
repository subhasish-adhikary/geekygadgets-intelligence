import { z } from 'zod';
import type {
  SuitabilityScoreResult,
  EvidenceCompletenessItem,
  SuitabilityWeights,
} from '@/types/stack-builder';
import { DEFAULT_SUITABILITY_WEIGHTS } from '@/types/stack-builder';

export const SCORING_CONFIG_VERSION = 'v1.0.0-phase4.2';

// Runtime validation schema for dimension evaluations
export const DimensionEvaluationSchema = z
  .object({
    score: z
      .number()
      .finite('Score must be a finite number')
      .min(0, 'Score cannot be negative')
      .max(100, 'Score cannot exceed 100')
      .nullable(),
    evidence_status: z.enum(['sufficient', 'partial', 'insufficient']),
    total_signals: z.number().int().min(0, 'total_signals must be a non-negative integer'),
    verified_signals: z.number().int().min(0, 'verified_signals must be a non-negative integer'),
    notes: z.string().nullish(),
  })
  .refine(
    (data) => data.verified_signals <= data.total_signals,
    {
      message: 'verified_signals cannot exceed total_signals',
      path: ['verified_signals'],
    }
  )
  .refine(
    (data) => {
      // Invariant: Sufficient evidence requires verified evidence and cannot have verified_signals === 0
      if (data.evidence_status === 'sufficient') {
        return data.verified_signals > 0 && data.score !== null;
      }
      return true;
    },
    {
      message: 'evidence_status cannot be sufficient when verified_signals is 0 or score is null',
      path: ['evidence_status'],
    }
  )
  .refine(
    (data) => {
      // Invariant: Partial evidence requires some verified evidence (verified_signals > 0)
      if (data.evidence_status === 'partial') {
        return data.verified_signals > 0;
      }
      return true;
    },
    {
      message: 'evidence_status cannot be partial when verified_signals is 0',
      path: ['evidence_status'],
    }
  )
  .refine(
    (data) => {
      // Invariant: Partial evidence requires a positive non-null score
      if (data.evidence_status === 'partial') {
        return data.score !== null && data.score > 0;
      }
      return true;
    },
    {
      message: 'score must be non-null and greater than 0 when evidence_status is partial',
      path: ['score'],
    }
  )
  .refine(
    (data) => {
      // Invariant: Insufficient evidence must not claim verified signals
      if (data.evidence_status === 'insufficient') {
        return data.verified_signals === 0;
      }
      return true;
    },
    {
      message: 'evidence_status cannot be insufficient when verified_signals is greater than 0',
      path: ['evidence_status'],
    }
  )
  .refine(
    (data) => {
      // Invariant: A positive score cannot imply verified suitability when evidence is insufficient
      if (data.evidence_status === 'insufficient') {
        return data.score === null || data.score === 0;
      }
      return true;
    },
    {
      message: 'score cannot be positive when evidence_status is insufficient',
      path: ['score'],
    }
  );

export type DimensionEvaluation = z.infer<typeof DimensionEvaluationSchema>;

export const CandidateScoringInputSchema = z.object({
  candidate_product_slug: z.string().min(1, 'Candidate product slug is required'),
  has_hard_constraint_failure: z.boolean().default(false),
  functional_fit: DimensionEvaluationSchema,
  integration_compatibility: DimensionEvaluationSchema,
  budget_fit: DimensionEvaluationSchema,
  company_stage_fit: DimensionEvaluationSchema,
  india_market_suitability: DimensionEvaluationSchema,
});

export type CandidateScoringInputRaw = z.input<typeof CandidateScoringInputSchema>;
export type CandidateScoringInput = z.infer<typeof CandidateScoringInputSchema>;

export const SuitabilityWeightsValidationSchema = z
  .object({
    functional_fit: z.number().finite().min(0, 'Weight must be non-negative'),
    integration_compatibility: z.number().finite().min(0, 'Weight must be non-negative'),
    budget_fit: z.number().finite().min(0, 'Weight must be non-negative'),
    company_stage_fit: z.number().finite().min(0, 'Weight must be non-negative'),
    india_market_suitability: z.number().finite().min(0, 'Weight must be non-negative'),
  })
  .refine(
    (w) =>
      w.functional_fit +
        w.integration_compatibility +
        w.budget_fit +
        w.company_stage_fit +
        w.india_market_suitability >
      0,
    {
      message: 'Total sum of weights must be greater than zero',
    }
  );

export interface DetailedScoringResult extends SuitabilityScoreResult {
  actual_normalized_weights: {
    functional_fit: number;
    integration_compatibility: number;
    budget_fit: number;
    company_stage_fit: number;
    india_market_suitability: number;
  };
  scoring_denominator_weight: number;
  scored_dimensions_count: number;
  total_dimensions_count: number;
}

/**
 * Rounds a number to exactly two decimal places deterministically.
 */
function roundTwoDecimals(val: number): number {
  return Math.round((val + Number.EPSILON) * 100) / 100;
}

/**
 * Evaluates transparent weighted suitability score for a candidate product.
 * 
 * Strict boundary rules:
 * 1. Runtime validation ensures no NaN, Infinity, negative weights, or invalid counts.
 * 2. Dimensions with insufficient evidence DO NOT contribute to the scored numerator or denominator.
 * 3. Evidence completeness reflects verified signals, not presence of a raw numeric score.
 * 4. Hard constraint failure forces status to 'ineligible' regardless of numeric score.
 */
export function calculateCandidateSuitabilityScore(
  rawInput: CandidateScoringInputRaw,
  rawWeights: SuitabilityWeights = DEFAULT_SUITABILITY_WEIGHTS
): DetailedScoringResult {
  const input = CandidateScoringInputSchema.parse(rawInput);
  const weights = SuitabilityWeightsValidationSchema.parse(rawWeights);

  const dimensions = [
    { key: 'functional_fit', eval: input.functional_fit, baseWeight: weights.functional_fit },
    { key: 'integration_compatibility', eval: input.integration_compatibility, baseWeight: weights.integration_compatibility },
    { key: 'budget_fit', eval: input.budget_fit, baseWeight: weights.budget_fit },
    { key: 'company_stage_fit', eval: input.company_stage_fit, baseWeight: weights.company_stage_fit },
    { key: 'india_market_suitability', eval: input.india_market_suitability, baseWeight: weights.india_market_suitability },
  ] as const;

  const evidenceCompletenessList: EvidenceCompletenessItem[] = [];
  let sumActiveWeight = 0;
  let weightedSum = 0;
  let scoredDimensionsCount = 0;
  let verifiedEvidenceDimensionsCount = 0;
  let sufficientEvidenceDimensionsCount = 0;
  let partialEvidenceDimensionsCount = 0;

  const actualNormalizedWeights = {
    functional_fit: 0,
    integration_compatibility: 0,
    budget_fit: 0,
    company_stage_fit: 0,
    india_market_suitability: 0,
  };

  // First pass: identify active dimensions and calculate evidence completeness
  for (const dim of dimensions) {
    const completenessRatio =
      dim.eval.total_signals > 0 ? dim.eval.verified_signals / dim.eval.total_signals : 0;

    evidenceCompletenessList.push({
      dimension: dim.key,
      total_signals: dim.eval.total_signals,
      verified_signals: dim.eval.verified_signals,
      completeness_ratio: roundTwoDecimals(completenessRatio),
      status: dim.eval.evidence_status,
    });

    const isEvidenceVerified =
      (dim.eval.evidence_status === 'sufficient' || dim.eval.evidence_status === 'partial') &&
      dim.eval.verified_signals > 0;

    if (isEvidenceVerified) {
      verifiedEvidenceDimensionsCount++;
    }

    if (dim.eval.evidence_status === 'sufficient') {
      sufficientEvidenceDimensionsCount++;
    } else if (dim.eval.evidence_status === 'partial') {
      partialEvidenceDimensionsCount++;
    }

    // Invariant: Insufficient or unverified evidence MUST NOT contribute as verified suitability evidence!
    if (isEvidenceVerified && dim.eval.score !== null) {
      sumActiveWeight += dim.baseWeight;
      scoredDimensionsCount++;
    }
  }

  // Second pass: re-normalize weights over active verified dimensions only
  let weighted_total: number | null = null;

  if (scoredDimensionsCount > 0 && sumActiveWeight > 0) {
    for (const dim of dimensions) {
      const isEvidenceVerified =
        (dim.eval.evidence_status === 'sufficient' || dim.eval.evidence_status === 'partial') &&
        dim.eval.verified_signals > 0;

      if (isEvidenceVerified && dim.eval.score !== null) {
        const normalizedWeight = dim.baseWeight / sumActiveWeight;
        actualNormalizedWeights[dim.key] = roundTwoDecimals(normalizedWeight);
        weightedSum += dim.eval.score * normalizedWeight;
      }
    }
    weighted_total = roundTwoDecimals(weightedSum);
  }

  // Evidence completeness ratio reflects verified dimensions, not merely presence of a number
  const overallCompletenessRatio = verifiedEvidenceDimensionsCount / dimensions.length;

  // Resolve status:
  // 1. If candidate failed hard constraints -> 'ineligible' (score cannot override hard constraint failure)
  // 2. If no usable evidence or completeness < 0.40 -> 'requires_verification'
  // 3. Otherwise -> 'evaluated'
  let status: SuitabilityScoreResult['status'];

  if (input.has_hard_constraint_failure) {
    status = 'ineligible';
  } else if (scoredDimensionsCount === 0 || overallCompletenessRatio < 0.4) {
    status = 'requires_verification';
  } else {
    status = 'evaluated';
  }

  const evidenceCoverageLabel =
    sufficientEvidenceDimensionsCount === dimensions.length
      ? `${sufficientEvidenceDimensionsCount} of ${dimensions.length} areas have sufficient evidence`
      : 'Not enough evidence';

  return {
    candidate_product_slug: input.candidate_product_slug,
    scoring_config_version: SCORING_CONFIG_VERSION,
    functional_fit_score:
      input.functional_fit.evidence_status !== 'insufficient' ? input.functional_fit.score : null,
    integration_fit_score:
      input.integration_compatibility.evidence_status !== 'insufficient'
        ? input.integration_compatibility.score
        : null,
    budget_fit_score:
      input.budget_fit.evidence_status !== 'insufficient' ? input.budget_fit.score : null,
    stage_fit_score:
      input.company_stage_fit.evidence_status !== 'insufficient'
        ? input.company_stage_fit.score
        : null,
    india_fit_score:
      input.india_market_suitability.evidence_status !== 'insufficient'
        ? input.india_market_suitability.score
        : null,
    weighted_total,
    evidence_completeness: evidenceCompletenessList,
    sufficient_evidence_areas: sufficientEvidenceDimensionsCount,
    evidence_coverage_label: evidenceCoverageLabel,
    status,
    actual_normalized_weights: actualNormalizedWeights,
    scoring_denominator_weight: roundTwoDecimals(sumActiveWeight),
    scored_dimensions_count: scoredDimensionsCount,
    total_dimensions_count: dimensions.length,
  };
}

/**
 * Deterministic tie-breaking comparator for ranking candidates.
 * 
 * Order:
 * 1. Status: 'evaluated' > 'requires_verification' > 'ineligible'
 * 2. weighted_total descending (nulls last)
 * 3. scored_dimensions_count descending
 * 4. candidate_product_slug ascending (lexicographical stable tie-breaker)
 */
export function compareSuitabilityResults(
  a: DetailedScoringResult,
  b: DetailedScoringResult
): number {
  const statusRank = {
    evaluated: 1,
    requires_verification: 2,
    ineligible: 3,
  };

  const rankA = statusRank[a.status];
  const rankB = statusRank[b.status];
  if (rankA !== rankB) return rankA - rankB;

  // Compare weighted totals
  if (a.weighted_total !== null && b.weighted_total !== null) {
    if (a.weighted_total !== b.weighted_total) {
      return b.weighted_total - a.weighted_total; // higher score first
    }
  } else if (a.weighted_total !== null && b.weighted_total === null) {
    return -1;
  } else if (a.weighted_total === null && b.weighted_total !== null) {
    return 1;
  }

  // Compare evidence coverage
  if (a.scored_dimensions_count !== b.scored_dimensions_count) {
    return b.scored_dimensions_count - a.scored_dimensions_count;
  }

  // Stable alphabetical tie-breaker on slug
  return a.candidate_product_slug.localeCompare(b.candidate_product_slug);
}
