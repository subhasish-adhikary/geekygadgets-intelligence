#!/usr/bin/env node

/**
 * Phase 3B Build-Time Catalogue Data Pipeline & Sanitizer
 * 
 * Deterministically processes internal research data, validates the publication
 * governance manifest, enforces explicit field-level publication clearance,
 * normalizes historical batch schemas in memory, and writes sanitized public DTOs
 * to src/data/catalogue/.
 * 
 * Strict default-deny policy:
 * - Production manifest contains zero approvals -> generates valid, empty catalogue.
 * - Missing mandatory fields -> excludes product and dependent child records.
 * - Raw research records, evidence excerpts, and candidate_id are strictly excluded.
 * - Malformed manifest or schema violation -> aborts build with exit code 1.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

// ==========================================
// 1. Governance Manifest Zod Schema
// ==========================================

const PublicationDecisionEnum = z.enum([
  'approved_for_publication',
  'internal_only',
  'permission_required',
  'restricted',
  'unknown',
]);

const GovernanceEntityTypeEnum = z.enum([
  'product',
  'vendor',
  'pricing_plan',
  'integration',
  'india_suitability',
]);

const GovernanceClearanceSchema = z.object({
  entity_type: GovernanceEntityTypeEnum,
  entity_id: z.string().min(1, 'entity_id must not be empty'),
  field_name: z.string().min(1, 'field_name must not be empty'),
  publication_decision: PublicationDecisionEnum,
  evidence_references: z.array(z.string().min(1)).min(1, 'evidence_references must contain at least one evidence ID'),
  authorization_reference: z.string().min(1, 'authorization_reference must be a non-empty string'),
  verification_metadata_authorized: z.boolean().optional(),
});

const CatalogueGovernanceManifestSchema = z.object({
  version: z.string().regex(/^\d+\.\d+\.\d+$/, 'Manifest version must follow semantic versioning (e.g. 1.0.0)'),
  clearances: z.array(GovernanceClearanceSchema),
});

const VALID_ENTITY_FIELDS = {
  product: new Set([
    'name',
    'slug',
    'category',
    'description',
    'vendor_slug',
    'product_url',
    'primary_use_cases',
    'target_customer_segments',
    'deployment_type',
    'api_available',
    'free_plan_available',
    'free_trial_available',
  ]),
  vendor: new Set([
    'name',
    'slug',
    'website_url',
    'hq_country',
    'company_type',
  ]),
  pricing_plan: new Set([
    'plan_name',
    'listed_price',
    'currency',
    'billing_interval',
    'billing_basis',
    'minimum_seats',
    'usage_limits',
    'annual_commitment',
    'tax_treatment',
    'pricing_status',
  ]),
  integration: new Set([
    'target_name',
    'target_product_name',
    'integration_type',
    'data_flow_direction',
    'trigger_model',
    'plan_dependency',
    'api_documentation_url',
  ]),
  india_suitability: new Set([
    'legal_contracting_entity',
    'inr_billing_supported',
    'gst_invoice_supported',
    'support_region',
    'support_hours',
    'india_data_coverage',
    'data_residency_options',
    'local_availability',
  ]),
};

const CANONICAL_GTM_CATEGORIES = [
  'CRM and Revenue Operations',
  'Prospecting and Enrichment',
  'Sales Engagement and Outbound',
  'Marketing Automation and ABM',
  'Workflow Automation',
  'Analytics and Attribution',
];

const APPROVED_SUBDOMAIN_MAPPINGS = {
  'docs.apollo.io': 'www.apollo.io',
  'api.smartlead.ai': 'www.smartlead.ai',
};

// ==========================================
// 2. Source Register Parser
// ==========================================

function loadAndParseSourceRegister(filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`SOURCE_REGISTER.md not found at ${filePath}`);
  }
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split(/\r?\n/);
  let inSec6 = false;
  const tableRows = [];

  for (const l of lines) {
    if (l.startsWith('## 6. Comprehensive Six-Dimension')) {
      inSec6 = true;
      continue;
    }
    if (inSec6 && l.startsWith('## ')) {
      inSec6 = false;
      break;
    }
    if (inSec6 && l.trim().startsWith('|')) {
      const parts = l.split('|');
      if (parts.length > 2 && /^\s*\d+\s*$/.test(parts[1] || '')) {
        tableRows.push(l);
      }
    }
  }

  if (tableRows.length !== 78) {
    throw new Error(
      `Source Register integrity check failed: Expected 78 registered hostnames in Section 6, found ${tableRows.length}. Fail-closed.`
    );
  }

  const registerMap = new Map();
  for (const row of tableRows) {
    const cells = row.split('|').slice(1, -1).map((c) => c.trim());
    if (cells.length < 11) {
      throw new Error(`Malformed row in Section 6: ${row}`);
    }

    const rowNum = parseInt(cells[0] || '0', 10);
    const hostname = (cells[1] || '').replace(/`/g, '').trim().toLowerCase();
    const owner = cells[2] || '';
    const category = cells[3] || '';
    const commercialClean = (cells[9] || '').replace(/`/g, '').trim();
    const finalDecision = (cells[10] || '').replace(/`/g, '').trim();

    registerMap.set(hostname, {
      rowNumber: rowNum,
      hostname,
      owner,
      category,
      commercialRepublication: commercialClean,
      finalDecision,
      isSubdomain: hostname in APPROVED_SUBDOMAIN_MAPPINGS,
      parentHostname: APPROVED_SUBDOMAIN_MAPPINGS[hostname],
    });
  }

  return registerMap;
}

// ==========================================
// 3. Research Data Loader & Normalizer
// ==========================================

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/^ven_|^prod_/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

function loadAndNormalizeResearchData(rootDir) {
  const researchDir = path.resolve(rootDir, 'data/research');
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

  const vendors = rawVendors.map((v) => ({
    vendor_id: v.vendor_id,
    vendor_name: v.vendor_name,
    slug: v.slug || slugify(v.vendor_id || v.vendor_name),
    website_url: v.official_website || v.website_url,
    hq_country: v.headquarters_country || v.hq_country,
    company_type: v.company_type,
    associated_legal_entities: Array.isArray(v.associated_legal_entities) ? v.associated_legal_entities : [],
  }));

  const products = rawProducts.map((p) => {
    if (!CANONICAL_GTM_CATEGORIES.includes(p.primary_category)) {
      throw new Error(`Product ${p.product_id} has invalid category '${p.primary_category}'`);
    }
    return {
      product_id: p.product_id,
      vendor_id: p.vendor_id,
      product_name: p.product_name,
      slug: p.slug,
      primary_category: p.primary_category,
      secondary_category: p.secondary_category,
      product_url: p.product_url,
      product_description: p.product_description,
      primary_use_cases: p.primary_use_cases || [],
      target_customer_segments: p.target_customer_segments || [],
      deployment_type: p.deployment_type,
      api_available: p.API_status === 'Active' || p.API_status === 'Public API available' || p.API_status === 'Available',
      free_plan_available: p.free_plan_status === 'Available',
      free_trial_available: p.trial_status === 'Available' || p.trial_status === 'Active',
    };
  });

  const pricingPlans = rawPricing.map((pr) => ({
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
  }));

  const integrations = rawIntegrations.map((int) => ({
    integration_id: int.integration_id,
    product_id: int.product_id,
    target_name: int.target_product_or_service || int.target_system,
    target_product_name: int.target_product_name !== undefined ? int.target_product_name : null,
    integration_type: int.integration_type,
    data_flow_direction: int.data_flow_direction || int.directionality,
    trigger_model: int.trigger_model !== undefined ? int.trigger_model : null,
    plan_dependency: int.plan_dependency,
    api_documentation_url: int.API_documentation_url !== undefined ? int.API_documentation_url : null,
    verification_status: int.verification_status,
    evidence_reference: int.evidence_reference,
  }));

  const indiaSuitability = rawIndia.map((ind) => ({
    product_id: ind.product_id,
    legal_contracting_entity: ind.legal_contracting_entity,
    inr_billing_supported: ind.INR_billing_status === 'confirmed',
    gst_invoice_supported: ind.GST_invoice_status === 'confirmed',
    support_region: ind.support_region,
    support_hours: ind.support_hours,
    india_data_coverage: ind.India_data_coverage,
    data_residency_options: ind.data_residency_options,
    local_availability: ind.local_availability,
    evidence_references: Array.isArray(ind.evidence_references) ? ind.evidence_references : (ind.evidence_reference ? [ind.evidence_reference] : []),
  }));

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
    publication_status: e.publication_status,
  }));

  // Indexing & Referential Integrity
  const vendorById = new Map();
  for (const v of vendors) vendorById.set(v.vendor_id, v);

  const productById = new Map();
  const productBySlug = new Map();
  for (const p of products) {
    productById.set(p.product_id, p);
    productBySlug.set(p.slug, p);
  }

  const sourceById = new Map();
  const sourceByExactUrl = new Map();
  for (const s of evidenceSources) {
    sourceById.set(s.source_id, s);
    sourceByExactUrl.set(s.exact_source_url, s);
  }

  const evidenceById = new Map();
  for (const ev of factEvidence) evidenceById.set(ev.evidence_id, ev);

  for (const p of products) {
    if (!vendorById.has(p.vendor_id)) {
      throw new Error(`Referential integrity failure: Product ${p.product_id} references missing vendor ${p.vendor_id}`);
    }
  }

  for (const pr of pricingPlans) {
    if (!productById.has(pr.product_id)) {
      throw new Error(`Referential integrity failure: PricingPlan ${pr.pricing_id} references missing product ${pr.product_id}`);
    }
    if (!sourceByExactUrl.has(pr.pricing_source)) {
      throw new Error(`Referential integrity failure: PricingPlan ${pr.pricing_id} pricing_source '${pr.pricing_source}' does not resolve to an evidence source`);
    }
  }

  for (const int of integrations) {
    if (!productById.has(int.product_id)) {
      throw new Error(`Referential integrity failure: Integration ${int.integration_id} references missing product ${int.product_id}`);
    }
    if (!evidenceById.has(int.evidence_reference)) {
      throw new Error(`Referential integrity failure: Integration ${int.integration_id} evidence_reference '${int.evidence_reference}' does not resolve`);
    }
  }

  for (const ind of indiaSuitability) {
    if (!productById.has(ind.product_id)) {
      throw new Error(`Referential integrity failure: IndiaSuitability references missing product ${ind.product_id}`);
    }
    for (const ref of ind.evidence_references) {
      if (!evidenceById.has(ref)) {
        throw new Error(`Referential integrity failure: IndiaSuitability evidence_reference '${ref}' does not resolve`);
      }
    }
  }

  for (const ev of factEvidence) {
    if (!sourceById.has(ev.source_id)) {
      throw new Error(`Referential integrity failure: FactEvidence ${ev.evidence_id} references missing source ${ev.source_id}`);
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
    sourceById,
    sourceByExactUrl,
    evidenceById,
  };
}

// ==========================================
// 4. Manifest Validator & Sanitization Engine
// ==========================================

function validateManifestAgainstCorpus(manifest, corpus, sourceRegister) {
  const errors = [];
  const parseResult = CatalogueGovernanceManifestSchema.safeParse(manifest);
  if (!parseResult.success) {
    for (const issue of parseResult.error.issues) {
      errors.push(`Schema Error at path '${issue.path.join('.')}': ${issue.message}`);
    }
    return { valid: false, errors };
  }

  const knownEntityIds = {
    product: new Set(corpus.products.map((p) => p.product_id).concat(corpus.products.map((p) => p.slug))),
    vendor: new Set(corpus.vendors.map((v) => v.vendor_id).concat(corpus.vendors.map((v) => v.slug))),
    pricing_plan: new Set(corpus.pricingPlans.map((pr) => pr.pricing_id)),
    integration: new Set(corpus.integrations.map((int) => int.integration_id)),
    india_suitability: new Set(corpus.indiaSuitability.map((ind) => ind.product_id)),
  };

  const seenClearanceKeys = new Set();

  for (let i = 0; i < manifest.clearances.length; i++) {
    const clearance = manifest.clearances[i];
    const clearanceKey = `${clearance.entity_type}::${clearance.entity_id}::${clearance.field_name}`;
    if (seenClearanceKeys.has(clearanceKey)) {
      errors.push(`Duplicate clearance: '${clearanceKey}' is defined more than once.`);
    }
    seenClearanceKeys.add(clearanceKey);

    const validFields = VALID_ENTITY_FIELDS[clearance.entity_type];
    if (!validFields || !validFields.has(clearance.field_name)) {
      errors.push(`Invalid field_name '${clearance.field_name}' for entity_type '${clearance.entity_type}'.`);
    }

    const knownIds = knownEntityIds[clearance.entity_type];
    if (!knownIds || !knownIds.has(clearance.entity_id)) {
      errors.push(`Unknown entity_id '${clearance.entity_id}' for entity_type '${clearance.entity_type}'.`);
    }

    for (const evId of clearance.evidence_references) {
      const evidence = corpus.evidenceById.get(evId);
      if (!evidence) {
        errors.push(`Nonexistent evidence reference '${evId}' in clearance '${clearanceKey}'.`);
        continue;
      }

      const source = corpus.sourceById.get(evidence.source_id);
      if (!source) {
        errors.push(`Unresolved source_id '${evidence.source_id}' for evidence '${evId}'.`);
        continue;
      }

      let parsedHostname = null;
      try {
        parsedHostname = new URL(source.exact_source_url).hostname.toLowerCase();
      } catch {
        errors.push(`Invalid exact_source_url '${source.exact_source_url}' for source '${source.source_id}'.`);
        continue;
      }

      if (source.hostname.toLowerCase() !== parsedHostname) {
        errors.push(`Source hostname mismatch for '${source.source_id}': '${source.hostname}' !== '${parsedHostname}'.`);
      }

      const regEntry = sourceRegister.get(parsedHostname);
      if (!regEntry) {
        errors.push(`Unregistered source hostname '${parsedHostname}' for evidence '${evId}'.`);
        continue;
      }

      if (clearance.publication_decision === 'approved_for_publication') {
        if (regEntry.commercialRepublication !== 'Allowed') {
          errors.push(
            `Affirmative clearance rejected for '${clearanceKey}': source '${parsedHostname}' has Dimension 6 Commercial Republication '${regEntry.commercialRepublication}' (must be strictly 'Allowed').`
          );
        }
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

// ==========================================
// 5. Main Execution Function
// ==========================================

export function runPipeline() {
  console.log('=== Starting Phase 3B Catalogue Build & Sanitization Pipeline ===');

  const sourceRegisterPath = path.resolve(ROOT_DIR, 'docs/SOURCE_REGISTER.md');
  const manifestPath = path.resolve(ROOT_DIR, 'src/config/catalogue_governance.json');
  const outputDir = path.resolve(ROOT_DIR, 'src/data/catalogue');

  // Step 1: Parse Source Register
  console.log('1. Parsing Source Register (docs/SOURCE_REGISTER.md)...');
  const sourceRegister = loadAndParseSourceRegister(sourceRegisterPath);
  console.log(`   ✓ Source Register parsed successfully (${sourceRegister.size} hostnames validated).`);

  // Step 2: Load and Normalize Research Corpus
  console.log('2. Loading and normalizing internal research corpus in memory...');
  const corpus = loadAndNormalizeResearchData(ROOT_DIR);
  console.log(`   ✓ Corpus loaded: ${corpus.products.length} products, ${corpus.vendors.length} vendors, ${corpus.pricingPlans.length} pricing plans, ${corpus.integrations.length} integrations, ${corpus.indiaSuitability.length} India suitability records.`);

  // Step 3: Validate Governance Manifest
  console.log('3. Validating publication governance manifest...');
  if (!fs.existsSync(manifestPath)) {
    console.error(`FATAL: Governance manifest not found at ${manifestPath}`);
    process.exit(1);
  }

  let rawManifest;
  try {
    rawManifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
  } catch (err) {
    console.error(`FATAL: Malformed JSON in ${manifestPath}: ${err.message}`);
    process.exit(1);
  }

  const validation = validateManifestAgainstCorpus(rawManifest, corpus, sourceRegister);
  if (!validation.valid) {
    console.error(`FATAL: Manifest validation failed with ${validation.errors.length} error(s):`);
    for (const err of validation.errors) {
      console.error(`   - ${err}`);
    }
    process.exit(1);
  }
  console.log(`   ✓ Governance manifest valid (${rawManifest.clearances.length} clearances declared).`);

  // Step 4: Index Affirmative Clearances
  const approvedClearances = new Map();
  for (const clearance of rawManifest.clearances) {
    if (clearance.publication_decision === 'approved_for_publication') {
      const key = `${clearance.entity_type}::${clearance.entity_id}::${clearance.field_name}`;
      approvedClearances.set(key, clearance);
    }
  }

  function isFieldApproved(entityType, entityId, altId, fieldName) {
    const key1 = `${entityType}::${entityId}::${fieldName}`;
    const key2 = `${entityType}::${altId}::${fieldName}`;
    return approvedClearances.has(key1) || approvedClearances.has(key2);
  }

  // Step 5: Sanitize Products
  const sanitizedProducts = [];
  const publishedProductSlugs = new Set();
  const publishedVendorIds = new Set();

  for (const rawProd of corpus.products) {
    const hasName = isFieldApproved('product', rawProd.product_id, rawProd.slug, 'name');
    const hasSlug = isFieldApproved('product', rawProd.product_id, rawProd.slug, 'slug');
    const hasCategory = isFieldApproved('product', rawProd.product_id, rawProd.slug, 'category');
    const hasDescription = isFieldApproved('product', rawProd.product_id, rawProd.slug, 'description');

    if (!hasName || !hasSlug || !hasCategory || !hasDescription) {
      continue;
    }

    const vendor = corpus.vendorById.get(rawProd.vendor_id);
    const prod = {
      name: rawProd.product_name,
      slug: rawProd.slug,
      category: rawProd.primary_category,
      description: rawProd.product_description,
    };

    if (vendor && vendor.slug) prod.vendor_slug = vendor.slug;
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'product_url') && rawProd.product_url) {
      prod.product_url = rawProd.product_url;
    }
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'primary_use_cases') && rawProd.primary_use_cases?.length) {
      prod.primary_use_cases = [...rawProd.primary_use_cases];
    }
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'target_customer_segments') && rawProd.target_customer_segments?.length) {
      prod.target_customer_segments = [...rawProd.target_customer_segments];
    }
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'deployment_type') && rawProd.deployment_type) {
      prod.deployment_type = rawProd.deployment_type;
    }
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'api_available') && rawProd.api_available !== undefined) {
      prod.api_available = rawProd.api_available;
    }
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'free_plan_available') && rawProd.free_plan_available !== undefined) {
      prod.free_plan_available = rawProd.free_plan_available;
    }
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'free_trial_available') && rawProd.free_trial_available !== undefined) {
      prod.free_trial_available = rawProd.free_trial_available;
    }

    sanitizedProducts.push(prod);
    publishedProductSlugs.add(rawProd.slug);
    publishedVendorIds.add(rawProd.vendor_id);
  }

  // Step 6: Sanitize Vendors
  const sanitizedVendors = [];
  for (const rawVen of corpus.vendors) {
    if (!publishedVendorIds.has(rawVen.vendor_id)) continue;
    const hasName = isFieldApproved('vendor', rawVen.vendor_id, rawVen.slug, 'name');
    const hasSlug = isFieldApproved('vendor', rawVen.vendor_id, rawVen.slug, 'slug');
    if (!hasName || !hasSlug) continue;

    const ven = {
      name: rawVen.vendor_name,
      slug: rawVen.slug,
    };
    if (isFieldApproved('vendor', rawVen.vendor_id, rawVen.slug, 'website_url') && rawVen.website_url) ven.website_url = rawVen.website_url;
    if (isFieldApproved('vendor', rawVen.vendor_id, rawVen.slug, 'hq_country') && rawVen.hq_country) ven.hq_country = rawVen.hq_country;
    if (isFieldApproved('vendor', rawVen.vendor_id, rawVen.slug, 'company_type') && rawVen.company_type) ven.company_type = rawVen.company_type;
    sanitizedVendors.push(ven);
  }

  // Step 7: Sanitize Pricing Plans
  const sanitizedPricing = [];
  for (const rawPlan of corpus.pricingPlans) {
    const parentProd = corpus.productById.get(rawPlan.product_id);
    if (!parentProd || !publishedProductSlugs.has(parentProd.slug)) continue;
    const hasPlanName = isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'plan_name');
    if (!hasPlanName) continue;

    const plan = {
      product_slug: parentProd.slug,
      plan_name: rawPlan.plan_name,
      listed_price: isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'listed_price') ? rawPlan.listed_price : null,
      currency: isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'currency') ? rawPlan.currency : null,
    };
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'billing_interval') && rawPlan.billing_interval) plan.billing_interval = rawPlan.billing_interval;
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'billing_basis') && rawPlan.billing_basis) plan.billing_basis = rawPlan.billing_basis;
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'minimum_seats') && rawPlan.minimum_seats !== null) plan.minimum_seats = rawPlan.minimum_seats;
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'usage_limits') && rawPlan.usage_limits) plan.usage_limits = rawPlan.usage_limits;
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'annual_commitment') && rawPlan.annual_commitment !== null) plan.annual_commitment = rawPlan.annual_commitment;
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'tax_treatment') && rawPlan.tax_treatment) plan.tax_treatment = rawPlan.tax_treatment;
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'pricing_status') && rawPlan.pricing_status) plan.pricing_status = rawPlan.pricing_status;
    sanitizedPricing.push(plan);
  }

  // Step 8: Sanitize Integrations
  const sanitizedIntegrations = [];
  for (const rawInt of corpus.integrations) {
    const parentProd = corpus.productById.get(rawInt.product_id);
    if (!parentProd || !publishedProductSlugs.has(parentProd.slug)) continue;
    const hasTargetName = isFieldApproved('integration', rawInt.integration_id, rawInt.target_name, 'target_name');
    if (!hasTargetName) continue;

    const intg = {
      product_slug: parentProd.slug,
      target_name: rawInt.target_name,
    };
    if (isFieldApproved('integration', rawInt.integration_id, rawInt.target_name, 'target_product_name') && rawInt.target_product_name) intg.target_product_name = rawInt.target_product_name;
    if (isFieldApproved('integration', rawInt.integration_id, rawInt.target_name, 'integration_type') && rawInt.integration_type) intg.integration_type = rawInt.integration_type;
    if (isFieldApproved('integration', rawInt.integration_id, rawInt.target_name, 'data_flow_direction') && rawInt.data_flow_direction) intg.data_flow_direction = rawInt.data_flow_direction;
    if (isFieldApproved('integration', rawInt.integration_id, rawInt.target_name, 'trigger_model') && rawInt.trigger_model) intg.trigger_model = rawInt.trigger_model;
    if (isFieldApproved('integration', rawInt.integration_id, rawInt.target_name, 'plan_dependency') && rawInt.plan_dependency) intg.plan_dependency = rawInt.plan_dependency;
    if (isFieldApproved('integration', rawInt.integration_id, rawInt.target_name, 'api_documentation_url') && rawInt.api_documentation_url) intg.api_documentation_url = rawInt.api_documentation_url;
    sanitizedIntegrations.push(intg);
  }

  // Step 9: Sanitize India Suitability
  const sanitizedIndia = [];
  for (const rawIndia of corpus.indiaSuitability) {
    const parentProd = corpus.productById.get(rawIndia.product_id);
    if (!parentProd || !publishedProductSlugs.has(parentProd.slug)) continue;
    const hasLegalEntity = isFieldApproved('india_suitability', rawIndia.product_id, parentProd.slug, 'legal_contracting_entity');
    if (!hasLegalEntity) continue;

    const ind = {
      product_slug: parentProd.slug,
      legal_contracting_entity: rawIndia.legal_contracting_entity,
    };
    if (isFieldApproved('india_suitability', rawIndia.product_id, parentProd.slug, 'inr_billing_supported') && rawIndia.inr_billing_supported !== undefined) ind.inr_billing_supported = rawIndia.inr_billing_supported;
    if (isFieldApproved('india_suitability', rawIndia.product_id, parentProd.slug, 'gst_invoice_supported') && rawIndia.gst_invoice_supported !== undefined) ind.gst_invoice_supported = rawIndia.gst_invoice_supported;
    if (isFieldApproved('india_suitability', rawIndia.product_id, parentProd.slug, 'support_region') && rawIndia.support_region) ind.support_region = rawIndia.support_region;
    if (isFieldApproved('india_suitability', rawIndia.product_id, parentProd.slug, 'support_hours') && rawIndia.support_hours) ind.support_hours = rawIndia.support_hours;
    if (isFieldApproved('india_suitability', rawIndia.product_id, parentProd.slug, 'india_data_coverage') && rawIndia.india_data_coverage) ind.india_data_coverage = rawIndia.india_data_coverage;
    if (isFieldApproved('india_suitability', rawIndia.product_id, parentProd.slug, 'data_residency_options') && rawIndia.data_residency_options) ind.data_residency_options = rawIndia.data_residency_options;
    if (isFieldApproved('india_suitability', rawIndia.product_id, parentProd.slug, 'local_availability') && rawIndia.local_availability) ind.local_availability = rawIndia.local_availability;
    sanitizedIndia.push(ind);
  }

  // Step 10: Atomic Output Replacement
  console.log(`4. Serializing sanitized public catalogue to ${outputDir}...`);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const metadata = {
    generated_at: new Date().toISOString(),
    total_products: sanitizedProducts.length,
    total_vendors: sanitizedVendors.length,
    total_pricing_plans: sanitizedPricing.length,
    total_integrations: sanitizedIntegrations.length,
    total_india_suitability: sanitizedIndia.length,
  };

  const files = [
    { name: 'products.json', data: sanitizedProducts },
    { name: 'vendors.json', data: sanitizedVendors },
    { name: 'pricing_plans.json', data: sanitizedPricing },
    { name: 'integrations.json', data: sanitizedIntegrations },
    { name: 'india_suitability.json', data: sanitizedIndia },
    { name: 'catalogue_metadata.json', data: metadata },
  ];

  for (const f of files) {
    const targetPath = path.join(outputDir, f.name);
    const tempPath = `${targetPath}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(f.data, null, 2) + '\n', 'utf-8');
    fs.renameSync(tempPath, targetPath);
    console.log(`   ✓ Wrote ${f.name} (${Array.isArray(f.data) ? f.data.length : 'metadata'} records)`);
  }

  console.log('=== Catalogue Sanitization Pipeline Completed Successfully ===');
}

// Direct CLI invocation
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  runPipeline();
}
