/**
 * Canonical Domain Types for the Public Software Catalogue
 * 
 * Strict separation between public catalogue DTOs and internal research normalization types.
 * Public types represent ONLY sanitized data that has passed explicit field-level publication clearance.
 * 
 * STRICT PROHIBITIONS:
 * - NO candidate_id
 * - NO internal primary keys (vendor_id, product_id, pricing_id, integration_id)
 * - NO internal evidence IDs (evidence_reference, evidence_references, evidence_id, source_id)
 * - NO evidence excerpts or notes
 * - NO source URLs or section anchors (pricing_source, source_section)
 * - NO researcher annotations, reviewer status, or confidence scores without independent authorization
 */

// Canonical 6 B2B GTM Categories established in Research Data Dictionary
export type GtmCategory =
  | 'CRM and Revenue Operations'
  | 'Prospecting and Enrichment'
  | 'Sales Engagement and Outbound'
  | 'Marketing Automation and ABM'
  | 'Workflow Automation'
  | 'Analytics and Attribution';

export const CANONICAL_GTM_CATEGORIES: readonly GtmCategory[] = [
  'CRM and Revenue Operations',
  'Prospecting and Enrichment',
  'Sales Engagement and Outbound',
  'Marketing Automation and ABM',
  'Workflow Automation',
  'Analytics and Attribution',
] as const;

/**
 * Public Vendor Information
 */
export interface PublicVendor {
  name: string;
  slug: string;
  website_url?: string;
  hq_country?: string;
}

/**
 * Public Software Product
 * Mandatory publication fields: name, slug, category, description
 * (All four must possess affirmative clearance or the product is excluded).
 */
export interface PublicProduct {
  name: string;
  slug: string;
  category: GtmCategory;
  description: string;
  vendor_slug?: string;
  product_url?: string;
  primary_use_cases?: string[];
  target_customer_segments?: string[];
  deployment_type?: string;
  api_status?: 'Documented Public API' | 'Private / Partner API only' | 'No API / Undocumented';
  api_available?: boolean | null;
  trial_status?: 'Free Trial Available' | 'Credit Card Required Trial' | 'No Trial' | 'Unknown';
  free_trial_available?: boolean | null;
  free_plan_available?: boolean;
}

/**
 * Public Pricing Plan Tier
 */
export interface PublicPricingPlan {
  product_slug: string;
  plan_name: string;
  listed_price?: number | null;
  currency?: string | null;
  billing_interval?: string;
  billing_basis?: string;
  minimum_seats?: number | null;
  usage_limits?: string | null;
  annual_commitment?: boolean | null;
  tax_treatment?: string;
  pricing_status?: string;
}

/**
 * Public Integration Record
 */
export interface PublicIntegration {
  product_slug: string;
  target_name: string;
  target_product_name?: string | null;
  integration_type?: string;
  data_flow_direction?: string;
  trigger_model?: string | null;
  plan_dependency?: string;
  api_documentation_url?: string | null;
  verification_status?: string;
}

/**
 * Public India Suitability Evaluation
 */
export interface PublicIndiaSuitability {
  product_slug: string;
  legal_contracting_entity?: string;
  inr_billing_status?: 'confirmed' | 'unknown' | 'not_supported';
  gst_invoice_status?: 'confirmed' | 'unknown' | 'not_supported';
  inr_billing_supported?: boolean | null;
  gst_invoice_supported?: boolean | null;
  support_region?: string;
  support_hours?: string;
  india_data_coverage?: string;
  data_residency_options?: string;
  local_availability?: string;
}

/**
 * Dataset Metadata
 */
export interface PublicCatalogueMetadata {
  generated_at: string;
  total_products: number;
  total_vendors: number;
  total_pricing_plans: number;
  total_integrations: number;
  total_india_suitability: number;
}

/**
 * Complete Public Catalogue Dataset
 */
export interface PublicCatalogueDataset {
  metadata: PublicCatalogueMetadata;
  products: PublicProduct[];
  vendors: PublicVendor[];
  pricing_plans: PublicPricingPlan[];
  integrations: PublicIntegration[];
  india_suitability: PublicIndiaSuitability[];
}

// ==========================================
// Publication Governance Manifest Types
// ==========================================

export type PublicationDecision =
  | 'approved_for_publication'
  | 'internal_only'
  | 'permission_required'
  | 'restricted'
  | 'unknown';

export const VALID_PUBLICATION_DECISIONS: readonly PublicationDecision[] = [
  'approved_for_publication',
  'internal_only',
  'permission_required',
  'restricted',
  'unknown',
] as const;

export type GovernanceEntityType =
  | 'product'
  | 'vendor'
  | 'pricing_plan'
  | 'integration'
  | 'india_suitability';

export const VALID_GOVERNANCE_ENTITY_TYPES: readonly GovernanceEntityType[] = [
  'product',
  'vendor',
  'pricing_plan',
  'integration',
  'india_suitability',
] as const;

export interface GovernanceClearance {
  entity_type: GovernanceEntityType;
  entity_id: string;
  field_name: string;
  publication_decision: PublicationDecision;
  evidence_references: string[];
  authorization_reference: string;
  verification_metadata_authorized?: boolean;
}

export interface CatalogueGovernanceManifest {
  version: string;
  clearances: GovernanceClearance[];
}
