import type {
  SuitabilityScoreResult,
  EvidenceCompletenessItem,
  EvidenceStatus,
  SuitabilityWeights,
} from '@/types/stack-builder';
import { DEFAULT_SUITABILITY_WEIGHTS } from '@/types/stack-builder';

export const SCORING_CONFIG_VERSION = 'v1.0.0-phase4.2';

export interface DimensionEvaluation {
  score: number | null; // 0 to 100, or null if evidence is unknown/missing
  evidence_status: EvidenceStatus;
  total_signals: number;
  verified_signals: number;
  notes?: string;
}

export interface CandidateScoringInput {
  candidate_product_slug: string;
  has_hard_constraint_failure?: boolean;
  functional_fit: DimensionEvaluation;
  integration_compatibility: DimensionEvaluation;
  budget_fit: DimensionEvaluation;
  company_stage_fit: DimensionEvaluation;
  india_market_suitability: DimensionEvaluation;
}

export interface DetailedScoringResult extends SuitabilityScoreResult {
  actual_normalized_weights: {
    functional_fit: number;
    integration_compatibility: number;
    budget_fit: number;
    company_stage_fit: number;
    india_market_suitability: number;
  };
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
 * Handles missing evidence explicitly without penalizing or falsifying scores.
 */
export function calculateCandidateSuitabilityScore(
  input: CandidateScoringInput,
  weights: SuitabilityWeights = DEFAULT_SUITABILITY_WEIGHTS
): DetailedScoringResult {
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

    if (dim.eval.score !== null && !isNaN(dim.eval.score)) {
      sumActiveWeight += dim.baseWeight;
      scoredDimensionsCount++;
    }
  }

  // Second pass: re-normalize weights over active dimensions only
  let weighted_total: number | null = null;

  if (scoredDimensionsCount > 0 && sumActiveWeight > 0) {
    for (const dim of dimensions) {
      if (dim.eval.score !== null && !isNaN(dim.eval.score)) {
        const normalizedWeight = dim.baseWeight / sumActiveWeight;
        actualNormalizedWeights[dim.key] = roundTwoDecimals(normalizedWeight);
        weightedSum += dim.eval.score * normalizedWeight;
      }
    }
    weighted_total = roundTwoDecimals(weightedSum);
  }

  // Calculate overall evidence completeness ratio
  const overallCompletenessRatio = scoredDimensionsCount / dimensions.length;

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

  return {
    candidate_product_slug: input.candidate_product_slug,
    scoring_config_version: SCORING_CONFIG_VERSION,
    functional_fit_score: input.functional_fit.score,
    integration_fit_score: input.integration_compatibility.score,
    budget_fit_score: input.budget_fit.score,
    stage_fit_score: input.company_stage_fit.score,
    india_fit_score: input.india_market_suitability.score,
    weighted_total,
    evidence_completeness: evidenceCompletenessList,
    status,
    actual_normalized_weights: actualNormalizedWeights,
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
