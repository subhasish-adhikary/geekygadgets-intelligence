import { z } from 'zod';
import { CapabilityIdSchema } from './capability-taxonomy';

// =============================================================================
// Canonical Catalogue Category Schema
// =============================================================================

export const GtmCategorySchema = z.enum([
  'CRM and Revenue Operations',
  'Prospecting and Enrichment',
  'Sales Engagement and Outbound',
  'Marketing Automation and ABM',
  'Workflow Automation',
  'Analytics and Attribution',
] as const);

// =============================================================================
// 1. Business Context Schemas
// =============================================================================

export const BusinessModelSchema = z.enum(['b2b_saas', 'agency', 'services', 'other']);
export const CompanyStageSchema = z.enum(['pre_seed', 'seed', 'series_a', 'growth', 'established']);
export const EmployeeRangeSchema = z.enum(['1_10', '11_50', '51_200', '201_500', '501_plus']);
export const TargetGeographySchema = z.enum(['india_domestic', 'global_us_eu', 'hybrid_india_global', 'other']);
export const GtmMotionSchema = z.enum([
  'founder_led',
  'inbound',
  'outbound',
  'product_led',
  'account_based',
  'partner_led',
  'hybrid',
]);
export const DealSizeBandSchema = z.enum(['under_5k', '5k_25k', '25k_100k', '100k_plus']);
export const SalesCycleBandSchema = z.enum(['under_1_month', '1_to_3_months', '3_to_6_months', '6_months_plus']);

export const BusinessContextSchema = z.object({
  business_model: BusinessModelSchema,
  industry: z.string().min(1, 'Industry is required'),
  company_stage: CompanyStageSchema,
  employee_range: EmployeeRangeSchema,
  gtm_team_size: z.number().int().min(1, 'GTM team size must be at least 1').max(500, 'GTM team size must not exceed 500'),
  primary_geography: TargetGeographySchema,
  gtm_motion: GtmMotionSchema,
  average_deal_size: DealSizeBandSchema.nullish(),
  sales_cycle: SalesCycleBandSchema.nullish(),
});

// =============================================================================
// 2. Existing Stack Inventory Schemas
// =============================================================================

export const StackItemSourceSchema = z.enum(['published_catalogue', 'user_reported']);
export const StackItemStatusSchema = z.enum(['essential', 'optional', 'under_evaluation']);
export const BillingIntervalSchema = z.enum(['month', 'quarter', 'year', 'other']);
export const BillingBasisSchema = z.enum(['user', 'seat', 'account', 'usage', 'flat', 'other']);

/**
 * Schema validating the syntactic structure of an inventory item.
 * 
 * Governance boundary notice:
 * - When source is 'published_catalogue', requiring a non-empty product_slug validates
 *   structural reference presence only. It does NOT assert or prove product existence
 *   in the catalogue, nor does it imply Layer 4 publication clearance.
 * - `user_reported_capabilities` and `user_reported_integrations` represent user assertions
 *   and do not constitute verified catalogue evidence.
 */
export const StackInventoryItemSchema = z
  .object({
    id: z.string().min(1, 'Item ID is required'),
    source: StackItemSourceSchema,
    product_slug: z.string().nullish(),
    product_name: z.string().min(1, 'Product name is required'),
    category: GtmCategorySchema.nullish(),
    current_plan: z.string().nullish(),
    seat_count: z.number().int().min(1).nullish(),
    recurring_cost: z.number().min(0).nullish(),
    currency: z.string().nullish(),
    billing_interval: BillingIntervalSchema.nullish(),
    billing_basis: BillingBasisSchema.nullish(),
    primary_usage: z.string().nullish(),
    user_reported_capabilities: z.array(z.string()).default([]),
    user_reported_integrations: z.array(z.string()).default([]),
    status: StackItemStatusSchema,
  })
  .refine(
    (item) => {
      if (item.source === 'published_catalogue') {
        return typeof item.product_slug === 'string' && item.product_slug.trim().length > 0;
      }
      return true;
    },
    {
      message: "product_slug is required when source is 'published_catalogue'",
      path: ['product_slug'],
    }
  );

// =============================================================================
// 3. Operational Requirements & Constraints Schemas
// =============================================================================

export const RequirementPrioritySchema = z.enum(['mandatory', 'important', 'optional']);
export const RequirementSourceSchema = z.enum(['user_defined', 'context_derived']);
export const IntegrationMechanismSchema = z.enum([
  'native',
  'public_api',
  'webhook',
  'third_party_connector',
  'custom',
]);

export const RequiredIntegrationSpecSchema = z.object({
  target_tool_name: z.string().min(1, 'Target tool name is required'),
  acceptable_mechanisms: z.array(IntegrationMechanismSchema).min(1, 'At least one acceptable mechanism must be provided'),
});

export const GtmRequirementSchema = z.object({
  id: z.string().min(1, 'Requirement ID is required'),
  capability: z.string().min(1, 'Capability description is required'),
  capability_id: CapabilityIdSchema.nullish(),
  category: GtmCategorySchema.nullish(),
  priority: RequirementPrioritySchema,
  source: RequirementSourceSchema,
  required_integration: RequiredIntegrationSpecSchema.nullish(),
  notes: z.string().nullish(),
});

// =============================================================================
// 4. Financial & Budget Constraints Schemas
// =============================================================================

export const BillingPreferenceSchema = z.enum(['monthly', 'annual', 'flexible']);
export const MaxCommitmentSchema = z.enum(['none', 'monthly', 'annual', 'multi_year']);
export const BudgetFlexibilitySchema = z.enum(['strict', 'moderate_10_percent', 'flexible_20_percent']);

export const BudgetConstraintsSchema = z.object({
  max_recurring_budget: z.number().min(0, 'Maximum recurring budget cannot be negative'),
  currency: z.string().min(1, 'Currency is required'),
  tax_inclusive: z.boolean(),
  billing_preference: BillingPreferenceSchema,
  max_acceptable_commitment: MaxCommitmentSchema,
  budget_flexibility: BudgetFlexibilitySchema,
});

// =============================================================================
// 5. Audit Analysis Dimension Schemas
// =============================================================================

// Dimension 1: Capability Coverage
export const CapabilityCoverageStatusSchema = z.enum([
  'covered',
  'partially_covered',
  'not_covered',
  'unverified',
  'unknown',
]);

export const CapabilityCoverageItemSchema = z.object({
  requirement_id: z.string().min(1),
  capability: z.string().min(1),
  capability_id: CapabilityIdSchema.nullish(),
  category: GtmCategorySchema.nullish(),
  priority: RequirementPrioritySchema,
  status: CapabilityCoverageStatusSchema,
  covering_inventory_ids: z.array(z.string()),
  notes: z.string().nullish(),
});

// Dimension 2: Functional Overlap
export const FunctionalOverlapTypeSchema = z.enum([
  'direct',
  'partial',
  'complementary',
  'unverified',
]);

export const FunctionalOverlapItemSchema = z.object({
  id: z.string().min(1),
  inventory_ids: z.array(z.string()).min(2, 'Overlap requires at least 2 inventory items'),
  overlap_type: FunctionalOverlapTypeSchema,
  shared_capabilities: z.array(z.string()),
  assessment: z.string().min(1),
  retention_justification: z.string().nullish(),
});

// Dimension 3: Integration Compatibility
export const IntegrationCompatibilityStatusSchema = z.enum([
  'supported_native',
  'supported_api',
  'supported_webhook',
  'supported_third_party',
  'custom_required',
  'incompatible',
  'unknown',
]);

export const IntegrationCompatibilityItemSchema = z.object({
  source_tool_name: z.string().min(1),
  target_tool_name: z.string().min(1),
  status: IntegrationCompatibilityStatusSchema,
  mechanism: z.union([IntegrationMechanismSchema, z.literal('unknown')]),
  plan_dependency: z.string().nullish(),
  directionality: z.string().nullish(),
  notes: z.string().nullish(),
});

// Dimension 4: Hard Constraints
export const HardConstraintOutcomeSchema = z.enum([
  'pass',
  'fail',
  'requires_verification',
  'not_applicable',
]);

export const HardConstraintResultSchema = z.object({
  constraint_id: z.string().min(1),
  constraint_name: z.string().min(1),
  outcome: HardConstraintOutcomeSchema,
  rationale: z.string().min(1),
  candidate_product_slug: z.string().nullish(),
});

// Dimension 5: Evidence Completeness
export const EvidenceStatusSchema = z.enum(['sufficient', 'partial', 'insufficient']);

export const EvidenceCompletenessItemSchema = z.object({
  dimension: z.string().min(1),
  total_signals: z.number().int().min(0),
  verified_signals: z.number().int().min(0),
  completeness_ratio: z.number().min(0).max(1),
  status: EvidenceStatusSchema,
});

// Dimension 6: Suitability Scoring
export const SuitabilityWeightsSchema = z.object({
  functional_fit: z.number().min(0).max(1),
  integration_compatibility: z.number().min(0).max(1),
  budget_fit: z.number().min(0).max(1),
  company_stage_fit: z.number().min(0).max(1),
  india_market_suitability: z.number().min(0).max(1),
});

export const SuitabilityScoreResultSchema = z.object({
  candidate_product_slug: z.string().min(1),
  scoring_config_version: z.string().min(1),
  functional_fit_score: z.number().min(0).max(100).nullable(),
  integration_fit_score: z.number().min(0).max(100).nullable(),
  budget_fit_score: z.number().min(0).max(100).nullable(),
  stage_fit_score: z.number().min(0).max(100).nullable(),
  india_fit_score: z.number().min(0).max(100).nullable(),
  weighted_total: z.number().min(0).max(100).nullable(),
  evidence_completeness: z.array(EvidenceCompletenessItemSchema),
  sufficient_evidence_areas: z.number().int().min(0).max(5),
  evidence_coverage_label: z.string().min(1),
  status: z.enum(['evaluated', 'requires_verification', 'ineligible']),
});

// Dimension 7: Optimization Actions
export const OptimizationActionTypeSchema = z.enum([
  'keep',
  'configure',
  'consolidate',
  'replace',
  'add',
  'investigate',
]);

export const RoadmapHorizonSchema = z.enum(['immediate', 'near_term', 'long_term']);

export const CostImpactDeltaSchema = z.object({
  currency: z.string().min(1),
  monthly_delta: z.number().nullable(),
  comparable: z.boolean(),
  unpriced_items: z.boolean(),
});

export const OptimizationActionItemSchema = z.object({
  id: z.string().min(1),
  action: OptimizationActionTypeSchema,
  priority: RoadmapHorizonSchema,
  target_inventory_id: z.string().nullish(),
  recommended_product_slug: z.string().nullish(),
  recommended_plan_name: z.string().nullish(),
  rationale: z.string().min(1),
  affected_capabilities: z.array(z.string()),
  estimated_cost_impact: CostImpactDeltaSchema.nullish(),
  risks_and_dependencies: z.array(z.string()),
});

// Dimension 8: Cost Summary & Currency Comparability
export const CostBucketSchema = z.object({
  amount: z.number().nullable(),
  currency: z.string().nullable(),
  is_complete: z.boolean(),
  unpriced_tool_count: z.number().int().min(0),
  mixed_currencies: z.array(z.string()),
});

export const CostDifferenceSchema = z.object({
  amount: z.number().nullable(),
  currency: z.string().nullable(),
  comparable: z.boolean(),
  explanation: z.string(),
});

export const AnnualCommitmentExposureSchema = z.object({
  has_annual_commitment: z.boolean(),
  unspecified_commitments: z.boolean(),
});

export const StackCostSummarySchema = z.object({
  current_recurring_spend: CostBucketSchema,
  proposed_recurring_spend: CostBucketSchema,
  potential_recurring_difference: CostDifferenceSchema,
  currency_comparable: z.boolean(),
  tax_qualification: z.string(),
  annual_commitment_exposure: AnnualCommitmentExposureSchema,
});

// Dimension 9: Optimization Roadmap & Governance Output
export const OptimizationRoadmapSchema = z.object({
  immediate: z.array(OptimizationActionItemSchema),
  near_term: z.array(OptimizationActionItemSchema),
  long_term: z.array(OptimizationActionItemSchema),
});

export const UnresolvedQuestionSchema = z.object({
  id: z.string().min(1),
  subject: z.string().min(1),
  description: z.string().min(1),
  affected_dimension: z.string().min(1),
});

// =============================================================================
// 6. Top-Level Audit Result Output Schema
// =============================================================================

export const StackAuditResultSchema = z.object({
  audit_id: z.string().min(1),
  created_at: z.string().min(1),
  engine_version: z.string().min(1),
  catalogue_version: z.string().min(1),
  scoring_config_version: z.string().min(1),
  business_context: BusinessContextSchema,
  inventory_summary: z.object({
    total_tools: z.number().int().min(0),
    published_catalogue_tools: z.number().int().min(0),
    user_reported_tools: z.number().int().min(0),
  }),
  capability_coverage: z.array(CapabilityCoverageItemSchema),
  overlaps: z.array(FunctionalOverlapItemSchema),
  gaps: z.array(CapabilityCoverageItemSchema),
  constraint_results: z.array(HardConstraintResultSchema),
  actions: z.array(OptimizationActionItemSchema),
  cost_summary: StackCostSummarySchema,
  alternatives: z.array(OptimizationActionItemSchema),
  roadmap: OptimizationRoadmapSchema,
  evidence_limitations: z.array(z.string()),
  unresolved_questions: z.array(UnresolvedQuestionSchema),
});

// =============================================================================
// 7. Input Payload Schema
// =============================================================================

export const StackAuditInputSchema = z.object({
  business_context: BusinessContextSchema,
  existing_stack: z.array(StackInventoryItemSchema),
  requirements: z.array(GtmRequirementSchema),
  budget: BudgetConstraintsSchema,
  required_seats: z.number().int().min(1).nullish(),
});
