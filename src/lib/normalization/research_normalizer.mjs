/**
 * Research Normalizer & In-Memory Historical Batch Processor
 * 
 * Loads research datasets across Batches 1, 2, 3, 5 and research pilots in memory.
 * Resolves schema drift, normalizes historical data formats, and validates 100% referential integrity.
 * 
 * Ingests and normalizes the Phase 3B research candidate dataset in memory.
 * 
 * Research Corpus vs Normalized Ingestion Accounting:
 * - Total research corpus: 1,002 records across 36 files.
 * - Phase 3B normalized ingestion: 954 records across 32 files (28 batch files across Batches 1, 2, 3, 5 + 4 pilot source/evidence files).
 * - Internal-only exclusions: 48 records across 4 files:
 *   - public_technology_signals.json (8 records)
 *   - buyer_pain_signals.json (30 records)
 *   - recurrence_clusters.json (10 elements: 5 cluster themes + 5 unclustered references)
 *   which remain internal-only and are not public catalogue candidates in Phase 3B.
 */

import fs from 'node:fs';
import path from 'node:path';

export const CANONICAL_GTM_CATEGORIES = Object.freeze([
  'CRM and Revenue Operations',
  'Prospecting and Enrichment',
  'Sales Engagement and Outbound',
  'Marketing Automation and ABM',
  'Workflow Automation',
  'Analytics and Attribution',
]);

export const VALID_API_STATUSES = Object.freeze([
  'Documented Public API',
  'Private / Partner API only',
  'No API / Undocumented',
]);

export const VALID_TRIAL_STATUSES = Object.freeze([
  'Free Trial Available',
  'Credit Card Required Trial',
  'No Trial',
  'Unknown',
]);

export function slugify(text) {
  if (!text) return '';
  return text
    .toLowerCase()
    .replace(/^ven_|^prod_/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

/**
 * Loads all internal research data from Batches 1, 2, 3, 5 and pilots into memory.
 * Validates referential integrity and normalizes historical schema differences.
 * 
 * @param {string} [baseDir] - Project root directory (defaults to process.cwd())
 * @returns {Object} Normalized research corpus with index Maps
 */
export function loadAllResearchData(baseDir) {
  const root = baseDir || process.cwd();
  const researchDir = path.resolve(root, 'data/research');

  const batchFolders = ['batch-1', 'batch-2', 'batch-3', 'batch-5'];
  const pilotFolders = ['public-signals-pilot', 'buyer-pain-pilot'];

  const rawVendors = [];
  const rawProducts = [];
  const rawPricing = [];
  const rawIntegrations = [];
  const rawIndia = [];
  const rawSources = [];
  const rawEvidence = [];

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

  // --- Strict Uniqueness Validation Across All Entities ---
  const seenVendorIds = new Set();
  for (const v of rawVendors) {
    if (seenVendorIds.has(v.vendor_id)) {
      throw new Error(`Duplicate vendor_id detected: '${v.vendor_id}'`);
    }
    seenVendorIds.add(v.vendor_id);
  }

  const seenProductIds = new Set();
  const seenProductSlugs = new Set();
  for (const p of rawProducts) {
    if (seenProductIds.has(p.product_id)) {
      throw new Error(`Duplicate product_id detected: '${p.product_id}'`);
    }
    seenProductIds.add(p.product_id);
    if (p.slug) {
      if (seenProductSlugs.has(p.slug)) {
        throw new Error(`Duplicate product slug detected: '${p.slug}'`);
      }
      seenProductSlugs.add(p.slug);
    }
  }

  const seenPricingIds = new Set();
  for (const pr of rawPricing) {
    if (seenPricingIds.has(pr.pricing_id)) {
      throw new Error(`Duplicate pricing_id detected: '${pr.pricing_id}'`);
    }
    seenPricingIds.add(pr.pricing_id);
  }

  const seenIntegrationIds = new Set();
  for (const int of rawIntegrations) {
    if (seenIntegrationIds.has(int.integration_id)) {
      throw new Error(`Duplicate integration_id detected: '${int.integration_id}'`);
    }
    seenIntegrationIds.add(int.integration_id);
  }

  const seenSourceIds = new Set();
  for (const s of rawSources) {
    if (seenSourceIds.has(s.source_id)) {
      throw new Error(`Duplicate source_id detected: '${s.source_id}'`);
    }
    seenSourceIds.add(s.source_id);
  }

  const seenEvidenceIds = new Set();
  const rawEvidenceById = new Map();
  for (const e of rawEvidence) {
    if (seenEvidenceIds.has(e.evidence_id)) {
      throw new Error(`Duplicate evidence_id detected: '${e.evidence_id}'`);
    }
    seenEvidenceIds.add(e.evidence_id);
    rawEvidenceById.set(e.evidence_id, e);
  }

  // --- Validate Foreign Keys on Associated Legal Entities ---
  for (const v of rawVendors) {
    if (Array.isArray(v.associated_legal_entities)) {
      for (const ale of v.associated_legal_entities) {
        if (ale.evidence_reference && !rawEvidenceById.has(ale.evidence_reference)) {
          throw new Error(
            `Vendor '${v.vendor_id}' associated legal entity '${ale.entity_id || ale.legal_name}' references non-existent evidence '${ale.evidence_reference}'`
          );
        }
      }
    }
  }

  // 1. Normalize Vendors
  const vendors = rawVendors.map((v) => {
    const slug = v.slug || slugify(v.vendor_id || v.vendor_name);
    const website_url = (v.official_website || v.website_url) ?? undefined;
    const hq_country = (v.headquarters_country || v.hq_country) ?? undefined;
    return {
      vendor_id: v.vendor_id,
      vendor_name: v.vendor_name,
      slug,
      website_url,
      hq_country,
      vendor_status: v.vendor_status || 'Active',
      associated_legal_entities: Array.isArray(v.associated_legal_entities) ? v.associated_legal_entities : [],
    };
  });

  // 2. Normalize Products
  const vendorsById = new Map(vendors.map((v) => [v.vendor_id, v]));

  const products = rawProducts.map((p) => {
    const cat = p.primary_category;
    if (!CANONICAL_GTM_CATEGORIES.includes(cat)) {
      throw new Error(`Product ${p.product_id} has invalid canonical primary_category '${cat}'`);
    }

    if (!vendorsById.has(p.vendor_id)) {
      throw new Error(`Product ${p.product_id} references non-existent vendor_id '${p.vendor_id}'`);
    }

    const api_status = p.API_status;
    if (api_status && !VALID_API_STATUSES.includes(api_status)) {
      throw new Error(`Product ${p.product_id} has unrecognized API_status '${api_status}'`);
    }

    const trial_status = p.trial_status;
    if (trial_status && !VALID_TRIAL_STATUSES.includes(trial_status)) {
      throw new Error(`Product ${p.product_id} has unrecognized trial_status '${trial_status}'`);
    }

    let api_available = null;
    if (api_status === 'Documented Public API') {
      api_available = true;
    } else if (api_status === 'No API / Undocumented') {
      api_available = false;
    } else if (api_status === 'Private / Partner API only') {
      api_available = null;
    } else {
      api_available = null;
    }

    let free_trial_available = null;
    if (trial_status === 'Free Trial Available' || trial_status === 'Credit Card Required Trial') {
      free_trial_available = true;
    } else if (trial_status === 'No Trial') {
      free_trial_available = false;
    } else if (trial_status === 'Unknown') {
      free_trial_available = null;
    }

    return {
      product_id: p.product_id,
      vendor_id: p.vendor_id,
      product_name: p.product_name,
      slug: p.slug,
      primary_category: cat,
      secondary_category: Array.isArray(p.secondary_category) ? p.secondary_category : undefined,
      product_url: p.product_url,
      product_description: p.product_description,
      primary_use_cases: Array.isArray(p.primary_use_cases) ? p.primary_use_cases : [],
      target_customer_segments: Array.isArray(p.target_customer_segments) ? p.target_customer_segments : [],
      deployment_type: p.deployment_type,
      api_status,
      api_available,
      trial_status,
      free_trial_available,
      free_plan_available: p.free_plan_status === 'Available',
      product_status: p.product_status || 'Active',
    };
  });

  const productsById = new Map(products.map((p) => [p.product_id, p]));

  // 3. Normalize Pricing Plans
  const pricingPlans = rawPricing.map((pr) => {
    if (!productsById.has(pr.product_id)) {
      throw new Error(`Pricing plan ${pr.pricing_id} references non-existent product_id '${pr.product_id}'`);
    }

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
  const integrations = rawIntegrations.map((int) => {
    if (!productsById.has(int.product_id)) {
      throw new Error(`Integration ${int.integration_id} references non-existent product_id '${int.product_id}'`);
    }

    const target_name = int.target_product_or_service || int.target_system;
    if (!target_name) {
      throw new Error(`Integration ${int.integration_id} has no target name`);
    }

    const target_product_name = int.target_product_name !== undefined ? int.target_product_name : null;
    const data_flow_direction = int.data_flow_direction || int.directionality;
    const trigger_model = int.trigger_model !== undefined ? int.trigger_model : null;
    const api_documentation_url = int.API_documentation_url !== undefined ? int.API_documentation_url : null;

    if (!int.verification_status) {
      throw new Error(`Integration ${int.integration_id} is missing verification_status`);
    }

    if (!int.evidence_reference || !rawEvidenceById.has(int.evidence_reference)) {
      throw new Error(
        `Integration ${int.integration_id} references non-existent evidence '${int.evidence_reference}'`
      );
    }

    return {
      integration_id: int.integration_id,
      product_id: int.product_id,
      target_name,
      target_product_name,
      integration_type: int.integration_type,
      data_flow_direction,
      trigger_model,
      plan_dependency: int.plan_dependency,
      api_documentation_url,
      verification_status: int.verification_status,
      evidence_reference: int.evidence_reference,
    };
  });

  // 5. Normalize India Suitability
  const indiaSuitability = rawIndia.map((ind) => {
    if (!productsById.has(ind.product_id)) {
      throw new Error(`India suitability record references non-existent product_id '${ind.product_id}'`);
    }

    const evidence_references = Array.isArray(ind.evidence_references)
      ? ind.evidence_references
      : ind.evidence_reference
        ? [ind.evidence_reference]
        : [];

    for (const ref of evidence_references) {
      if (!rawEvidenceById.has(ref)) {
        throw new Error(
          `India suitability for '${ind.product_id}' references non-existent evidence '${ref}'`
        );
      }
    }

    const inr_billing_status = ind.INR_billing_status;
    const gst_invoice_status = ind.GST_invoice_status;

    let inr_billing_supported = null;
    if (inr_billing_status === 'confirmed') {
      inr_billing_supported = true;
    } else if (inr_billing_status === 'unsupported' || inr_billing_status === 'not_supported') {
      inr_billing_supported = false;
    } else if (inr_billing_status === 'unknown') {
      inr_billing_supported = null;
    }

    let gst_invoice_supported = null;
    if (gst_invoice_status === 'confirmed') {
      gst_invoice_supported = true;
    } else if (gst_invoice_status === 'unsupported' || gst_invoice_status === 'not_supported') {
      gst_invoice_supported = false;
    } else if (gst_invoice_status === 'unknown') {
      gst_invoice_supported = null;
    }

    return {
      product_id: ind.product_id,
      legal_contracting_entity: ind.legal_contracting_entity,
      inr_billing_status,
      inr_billing_supported,
      gst_invoice_status,
      gst_invoice_supported,
      support_region: ind.support_region,
      support_hours: ind.support_hours,
      india_data_coverage: ind.India_data_coverage,
      data_residency_options: ind.data_residency_options,
      local_availability: ind.local_availability,
      evidence_references,
    };
  });

  // 6. Evidence Sources & Fact Evidence
  const evidenceSources = rawSources.map((s) => ({
    source_id: s.source_id,
    hostname: s.hostname,
    exact_source_url: s.exact_source_url,
    category: s.category,
  }));

  const factEvidence = rawEvidence.map((e) => ({
    evidence_id: e.evidence_id,
    source_id: e.source_id,
    entity_type: e.entity_type,
    entity_id: e.entity_id,
    field_name: e.field_name,
    claim_value: e.claim_value,
    publication_status: e.publication_status || 'Internal only',
    reviewer_status: e.reviewer_status,
    evidence_type: e.evidence_type,
    verified_at: e.verified_at || null,
    confidence: e.confidence || null,
  }));

  // Build index maps
  const vendorById = new Map();
  for (const v of vendors) vendorById.set(v.vendor_id, v);

  const productById = new Map();
  const productBySlug = new Map();
  for (const p of products) {
    productById.set(p.product_id, p);
    productBySlug.set(p.slug, p);
  }

  const pricingById = new Map();
  for (const pr of pricingPlans) pricingById.set(pr.pricing_id, pr);

  const integrationById = new Map();
  for (const int of integrations) integrationById.set(int.integration_id, int);

  const indiaByProductId = new Map();
  for (const ind of indiaSuitability) indiaByProductId.set(ind.product_id, ind);

  const evidenceById = new Map();
  for (const e of factEvidence) evidenceById.set(e.evidence_id, e);

  const sourceById = new Map();
  const sourceByExactUrl = new Map();
  for (const s of evidenceSources) {
    sourceById.set(s.source_id, s);
    sourceByExactUrl.set(s.exact_source_url, s);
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

