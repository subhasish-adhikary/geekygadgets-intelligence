import type {
  StackAuditInput,
  CapabilityCoverageItem,
  FunctionalOverlapItem,
} from '@/types/stack-builder';
import { StackAuditInputSchema } from './schemas';
import {
  normalizeStackInventory,
  NormalizedInventoryItem,
  InventoryDuplicateRecord,
} from './inventory-normalization';
import {
  evaluateStackCapabilityCoverage,
  VerifiedProductEvidence,
} from './capability-mapping';
import {
  detectFunctionalOverlap,
  OverlapDetectionOptions,
} from './functional-overlap';
import {
  evaluateCandidateHardConstraints,
  CandidateEvaluationData,
  HardConstraintSummary,
} from './hard-constraints';
import {
  calculateCandidateSuitabilityScore,
  compareSuitabilityResults,
  DetailedScoringResult,
  CandidateScoringInput,
  SCORING_CONFIG_VERSION,
} from './suitability-scoring';
import { getPublishedProducts, getCatalogueMetadata } from '@/lib/data/catalogue';

export const ENGINE_VERSION = '0.2.0-deterministic-phase4.2';

export interface AuditEngineOptions {
  auditId?: string;
  verifiedEvidenceBySlug?: Map<string, VerifiedProductEvidence>;
  candidatePool?: CandidateEvaluationData[];
  candidateScoringPool?: CandidateScoringInput[];
  overlapOptions?: OverlapDetectionOptions;
}

export interface CandidateAuditResult {
  candidate_product_slug: string;
  product_name: string;
  hard_constraints: HardConstraintSummary;
  suitability_score?: DetailedScoringResult;
}

export interface DeterministicAuditOutput {
  audit_id: string;
  engine_version: string;
  catalogue_version: string;
  scoring_config_version: string;
  business_context: StackAuditInput['business_context'];
  inventory_summary: {
    total_tools: number;
    published_catalogue_tools: number;
    user_reported_tools: number;
    duplicates_detected: number;
  };
  normalized_inventory: NormalizedInventoryItem[];
  duplicates: InventoryDuplicateRecord[];
  capability_coverage: CapabilityCoverageItem[];
  gaps: CapabilityCoverageItem[];
  overlaps: FunctionalOverlapItem[];
  candidate_evaluations: CandidateAuditResult[];
  ranked_candidates: DetailedScoringResult[];
  evidence_limitations: string[];
}

/**
 * Top-level deterministic audit engine for GTM Stack Builder.
 * 
 * Strict deterministic behavior:
 * - Pure function: same input + evidence = exact same output.
 * - Zero LLM invocations, zero randomized values.
 * - Stable ordering across all dimensions.
 * - Handles empty published catalogue baseline gracefully.
 */
export function runDeterministicAudit(
  rawInput: StackAuditInput,
  options?: AuditEngineOptions
): DeterministicAuditOutput {
  // 1. Syntactic validation
  const input = StackAuditInputSchema.parse(rawInput);

  // 2. Metadata discovery from public catalogue layer
  const catalogueMeta = getCatalogueMetadata();
  const publishedProducts = getPublishedProducts();
  const catalogue_version = catalogueMeta.generated_at ?? '2026-11-23';
  const audit_id = options?.auditId ?? 'audit-deterministic-run';

  // 3. Inventory normalization & duplicate resolution
  const normResult = normalizeStackInventory(input.existing_stack);
  const normalized_inventory = normResult.items;

  let published_catalogue_tools = 0;
  let user_reported_tools = 0;
  for (const item of normalized_inventory) {
    if (item.source === 'published_catalogue') {
      published_catalogue_tools++;
    } else {
      user_reported_tools++;
    }
  }

  // 4. Capability mapping & gap analysis
  const coverageResult = evaluateStackCapabilityCoverage(
    input.requirements,
    normalized_inventory,
    { verifiedEvidenceBySlug: options?.verifiedEvidenceBySlug }
  );

  // 5. Functional overlap detection
  const overlaps = detectFunctionalOverlap(
    normalized_inventory,
    options?.overlapOptions
  );

  // 6. Hard-constraint evaluation & suitability scoring for candidates
  const candidate_evaluations: CandidateAuditResult[] = [];
  const scoredCandidates: DetailedScoringResult[] = [];
  const evidence_limitations: string[] = [];

  // If published catalogue is empty, record limitation without failing
  if (publishedProducts.length === 0 && (!options?.candidatePool || options.candidatePool.length === 0)) {
    evidence_limitations.push(
      'Public software catalogue currently contains 0 cleared products; evaluating existing stack inventory only.'
    );
  }

  // Evaluate candidate pool if provided
  const candidatesToEvaluate = options?.candidatePool ?? [];

  for (const cand of candidatesToEvaluate) {
    const hardConstraintSummary = evaluateCandidateHardConstraints({
      candidate: cand,
      business_context: input.business_context,
      budget: input.budget,
      requirements: input.requirements,
    });

    // Check if scoring data is provided for this candidate
    const scoringInput = options?.candidateScoringPool?.find(
      (s) => s.candidate_product_slug.toLowerCase() === cand.product_slug.toLowerCase()
    );

    let suitabilityResult: DetailedScoringResult | undefined;

    if (scoringInput) {
      // Invariant: If hard constraints failed, scoring must mark candidate as 'ineligible'
      suitabilityResult = calculateCandidateSuitabilityScore({
        ...scoringInput,
        has_hard_constraint_failure: hardConstraintSummary.has_failure,
      });
      scoredCandidates.push(suitabilityResult);
    }

    candidate_evaluations.push({
      candidate_product_slug: cand.product_slug,
      product_name: cand.product_name,
      hard_constraints: hardConstraintSummary,
      suitability_score: suitabilityResult,
    });
  }

  // Sort candidate evaluations deterministically by slug
  candidate_evaluations.sort((a, b) =>
    a.candidate_product_slug.localeCompare(b.candidate_product_slug)
  );

  // Rank scored candidates using stable tie-breaking
  scoredCandidates.sort(compareSuitabilityResults);

  return {
    audit_id,
    engine_version: ENGINE_VERSION,
    catalogue_version,
    scoring_config_version: SCORING_CONFIG_VERSION,
    business_context: input.business_context,
    inventory_summary: {
      total_tools: normalized_inventory.length,
      published_catalogue_tools,
      user_reported_tools,
      duplicates_detected: normResult.duplicates.length,
    },
    normalized_inventory,
    duplicates: normResult.duplicates,
    capability_coverage: coverageResult.coverage,
    gaps: coverageResult.gaps,
    overlaps,
    candidate_evaluations,
    ranked_candidates: scoredCandidates,
    evidence_limitations,
  };
}
