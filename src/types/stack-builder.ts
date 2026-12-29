import type { GtmCategory } from '@/types/catalogue';

// Re-export GtmCategory for stack builder domain use
export type { GtmCategory } from '@/types/catalogue';

// =============================================================================
// 1. Business Context Contracts
// =============================================================================

export type BusinessModel = 'b2b_saas' | 'agency' | 'services' | 'other';
export type CompanyStage = 'pre_seed' | 'seed' | 'series_a' | 'growth' | 'established';
export type EmployeeRange = '1_10' | '11_50' | '51_200' | '201_500' | '501_plus';
export type TargetGeography = 'india_domestic' | 'global_us_eu' | 'hybrid_india_global' | 'other';
export type GtmMotion =
  | 'founder_led'
  | 'inbound'
  | 'outbound'
  | 'product_led'
  | 'account_based'
  | 'partner_led'
  | 'hybrid';

export type DealSizeBand = 'under_5k' | '5k_25k' | '25k_100k' | '100k_plus';
export type SalesCycleBand = 'under_1_month' | '1_to_3_months' | '3_to_6_months' | '6_months_plus';

export interface BusinessContext {
  business_model: BusinessModel;
  industry: string;
  company_stage: CompanyStage;
  employee_range: EmployeeRange;
  gtm_team_size: number;
  primary_geography: TargetGeography;
  gtm_motion: GtmMotion;
  average_deal_size?: DealSizeBand | null;
  sales_cycle?: SalesCycleBand | null;
}

// =============================================================================
// 2. Existing Stack Inventory Contracts
// =============================================================================

export type StackItemSource = 'published_catalogue' | 'user_reported';
export type StackItemStatus = 'essential' | 'optional' | 'under_evaluation';
export type BillingInterval = 'month' | 'quarter' | 'year' | 'other';
export type BillingBasis = 'user' | 'seat' | 'account' | 'usage' | 'flat' | 'other';

/**
 * An item in the user's existing GTM technology stack inventory.
 * 
 * Crucial governance distinction:
 * - If source is 'published_catalogue', product_slug is a structural reference identifier only.
 *   The presence of a non-empty string reference does NOT verify catalogue existence or
 *   Layer 4 publication clearance (which is evaluated separately against publication governance).
 * - If source is 'user_reported', it represents user-reported claims only and must never
 *   masquerade as verified catalogue data, constitute verified evidence, or mutate catalogue records.
 * - Fields `user_reported_capabilities` and `user_reported_integrations` represent unverified
 *   user assertions and must remain explicitly segregated from verified catalogue facts.
 */
export interface StackInventoryItem {
  id: string;
  source: StackItemSource;
  product_slug?: string | null;
  product_name: string;
  category?: GtmCategory | null;
  current_plan?: string | null;
  seat_count?: number | null;
  recurring_cost?: number | null;
  currency?: string | null;
  billing_interval?: BillingInterval | null;
  billing_basis?: BillingBasis | null;
  primary_usage?: string | null;
  user_reported_capabilities: string[];
  user_reported_integrations: string[];
  status: StackItemStatus;
}

// =============================================================================
// 3. Operational Requirements & Constraints
// =============================================================================

export type RequirementPriority = 'mandatory' | 'important' | 'optional';
export type RequirementSource = 'user_defined' | 'context_derived';
export type IntegrationMechanism =
  | 'native'
  | 'public_api'
  | 'webhook'
  | 'third_party_connector'
  | 'custom';

import type { CapabilityId } from '@/types/capability';

export interface RequiredIntegrationSpec {
  target_tool_name: string;
  acceptable_mechanisms: IntegrationMechanism[];
}

export interface GtmRequirement {
  id: string;
  capability: string;
  capability_id?: CapabilityId | null;
  category?: GtmCategory | null;
  priority: RequirementPriority;
  source: RequirementSource;
  required_integration?: RequiredIntegrationSpec | null;
  notes?: string | null;
}

// =============================================================================
// 4. Financial & Budget Constraints
// =============================================================================

export type BillingPreference = 'monthly' | 'annual' | 'flexible';
export type MaxCommitment = 'none' | 'monthly' | 'annual' | 'multi_year';
export type BudgetFlexibility = 'strict' | 'moderate_10_percent' | 'flexible_20_percent';

export interface BudgetConstraints {
  max_recurring_budget: number;
  currency: string;
  tax_inclusive: boolean;
  billing_preference: BillingPreference;
  max_acceptable_commitment: MaxCommitment;
  budget_flexibility: BudgetFlexibility;
}

// =============================================================================
// 5. Audit Analysis Dimension Contracts
// =============================================================================

// Dimension 1: Capability Coverage
export type CapabilityCoverageStatus =
  | 'covered'
  | 'partially_covered'
  | 'not_covered'
  | 'unverified'
  | 'unknown';

export interface CapabilityCoverageItem {
  requirement_id: string;
  capability: string;
  capability_id?: CapabilityId | null;
  category?: GtmCategory | null;
  priority: RequirementPriority;
  status: CapabilityCoverageStatus;
  covering_inventory_ids: string[];
  notes?: string | null;
}

// Dimension 2: Functional Overlap
export type FunctionalOverlapType =
  | 'direct'
  | 'partial'
  | 'complementary'
  | 'unverified';

export interface FunctionalOverlapItem {
  id: string;
  inventory_ids: string[];
  overlap_type: FunctionalOverlapType;
  shared_capabilities: string[];
  assessment: string;
  retention_justification?: string | null;
}

// Dimension 3: Integration Compatibility
export type IntegrationCompatibilityStatus =
  | 'supported_native'
  | 'supported_api'
  | 'supported_webhook'
  | 'supported_third_party'
  | 'custom_required'
  | 'incompatible'
  | 'unknown';

export interface IntegrationCompatibilityItem {
  source_tool_name: string;
  target_tool_name: string;
  status: IntegrationCompatibilityStatus;
  mechanism: IntegrationMechanism | 'unknown';
  plan_dependency?: string | null;
  directionality?: string | null;
  notes?: string | null;
}

// Dimension 4: Hard Constraints
export type HardConstraintOutcome =
  | 'pass'
  | 'fail'
  | 'requires_verification'
  | 'not_applicable';

export interface HardConstraintResult {
  constraint_id: string;
  constraint_name: string;
  outcome: HardConstraintOutcome;
  rationale: string;
  candidate_product_slug?: string | null;
}

// Dimension 5: Evidence Completeness
export type EvidenceStatus = 'sufficient' | 'partial' | 'insufficient';

export interface EvidenceCompletenessItem {
  dimension: string;
  total_signals: number;
  verified_signals: number;
  completeness_ratio: number;
  status: EvidenceStatus;
}

// Dimension 6: Suitability Scoring
export interface SuitabilityWeights {
  functional_fit: number;       // default 0.30
  integration_compatibility: number; // default 0.25
  budget_fit: number;           // default 0.20
  company_stage_fit: number;    // default 0.15
  india_market_suitability: number; // default 0.10
}

export const DEFAULT_SUITABILITY_WEIGHTS: Readonly<SuitabilityWeights> = Object.freeze({
  functional_fit: 0.30,
  integration_compatibility: 0.25,
  budget_fit: 0.20,
  company_stage_fit: 0.15,
  india_market_suitability: 0.10,
});

export interface SuitabilityScoreResult {
  candidate_product_slug: string;
  scoring_config_version: string;
  functional_fit_score: number | null;
  integration_fit_score: number | null;
  budget_fit_score: number | null;
  stage_fit_score: number | null;
  india_fit_score: number | null;
  weighted_total: number | null;
  evidence_completeness: EvidenceCompletenessItem[];
  sufficient_evidence_areas: number;
  evidence_coverage_label: string;
  status: 'evaluated' | 'requires_verification' | 'ineligible';
}

// Dimension 7: Optimization Actions
export type OptimizationActionType =
  | 'keep'
  | 'configure'
  | 'consolidate'
  | 'replace'
  | 'add'
  | 'investigate';

export type RoadmapHorizon = 'immediate' | 'near_term' | 'long_term';

export interface CostImpactDelta {
  currency: string;
  monthly_delta: number | null;
  comparable: boolean;
  unpriced_items: boolean;
}

export interface OptimizationActionItem {
  id: string;
  action: OptimizationActionType;
  priority: RoadmapHorizon;
  target_inventory_id?: string | null;
  recommended_product_slug?: string | null;
  recommended_plan_name?: string | null;
  rationale: string;
  affected_capabilities: string[];
  estimated_cost_impact?: CostImpactDelta | null;
  risks_and_dependencies: string[];
}

// Dimension 8: Cost Summary & Currency Comparability
export interface CostBucket {
  amount: number | null;
  currency: string | null;
  is_complete: boolean;
  unpriced_tool_count: number;
  mixed_currencies: string[];
}

export interface CostDifference {
  amount: number | null;
  currency: string | null;
  comparable: boolean;
  explanation: string;
}

export interface AnnualCommitmentExposure {
  has_annual_commitment: boolean;
  unspecified_commitments: boolean;
}

export interface StackCostSummary {
  current_recurring_spend: CostBucket;
  proposed_recurring_spend: CostBucket;
  potential_recurring_difference: CostDifference;
  currency_comparable: boolean;
  tax_qualification: string;
  annual_commitment_exposure: AnnualCommitmentExposure;
}

// Dimension 9: Optimization Roadmap
export interface OptimizationRoadmap {
  immediate: OptimizationActionItem[];
  near_term: OptimizationActionItem[];
  long_term: OptimizationActionItem[];
}

export interface UnresolvedQuestion {
  id: string;
  subject: string;
  description: string;
  affected_dimension: string;
}

// =============================================================================
// 6. Top-Level Audit Result Output Contract
// =============================================================================

export interface StackAuditResult {
  audit_id: string;
  created_at: string;
  engine_version: string;
  catalogue_version: string;
  scoring_config_version: string;
  business_context: BusinessContext;
  inventory_summary: {
    total_tools: number;
    published_catalogue_tools: number;
    user_reported_tools: number;
  };
  capability_coverage: CapabilityCoverageItem[];
  overlaps: FunctionalOverlapItem[];
  gaps: CapabilityCoverageItem[];
  constraint_results: HardConstraintResult[];
  actions: OptimizationActionItem[];
  cost_summary: StackCostSummary;
  alternatives: OptimizationActionItem[];
  roadmap: OptimizationRoadmap;
  evidence_limitations: string[];
  unresolved_questions: UnresolvedQuestion[];
}

// =============================================================================
// 7. Input Payload Contract
// =============================================================================

export interface StackAuditInput {
  business_context: BusinessContext;
  existing_stack: StackInventoryItem[];
  requirements: GtmRequirement[];
  budget: BudgetConstraints;
  required_seats?: number | null;
}
