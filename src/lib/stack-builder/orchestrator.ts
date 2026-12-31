import { z } from 'zod';
import type {
  BudgetConstraints,
  BusinessContext,
  GtmRequirement,
  HardConstraintResult,
  StackAuditInput,
  StackAuditResult,
  StackInventoryItem,
} from '@/types/stack-builder';
import {
  BudgetConstraintsSchema,
  BusinessContextSchema,
  StackAuditResultSchema,
  StackInventoryItemSchema,
} from './schemas';
import {
  runDeterministicAudit,
  type DeterministicAuditOutput,
} from './deterministic-audit-engine';
import {
  resolveStackActions,
  type ActionResolutionSummary,
} from './action-resolution';
import {
  generateOptimizationRoadmap,
  StackOptimizationRoadmapResultSchema,
  type ExplicitDependencyConstraint,
  type StackOptimizationRoadmapResult,
} from './roadmap-generator';
import {
  ExplicitFxRateSchema,
  PricingQuantityContextSchema,
  type ExplicitFxRate,
  type PricingQuantityContext,
} from './pricing-engine';
import {
  ExtendedIntegrationRequirementSchema,
  type ExtendedIntegrationRequirement,
} from './integration-compatibility';
import {
  StackCatalogModeSchema,
  type StackCatalogMode,
} from './catalog-provider';

export const ORCHESTRATOR_VERSION = '0.1.0-phase4.5-wp1';
export const DEFAULT_DETERMINISTIC_AUDIT_ID = 'audit-deterministic-run';
export const DEFAULT_DETERMINISTIC_TIMESTAMP = '1970-01-01T00:00:00.000Z';

const FORBIDDEN_CALLER_OVERRIDE_KEYS = new Set([
  'candidateSlugs',
  'candidatePool',
  'candidateScoringPool',
  'verifiedEvidenceBySlug',
  'inventory_pricing_by_id',
  'integration_compatibility_by_inventory_id',
]);

export const OrchestrationRequirementSchema = ExtendedIntegrationRequirementSchema.extend({
  additional_context: z.string().nullish(),
}).strict();
export type OrchestrationRequirementInput = z.infer<typeof OrchestrationRequirementSchema>;

export const ExplicitDependencyConstraintSchema = z
  .object({
    prerequisite_action_id: z.string().trim().min(1, 'Prerequisite action ID is required'),
    dependent_action_id: z.string().trim().min(1, 'Dependent action ID is required'),
    reason: z.string().trim().min(1, 'Dependency reason is required'),
  })
  .strict();

export const StackBuilderOrchestrationRequestSchema = z
  .object({
    business_context: BusinessContextSchema,
    existing_stack: z.array(StackInventoryItemSchema),
    requirements: z.array(OrchestrationRequirementSchema),
    budget: BudgetConstraintsSchema,
    fx_rates: z.array(ExplicitFxRateSchema).optional(),
    quantity_context_by_slug: z
      .record(
        z.string().trim().min(1, 'Product slug key must not be empty'),
        PricingQuantityContextSchema
      )
      .optional(),
    allow_annual_to_monthly_amortization: z.boolean().optional(),
    explicit_dependencies: z.array(ExplicitDependencyConstraintSchema).optional(),
    required_seats: z.number().int().min(1).nullish(),
    catalog_mode: StackCatalogModeSchema.optional(),
    audit_id: z.string().trim().min(1, 'audit_id must not be empty when provided').optional(),
    executed_at: z
      .string()
      .trim()
      .min(1, 'executed_at must not be empty when provided')
      .refine(
        (ts) => !Number.isNaN(Date.parse(ts)),
        'executed_at must be a valid ISO-8601 date/time string'
      )
      .optional(),
  })
  .strict();

export interface StackBuilderOrchestrationRequest {
  business_context: BusinessContext;
  existing_stack: StackInventoryItem[];
  requirements: OrchestrationRequirementInput[];
  budget: BudgetConstraints;
  fx_rates?: ExplicitFxRate[];
  quantity_context_by_slug?: Record<string, PricingQuantityContext>;
  allow_annual_to_monthly_amortization?: boolean;
  explicit_dependencies?: ExplicitDependencyConstraint[];
  required_seats?: number | null;
  catalog_mode?: StackCatalogMode;
  audit_id?: string;
  executed_at?: string;
}

export interface StackBuilderExecutionMetadata {
  orchestrator_version: string;
  audit_id: string;
  executed_at: string;
  engine_version: string;
  catalogue_version: string;
  scoring_config_version: string;
  roadmap_version: string;
}

export interface StackBuilderCompositeResult {
  audit_result: StackAuditResult;
  audit: DeterministicAuditOutput;
  action_resolution: ActionResolutionSummary;
  roadmap: StackOptimizationRoadmapResult;
  execution_metadata: StackBuilderExecutionMetadata;
}

export type StackBuilderOrchestrationErrorCode =
  | 'VALIDATION_ERROR'
  | 'INVARIANT_ERROR'
  | 'INTERNAL_ERROR';

export interface StackBuilderValidationIssue {
  path: string;
  message: string;
}

export interface StackBuilderOrchestrationError {
  code: StackBuilderOrchestrationErrorCode;
  message: string;
  issues?: StackBuilderValidationIssue[];
}

export type StackBuilderOrchestrationOutcome =
  | { ok: true; result: StackBuilderCompositeResult }
  | { ok: false; error: StackBuilderOrchestrationError };

function formatZodIssues(zodError: z.ZodError): StackBuilderValidationIssue[] {
  return zodError.issues.map((issue) => {
    const basePath = issue.path.map(String).join('.');
    if (issue.code === 'unrecognized_keys' && 'keys' in issue && Array.isArray(issue.keys)) {
      const unknownKeys = (issue.keys as string[]).map(String);
      const hasForbidden = unknownKeys.some((k) => FORBIDDEN_CALLER_OVERRIDE_KEYS.has(k));
      const detail = hasForbidden
        ? `Forbidden caller override key(s) rejected: ${unknownKeys.join(', ')}`
        : `Unrecognized key(s): ${unknownKeys.join(', ')}`;
      return {
        path: basePath || unknownKeys[0] || '<root>',
        message: detail,
      };
    }
    return {
      path: basePath || '<root>',
      message: issue.message,
    };
  });
}

function normalizeQuantityContextRecord(
  record?: Record<string, PricingQuantityContext>
):
  | { ok: true; map: Map<string, PricingQuantityContext> }
  | { ok: false; issues: StackBuilderValidationIssue[] } {
  const map = new Map<string, PricingQuantityContext>();
  if (!record) {
    return { ok: true, map };
  }

  for (const [rawSlug, ctx] of Object.entries(record)) {
    const normalizedSlug = rawSlug.trim().toLowerCase();
    if (!normalizedSlug) {
      return {
        ok: false,
        issues: [
          {
            path: `quantity_context_by_slug.${rawSlug}`,
            message: 'Product slug key must not be blank.',
          },
        ],
      };
    }
    if (map.has(normalizedSlug)) {
      return {
        ok: false,
        issues: [
          {
            path: `quantity_context_by_slug.${rawSlug}`,
            message: `Duplicate normalized product slug "${normalizedSlug}" in quantity_context_by_slug.`,
          },
        ],
      };
    }
    map.set(normalizedSlug, ctx);
  }

  return { ok: true, map };
}

function buildRequirementRepresentations(
  requirements: readonly OrchestrationRequirementInput[]
): {
  baseRequirements: GtmRequirement[];
  extendedRequirements: ExtendedIntegrationRequirement[];
} {
  const baseRequirements: GtmRequirement[] = [];
  const extendedRequirements: ExtendedIntegrationRequirement[] = [];

  for (const req of requirements) {
    // Map browser-facing `additional_context` to engine `notes` strictly at the server boundary.
    const mappedNotes = req.notes ?? req.additional_context ?? null;

    const baseReq: GtmRequirement = {
      id: req.id,
      capability: req.capability,
      capability_id: req.capability_id ?? null,
      category: req.category ?? null,
      priority: req.priority,
      source: req.source,
      required_integration: req.required_integration ?? null,
      notes: mappedNotes,
    };

    const extendedReq: ExtendedIntegrationRequirement = {
      ...baseReq,
      required_directionality: req.required_directionality ?? null,
      required_trigger_model: req.required_trigger_model ?? null,
    };

    baseRequirements.push(baseReq);
    extendedRequirements.push(extendedReq);
  }

  return { baseRequirements, extendedRequirements };
}

function flattenCandidateConstraintResults(
  audit: DeterministicAuditOutput
): HardConstraintResult[] {
  return audit.candidate_evaluations
    .flatMap((candidate) => candidate.hard_constraints.results)
    .slice()
    .sort((a, b) => {
      const slugCompare = (a.candidate_product_slug ?? '').localeCompare(
        b.candidate_product_slug ?? ''
      );
      if (slugCompare !== 0) return slugCompare;
      return a.constraint_id.localeCompare(b.constraint_id);
    });
}

function sanitizeErrorMessage(raw: string): string {
  // Prevent exposing filesystem paths or multiline stack frames through API/caller responses
  const singleLine = raw.split(/\r?\n/)[0] ?? 'Execution invariant failed.';
  return singleLine.replace(/[A-Za-z]:\\[^\s]+|\/(?:Users|home|var|tmp|src|app)\/[^\s]+/g, '[redacted-path]');
}

/**
 * Stateless server-side orchestration adapter composing Phase 4.2 deterministic
 * audit, Phase 4.3 action resolution, and Phase 4.4 roadmap generation, producing
 * both the composite engine result and a validated Phase 4.1 StackAuditResult projection.
 */
export function runStackAuditWorkflow(rawRequest: unknown): StackBuilderOrchestrationOutcome {
  // 1. Validate raw request & reject caller-supplied override/evidence pools
  const parsedRequest = StackBuilderOrchestrationRequestSchema.safeParse(rawRequest);
  if (!parsedRequest.success) {
    return {
      ok: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Invalid Stack Builder orchestration request.',
        issues: formatZodIssues(parsedRequest.error),
      },
    };
  }

  const req = parsedRequest.data;

  // 2. Validate & normalize quantity context keys case-insensitively
  const quantityNormalized = normalizeQuantityContextRecord(req.quantity_context_by_slug);
  if (!quantityNormalized.ok) {
    return {
      ok: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Invalid quantity context configuration.',
        issues: quantityNormalized.issues,
      },
    };
  }

  // 3. Build base & extended requirement arrays cleanly
  const { baseRequirements, extendedRequirements } = buildRequirementRepresentations(
    req.requirements
  );

  const auditId = req.audit_id ?? DEFAULT_DETERMINISTIC_AUDIT_ID;
  const executedAt = req.executed_at ?? DEFAULT_DETERMINISTIC_TIMESTAMP;

  const auditInput: StackAuditInput = {
    business_context: req.business_context,
    existing_stack: req.existing_stack,
    requirements: baseRequirements,
    budget: req.budget,
    required_seats: req.required_seats ?? null,
  };

  try {
    const isDemoMode = req.catalog_mode === 'prototype_demo';
    const catalogOption = isDemoMode ? { catalogMode: 'prototype_demo' as const } : {};
    const catalogInputOption = isDemoMode ? { catalog_mode: 'prototype_demo' as const } : {};

    // 4. Phase 4.2 Deterministic Audit (no caller-supplied candidate or evidence pools)
    const audit = runDeterministicAudit(auditInput, { auditId, ...catalogOption });

    // 5. Phase 4.3 Action Resolution
    const actionResolution = resolveStackActions({
      business_context: audit.business_context,
      normalized_inventory: audit.normalized_inventory,
      requirements: extendedRequirements,
      capability_coverage: audit.capability_coverage,
      overlaps: audit.overlaps,
      candidate_evaluations: audit.candidate_evaluations,
      ranked_candidates: audit.ranked_candidates,
      budget: req.budget,
      fx_rates: req.fx_rates,
      quantity_context_by_slug: quantityNormalized.map,
      allow_annual_to_monthly_amortization: req.allow_annual_to_monthly_amortization,
      ...catalogInputOption,
    });

    // 6. Phase 4.4 Optimization Roadmap Generation
    const rawRoadmap = generateOptimizationRoadmap({
      audit,
      action_resolution: actionResolution,
      requirements: extendedRequirements,
      budget: req.budget,
      fx_rates: req.fx_rates,
      quantity_context_by_slug: quantityNormalized.map,
      allow_annual_to_monthly_amortization: req.allow_annual_to_monthly_amortization,
      explicit_dependencies: req.explicit_dependencies,
      ...catalogInputOption,
    });

    const validatedRoadmap = StackOptimizationRoadmapResultSchema.safeParse(rawRoadmap);
    if (!validatedRoadmap.success) {
      return {
        ok: false,
        error: {
          code: 'INVARIANT_ERROR',
          message: 'Optimization roadmap output violated Phase 4.4 schema invariants.',
          issues: formatZodIssues(validatedRoadmap.error),
        },
      };
    }

    const roadmap = validatedRoadmap.data;

    // 7. Construct Phase 4.1 legacy projection without modifying StackAuditResultSchema
    const inventoryTotalCheck =
      audit.inventory_summary.published_catalogue_tools +
      audit.inventory_summary.user_reported_tools;

    if (audit.inventory_summary.total_tools !== inventoryTotalCheck) {
      return {
        ok: false,
        error: {
          code: 'INVARIANT_ERROR',
          message: 'Inventory summary counts do not reconcile for Phase 4.1 StackAuditResult projection.',
        },
      };
    }

    const rawProjection = {
      audit_id: audit.audit_id,
      created_at: executedAt,
      engine_version: audit.engine_version,
      catalogue_version: audit.catalogue_version,
      scoring_config_version: audit.scoring_config_version,
      business_context: audit.business_context,
      inventory_summary: {
        total_tools: audit.inventory_summary.total_tools,
        published_catalogue_tools: audit.inventory_summary.published_catalogue_tools,
        user_reported_tools: audit.inventory_summary.user_reported_tools,
      },
      capability_coverage: audit.capability_coverage,
      overlaps: audit.overlaps,
      gaps: audit.gaps,
      constraint_results: flattenCandidateConstraintResults(audit),
      actions: actionResolution.actions,
      cost_summary: roadmap.cost_summary,
      alternatives: roadmap.alternative_actions,
      roadmap: roadmap.roadmap,
      evidence_limitations: roadmap.evidence_limitations,
      unresolved_questions: roadmap.unresolved_questions,
    };

    const validatedProjection = StackAuditResultSchema.safeParse(rawProjection);
    if (!validatedProjection.success) {
      return {
        ok: false,
        error: {
          code: 'INVARIANT_ERROR',
          message: 'Projected audit_result failed Phase 4.1 StackAuditResultSchema validation.',
          issues: formatZodIssues(validatedProjection.error),
        },
      };
    }

    const executionMetadata: StackBuilderExecutionMetadata = {
      orchestrator_version: ORCHESTRATOR_VERSION,
      audit_id: audit.audit_id,
      executed_at: executedAt,
      engine_version: audit.engine_version,
      catalogue_version: audit.catalogue_version,
      scoring_config_version: audit.scoring_config_version,
      roadmap_version: roadmap.roadmap_version,
    };

    return {
      ok: true,
      result: {
        audit_result: validatedProjection.data,
        audit,
        action_resolution: actionResolution,
        roadmap,
        execution_metadata: executionMetadata,
      },
    };
  } catch (err) {
    if (err instanceof z.ZodError) {
      return {
        ok: false,
        error: {
          code: 'INVARIANT_ERROR',
          message: 'Orchestration engine raised a schema invariant error.',
          issues: formatZodIssues(err),
        },
      };
    }
    if (err instanceof Error) {
      return {
        ok: false,
        error: {
          code: 'INTERNAL_ERROR',
          message: sanitizeErrorMessage(err.message),
        },
      };
    }
    return {
      ok: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Stack audit orchestration failed due to an unexpected internal error.',
      },
    };
  }
}
