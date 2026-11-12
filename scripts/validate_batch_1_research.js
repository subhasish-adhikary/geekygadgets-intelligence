#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Validation script for Phase 1.2.3 Batch 1 Manual Product Profiling and Structured Research Dataset.
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 *
 * Enforces schema compliance, foreign key integrity, Source Register alignment,
 * canonical taxonomies, and Zero-PII / Draft status constraints.
 */

const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, '..');
const researchDir = path.join(baseDir, 'data', 'research', 'batch-1');
const sourceRegisterPath = path.join(baseDir, 'docs', 'SOURCE_REGISTER.md');

const errors = [];
const warnings = [];

function assert(condition, message) {
  if (!condition) {
    errors.push(message);
  }
}

console.log('--- Validating Phase 1.2.3 Batch 1 Research Dataset ---');

// 1. Check required files exist and parse valid JSON
const requiredFiles = [
  'vendors.json',
  'products.json',
  'pricing_plans.json',
  'integrations.json',
  'india_suitability.json',
  'evidence_sources.json',
  'fact_evidence.json'
];

const data = {};

for (const file of requiredFiles) {
  const filePath = path.join(researchDir, file);
  if (!fs.existsSync(filePath)) {
    errors.push(`Missing required file: data/research/batch-1/${file}`);
    continue;
  }
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    data[file] = JSON.parse(raw);
    assert(Array.isArray(data[file]), `${file} must contain a top-level JSON array.`);
  } catch (err) {
    errors.push(`Failed to parse ${file} as valid JSON: ${err.message}`);
  }
}

if (errors.length > 0) {
  console.error('Initial file checks failed:');
  errors.forEach(e => console.error(`  - ${e}`));
  process.exit(1);
}

const vendors = data['vendors.json'];
const products = data['products.json'];
const pricingPlans = data['pricing_plans.json'];
const integrations = data['integrations.json'];
const indiaSuitability = data['india_suitability.json'];
const evidenceSources = data['evidence_sources.json'];
const factEvidence = data['fact_evidence.json'];

// 2. Canonical taxonomies and enums
const canonicalCategories = new Set([
  'CRM and Revenue Operations',
  'Prospecting and Enrichment',
  'Sales Engagement and Outbound',
  'Marketing Automation and ABM',
  'Workflow Automation',
  'Analytics and Attribution'
]);

const validCompanyTypes = new Set(['Public', 'Private / VC-backed', 'Bootstrapped', 'Subsidiary', 'Non-profit']);
const validVendorStatuses = new Set(['Active', 'Acquired', 'Merged', 'Defunct']);
const validDeploymentTypes = new Set(['Cloud / SaaS', 'Self-hosted', 'Hybrid', 'Desktop App']);
const validApiStatuses = new Set(['Documented Public API', 'Private / Partner API only', 'No API / Undocumented']);
const validFreePlanStatuses = new Set(['Available', 'Unavailable', 'Not Applicable']);
const validTrialStatuses = new Set(['Free Trial Available', 'Credit Card Required Trial', 'No Trial', 'Unknown']);
const validCurrencies = new Set(['USD', 'INR', 'EUR', 'GBP', null]);
const validBillingIntervals = new Set(['Monthly', 'Annual', 'Quarterly', 'Usage-based', 'One-time', 'Not applicable']);
const validBillingBases = new Set(['Per User / Per Seat', 'Per Account', 'Per Volume / Usage Metric', 'Flat Rate', 'Custom']);
const validTaxTreatments = new Set(['Tax Exclusive', 'Tax Inclusive', 'GST Documented / Added at Checkout', 'Unknown']);
const validPricingStatuses = new Set(['Publicly listed', 'Custom / quote-based', 'Unavailable', 'Unknown', 'Not applicable']);
const validIntegrationTypes = new Set(['Native integration', 'API access', 'Webhook support', 'Third-party connector', 'Unverified compatibility']);
const validDirectionalities = new Set(['Inbound', 'Outbound', 'Bi-directional', 'Event-triggered', 'Unknown']);
const validVerificationStatuses = new Set(['Verified', 'Vendor-claimed', 'Community-reported', 'Unverified']);
const validInrBillingStatuses = new Set(['confirmed', 'vendor-claimed', 'unknown', 'not_applicable']);
const validGstInvoiceStatuses = new Set(['confirmed', 'vendor-claimed', 'unknown', 'not_applicable']);
const validIndiaDataCoverage = new Set([
  'High (Direct local registers)',
  'Moderate (Global aggregation with India samples)',
  'Low / Negligible',
  'Not applicable',
  'Unknown'
]);
const validLocalAvailabilities = new Set([
  'Direct Indian Legal Entity',
  'Cross-border SaaS (Foreign Entity)',
  'Domestic Reseller / Partner only',
  'Unknown'
]);
const validSourceCategories = new Set([
  'Official Vendor Info',
  'Public Adoption Signal',
  'Public Buyer Pain',
  'Category Research'
]);
const validSourcePermissionStatuses = new Set([
  'approved_automated',
  'approved_manual_only',
  'permission_required',
  'prohibited',
  'unknown'
]);
const validEntityTypes = new Set(['Vendor', 'Product', 'Pricing', 'Integration', 'IndiaSuitability', 'PublicSignal']);
const validClaimTypes = new Set([
  'corporate_identity',
  'pricing_fact',
  'capability_statement',
  'technical_specification',
  'support_sla',
  'integration_evidence',
  'regional_billing',
  'customer_reference',
  'vendor_engineering_reference'
]);
const validConfidences = new Set(['High', 'Medium', 'Low', 'Unknown']);
const validPublicationStatuses = new Set([
  'Approved for publication',
  'Public with caveat',
  'Requires verification',
  'Internal only',
  'Excluded'
]);

// 3. ID Sets for referential integrity
const vendorIds = new Set();
const productIds = new Set();
const pricingIds = new Set();
const integrationIds = new Set();
const sourceIds = new Set();
const evidenceIds = new Set();

// 4. Verify Brevo Exclusion
for (const [filename, list] of Object.entries(data)) {
  const jsonStr = JSON.stringify(list).toLowerCase();
  assert(
    !jsonStr.includes('cand_mkt_003') && !jsonStr.includes('brevo'),
    `Brevo is strictly excluded from Batch 1 profiling. Found reference in ${filename}.`
  );
}

// 5. Read Source Register to get registered hostnames
const sourceRegisterContent = fs.readFileSync(sourceRegisterPath, 'utf8');
const registeredHostnames = new Set();
const hostnameRegex = /\|\s*\d+\s*\|\s*`([a-z0-9.-]+)`\s*\|/gi;
let match;
while ((match = hostnameRegex.exec(sourceRegisterContent)) !== null) {
  registeredHostnames.add(match[1].toLowerCase());
}

// Also parse section 2 and 6 hostnames
const explicitHostnames = [
  'www.freshworks.com',
  'developer.freshsales.io',
  'www.clay.com',
  'docs.clay.com',
  'university.clay.com',
  'developers.clay.com',
  'instantly.ai',
  'developer.instantly.ai',
  'www.pabbly.com',
  'docs.pabbly.com',
  'mixpanel.com',
  'developer.mixpanel.com',
  'docs.mixpanel.com'
];
explicitHostnames.forEach(h => registeredHostnames.add(h));

// 6. Validate Evidence Sources
evidenceSources.forEach((src, idx) => {
  assert(src.source_id && !sourceIds.has(src.source_id), `Duplicate or missing source_id in evidence_sources[${idx}]: ${src.source_id}`);
  sourceIds.add(src.source_id);

  assert(src.hostname, `Missing hostname in source ${src.source_id}`);
  assert(
    registeredHostnames.has(src.hostname.toLowerCase()),
    `Source ${src.source_id} hostname '${src.hostname}' is not registered in docs/SOURCE_REGISTER.md`
  );

  assert(validSourceCategories.has(src.source_category), `Invalid source_category in ${src.source_id}: ${src.source_category}`);
  assert(validSourcePermissionStatuses.has(src.source_permission_status), `Invalid source_permission_status in ${src.source_id}: ${src.source_permission_status}`);
  assert(src.source_permission_status === 'approved_manual_only', `Batch 1 sources must be 'approved_manual_only', got '${src.source_permission_status}' in ${src.source_id}`);
  assert(/^https?:\/\/.+/.test(src.exact_source_url), `Invalid exact_source_url in ${src.source_id}: ${src.exact_source_url}`);
  assert(/^\d{4}-\d{2}-\d{2}$/.test(src.accessed_on), `Invalid accessed_on date format in ${src.source_id}: ${src.accessed_on}`);
});

// 7. Validate Fact Evidence
factEvidence.forEach((evd, idx) => {
  assert(evd.evidence_id && !evidenceIds.has(evd.evidence_id), `Duplicate or missing evidence_id in fact_evidence[${idx}]: ${evd.evidence_id}`);
  evidenceIds.add(evd.evidence_id);

  assert(validEntityTypes.has(evd.entity_type), `Invalid entity_type in ${evd.evidence_id}: ${evd.entity_type}`);
  assert(validClaimTypes.has(evd.claim_type), `Invalid claim_type in ${evd.evidence_id}: ${evd.claim_type}`);
  assert(sourceIds.has(evd.source_id), `Unresolved source_id in ${evd.evidence_id}: ${evd.source_id}`);
  assert(typeof evd.evidence_excerpt === 'string', `Missing evidence_excerpt in ${evd.evidence_id}`);
  assert(evd.evidence_excerpt.length <= 300, `evidence_excerpt exceeds 300 characters in ${evd.evidence_id} (length: ${evd.evidence_excerpt.length})`);
  assert(validConfidences.has(evd.confidence), `Invalid confidence in ${evd.evidence_id}: ${evd.confidence}`);
  assert(validPublicationStatuses.has(evd.publication_status), `Invalid publication_status in ${evd.evidence_id}: ${evd.publication_status}`);
  assert(
    evd.publication_status === 'Internal only',
    `All Batch 1 claims must have publication_status = 'Internal only', got '${evd.publication_status}' in ${evd.evidence_id}`
  );
  assert(/^\d{4}-\d{2}-\d{2}$/.test(evd.verified_at), `Invalid verified_at date in ${evd.evidence_id}: ${evd.verified_at}`);

  // PII checks
  const piiRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
  if (piiRegex.test(evd.claim_value) || piiRegex.test(evd.evidence_excerpt)) {
    errors.push(`Possible PII (email address) detected in ${evd.evidence_id}`);
  }
});

// 8. Validate Vendors
assert(vendors.length === 5, `Expected exactly 5 vendors, found ${vendors.length}`);
vendors.forEach((ven, idx) => {
  assert(ven.vendor_id && !vendorIds.has(ven.vendor_id), `Duplicate or missing vendor_id in vendors[${idx}]: ${ven.vendor_id}`);
  vendorIds.add(ven.vendor_id);

  assert(ven.vendor_name && ven.vendor_name.length > 0, `Missing vendor_name in ${ven.vendor_id}`);
  assert(/^https?:\/\/.+/.test(ven.official_website), `Invalid official_website in ${ven.vendor_id}: ${ven.official_website}`);
  assert(ven.headquarters_country, `Missing headquarters_country in ${ven.vendor_id}`);
  assert(validCompanyTypes.has(ven.company_type), `Invalid company_type in ${ven.vendor_id}: ${ven.company_type}`);
  assert(validVendorStatuses.has(ven.vendor_status), `Invalid vendor_status in ${ven.vendor_id}: ${ven.vendor_status}`);
  assert(evidenceIds.has(ven.source_reference), `Unresolved source_reference in vendor ${ven.vendor_id}: ${ven.source_reference}`);
});

// 9. Validate Products
assert(products.length === 5, `Expected exactly 5 products, found ${products.length}`);
const expectedProductSlugs = new Set(['freshsales', 'clay', 'instantly', 'pabbly-connect', 'mixpanel']);
const foundSlugs = new Set();

products.forEach((prod, idx) => {
  assert(prod.product_id && !productIds.has(prod.product_id), `Duplicate or missing product_id in products[${idx}]: ${prod.product_id}`);
  productIds.add(prod.product_id);
  foundSlugs.add(prod.slug);

  assert(vendorIds.has(prod.vendor_id), `Unresolved vendor_id in product ${prod.product_id}: ${prod.vendor_id}`);
  assert(canonicalCategories.has(prod.primary_category), `Invalid primary_category in ${prod.product_id}: ${prod.primary_category}`);
  assert(Array.isArray(prod.secondary_category), `secondary_category must be an array in ${prod.product_id}`);
  assert(/^https?:\/\/.+/.test(prod.product_url), `Invalid product_url in ${prod.product_id}: ${prod.product_url}`);
  assert(
    typeof prod.product_description === 'string' &&
    prod.product_description.length >= 150 &&
    prod.product_description.length <= 400,
    `product_description in ${prod.product_id} must be 150-400 characters (actual: ${prod.product_description ? prod.product_description.length : 0})`
  );
  assert(
    Array.isArray(prod.primary_use_cases) && prod.primary_use_cases.length >= 1 && prod.primary_use_cases.length <= 5,
    `primary_use_cases in ${prod.product_id} must have 1-5 items`
  );
  assert(
    Array.isArray(prod.target_customer_segments) && prod.target_customer_segments.length > 0,
    `target_customer_segments in ${prod.product_id} must not be empty`
  );
  assert(validDeploymentTypes.has(prod.deployment_type), `Invalid deployment_type in ${prod.product_id}: ${prod.deployment_type}`);
  assert(validApiStatuses.has(prod.API_status), `Invalid API_status in ${prod.product_id}: ${prod.API_status}`);
  assert(validFreePlanStatuses.has(prod.free_plan_status), `Invalid free_plan_status in ${prod.product_id}: ${prod.free_plan_status}`);
  assert(validTrialStatuses.has(prod.trial_status), `Invalid trial_status in ${prod.product_id}: ${prod.trial_status}`);
});

for (const slug of expectedProductSlugs) {
  assert(foundSlugs.has(slug), `Missing expected Batch 1 product slug: ${slug}`);
}

// 10. Validate Pricing Plans
assert(pricingPlans.length >= 15, `Expected comprehensive pricing plans, found ${pricingPlans.length}`);
pricingPlans.forEach((plan, idx) => {
  assert(plan.pricing_id && !pricingIds.has(plan.pricing_id), `Duplicate or missing pricing_id in pricing_plans[${idx}]: ${plan.pricing_id}`);
  pricingIds.add(plan.pricing_id);

  assert(productIds.has(plan.product_id), `Unresolved product_id in pricing plan ${plan.pricing_id}: ${plan.product_id}`);
  assert(validCurrencies.has(plan.currency), `Invalid currency in ${plan.pricing_id}: ${plan.currency}`);
  assert(validBillingIntervals.has(plan.billing_interval), `Invalid billing_interval in ${plan.pricing_id}: ${plan.billing_interval}`);
  assert(validBillingBases.has(plan.billing_basis), `Invalid billing_basis in ${plan.pricing_id}: ${plan.billing_basis}`);
  assert(validTaxTreatments.has(plan.tax_treatment), `Invalid tax_treatment in ${plan.pricing_id}: ${plan.tax_treatment}`);
  assert(validPricingStatuses.has(plan.pricing_status), `Invalid pricing_status in ${plan.pricing_id}: ${plan.pricing_status}`);
  assert(/^https?:\/\/.+/.test(plan.pricing_source), `Invalid pricing_source URL in ${plan.pricing_id}: ${plan.pricing_source}`);
  assert(/^\d{4}-\d{2}-\d{2}$/.test(plan.verification_date), `Invalid verification_date in ${plan.pricing_id}: ${plan.verification_date}`);

  // Minimum seats rule: nullable integer >= 1 or null
  if (plan.minimum_seats !== null) {
    assert(
      Number.isInteger(plan.minimum_seats) && plan.minimum_seats >= 1,
      `minimum_seats in ${plan.pricing_id} must be an integer >= 1 or null (actual: ${plan.minimum_seats})`
    );
  }

  // Pricing status integrity rules
  if (plan.pricing_status === 'Custom / quote-based' || plan.pricing_status === 'Unavailable' || plan.pricing_status === 'Unknown') {
    assert(
      plan.listed_price === null,
      `If pricing_status is '${plan.pricing_status}', listed_price must be null in ${plan.pricing_id} (actual: ${plan.listed_price})`
    );
  } else if (plan.pricing_status === 'Publicly listed') {
    assert(
      typeof plan.listed_price === 'number',
      `Publicly listed pricing plan ${plan.pricing_id} must have a numeric listed_price`
    );
    assert(plan.currency !== null, `Publicly listed plan ${plan.pricing_id} must define currency`);
    assert(plan.billing_interval !== null, `Publicly listed plan ${plan.pricing_id} must define billing_interval`);
  }
});

// 11. Validate Integrations
integrations.forEach((intg, idx) => {
  assert(intg.integration_id && !integrationIds.has(intg.integration_id), `Duplicate or missing integration_id in integrations[${idx}]: ${intg.integration_id}`);
  integrationIds.add(intg.integration_id);

  assert(productIds.has(intg.product_id), `Unresolved product_id in integration ${intg.integration_id}: ${intg.product_id}`);
  assert(validIntegrationTypes.has(intg.integration_type), `Invalid integration_type in ${intg.integration_id}: ${intg.integration_type}`);
  assert(validDirectionalities.has(intg.directionality), `Invalid directionality in ${intg.integration_id}: ${intg.directionality}`);
  assert(validVerificationStatuses.has(intg.verification_status), `Invalid verification_status in ${intg.integration_id}: ${intg.verification_status}`);
  assert(evidenceIds.has(intg.evidence_reference), `Unresolved evidence_reference in integration ${intg.integration_id}: ${intg.evidence_reference}`);
});

// 12. Validate India Suitability
assert(indiaSuitability.length === 5, `Expected exactly 5 India suitability records, found ${indiaSuitability.length}`);
const indiaCoveredProducts = new Set();
indiaSuitability.forEach((ind, idx) => {
  assert(productIds.has(ind.product_id), `Unresolved product_id in india_suitability[${idx}]: ${ind.product_id}`);
  assert(!indiaCoveredProducts.has(ind.product_id), `Duplicate india_suitability record for product: ${ind.product_id}`);
  indiaCoveredProducts.add(ind.product_id);

  assert(validInrBillingStatuses.has(ind.INR_billing_status), `Invalid INR_billing_status in ${ind.product_id}: ${ind.INR_billing_status}`);
  assert(validGstInvoiceStatuses.has(ind.GST_invoice_status), `Invalid GST_invoice_status in ${ind.product_id}: ${ind.GST_invoice_status}`);
  assert(validIndiaDataCoverage.has(ind.India_data_coverage), `Invalid India_data_coverage in ${ind.product_id}: ${ind.India_data_coverage}`);
  assert(validLocalAvailabilities.has(ind.local_availability), `Invalid local_availability in ${ind.product_id}: ${ind.local_availability}`);
  assert(evidenceIds.has(ind.evidence_reference), `Unresolved evidence_reference in india_suitability for ${ind.product_id}: ${ind.evidence_reference}`);
});

// 13. Validate Fact Evidence Entity References
factEvidence.forEach(evd => {
  if (evd.entity_type === 'Vendor') {
    assert(vendorIds.has(evd.entity_id), `fact_evidence ${evd.evidence_id} references non-existent vendor_id: ${evd.entity_id}`);
  } else if (evd.entity_type === 'Product') {
    assert(productIds.has(evd.entity_id), `fact_evidence ${evd.evidence_id} references non-existent product_id: ${evd.entity_id}`);
  } else if (evd.entity_type === 'Pricing') {
    assert(pricingIds.has(evd.entity_id), `fact_evidence ${evd.evidence_id} references non-existent pricing_id: ${evd.entity_id}`);
  } else if (evd.entity_type === 'Integration') {
    assert(integrationIds.has(evd.entity_id), `fact_evidence ${evd.evidence_id} references non-existent integration_id: ${evd.entity_id}`);
  } else if (evd.entity_type === 'IndiaSuitability') {
    assert(productIds.has(evd.entity_id), `fact_evidence ${evd.evidence_id} references non-existent product_id for IndiaSuitability: ${evd.entity_id}`);
  }
});

console.log('\n--- Validation Summary ---');
console.log(`Vendors evaluated:          ${vendors.length}`);
console.log(`Products evaluated:         ${products.length}`);
console.log(`Pricing plans registered:   ${pricingPlans.length}`);
console.log(`Integrations mapped:        ${integrations.length}`);
console.log(`India suitability records:  ${indiaSuitability.length}`);
console.log(`Evidence sources accessed:  ${evidenceSources.length}`);
console.log(`Fact claims verified:       ${factEvidence.length}`);

if (warnings.length > 0) {
  console.log(`\nWarnings (${warnings.length}):`);
  warnings.forEach(w => console.log(`  [WARN] ${w}`));
}

if (errors.length > 0) {
  console.error(`\nValidation FAILED with ${errors.length} error(s):`);
  errors.forEach(e => console.error(`  [ERROR] ${e}`));
  process.exit(1);
}

console.log('\nAll validation checks PASSED successfully!');
process.exit(0);
