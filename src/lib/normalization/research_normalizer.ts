import fs from 'node:fs';
import path from 'node:path';
import { GtmCategory, CANONICAL_GTM_CATEGORIES } from '@/types/catalogue';

export interface NormalizedVendor {
  vendor_id: string;
  vendor_name: string;
  slug: string;
  website_url?: string;
  hq_country?: string;
  company_type?: string;
  associated_legal_entities: Array<{
    entity_id?: string;
    legal_name?: string;
    jurisdiction?: string;
    evidence_reference?: string;
    role?: string;
  }>;
}

export interface NormalizedProduct {
  product_id: string;
  vendor_id: string;
  product_name: string;
  slug: string;
  primary_category: GtmCategory;
  secondary_category?: string[];
  product_url?: string;
  product_description: string;
  primary_use_cases?: string[];
  target_customer_segments?: string[];
  deployment_type?: string;
  api_available?: boolean;
  free_plan_available?: boolean;
  free_trial_available?: boolean;
}

export interface NormalizedPricingPlan {
  pricing_id: string;
  product_id: string;
  plan_name: string;
  listed_price: number | null;
  currency: string | null;
  billing_interval?: string;
  billing_basis?: string;
  minimum_seats?: number | null;
  usage_limits?: string | null;
  annual_commitment?: boolean | null;
  tax_treatment?: string;
  pricing_status?: string;
  pricing_source: string;
}

export interface NormalizedIntegration {
  integration_id: string;
  product_id: string;
  target_name: string;
  target_product_name: string | null;
  integration_type?: string;
  data_flow_direction?: string;
  trigger_model: string | null;
  plan_dependency?: string;
  api_documentation_url: string | null;
  verification_status: string;
  evidence_reference: string;
}

export interface NormalizedIndiaSuitability {
  product_id: string;
  legal_contracting_entity?: string;
  inr_billing_supported?: boolean;
  gst_invoice_supported?: boolean;
  support_region?: string;
  support_hours?: string;
  india_data_coverage?: string;
  data_residency_options?: string;
  local_availability?: string;
  evidence_references: string[];
}

export interface NormalizedEvidenceSource {
  source_id: string;
  hostname: string;
  exact_source_url: string;
  category: string;
}

export interface NormalizedFactEvidence {
  evidence_id: string;
  source_id: string;
  entity_type: string;
  entity_id: string;
  field_name?: string;
  publication_status: string;
  reviewer_status?: string;
}

export interface NormalizedResearchCorpus {
  vendors: NormalizedVendor[];
  products: NormalizedProduct[];
  pricingPlans: NormalizedPricingPlan[];
  integrations: NormalizedIntegration[];
  indiaSuitability: NormalizedIndiaSuitability[];
  evidenceSources: NormalizedEvidenceSource[];
  factEvidence: NormalizedFactEvidence[];
  
  // Index maps
  vendorById: Map<string, NormalizedVendor>;
  productById: Map<string, NormalizedProduct>;
  productBySlug: Map<string, NormalizedProduct>;
  pricingById: Map<string, NormalizedPricingPlan>;
  integrationById: Map<string, NormalizedIntegration>;
  indiaByProductId: Map<string, NormalizedIndiaSuitability>;
  evidenceById: Map<string, NormalizedFactEvidence>;
  sourceById: Map<string, NormalizedEvidenceSource>;
  sourceByExactUrl: Map<string, NormalizedEvidenceSource>;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/^ven_|^prod_/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

interface RawVendorRecord {
  vendor_id: string;
  vendor_name: string;
  slug?: string | null;
  official_website?: string | null;
  website_url?: string | null;
  headquarters_country?: string | null;
  hq_country?: string | null;
  company_type?: string | null;
  associated_legal_entities?: Array<{
    entity_id?: string;
    legal_name?: string;
    jurisdiction?: string;
    evidence_reference?: string;
    role?: string;
  }>;
}

interface RawProductRecord {
  product_id: string;
  vendor_id: string;
  product_name: string;
  slug: string;
  primary_category: string;
  secondary_category?: string[];
  product_url?: string;
  product_description: string;
  primary_use_cases?: string[];
  target_customer_segments?: string[];
  deployment_type?: string;
  API_status?: string;
  free_plan_status?: string;
  trial_status?: string;
}

interface RawPricingRecord {
  pricing_id: string;
  product_id: string;
  plan_name: string;
  listed_price?: number | null;
  currency?: string | null;
  billing_interval?: string;
  billing_basis?: string;
  minimum_seats?: number | null;
  usage_limits?: string | null;
  documented_limits?: string | null;
  annual_commitment?: boolean | null;
  tax_treatment?: string;
  pricing_status?: string;
  pricing_source: string;
}

interface RawIntegrationRecord {
  integration_id: string;
  product_id: string;
  target_product_or_service?: string;
  target_system?: string;
  target_product_name?: string | null;
  data_flow_direction?: string;
  directionality?: string;
  trigger_model?: string | null;
  integration_type?: string;
  plan_dependency?: string;
  API_documentation_url?: string | null;
  verification_status?: string;
  evidence_reference?: string;
}

interface RawIndiaRecord {
  product_id: string;
  legal_contracting_entity?: string;
  INR_billing_status?: string;
  GST_invoice_status?: string;
  support_region?: string;
  support_hours?: string;
  India_data_coverage?: string;
  data_residency_options?: string;
  local_availability?: string;
  evidence_references?: string[];
  evidence_reference?: string;
}

interface RawSourceRecord {
  source_id: string;
  hostname: string;
  exact_source_url: string;
  category: string;
}

interface RawEvidenceRecord {
  evidence_id: string;
  source_id: string;
  entity_type: string;
  entity_id: string;
  field_name?: string;
  publication_status?: string;
  reviewer_status?: string;
}

/**
 * Loads all internal research data from Batches 1, 2, 3, 5 and pilots into memory.
 * Validates referential integrity and normalizes historical schema differences.
 */
export function loadAllResearchData(baseDir?: string): NormalizedResearchCorpus {
  const root = baseDir || process.cwd();
  const researchDir = path.resolve(root, 'data/research');

  const batchFolders = ['batch-1', 'batch-2', 'batch-3', 'batch-5'];
  const pilotFolders = ['public-signals-pilot', 'buyer-pain-pilot'];

  const rawVendors: RawVendorRecord[] = [];
  const rawProducts: RawProductRecord[] = [];
  const rawPricing: RawPricingRecord[] = [];
  const rawIntegrations: RawIntegrationRecord[] = [];
  const rawIndia: RawIndiaRecord[] = [];
  const rawSources: RawSourceRecord[] = [];
  const rawEvidence: RawEvidenceRecord[] = [];

  for (const b of batchFolders) {
    const dir = path.join(researchDir, b);
    if (!fs.existsSync(dir)) {
      throw new Error(`Research batch directory not found: ${dir}`);
    }
    rawVendors.push(...JSON.parse(fs.readFileSync(path.join(dir, 'vendors.json'), 'utf-8')));
    rawProducts.push(...JSON.parse(fs.readFileSync(path.join(dir, 'products.json'), 'utf-8')));
    rawPricing.push(...JSON.parse(fs.readFileSync(path.join(dir, 'pricing_plans.json'), 'utf-8')));
    rawIntegrations.push(...JSON.parse(fs.readFileSync(path.join(dir, 'integrations.json'), 'utf-8')));
    rawIndia.push(...JSON.parse(fs.readFileSync(path.join(dir, 'india_suitability.json'), 'utf-8')));
    rawSources.push(...JSON.parse(fs.readFileSync(path.join(dir, 'evidence_sources.json'), 'utf-8')));
    rawEvidence.push(...JSON.parse(fs.readFileSync(path.join(dir, 'fact_evidence.json'), 'utf-8')));
  }

  for (const p of pilotFolders) {
    const dir = path.join(researchDir, p);
    if (fs.existsSync(dir)) {
      const srcPath = path.join(dir, 'evidence_sources.json');
      const evPath = path.join(dir, 'fact_evidence.json');
      if (fs.existsSync(srcPath)) {
        rawSources.push(...JSON.parse(fs.readFileSync(srcPath, 'utf-8')));
      }
      if (fs.existsSync(evPath)) {
        rawEvidence.push(...JSON.parse(fs.readFileSync(evPath, 'utf-8')));
      }
    }
  }

  // 1. Normalize Vendors
  const vendors: NormalizedVendor[] = rawVendors.map((v) => {
    const slug = v.slug || slugify(v.vendor_id || v.vendor_name);
    const website_url = (v.official_website || v.website_url) ?? undefined;
    const hq_country = (v.headquarters_country || v.hq_country) ?? undefined;
    return {
      vendor_id: v.vendor_id,
      vendor_name: v.vendor_name,
      slug,
      website_url,
      hq_country,
      company_type: v.company_type ?? undefined,
      associated_legal_entities: Array.isArray(v.associated_legal_entities) ? v.associated_legal_entities : [],
    };
  });

  // 2. Normalize Products
  const products: NormalizedProduct[] = rawProducts.map((p) => {
    const cat = p.primary_category;
    if (!CANONICAL_GTM_CATEGORIES.includes(cat as GtmCategory)) {
      throw new Error(`Product ${p.product_id} has invalid canonical primary_category '${cat}'`);
    }

    return {
      product_id: p.product_id,
      vendor_id: p.vendor_id,
      product_name: p.product_name,
      slug: p.slug,
      primary_category: cat as GtmCategory,
      secondary_category: Array.isArray(p.secondary_category) ? p.secondary_category : undefined,
      product_url: p.product_url,
      product_description: p.product_description,
      primary_use_cases: Array.isArray(p.primary_use_cases) ? p.primary_use_cases : [],
      target_customer_segments: Array.isArray(p.target_customer_segments) ? p.target_customer_segments : [],
      deployment_type: p.deployment_type,
      api_available: p.API_status === 'Active' || p.API_status === 'Public API available' || p.API_status === 'Available',
      free_plan_available: p.free_plan_status === 'Available',
      free_trial_available: p.trial_status === 'Available' || p.trial_status === 'Active',
    };
  });

  // 3. Normalize Pricing Plans
  const pricingPlans: NormalizedPricingPlan[] = rawPricing.map((pr) => {
    return {
      pricing_id: pr.pricing_id,
      product_id: pr.product_id,
      plan_name: pr.plan_name,
      listed_price: pr.listed_price !== undefined ? pr.listed_price : null,
      currency: pr.currency || null,
      billing_interval: pr.billing_interval,
      billing_basis: pr.billing_basis,
      minimum_seats: pr.minimum_seats !== undefined ? pr.minimum_seats : null,
      usage_limits: pr.usage_limits !== undefined ? pr.usage_limits : pr.documented_limits !== undefined ? pr.documented_limits : null,
      annual_commitment: pr.annual_commitment !== undefined ? pr.annual_commitment : null,
      tax_treatment: pr.tax_treatment,
      pricing_status: pr.pricing_status,
      pricing_source: pr.pricing_source,
    };
  });

  // 4. Normalize Integrations
  const integrations: NormalizedIntegration[] = rawIntegrations.map((int) => {
    // In Batch 1, target_system is present. In Batches 2, 3, 5, target_product_or_service is present.
    const target_name = int.target_product_or_service || int.target_system;
    
    // In Batches 2, 3, 5, target_product_name is explicit. In Batch 1, it normalizes to null for endpoint records.
    const target_product_name = int.target_product_name !== undefined ? int.target_product_name : null;

    // Canonical data_flow_direction, with directionality as fallback
    const data_flow_direction = int.data_flow_direction || int.directionality;

    // trigger_model: absent in Batch 1 -> null (never default to 'Unknown'). Explicit 'Unknown' in Batches 2, 3, 5 preserved.
    const trigger_model = int.trigger_model !== undefined ? int.trigger_model : null;

    // API_documentation_url: absent in Batch 1 -> null
    const api_documentation_url = int.API_documentation_url !== undefined ? int.API_documentation_url : null;

    return {
      integration_id: int.integration_id,
      product_id: int.product_id,
      target_name: target_name || '',
      target_product_name,
      integration_type: int.integration_type,
      data_flow_direction,
      trigger_model,
      plan_dependency: int.plan_dependency,
      api_documentation_url,
      verification_status: int.verification_status || 'Verified',
      evidence_reference: int.evidence_reference || '',
    };
  });

  // 5. Normalize India Suitability
  const indiaSuitability: NormalizedIndiaSuitability[] = rawIndia.map((ind) => {
    const evidence_references: string[] = Array.isArray(ind.evidence_references)
      ? ind.evidence_references
      : ind.evidence_reference
      ? [ind.evidence_reference]
      : [];

    return {
      product_id: ind.product_id,
      legal_contracting_entity: ind.legal_contracting_entity,
      inr_billing_supported: ind.INR_billing_status === 'confirmed',
      gst_invoice_supported: ind.GST_invoice_status === 'confirmed',
      support_region: ind.support_region,
      support_hours: ind.support_hours,
      india_data_coverage: ind.India_data_coverage,
      data_residency_options: ind.data_residency_options,
      local_availability: ind.local_availability,
      evidence_references,
    };
  });

  // 6. Evidence Sources & Fact Evidence
  const evidenceSources: NormalizedEvidenceSource[] = rawSources.map((s) => ({
    source_id: s.source_id,
    hostname: s.hostname,
    exact_source_url: s.exact_source_url,
    category: s.category,
  }));

  const factEvidence: NormalizedFactEvidence[] = rawEvidence.map((e) => ({
    evidence_id: e.evidence_id,
    source_id: e.source_id,
    entity_type: e.entity_type,
    entity_id: e.entity_id,
    field_name: e.field_name,
    publication_status: e.publication_status || 'internal_only',
    reviewer_status: e.reviewer_status,
  }));

  // Build index maps
  const vendorById = new Map<string, NormalizedVendor>();
  for (const v of vendors) vendorById.set(v.vendor_id, v);

  const productById = new Map<string, NormalizedProduct>();
  const productBySlug = new Map<string, NormalizedProduct>();
  for (const p of products) {
    productById.set(p.product_id, p);
    productBySlug.set(p.slug, p);
  }

  const pricingById = new Map<string, NormalizedPricingPlan>();
  for (const pr of pricingPlans) pricingById.set(pr.pricing_id, pr);

  const integrationById = new Map<string, NormalizedIntegration>();
  for (const int of integrations) integrationById.set(int.integration_id, int);

  const indiaByProductId = new Map<string, NormalizedIndiaSuitability>();
  for (const ind of indiaSuitability) indiaByProductId.set(ind.product_id, ind);

  const sourceById = new Map<string, NormalizedEvidenceSource>();
  const sourceByExactUrl = new Map<string, NormalizedEvidenceSource>();
  for (const s of evidenceSources) {
    sourceById.set(s.source_id, s);
    sourceByExactUrl.set(s.exact_source_url, s);
  }

  const evidenceById = new Map<string, NormalizedFactEvidence>();
  for (const ev of factEvidence) evidenceById.set(ev.evidence_id, ev);

  // 7. Referential Integrity Validation
  // Validate product.vendor_id -> vendor.vendor_id
  for (const p of products) {
    if (!vendorById.has(p.vendor_id)) {
      throw new Error(`Referential integrity failure: Product '${p.product_id}' references missing vendor '${p.vendor_id}'`);
    }
  }

  // Validate pricing.product_id -> product.product_id
  for (const pr of pricingPlans) {
    if (!productById.has(pr.product_id)) {
      throw new Error(`Referential integrity failure: PricingPlan '${pr.pricing_id}' references missing product '${pr.product_id}'`);
    }
    if (!sourceByExactUrl.has(pr.pricing_source)) {
      throw new Error(`Referential integrity failure: PricingPlan '${pr.pricing_id}' pricing_source '${pr.pricing_source}' does not resolve to an evidence source`);
    }
  }

  // Validate integration.product_id -> product.product_id & evidence_reference
  for (const int of integrations) {
    if (!productById.has(int.product_id)) {
      throw new Error(`Referential integrity failure: Integration '${int.integration_id}' references missing product '${int.product_id}'`);
    }
    if (!evidenceById.has(int.evidence_reference)) {
      throw new Error(`Referential integrity failure: Integration '${int.integration_id}' evidence_reference '${int.evidence_reference}' does not resolve`);
    }
  }

  // Validate india.product_id -> product.product_id & evidence_references
  for (const ind of indiaSuitability) {
    if (!productById.has(ind.product_id)) {
      throw new Error(`Referential integrity failure: IndiaSuitability references missing product '${ind.product_id}'`);
    }
    for (const ref of ind.evidence_references) {
      if (!evidenceById.has(ref)) {
        throw new Error(`Referential integrity failure: IndiaSuitability product '${ind.product_id}' evidence_reference '${ref}' does not resolve`);
      }
    }
  }

  // Validate fact_evidence.source_id -> evidence_sources.source_id
  for (const ev of factEvidence) {
    if (!sourceById.has(ev.source_id)) {
      throw new Error(`Referential integrity failure: FactEvidence '${ev.evidence_id}' references missing source_id '${ev.source_id}'`);
    }
  }

  return {
    vendors,
    products,
    pricingPlans,
    integrations,
    indiaSuitability,
    evidenceSources,
    factEvidence,
    vendorById,
    productById,
    productBySlug,
    pricingById,
    integrationById,
    indiaByProductId,
    evidenceById,
    sourceById,
    sourceByExactUrl,
  };
}
