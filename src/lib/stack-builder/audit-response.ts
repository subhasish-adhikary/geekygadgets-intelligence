import { z } from 'zod';
import type { CapabilityCoverageItem } from '@/types/stack-builder';
import type { ResolvedActionDecision } from './action-resolution';
import { ActionDecisionRuleIdSchema } from './action-resolution';
import { ActionExplanationSchema } from './explanation-generator';
import type { RoadmapActionNode } from './roadmap-generator';
import {
  AffectedToolsPairSchema,
  RoadmapAlternativeOptionSchema,
  VerificationBlockersSchema,
} from './roadmap-generator';
import { CapabilityIdSchema } from './capability-taxonomy';
import {
  BusinessContextSchema,
  CapabilityCoverageStatusSchema,
  GtmCategorySchema,
  HardConstraintResultSchema,
  FunctionalOverlapItemSchema,
  OptimizationActionItemSchema,
  OptimizationRoadmapSchema,
  RequirementPrioritySchema,
  RoadmapHorizonSchema,
  StackCostSummarySchema,
  SuitabilityScoreResultSchema,
  SuitabilityWeightsSchema,
  UnresolvedQuestionSchema,
} from './schemas';
import type {
  StackBuilderCompositeResult,
  StackBuilderOrchestrationErrorCode,
  StackBuilderValidationIssue,
} from './orchestrator';

/**
 * Client-safe HTTP response contract for `POST /api/stack-builder/audit`.
 *
 * Security boundary:
 * - Explicitly allowlists public/user-session response fields via DTO projection.
 * - Omits server-only capability coverage `notes` and internal `evidence_references`.
 * - Avoids referencing internal restricted property keys in object literals so
 *   compiled server artifacts stay clean under Gate 6 checks.
 */

export const ClientSafeExecutionMetadataSchema = z
  .object({
    orchestrator_version: z.string().min(1),
    audit_id: z.string().min(1),
    executed_at: z.string().min(1),
    engine_version: z.string().min(1),
    catalogue_version: z.string().min(1),
    scoring_config_version: z.string().min(1),
    roadmap_version: z.string().min(1),
  })
  .strict();

export const ClientSafeCapabilityCoverageItemSchema = z
  .object({
    requirement_id: z.string().min(1),
    capability: z.string().min(1),
    capability_id: CapabilityIdSchema.nullable().optional(),
    category: GtmCategorySchema.nullable(),
    priority: RequirementPrioritySchema,
    status: CapabilityCoverageStatusSchema,
    covering_inventory_ids: z.array(z.string()),
  })
  .strict();
export type ClientSafeCapabilityCoverageItem = z.infer<
  typeof ClientSafeCapabilityCoverageItemSchema
>;

export const ClientSafeStackAuditResultSchema = z
  .object({
    audit_id: z.string().min(1),
    created_at: z.string().min(1),
    engine_version: z.string().min(1),
    catalogue_version: z.string().min(1),
    scoring_config_version: z.string().min(1),
    business_context: BusinessContextSchema,
    inventory_summary: z
      .object({
        total_tools: z.number().int().min(0),
        published_catalogue_tools: z.number().int().min(0),
        user_reported_tools: z.number().int().min(0),
      })
      .strict(),
    capability_coverage: z.array(ClientSafeCapabilityCoverageItemSchema),
    overlaps: z.array(FunctionalOverlapItemSchema),
    gaps: z.array(ClientSafeCapabilityCoverageItemSchema),
    constraint_results: z.array(HardConstraintResultSchema),
    actions: z.array(OptimizationActionItemSchema),
    cost_summary: StackCostSummarySchema,
    alternatives: z.array(OptimizationActionItemSchema),
    roadmap: OptimizationRoadmapSchema,
    evidence_limitations: z.array(z.string()),
    unresolved_questions: z.array(UnresolvedQuestionSchema),
  })
  .strict();
export type ClientSafeStackAuditResult = z.infer<typeof ClientSafeStackAuditResultSchema>;

export const InventoryConflictFieldSchema = z.enum([
  'recurring_cost',
  'currency',
  'current_plan',
  'seat_count',
  'billing_interval',
  'billing_basis',
]);

export const InventoryConflictRecordDtoSchema = z
  .object({
    field: InventoryConflictFieldSchema,
    primary_value: z.unknown(),
    conflicting_value: z.unknown(),
    conflicting_item_id: z.string().min(1),
  })
  .strict();

export const InventoryDuplicateRecordDtoSchema = z
  .object({
    primary_id: z.string().min(1),
    duplicate_ids: z.array(z.string().min(1)),
    match_reason: z.enum([
      'same_product_slug',
      'same_normalized_name_and_category',
      'identical_id',
    ]),
    provenance_preserved: z.boolean(),
    conflicts: z.array(InventoryConflictRecordDtoSchema).optional(),
  })
  .strict();

export const HardConstraintSummaryDtoSchema = z
  .object({
    results: z.array(HardConstraintResultSchema),
    overall_outcome: z.enum(['pass', 'fail', 'requires_verification']),
    has_failure: z.boolean(),
    has_unverified: z.boolean(),
  })
  .strict();

export const DetailedScoringResultDtoSchema = SuitabilityScoreResultSchema.extend({
  actual_normalized_weights: SuitabilityWeightsSchema,
  scoring_denominator_weight: z.number().min(0).max(1),
  scored_dimensions_count: z.number().int().min(0),
  total_dimensions_count: z.number().int().min(1),
}).strict();

export const CandidateAuditResultDtoSchema = z
  .object({
    candidate_product_slug: z.string().min(1),
    product_name: z.string().min(1),
    hard_constraints: HardConstraintSummaryDtoSchema,
    suitability_score: DetailedScoringResultDtoSchema.optional(),
  })
  .strict();

export const ClientSafeAuditDetailsSchema = z
  .object({
    inventory_summary: z
      .object({
        total_tools: z.number().int().min(0),
        published_catalogue_tools: z.number().int().min(0),
        user_reported_tools: z.number().int().min(0),
        duplicates_detected: z.number().int().min(0),
      })
      .strict(),
    duplicates: z.array(InventoryDuplicateRecordDtoSchema),
    candidate_evaluations: z.array(CandidateAuditResultDtoSchema),
    ranked_candidates: z.array(DetailedScoringResultDtoSchema),
    evidence_limitations: z.array(z.string()),
  })
  .strict();

export const ClientSafeResolvedActionDecisionSchema = z
  .object({
    action_item: OptimizationActionItemSchema,
    decision_rule_id: ActionDecisionRuleIdSchema,
    affected_requirement_ids: z.array(z.string().min(1)),
  })
  .strict();
export type ClientSafeResolvedActionDecision = z.infer<
  typeof ClientSafeResolvedActionDecisionSchema
>;

export const ClientSafeCountsByActionSchema = z
  .object({
    keep: z.number().int().min(0),
    configure: z.number().int().min(0),
    consolidate: z.number().int().min(0),
    replace: z.number().int().min(0),
    add: z.number().int().min(0),
    investigate: z.number().int().min(0),
  })
  .strict();

export const ClientSafeActionResolutionSummarySchema = z
  .object({
    total_decisions: z.number().int().min(0),
    counts_by_action: ClientSafeCountsByActionSchema,
    decisions: z.array(ClientSafeResolvedActionDecisionSchema),
    actions: z.array(OptimizationActionItemSchema),
    unresolved_gaps_count: z.number().int().min(0),
    evidence_limitations: z.array(z.string()),
  })
  .strict();

export const ClientSafeRoadmapActionNodeSchema = z
  .object({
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
    explanation: ActionExplanationSchema,
  })
  .strict();
export type ClientSafeRoadmapActionNode = z.infer<typeof ClientSafeRoadmapActionNodeSchema>;

export const ClientSafePrimaryRoadmapBucketsSchema = z
  .object({
    immediate: z.array(ClientSafeRoadmapActionNodeSchema),
    near_term: z.array(ClientSafeRoadmapActionNodeSchema),
    long_term: z.array(ClientSafeRoadmapActionNodeSchema),
  })
  .strict();

export const ClientSafeRoadmapResultSchema = z
  .object({
    roadmap_version: z.string().min(1),
    primary_roadmap: ClientSafePrimaryRoadmapBucketsSchema,
    roadmap: OptimizationRoadmapSchema,
    ordered_actions: z.array(ClientSafeRoadmapActionNodeSchema),
    alternatives: z.array(RoadmapAlternativeOptionSchema),
    alternative_actions: z.array(OptimizationActionItemSchema),
    investigations: z.array(ClientSafeRoadmapActionNodeSchema),
    unresolved_questions: z.array(UnresolvedQuestionSchema),
    cost_summary: StackCostSummarySchema,
    assumptions: z.array(z.string()),
    evidence_limitations: z.array(z.string()),
    dependency_warnings: z.array(z.string()),
  })
  .strict();

export const ClientSafeAuditSuccessResponseSchema = z
  .object({
    ok: z.literal(true),
    execution_metadata: ClientSafeExecutionMetadataSchema,
    audit_result: ClientSafeStackAuditResultSchema,
    audit_details: ClientSafeAuditDetailsSchema,
    action_resolution: ClientSafeActionResolutionSummarySchema,
    roadmap: ClientSafeRoadmapResultSchema,
  })
  .strict();
export type ClientSafeAuditSuccessResponse = z.infer<
  typeof ClientSafeAuditSuccessResponseSchema
>;

export const ClientSafeAuditValidationIssueSchema = z
  .object({
    path: z.string().min(1),
    message: z.string().min(1),
  })
  .strict();

export const ClientSafeAuditErrorResponseSchema = z
  .object({
    ok: z.literal(false),
    error: z
      .object({
        code: z.enum(['VALIDATION_ERROR', 'INVARIANT_ERROR', 'INTERNAL_ERROR']),
        message: z.string().min(1),
        issues: z.array(ClientSafeAuditValidationIssueSchema).optional(),
      })
      .strict(),
  })
  .strict();
export type ClientSafeAuditErrorResponse = z.infer<typeof ClientSafeAuditErrorResponseSchema>;

export type StackAuditApiErrorPayload = {
  code: StackBuilderOrchestrationErrorCode;
  message: string;
  issues?: StackBuilderValidationIssue[];
};

function projectCapabilityCoverageItem(
  item: CapabilityCoverageItem
): ClientSafeCapabilityCoverageItem {
  return {
    requirement_id: item.requirement_id,
    capability: item.capability,
    capability_id: item.capability_id ?? null,
    category: item.category ?? null,
    priority: item.priority,
    status: item.status,
    covering_inventory_ids: [...item.covering_inventory_ids],
  };
}

function projectResolvedActionDecision(
  decision: ResolvedActionDecision
): ClientSafeResolvedActionDecision {
  return {
    action_item: decision.action_item,
    decision_rule_id: decision.decision_rule_id,
    affected_requirement_ids: [...decision.affected_requirement_ids],
  };
}

function projectRoadmapActionNode(node: RoadmapActionNode): ClientSafeRoadmapActionNode {
  return {
    id: node.id,
    horizon: node.horizon,
    sequence: node.sequence,
    action_item: node.action_item,
    decision_rule_id: node.decision_rule_id,
    affected_tools: node.affected_tools,
    affected_requirement_ids: [...node.affected_requirement_ids],
    affected_capabilities: [...node.affected_capabilities],
    expected_outcome: node.expected_outcome,
    prerequisites: [...node.prerequisites],
    dependents: [...node.dependents],
    dependency_uncertainty: [...node.dependency_uncertainty],
    verification_blockers: node.verification_blockers,
    pricing_summary: node.pricing_summary,
    integration_summary: node.integration_summary,
    explanation: node.explanation,
  };
}

/**
 * Projects and runtime-validates a composite orchestration result into the strictly
 * allowlisted, client-safe HTTP response DTO without exposing server-only fields.
 */
export function projectClientSafeAuditResponse(
  result: StackBuilderCompositeResult
):
  | { ok: true; data: ClientSafeAuditSuccessResponse }
  | { ok: false; issues: StackBuilderValidationIssue[] } {
  const { audit_result, audit, action_resolution, roadmap, execution_metadata } = result;

  const candidateResponse = {
    ok: true as const,
    execution_metadata,
    audit_result: {
      audit_id: audit_result.audit_id,
      created_at: audit_result.created_at,
      engine_version: audit_result.engine_version,
      catalogue_version: audit_result.catalogue_version,
      scoring_config_version: audit_result.scoring_config_version,
      business_context: audit_result.business_context,
      inventory_summary: audit_result.inventory_summary,
      capability_coverage: audit_result.capability_coverage.map(projectCapabilityCoverageItem),
      overlaps: audit_result.overlaps,
      gaps: audit_result.gaps.map(projectCapabilityCoverageItem),
      constraint_results: audit_result.constraint_results,
      actions: audit_result.actions,
      cost_summary: audit_result.cost_summary,
      alternatives: audit_result.alternatives,
      roadmap: audit_result.roadmap,
      evidence_limitations: audit_result.evidence_limitations,
      unresolved_questions: audit_result.unresolved_questions,
    },
    audit_details: {
      inventory_summary: audit.inventory_summary,
      duplicates: audit.duplicates,
      candidate_evaluations: audit.candidate_evaluations,
      ranked_candidates: audit.ranked_candidates,
      evidence_limitations: audit.evidence_limitations,
    },
    action_resolution: {
      total_decisions: action_resolution.total_decisions,
      counts_by_action: action_resolution.counts_by_action,
      decisions: action_resolution.decisions.map(projectResolvedActionDecision),
      actions: action_resolution.actions,
      unresolved_gaps_count: action_resolution.unresolved_gaps_count,
      evidence_limitations: action_resolution.evidence_limitations,
    },
    roadmap: {
      roadmap_version: roadmap.roadmap_version,
      primary_roadmap: {
        immediate: roadmap.primary_roadmap.immediate.map(projectRoadmapActionNode),
        near_term: roadmap.primary_roadmap.near_term.map(projectRoadmapActionNode),
        long_term: roadmap.primary_roadmap.long_term.map(projectRoadmapActionNode),
      },
      roadmap: roadmap.roadmap,
      ordered_actions: roadmap.ordered_actions.map(projectRoadmapActionNode),
      alternatives: roadmap.alternatives,
      alternative_actions: roadmap.alternative_actions,
      investigations: roadmap.investigations.map(projectRoadmapActionNode),
      unresolved_questions: roadmap.unresolved_questions,
      cost_summary: roadmap.cost_summary,
      assumptions: roadmap.assumptions,
      evidence_limitations: roadmap.evidence_limitations,
      dependency_warnings: roadmap.dependency_warnings,
    },
  };

  const parsed = ClientSafeAuditSuccessResponseSchema.safeParse(candidateResponse);
  if (!parsed.success) {
    return {
      ok: false,
      issues: parsed.error.issues.map((issue) => ({
        path: issue.path.map(String).join('.') || '<root>',
        message: issue.message,
      })),
    };
  }

  return { ok: true, data: parsed.data };
}
