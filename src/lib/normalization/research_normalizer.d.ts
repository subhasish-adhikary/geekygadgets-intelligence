export const CANONICAL_GTM_CATEGORIES: readonly string[];
export const VALID_API_STATUSES: readonly string[];
export const VALID_TRIAL_STATUSES: readonly string[];

export function slugify(text: string): string;

export interface NormalizedVendor {
  vendor_id: string;
  vendor_name: string;
  slug: string;
  website_url: string;
  hq_country: string;
  vendor_status?: string;
  associated_legal_entities: string[];
  [key: string]: unknown;
}

export interface NormalizedProduct {
  product_id: string;
  vendor_id: string;
  product_name: string;
  slug: string;
  primary_category: string;
  secondary_category?: string;
  product_url: string;
  product_description: string;
  primary_use_cases: string[];
  target_customer_segments: string[];
  deployment_type: string;
  api_status: string;
  api_available: boolean | null;
  trial_status: string;
  free_trial_available: boolean | null;
  free_plan_available: boolean;
  product_status?: string;
  [key: string]: unknown;
}

export interface NormalizedPricingPlan {
  pricing_id: string;
  product_id: string;
  plan_name: string;
  listed_price: number | null;
  currency: string | null;
  billing_interval: string;
  billing_basis: string;
  minimum_seats: number | null;
  usage_limits: string | null;
  annual_commitment: string | null;
  tax_treatment: string;
  pricing_status: string;
  pricing_source: string;
  [key: string]: unknown;
}

export interface NormalizedIntegration {
  integration_id: string;
  product_id: string;
  target_name: string;
  target_product_name: string | null;
  integration_type: string;
  data_flow_direction: string;
  trigger_model: string | null;
  plan_dependency: string;
  api_documentation_url: string | null;
  verification_status: string;
  evidence_reference: string;
  [key: string]: unknown;
}

export interface NormalizedIndiaSuitability {
  product_id: string;
  legal_contracting_entity: string;
  inr_billing_status: string;
  inr_billing_supported: boolean | null;
  gst_invoice_status: string;
  gst_invoice_supported: boolean | null;
  support_region: string;
  support_hours: string;
  india_data_coverage: string;
  data_residency_options: string;
  local_availability: string;
  evidence_references: string[];
  [key: string]: unknown;
}

export interface EvidenceSource {
  source_id: string;
  hostname: string;
  exact_source_url: string;
  category: string;
}

export interface FactEvidence {
  evidence_id: string;
  source_id: string;
  entity_type: string;
  entity_id: string;
  field_name: string;
  claim_value?: unknown;
  reviewer_status?: string;
  evidence_type?: string;
  verified_at?: string | null;
  confidence?: string | null;
  publication_status: string;
}

export interface NormalizedResearchCorpus {
  vendors: NormalizedVendor[];
  products: NormalizedProduct[];
  pricingPlans: NormalizedPricingPlan[];
  integrations: NormalizedIntegration[];
  indiaSuitability: NormalizedIndiaSuitability[];
  evidenceSources: EvidenceSource[];
  factEvidence: FactEvidence[];
  vendorById: Map<string, NormalizedVendor>;
  productById: Map<string, NormalizedProduct>;
  productBySlug: Map<string, NormalizedProduct>;
  pricingById: Map<string, NormalizedPricingPlan>;
  integrationById: Map<string, NormalizedIntegration>;
  indiaByProductId: Map<string, NormalizedIndiaSuitability>;
  sourceById: Map<string, EvidenceSource>;
  sourceByExactUrl: Map<string, EvidenceSource>;
  evidenceById: Map<string, FactEvidence>;
}

export function loadAllResearchData(baseDir?: string): NormalizedResearchCorpus;
