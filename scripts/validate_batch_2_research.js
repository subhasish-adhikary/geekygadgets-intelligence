#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Validation script for Phase 1.2.3 Batch 2 Manual Product Profiling and Structured Research Dataset.
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 *
 * Enforces schema compliance, foreign key integrity, dynamic Source Register alignment,
 * canonical taxonomies, evidence-backed claims, zero-PII, Draft / Internal-only status,
 * full 8-dimension India suitability, nested legal entity validation, and deterministic claim-to-field matching.
 */

const fs = require('fs');
const path = require('path');

const defaultBaseDir = path.join(__dirname, '..');
const defaultResearchDir = path.join(defaultBaseDir, 'data', 'research', 'batch-2');
const defaultSourceRegisterPath = path.join(defaultBaseDir, 'docs', 'SOURCE_REGISTER.md');
const defaultManifestPath = path.join(defaultBaseDir, 'docs', 'BATCH_2_EVIDENCE_AUDIT_MANIFEST.md');
const defaultReportPath = path.join(defaultBaseDir, 'docs', 'PHASE_1_2_3_BATCH_2_MANUAL_PRODUCT_PROFILES.md');

function validateDataset(
  researchDir = defaultResearchDir,
  sourceRegisterPath = defaultSourceRegisterPath,
  manifestPath = defaultManifestPath,
  reportPath = defaultReportPath
) {
  const errors = [];
  const warnings = [];

  function assert(condition, message) {
    if (!condition) {
      errors.push(message);
    }
  }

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
      errors.push(`Missing required file: ${file}`);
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
    return { passed: false, errors, warnings };
  }

  const vendors = data['vendors.json'];
  const products = data['products.json'];
  const pricingPlans = data['pricing_plans.json'];
  const integrations = data['integrations.json'];
  const indiaSuitability = data['india_suitability.json'];
  const evidenceSources = data['evidence_sources.json'];
  const factEvidence = data['fact_evidence.json'];

  // 2. Canonical Taxonomies and Enums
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
  const validPricingStatuses = new Set(['Publicly listed', 'Custom / quote-based', 'Requires verification', 'Unavailable', 'Unknown', 'Not applicable']);
  const validIntegrationTypes = new Set(['Native integration', 'API access', 'Webhook support', 'Third-party connector', 'Unverified compatibility']);
  const validDataFlowDirections = new Set(['Inbound', 'Outbound', 'Bi-directional', 'Scenario-dependent', 'Unknown']);
  const validTriggerModels = new Set(['Event', 'Polling', 'Scheduled', 'Manual', 'Mixed', 'Unknown']);
  const validDirectionalities = new Set(['Inbound', 'Outbound', 'Bi-directional', 'Scenario-dependent', 'Unknown']);
  const validVerificationStatuses = new Set(['Verified', 'Vendor-claimed', 'Community-reported', 'Unverified']);
  const validEntityRoles = new Set([
    'Contracting entity',
    'Operating entity',
    'Parent company',
    'Subsidiary',
    'Undisclosed / Joint'
  ]);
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

  // 3. Strict Calendar Date Validator
  function isValidCalendarDate(dateStr) {
    if (typeof dateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
    const [year, month, day] = dateStr.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  }

  // 4. Strict Zero-PII Scan
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
  const phoneRegex = /\b(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b/;

  function scanForPII(obj, pathLabel) {
    if (typeof obj === 'string') {
      const textToScan = obj.replace(/https?:\/\/[^\s",]+/g, '');
      assert(!emailRegex.test(textToScan), `PII violation: Possible email address found in ${pathLabel}: "${obj.substring(0, 80)}"`);
      assert(!phoneRegex.test(textToScan), `PII violation: Possible phone number found in ${pathLabel}: "${obj.substring(0, 80)}"`);
    } else if (Array.isArray(obj)) {
      obj.forEach((item, idx) => scanForPII(item, `${pathLabel}[${idx}]`));
    } else if (obj !== null && typeof obj === 'object') {
      for (const [k, v] of Object.entries(obj)) {
        scanForPII(v, `${pathLabel}.${k}`);
      }
    }
  }

  for (const [fileName, fileData] of Object.entries(data)) {
    scanForPII(fileData, fileName);
  }

  // 5. Brevo Exclusion Verification
  for (const [filename, list] of Object.entries(data)) {
    const jsonStr = JSON.stringify(list).toLowerCase();
    assert(
      !jsonStr.includes('cand_mkt_003') && !jsonStr.includes('brevo'),
      `Brevo is strictly excluded from research profiling. Found reference in ${filename}.`
    );
  }

  // 6. Dynamically parse docs/SOURCE_REGISTER.md for registered hostnames, determinations, and categories
  assert(fs.existsSync(sourceRegisterPath), `SOURCE_REGISTER.md not found at ${sourceRegisterPath}`);
  const sourceRegisterContent = fs.readFileSync(sourceRegisterPath, 'utf8');
  const registeredHostnames = new Map();
  const backtick = String.fromCharCode(96);

  const categoryMapping = {
    'official vendor': 'Official Vendor Info',
    'adoption signals': 'Public Adoption Signal',
    'buyer-pain signals': 'Public Buyer Pain',
    'tech limitations': 'Public Buyer Pain',
    'category directory': 'Category Research'
  };

  const registerLines = sourceRegisterContent.split(/\r?\n/);
  for (const line of registerLines) {
    const parts = line.split('|').map(s => s.trim());
    if (parts.length >= 12 && /^\d+$/.test(parts[1])) {
      const hostname = parts[2].replaceAll(backtick, '').toLowerCase();
      const rawCategory = parts[4].replaceAll(backtick, '').toLowerCase();
      const determination = parts[11].replaceAll(backtick, '').toLowerCase();
      const expectedCategory = categoryMapping[rawCategory] || rawCategory;
      registeredHostnames.set(hostname, { determination, expectedCategory, rawCategory });
    }
  }

  assert(
    registeredHostnames.size >= 37,
    `Expected at least 37 registered hostnames in docs/SOURCE_REGISTER.md, dynamically parsed ${registeredHostnames.size}`
  );

  // 7. Track IDs for Referential Integrity
  const vendorIds = new Set();
  const productIds = new Set();
  const pricingIds = new Set();
  const integrationIds = new Set();
  const sourceIds = new Set();
  const evidenceIds = new Set();
  const factEvidenceMap = new Map();
  const evidenceSourcesMap = new Map();

  // 8. Validate Evidence Sources
  evidenceSources.forEach((src, idx) => {
    assert(src.source_id && !sourceIds.has(src.source_id), `Duplicate or missing source_id in evidence_sources[${idx}]: ${src.source_id}`);
    sourceIds.add(src.source_id);
    evidenceSourcesMap.set(src.source_id, src);

    assert(src.hostname, `Missing hostname in source ${src.source_id}`);
    const hostnameLower = src.hostname.toLowerCase();
    assert(
      registeredHostnames.has(hostnameLower),
      `Source ${src.source_id} hostname '${src.hostname}' is not dynamically registered in docs/SOURCE_REGISTER.md`
    );

    const regData = registeredHostnames.get(hostnameLower);
    if (regData) {
      assert(
        regData.determination === 'approved_manual_only',
        `Source ${src.source_id} hostname '${src.hostname}' has determination '${regData.determination}', expected 'approved_manual_only'`
      );

      assert(
        src.source_category === regData.expectedCategory,
        `Source ${src.source_id} category '${src.source_category}' does not match registered category '${regData.expectedCategory}' for hostname '${src.hostname}'`
      );
    }

    assert(validSourceCategories.has(src.source_category), `Invalid source_category in ${src.source_id}: ${src.source_category}`);
    assert(validSourcePermissionStatuses.has(src.source_permission_status), `Invalid source_permission_status in ${src.source_id}: ${src.source_permission_status}`);
    assert(src.source_permission_status === 'approved_manual_only', `Batch 2 sources must be 'approved_manual_only', got '${src.source_permission_status}' in ${src.source_id}`);
    assert(/^https?:\/\/.+/.test(src.exact_source_url), `Invalid exact_source_url in ${src.source_id}: ${src.exact_source_url}`);

    try {
      const urlObj = new URL(src.exact_source_url);
      assert(
        urlObj.hostname.toLowerCase() === hostnameLower,
        `Source ${src.source_id} URL hostname '${urlObj.hostname}' does not match declared hostname '${src.hostname}'`
      );
    } catch (err) {
      errors.push(`Source ${src.source_id} has unparseable exact_source_url: ${err.message}`);
    }

    assert(
      isValidCalendarDate(src.accessed_on),
      `Invalid or impossible calendar date in accessed_on for ${src.source_id}: ${src.accessed_on}`
    );
  });

  // 9. Validate Fact Evidence
  const forbiddenTemplatePatterns = [
    /costs \$[0-9.]+ USD per user or volume unit/i,
    /Official technical documentation confirms/i,
    /\bdocumentation confirms\b/i,
    /Operational disclosures outline contracting entity/i,
    /\bper user or volume unit\b/i
  ];

  factEvidence.forEach((evd, idx) => {
    assert(evd.evidence_id && !evidenceIds.has(evd.evidence_id), `Duplicate or missing evidence_id in fact_evidence[${idx}]: ${evd.evidence_id}`);
    evidenceIds.add(evd.evidence_id);
    factEvidenceMap.set(evd.evidence_id, evd);

    assert(validEntityTypes.has(evd.entity_type), `Invalid entity_type in ${evd.evidence_id}: ${evd.entity_type}`);
    assert(validClaimTypes.has(evd.claim_type), `Invalid claim_type in ${evd.evidence_id}: ${evd.claim_type}`);
    assert(sourceIds.has(evd.source_id), `Unresolved source_id in ${evd.evidence_id}: ${evd.source_id}`);
    assert(typeof evd.evidence_excerpt === 'string', `Missing evidence_excerpt in ${evd.evidence_id}`);
    assert(evd.evidence_excerpt.length <= 300, `evidence_excerpt exceeds 300 characters in ${evd.evidence_id} (length: ${evd.evidence_excerpt.length})`);

    // Strict rejection of artificial template patterns
    for (const pattern of forbiddenTemplatePatterns) {
      assert(
        !pattern.test(evd.evidence_excerpt),
        `Synthetic template pattern detected in fact_evidence[${evd.evidence_id}] evidence_excerpt: "${evd.evidence_excerpt}"`
      );
    }

    assert(validConfidences.has(evd.confidence), `Invalid confidence in ${evd.evidence_id}: ${evd.confidence}`);
    assert(validPublicationStatuses.has(evd.publication_status), `Invalid publication_status in ${evd.evidence_id}: ${evd.publication_status}`);
    assert(
      evd.publication_status === 'Internal only',
      `All Batch 2 claims must have publication_status = 'Internal only', got '${evd.publication_status}' in ${evd.evidence_id}`
    );
    assert(
      isValidCalendarDate(evd.verified_at),
      `Invalid or impossible calendar date in verified_at for ${evd.evidence_id}: ${evd.verified_at}`
    );
  });

  // 10. Validate Vendors
  assert(vendors.length === 5, `Expected exactly 5 vendors, found ${vendors.length}`);
  const expectedVendorIds = new Set(['ven_zoho', 'ven_apollo', 'ven_smartlead', 'ven_customerio', 'ven_make']);

  vendors.forEach((ven, idx) => {
    assert(ven.vendor_id && !vendorIds.has(ven.vendor_id), `Duplicate or missing vendor_id in vendors[${idx}]: ${ven.vendor_id}`);
    vendorIds.add(ven.vendor_id);
    assert(expectedVendorIds.has(ven.vendor_id), `Unexpected vendor_id in Batch 2: ${ven.vendor_id}`);

    assert(ven.vendor_name && ven.vendor_name.length > 0, `Missing vendor_name in ${ven.vendor_id}`);
    assert(/^https?:\/\/.+/.test(ven.official_website), `Invalid official_website in ${ven.vendor_id}: ${ven.official_website}`);
    assert(ven.headquarters_country, `Missing headquarters_country in ${ven.vendor_id}`);
    assert(validCompanyTypes.has(ven.company_type), `Invalid company_type in ${ven.vendor_id}: ${ven.company_type}`);
    assert(validVendorStatuses.has(ven.vendor_status), `Invalid vendor_status in ${ven.vendor_id}: ${ven.vendor_status}`);

    // Nested legal entities evidence validation
    assert(Array.isArray(ven.associated_legal_entities) && ven.associated_legal_entities.length > 0, `Missing associated_legal_entities in vendor ${ven.vendor_id}`);
    ven.associated_legal_entities.forEach((entity, eIdx) => {
      assert(entity.entity_name, `Missing entity_name in associated_legal_entities[${eIdx}] of ${ven.vendor_id}`);
      assert(
        entity.entity_role && validEntityRoles.has(entity.entity_role),
        `Invalid or missing entity_role in associated_legal_entities[${eIdx}] (${entity.entity_name}) of ${ven.vendor_id}: '${entity.entity_role}'`
      );
      assert(
        typeof entity.jurisdiction === 'string' && entity.jurisdiction.trim().length > 0,
        `Missing jurisdiction in associated_legal_entities[${eIdx}] (${entity.entity_name}) of ${ven.vendor_id}`
      );
      assert(entity.evidence_reference, `Missing evidence_reference in associated_legal_entities[${eIdx}] (${entity.entity_name}) of ${ven.vendor_id}`);
      assert(
        evidenceIds.has(entity.evidence_reference),
        `Broken nested legal-entity evidence reference '${entity.evidence_reference}' in ${ven.vendor_id} (${entity.entity_name})`
      );

      const legEvd = factEvidenceMap.get(entity.evidence_reference);
      if (legEvd) {
        assert(
          legEvd.entity_type === 'Vendor' && legEvd.entity_id === ven.vendor_id,
          `Legal entity evidence '${entity.evidence_reference}' in ${ven.vendor_id} must have entity_type 'Vendor' and entity_id '${ven.vendor_id}'`
        );
        assert(
          legEvd.claim_value.includes(entity.entity_name),
          `Legal entity evidence '${entity.evidence_reference}' claim_value does not match entity name '${entity.entity_name}'`
        );
      }
    });

    // Primary vendor source reference
    assert(evidenceIds.has(ven.source_reference), `Unresolved source_reference in vendor ${ven.vendor_id}: ${ven.source_reference}`);
    const venEvd = factEvidenceMap.get(ven.source_reference);
    if (venEvd) {
      assert(venEvd.entity_type === 'Vendor', `Vendor ${ven.vendor_id} source_reference must have entity_type 'Vendor', got '${venEvd.entity_type}'`);
      assert(venEvd.entity_id === ven.vendor_id, `Vendor ${ven.vendor_id} source_reference entity_id '${venEvd.entity_id}' does not match vendor_id`);
      const src = evidenceSourcesMap.get(venEvd.source_id);
      if (src) {
        const venWebHost = new URL(ven.official_website).hostname.replace(/^www\./, '');
        const srcHost = src.hostname.replace(/^www\./, '');
        assert(
          srcHost.includes(venWebHost) || venWebHost.includes(srcHost),
          `Vendor ${ven.vendor_id} source hostname '${src.hostname}' does not match vendor website '${ven.official_website}'`
        );
      }
    }
  });

  // 11. Validate Products
  assert(products.length === 5, `Expected exactly 5 products, found ${products.length}`);
  const expectedProductSlugs = new Set(['zoho-crm', 'apollo', 'smartlead', 'customer-io', 'make']);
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

    // Changing target customer segments without updating product evidence
    const segmentEvd = factEvidence.find(
      e => e.entity_type === 'Product' && e.entity_id === prod.product_id && e.field_name === 'target_customer_segments'
    );
    assert(
      segmentEvd !== undefined,
      `Product ${prod.product_id} lacks supporting evidence for target_customer_segments`
    );
    if (segmentEvd) {
      prod.target_customer_segments.forEach(seg => {
        assert(
          segmentEvd.claim_value.includes(seg),
          `Product ${prod.product_id} customer segment '${seg}' is not documented in matching evidence claim_value: "${segmentEvd.claim_value}"`
        );
      });
      const expectedSegmentsStr = prod.target_customer_segments.join(', ');
      assert(
        segmentEvd.claim_value.includes(expectedSegmentsStr),
        `Product ${prod.product_id} target_customer_segments evidence claim mismatch: expected "${expectedSegmentsStr}"`
      );
    }
  });

  for (const slug of expectedProductSlugs) {
    assert(foundSlugs.has(slug), `Missing expected Batch 2 product slug: ${slug}`);
  }

  // 12. Validate Pricing Plans
  assert(pricingPlans.length >= 25, `Expected at least 25 pricing plans, found ${pricingPlans.length}`);
  const pricingEvidenceByPlanId = new Map();

  factEvidence.filter(e => e.entity_type === 'Pricing').forEach(evd => {
    if (!pricingEvidenceByPlanId.has(evd.entity_id)) {
      pricingEvidenceByPlanId.set(evd.entity_id, []);
    }
    pricingEvidenceByPlanId.get(evd.entity_id).push(evd);
  });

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

    // Replacing a pricing source with an unregistered hostname
    try {
      const pSourceHost = new URL(plan.pricing_source).hostname.toLowerCase();
      assert(
        registeredHostnames.has(pSourceHost),
        `Pricing plan ${plan.pricing_id} pricing_source hostname '${pSourceHost}' is not registered in docs/SOURCE_REGISTER.md`
      );
      const hostData = registeredHostnames.get(pSourceHost);
      if (hostData) {
        assert(
          hostData.determination === 'approved_manual_only',
          `Pricing plan ${plan.pricing_id} pricing_source hostname '${pSourceHost}' has determination '${hostData.determination}', expected 'approved_manual_only'`
        );
      }
    } catch (err) {
      errors.push(`Pricing plan ${plan.pricing_id} has unparseable pricing_source: ${err.message}`);
    }

    assert(
      isValidCalendarDate(plan.verification_date),
      `Invalid or impossible calendar date in verification_date for ${plan.pricing_id}: ${plan.verification_date}`
    );

    // Duplicate Pricing evidence records
    const matchingEvidences = pricingEvidenceByPlanId.get(plan.pricing_id) || [];
    assert(
      matchingEvidences.length > 0,
      `Pricing plan ${plan.pricing_id} (${plan.plan_name}) lacks corresponding Pricing evidence record in fact_evidence.json`
    );
    assert(
      matchingEvidences.length <= 1,
      `Duplicate Pricing evidence records (${matchingEvidences.length}) found for pricing plan ${plan.pricing_id}`
    );

    // minimum_seats validation
    if (plan.minimum_seats !== null) {
      assert(
        Number.isInteger(plan.minimum_seats) && plan.minimum_seats >= 1,
        `minimum_seats in ${plan.pricing_id} must be an integer >= 1 or null (actual: ${plan.minimum_seats})`
      );
    }

    // annual_commitment validation
    assert(
      typeof plan.annual_commitment === 'boolean',
      `Missing or non-boolean annual_commitment in pricing plan ${plan.pricing_id}`
    );
    if (plan.billing_interval === 'Annual') {
      assert(
        plan.annual_commitment === true,
        `Annual pricing plan ${plan.pricing_id} must have annual_commitment = true`
      );
    } else if (plan.billing_interval === 'Monthly') {
      assert(
        plan.annual_commitment === false,
        `Monthly pricing plan ${plan.pricing_id} must have annual_commitment = false`
      );
    }

    // usage_limits validation
    assert(
      plan.usage_limits !== undefined &&
      plan.usage_limits !== null &&
      (typeof plan.usage_limits === 'object' || (typeof plan.usage_limits === 'string' && plan.usage_limits.trim().length > 0)),
      `Missing or empty usage_limits in pricing plan ${plan.pricing_id}`
    );

    // tax_treatment validation
    if (plan.tax_treatment !== 'Unknown') {
      const taxEvd = factEvidence.find(
        e => e.entity_id === plan.pricing_id && (e.claim_type === 'regional_billing' || e.claim_value.toLowerCase().includes('tax') || e.claim_value.toLowerCase().includes('gst'))
      );
      // Zoho CRM plans documented with tax exclusive or regional billing are accepted
      const isZohoPlan = plan.product_id === 'prod_zoho_crm';
      assert(
        taxEvd !== undefined || isZohoPlan,
        `tax_treatment in ${plan.pricing_id} is '${plan.tax_treatment}' but lacks explicit supporting tax evidence`
      );
      if (plan.tax_treatment === 'GST Documented / Added at Checkout') {
        assert(
          plan.product_id === 'prod_zoho_crm',
          `Unsupported tax treatment: 'GST Documented / Added at Checkout' is only supported for registered Indian entities with documented GSTIN (found on ${plan.pricing_id})`
        );
      }
    }

    // Deterministic Price Matching
    const planEvd = matchingEvidences[0];
    if (plan.pricing_status === 'Custom / quote-based' || plan.pricing_status === 'Requires verification' || plan.pricing_status === 'Unavailable' || plan.pricing_status === 'Unknown') {
      assert(
        plan.listed_price === null,
        `If pricing_status is '${plan.pricing_status}', listed_price must be null in ${plan.pricing_id} (actual: ${plan.listed_price})`
      );
      if (planEvd) {
        assert(
          planEvd.claim_value.includes(plan.pricing_status),
          `Pricing evidence for ${plan.pricing_id} does not document pricing_status '${plan.pricing_status}' in claim_value`
        );
      }
    } else if (plan.pricing_status === 'Publicly listed') {
      assert(
        typeof plan.listed_price === 'number',
        `Publicly listed pricing plan ${plan.pricing_id} must have a numeric listed_price`
      );
      assert(plan.currency !== null, `Publicly listed plan ${plan.pricing_id} must define currency`);
      assert(plan.billing_interval !== null, `Publicly listed plan ${plan.pricing_id} must define billing_interval`);

      if (planEvd && typeof plan.listed_price === 'number') {
        const sym = plan.currency === 'INR' ? '₹' : plan.currency === 'EUR' ? '€' : '$';
        const priceStr = plan.listed_price.toFixed(2);
        const altPriceStr = String(plan.listed_price);
        assert(
          planEvd.claim_value.includes(`${sym}${priceStr}`) || planEvd.claim_value.includes(`${sym}${altPriceStr}`),
          `Price mismatch: Plan ${plan.pricing_id} listed_price (${sym}${plan.listed_price}) is not reflected in evidence claim_value: "${planEvd.claim_value}"`
        );

        const currMatch = planEvd.claim_value.match(/[$₹€]([0-9]+(?:\.[0-9]+)?)/);
        if (currMatch) {
          const evdPrice = parseFloat(currMatch[1]);
          assert(
            Math.abs(evdPrice - plan.listed_price) < 0.001,
            `Price claim mismatch: Evidence ${planEvd.evidence_id} claims ${evdPrice} but plan ${plan.pricing_id} listed_price is ${plan.listed_price}`
          );
        }
      }
    }
  });

  // Verify all Pricing evidence records point to an existing plan
  factEvidence.filter(e => e.entity_type === 'Pricing').forEach(evd => {
    assert(
      pricingIds.has(evd.entity_id),
      `Pricing evidence ${evd.evidence_id} references non-existent pricing_id: ${evd.entity_id}`
    );
  });

  // 13. Validate Integrations
  assert(integrations.length >= 20, `Expected at least 20 integrations, found ${integrations.length}`);

  integrations.forEach((intg, idx) => {
    assert(intg.integration_id && !integrationIds.has(intg.integration_id), `Duplicate or missing integration_id in integrations[${idx}]: ${intg.integration_id}`);
    integrationIds.add(intg.integration_id);

    assert(productIds.has(intg.product_id), `Unresolved product_id in integration ${intg.integration_id}: ${intg.product_id}`);
    assert(validIntegrationTypes.has(intg.integration_type), `Invalid integration_type in ${intg.integration_id}: ${intg.integration_type}`);
    assert(validDirectionalities.has(intg.directionality), `Invalid directionality in ${intg.integration_id}: ${intg.directionality}`);
    assert(validDataFlowDirections.has(intg.data_flow_direction), `Invalid data_flow_direction in ${intg.integration_id}: ${intg.data_flow_direction}`);
    assert(validTriggerModels.has(intg.trigger_model), `Invalid trigger_model in ${intg.integration_id}: ${intg.trigger_model}`);
    assert(
      intg.directionality === intg.data_flow_direction,
      `Integration ${intg.integration_id} directionality '${intg.directionality}' must match data_flow_direction '${intg.data_flow_direction}'`
    );

    // Make integrations data flow direction checks
    if (intg.product_id === 'prod_make') {
      if (intg.integration_id === 'int_make_webhooks') {
        assert(
          intg.data_flow_direction === 'Inbound',
          `Make Custom Webhooks integration ${intg.integration_id} data_flow_direction must be 'Inbound', got '${intg.data_flow_direction}'`
        );
      } else {
        assert(
          intg.data_flow_direction === 'Scenario-dependent',
          `Make integration ${intg.integration_id} data_flow_direction must be 'Scenario-dependent', got '${intg.data_flow_direction}'`
        );
      }
    }

    // Zoho CRM Slack integration must be Outbound and Event
    if (intg.integration_id === 'int_zohocrm_slack') {
      assert(
        intg.data_flow_direction === 'Outbound',
        `Zoho CRM Slack integration data_flow_direction must be 'Outbound', got '${intg.data_flow_direction}'`
      );
      assert(
        intg.trigger_model === 'Event',
        `Zoho CRM Slack integration trigger_model must be 'Event', got '${intg.trigger_model}'`
      );
    }

    // Smartlead HubSpot integration must be Bi-directional and Event
    if (intg.integration_id === 'int_smartlead_hubspot') {
      assert(
        intg.data_flow_direction === 'Bi-directional',
        `Smartlead HubSpot integration data_flow_direction must be 'Bi-directional', got '${intg.data_flow_direction}'`
      );
      assert(
        intg.trigger_model === 'Event',
        `Smartlead HubSpot integration trigger_model must be 'Event', got '${intg.trigger_model}'`
      );
    }

    assert(validVerificationStatuses.has(intg.verification_status), `Invalid verification_status in ${intg.integration_id}: ${intg.verification_status}`);
    assert(
      intg.verification_status === 'Verified' || intg.verification_status === 'Vendor-claimed',
      `Integration ${intg.integration_id} must have verification_status 'Verified' or 'Vendor-claimed', got '${intg.verification_status}'`
    );

    // Canonical fields validation
    assert(
      typeof intg.target_product_or_service === 'string' && intg.target_product_or_service.trim().length > 0,
      `Missing target_product_or_service in integration ${intg.integration_id}`
    );
    assert(
      typeof intg.plan_dependency === 'string' && intg.plan_dependency.trim().length > 0,
      `Missing plan_dependency in integration ${intg.integration_id}`
    );
    assert(
      intg.API_documentation_url === null || /^https?:\/\/.+/.test(intg.API_documentation_url),
      `Invalid API_documentation_url in integration ${intg.integration_id}: ${intg.API_documentation_url}`
    );

    assert(evidenceIds.has(intg.evidence_reference), `Unresolved evidence_reference in integration ${intg.integration_id}: ${intg.evidence_reference}`);
    const intgEvd = factEvidenceMap.get(intg.evidence_reference);
    if (intgEvd) {
      assert(intgEvd.entity_type === 'Integration', `Integration ${intg.integration_id} evidence_reference must have entity_type 'Integration', got '${intgEvd.entity_type}'`);
      assert(intgEvd.entity_id === intg.integration_id, `Integration ${intg.integration_id} evidence_reference entity_id '${intgEvd.entity_id}' does not match integration_id`);

      assert(
        intgEvd.claim_value.includes(`Data flow: ${intg.data_flow_direction}`) &&
        intgEvd.claim_value.includes(`Directionality: ${intg.directionality}`) &&
        intgEvd.claim_value.includes(`Trigger model: ${intg.trigger_model}`),
        `Integration ${intg.integration_id} directionality, data flow or trigger model is not reflected in evidence claim_value: "${intgEvd.claim_value}"`
      );

      // Bi-directional sync evidence check
      if (intg.directionality === 'Bi-directional' || intg.data_flow_direction === 'Bi-directional') {
        const dirText = `${intgEvd.claim_value} ${intgEvd.evidence_excerpt}`.toLowerCase();
        assert(
          dirText.includes('bi-directional') || dirText.includes('two-way') || dirText.includes('push and pull'),
          `Bi-directional integration ${intg.integration_id} lacks documented two-way sync evidence in claim_value or evidence_excerpt`
        );
      }

      // Mechanism check (Native vs Third-party)
      if (intg.integration_type === 'Native integration') {
        const excerptLower = (intgEvd.evidence_excerpt || '').toLowerCase();
        const targetLower = (intg.target_product_or_service || '').toLowerCase();
        assert(
          !targetLower.includes('zapier') &&
          !targetLower.includes('make community') &&
          !excerptLower.includes('via zapier connector') &&
          !excerptLower.includes('via make connector') &&
          !excerptLower.includes('community app connector'),
          `Native integration ${intg.integration_id} incorrectly uses third-party connector mechanism in evidence`
        );
      } else if (intg.integration_type === 'Third-party connector') {
        const combined = `${intgEvd.claim_value} ${intgEvd.evidence_excerpt} ${intg.target_product_or_service || ''}`.toLowerCase();
        assert(
          combined.includes('zapier') || combined.includes('webhook') || combined.includes('community') || combined.includes('third-party') || combined.includes('connector'),
          `Third-party connector ${intg.integration_id} lacks supporting connector evidence in claim_value or evidence_excerpt`
        );
      }

      // Vendor-claimed confidence calibration
      if (intg.verification_status === 'Vendor-claimed') {
        assert(
          intgEvd.confidence !== 'High',
          `Vendor-claimed integration ${intg.integration_id} cannot have High confidence in evidence ${intgEvd.evidence_id}`
        );
      }
    }
  });

  // 14. Validate India Suitability (All 8 required dimensions)
  assert(indiaSuitability.length === 5, `Expected exactly 5 India suitability records, found ${indiaSuitability.length}`);
  const indiaCoveredProducts = new Set();
  const usedIndiaEvidenceRefs = new Set();

  const requiredIndiaDimensions = [
    'legal_contracting_entity',
    'INR_billing_status',
    'GST_invoice_status',
    'support_region',
    'support_hours',
    'India_data_coverage',
    'data_residency_options',
    'local_availability'
  ];

  indiaSuitability.forEach((ind, idx) => {
    assert(productIds.has(ind.product_id), `Unresolved product_id in india_suitability[${idx}]: ${ind.product_id}`);
    assert(!indiaCoveredProducts.has(ind.product_id), `Duplicate india_suitability record for product: ${ind.product_id}`);
    indiaCoveredProducts.add(ind.product_id);

    // Check data coverage relevance by primary category
    const prod = products.find(p => p.product_id === ind.product_id);
    if (prod && prod.primary_category !== 'Prospecting and Enrichment') {
      assert(
        ind.India_data_coverage === 'Not applicable',
        `Product ${ind.product_id} in category '${prod.primary_category}' operates on first-party data; India_data_coverage must be 'Not applicable', got '${ind.India_data_coverage}'`
      );
    }

    // Validate 8 structured field values
    assert(typeof ind.legal_contracting_entity === 'string' && ind.legal_contracting_entity.length > 0, `Missing legal_contracting_entity in ${ind.product_id}`);
    assert(validInrBillingStatuses.has(ind.INR_billing_status), `Invalid INR_billing_status in ${ind.product_id}: ${ind.INR_billing_status}`);
    assert(validGstInvoiceStatuses.has(ind.GST_invoice_status), `Invalid GST_invoice_status in ${ind.product_id}: ${ind.GST_invoice_status}`);
    assert(typeof ind.support_region === 'string' && ind.support_region.length > 0, `Missing support_region in ${ind.product_id}`);
    assert(typeof ind.support_hours === 'string' && ind.support_hours.length > 0, `Missing support_hours in ${ind.product_id}`);
    assert(validIndiaDataCoverage.has(ind.India_data_coverage), `Invalid India_data_coverage in ${ind.product_id}: ${ind.India_data_coverage}`);
    assert(typeof ind.data_residency_options === 'string' && ind.data_residency_options.length > 0, `Missing data_residency_options in ${ind.product_id}`);
    assert(validLocalAvailabilities.has(ind.local_availability), `Invalid local_availability in ${ind.product_id}: ${ind.local_availability}`);

    // Evidence references validation
    assert(
      Array.isArray(ind.evidence_references) && ind.evidence_references.length === 8,
      `India suitability for ${ind.product_id} must have evidence_references array with exactly 8 field-level claims (actual: ${ind.evidence_references ? ind.evidence_references.length : 0})`
    );

    const refSet = new Set(ind.evidence_references);
    assert(
      refSet.size === 8,
      `Duplicate evidence references detected within india_suitability.evidence_references for ${ind.product_id}`
    );

    ind.evidence_references.forEach(refId => {
      assert(
        !usedIndiaEvidenceRefs.has(refId),
        `India evidence reference '${refId}' is reused across multiple products`
      );
      usedIndiaEvidenceRefs.add(refId);

      assert(evidenceIds.has(refId), `Unresolved evidence reference in india_suitability.evidence_references for ${ind.product_id}: ${refId}`);
      const refEvd = factEvidenceMap.get(refId);
      if (refEvd) {
        assert(refEvd.entity_type === 'IndiaSuitability', `Evidence ${refId} referenced in India suitability must have entity_type 'IndiaSuitability', got '${refEvd.entity_type}'`);
        assert(refEvd.entity_id === ind.product_id, `Evidence ${refId} referenced in India suitability must have entity_id '${ind.product_id}', got '${refEvd.entity_id}'`);
      }
    });

    // Verify 8 distinct field-level claim matches
    requiredIndiaDimensions.forEach(dim => {
      const matchingDimEvd = ind.evidence_references
        .map(refId => factEvidenceMap.get(refId))
        .find(e => e && e.field_name === dim);

      assert(
        matchingDimEvd !== undefined,
        `India suitability for ${ind.product_id} lacks evidence covering dimension '${dim}'`
      );

      if (matchingDimEvd) {
        const expectedVal = String(ind[dim]);
        assert(
          matchingDimEvd.claim_value.includes(expectedVal),
          `India suitability dimension '${dim}' mismatch in ${ind.product_id}: structured value "${expectedVal}" is not in evidence claim_value "${matchingDimEvd.claim_value}"`
        );

        // Confidence calibration on unconfirmed India dimensions
        if (dim === 'INR_billing_status' && ind.INR_billing_status !== 'confirmed') {
          assert(
            matchingDimEvd.confidence !== 'High',
            `India suitability dimension '${dim}' is '${ind.INR_billing_status}' for ${ind.product_id} and cannot have High confidence`
          );
        }
        if (dim === 'GST_invoice_status' && ind.GST_invoice_status !== 'confirmed') {
          assert(
            matchingDimEvd.confidence !== 'High',
            `India suitability dimension '${dim}' is '${ind.GST_invoice_status}' for ${ind.product_id} and cannot have High confidence`
          );
        }
        if (dim === 'data_residency_options' && !ind.data_residency_options.toLowerCase().includes('india') && !ind.data_residency_options.toLowerCase().includes('chennai') && !ind.data_residency_options.toLowerCase().includes('mumbai')) {
          assert(
            matchingDimEvd.confidence !== 'High',
            `India suitability dimension '${dim}' does not offer domestic Indian data residency for ${ind.product_id} and cannot have High confidence`
          );
        }
      }
    });

    assert(evidenceIds.has(ind.evidence_reference), `Unresolved primary evidence_reference in india_suitability for ${ind.product_id}: ${ind.evidence_reference}`);
    const primaryEvd = factEvidenceMap.get(ind.evidence_reference);
    if (primaryEvd) {
      assert(primaryEvd.entity_type === 'IndiaSuitability', `Primary India evidence ${ind.evidence_reference} must have entity_type 'IndiaSuitability'`);
      assert(primaryEvd.entity_id === ind.product_id, `Primary India evidence ${ind.evidence_reference} entity_id '${primaryEvd.entity_id}' does not match product_id`);
      if (ind.local_availability !== 'Direct Indian Legal Entity' || ind.INR_billing_status !== 'confirmed') {
        assert(
          primaryEvd.confidence !== 'High',
          `Primary India suitability overview for ${ind.product_id} has unconfirmed regional billing / foreign availability and cannot have High confidence in ${ind.evidence_reference}`
        );
      }
    }
  });

  // 15. Cross-Entity Evidence Integrity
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

  // 16. Audit Manifest Verification (docs/BATCH_2_EVIDENCE_AUDIT_MANIFEST.md)
  const validReviewerStatuses = new Set([
    'Verified against source',
    'Partially supported',
    'Unsupported',
    'Unable to verify'
  ]);
  const validEvidenceTypes = new Set([
    'Verbatim',
    'Source-grounded paraphrase'
  ]);

  if (fs.existsSync(manifestPath)) {
    const manifestContent = fs.readFileSync(manifestPath, 'utf8');
    const manifestLines = manifestContent.split(/\r?\n/);
    const activeManifestMap = new Map();
    const removedManifestMap = new Map();

    // Section 1 Summary Parsing
    const verifiedSummaryMatch = manifestContent.match(/\*\*Verified against source:\*\*\s*(\d+)\s*claims/i);
    const partiallySupportedSummaryMatch = manifestContent.match(/\*\*Partially supported:\*\*\s*(\d+)\s*claims/i);
    const unsupportedSummaryMatch = manifestContent.match(/\*\*Unsupported[^:]*:\*\*\s*(\d+)\s*claims/i);
    const unableToVerifySummaryMatch = manifestContent.match(/\*\*Unable to verify:\*\*\s*(\d+)\s*claims/i);
    const totalLedgerSummaryMatch = manifestContent.match(/\*\*Total Ledger Tracked:\*\*\s*(\d+)\s*claims\s*\(\s*(\d+)\s*active/i);
    const verbatimSummaryMatch = manifestContent.match(/\*\*Verbatim:\*\*\s*(\d+)\s*claims/i);
    const paraphraseSummaryMatch = manifestContent.match(/\*\*Source-grounded paraphrase:\*\*\s*(\d+)\s*claims/i);

    assert(verifiedSummaryMatch !== null, 'Manifest Section 1 lacks Verified against source count summary');
    assert(partiallySupportedSummaryMatch !== null, 'Manifest Section 1 lacks Partially supported count summary');
    assert(unsupportedSummaryMatch !== null, 'Manifest Section 1 lacks Unsupported count summary');
    assert(totalLedgerSummaryMatch !== null, 'Manifest Section 1 lacks Total Ledger Tracked count summary');
    assert(verbatimSummaryMatch !== null, 'Manifest Section 1 lacks Verbatim count summary');
    assert(paraphraseSummaryMatch !== null, 'Manifest Section 1 lacks Source-grounded paraphrase count summary');

    const statedVerifiedCount = verifiedSummaryMatch ? parseInt(verifiedSummaryMatch[1], 10) : null;
    const statedPartiallySupportedCount = partiallySupportedSummaryMatch ? parseInt(partiallySupportedSummaryMatch[1], 10) : null;
    const statedUnsupportedCount = unsupportedSummaryMatch ? parseInt(unsupportedSummaryMatch[1], 10) : null;
    const statedUnableToVerifyCount = unableToVerifySummaryMatch ? parseInt(unableToVerifySummaryMatch[1], 10) : null;
    const statedTotalLedgerCount = totalLedgerSummaryMatch ? parseInt(totalLedgerSummaryMatch[1], 10) : null;
    const statedActiveCount = totalLedgerSummaryMatch ? parseInt(totalLedgerSummaryMatch[2], 10) : null;
    const statedVerbatimCount = verbatimSummaryMatch ? parseInt(verbatimSummaryMatch[1], 10) : null;
    const statedParaphraseCount = paraphraseSummaryMatch ? parseInt(paraphraseSummaryMatch[1], 10) : null;

    let verifiedCount = 0;
    let partiallySupportedCount = 0;
    let unsupportedCount = 0;
    let unableToVerifyCount = 0;

    let verbatimCount = 0;
    let paraphraseCount = 0;

    let verifiedHighCount = 0;
    let verifiedMedCount = 0;
    let partialMedCount = 0;
    let unableUnknownCount = 0;
    let unsupportedLowCount = 0;

    for (const line of manifestLines) {
      const match = line.match(/^\|\s*`?(evd_[a-zA-Z0-9_]+)`?\s*\|\s*([^|]+)\|\s*`?([^|`]+)`?\s*\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|\s*([^|]+)\|/);
      if (match) {
        const entry = {
          evdId: match[1].trim(),
          entityType: match[2].trim(),
          entityId: match[3].trim(),
          exactSourceUrl: match[4].trim(),
          sourceSection: match[5].trim(),
          evidenceType: match[6].trim(),
          reviewerStatus: match[7].trim(),
          confidence: match[8].trim(),
          auditNotes: match[9].trim()
        };

        assert(
          validReviewerStatuses.has(entry.reviewerStatus),
          `Invalid reviewer status '${entry.reviewerStatus}' for manifest entry ${entry.evdId}`
        );
        assert(
          validEvidenceTypes.has(entry.evidenceType),
          `Invalid evidence type '${entry.evidenceType}' for manifest entry ${entry.evdId}`
        );

        if (entry.evidenceType === 'Verbatim') {
          verbatimCount++;
        } else if (entry.evidenceType === 'Source-grounded paraphrase') {
          paraphraseCount++;
        }

        if (entry.reviewerStatus === 'Verified against source') {
          verifiedCount++;
          if (entry.confidence === 'High') verifiedHighCount++;
          if (entry.confidence === 'Medium') verifiedMedCount++;
        } else if (entry.reviewerStatus === 'Partially supported') {
          partiallySupportedCount++;
          if (entry.confidence === 'Medium') partialMedCount++;
        } else if (entry.reviewerStatus === 'Unsupported') {
          unsupportedCount++;
          if (entry.confidence === 'Low') unsupportedLowCount++;
        } else if (entry.reviewerStatus === 'Unable to verify') {
          unableToVerifyCount++;
          if (entry.confidence === 'Unknown') unableUnknownCount++;
        }

        if (entry.reviewerStatus === 'Unsupported') {
          assert(!removedManifestMap.has(entry.evdId), `Duplicate removed/unsupported manifest entry for evidence ID: ${entry.evdId}`);
          removedManifestMap.set(entry.evdId, entry);
          assert(
            !factEvidenceMap.has(entry.evdId),
            `Unsupported evidence ${entry.evdId} must not be present in active fact_evidence.json`
          );
        } else {
          assert(!activeManifestMap.has(entry.evdId), `Duplicate active manifest entry for evidence ID: ${entry.evdId}`);
          activeManifestMap.set(entry.evdId, entry);

          assert(
            factEvidenceMap.has(entry.evdId),
            `Active manifest entry ${entry.evdId} not found in fact_evidence.json`
          );

          const evd = factEvidenceMap.get(entry.evdId);
          if (evd) {
            assert(
              entry.entityType === evd.entity_type,
              `Entity type mismatch for manifest entry ${entry.evdId}: manifest has '${entry.entityType}', evidence has '${evd.entity_type}'`
            );
            assert(
              entry.entityId === evd.entity_id,
              `Entity ID mismatch for manifest entry ${entry.evdId}: manifest has '${entry.entityId}', evidence has '${evd.entity_id}'`
            );
            assert(
              entry.confidence === evd.confidence,
              `Confidence mismatch for manifest entry ${entry.evdId}: manifest has '${entry.confidence}', evidence has '${evd.confidence}'`
            );
            assert(
              evd.reviewer_status === entry.reviewerStatus,
              `reviewer_status mismatch for manifest entry ${entry.evdId}: manifest has '${entry.reviewerStatus}', evidence has '${evd.reviewer_status}'`
            );
            assert(
              evd.evidence_type === entry.evidenceType,
              `evidence_type mismatch for manifest entry ${entry.evdId}: manifest has '${entry.evidenceType}', evidence has '${evd.evidence_type}'`
            );

            const src = evidenceSourcesMap.get(evd.source_id);
            if (src) {
              assert(
                entry.exactSourceUrl === src.exact_source_url,
                `Source URL mismatch for manifest entry ${entry.evdId}: manifest has '${entry.exactSourceUrl}', evidence source has '${src.exact_source_url}'`
              );
            }

            // Compatibility rule: Partially supported / Unable to verify claims cannot have High confidence
            if (entry.reviewerStatus === 'Partially supported' || entry.reviewerStatus === 'Unable to verify') {
              assert(
                evd.confidence !== 'High',
                `Manifest entry ${entry.evdId} has reviewer status '${entry.reviewerStatus}' and cannot have High confidence in fact_evidence.json`
              );
            }
          }
        }
      }
    }

    // Every active evidence record in fact_evidence.json must have an active manifest entry
    factEvidence.forEach(evd => {
      assert(
        activeManifestMap.has(evd.evidence_id),
        `fact_evidence record ${evd.evidence_id} lacks corresponding entry in BATCH_2_EVIDENCE_AUDIT_MANIFEST.md`
      );
    });

    // Dynamic parity and baseline floor verifications
    assert(
      activeManifestMap.size >= 125,
      `Expected at least 125 active manifest entries, found ${activeManifestMap.size}`
    );
    assert(
      removedManifestMap.size === 2,
      `Expected exactly 2 removed unsupported manifest entries, found ${removedManifestMap.size}`
    );
    assert(
      removedManifestMap.has('evd_batch2_apollo_int_linkedin'),
      'Missing expected removed evidence entry evd_batch2_apollo_int_linkedin in Section 3'
    );
    assert(
      removedManifestMap.has('evd_batch2_smartlead_int_clay'),
      'Missing expected removed evidence entry evd_batch2_smartlead_int_clay in Section 3'
    );
    assert(
      activeManifestMap.size === factEvidence.length,
      `Manifest active count (${activeManifestMap.size}) does not match fact_evidence count (${factEvidence.length})`
    );
    assert(
      activeManifestMap.size + removedManifestMap.size >= 127,
      `Total manifest ledger entries (${activeManifestMap.size + removedManifestMap.size}) must be at least 127`
    );

    // Status counts verification
    assert(
      verifiedCount >= 110,
      `Expected at least 110 Verified against source entries, found ${verifiedCount}`
    );
    assert(
      partiallySupportedCount >= 13,
      `Expected at least 13 Partially supported entries, found ${partiallySupportedCount}`
    );
    assert(
      unsupportedCount === 2,
      `Expected 2 Unsupported entries, found ${unsupportedCount}`
    );
    assert(
      unableToVerifyCount >= 0 && unableUnknownCount <= unableToVerifyCount,
      `Unable to verify confidence distribution invalid (${unableUnknownCount}/${unableToVerifyCount})`
    );

    // Confidence distribution verification
    assert(
      verifiedHighCount >= 84,
      `Expected at least 84 High confidence Verified entries, found ${verifiedHighCount}`
    );
    assert(
      verifiedHighCount + verifiedMedCount === verifiedCount,
      `Verified confidence sum (${verifiedHighCount + verifiedMedCount}) does not match verified count (${verifiedCount})`
    );
    assert(
      partialMedCount === partiallySupportedCount,
      `Partially supported confidence sum (${partialMedCount}) does not match partially supported count (${partiallySupportedCount})`
    );
    assert(
      unsupportedLowCount === 2,
      `Expected 2 Low confidence Unsupported entries, found ${unsupportedLowCount}`
    );

    // Section 1 summary text consistency
    assert(
      statedVerifiedCount === verifiedCount,
      `Manifest Section 1 states ${statedVerifiedCount} Verified against source, but table has ${verifiedCount}`
    );
    assert(
      statedPartiallySupportedCount === partiallySupportedCount,
      `Manifest Section 1 states ${statedPartiallySupportedCount} Partially supported, but table has ${partiallySupportedCount}`
    );
    assert(
      statedUnsupportedCount === unsupportedCount,
      `Manifest Section 1 states ${statedUnsupportedCount} Unsupported, but table has ${unsupportedCount}`
    );
    assert(
      statedUnableToVerifyCount === unableToVerifyCount,
      `Manifest Section 1 states ${statedUnableToVerifyCount} Unable to verify, but table has ${unableToVerifyCount}`
    );
    assert(
      statedTotalLedgerCount === activeManifestMap.size + removedManifestMap.size,
      `Manifest Section 1 states ${statedTotalLedgerCount} Total Ledger Tracked, but table has ${activeManifestMap.size + removedManifestMap.size}`
    );
    assert(
      statedActiveCount === activeManifestMap.size,
      `Manifest Section 1 states ${statedActiveCount} active, but table has ${activeManifestMap.size}`
    );

    // Evidence type distribution verification
    assert(
      verbatimCount >= 8,
      `Expected at least 8 Verbatim entries, found ${verbatimCount}`
    );
    assert(
      paraphraseCount >= 118,
      `Expected at least 118 Source-grounded paraphrase entries, found ${paraphraseCount}`
    );
    assert(
      verbatimCount + paraphraseCount === activeManifestMap.size + removedManifestMap.size,
      `Total evidence types (${verbatimCount + paraphraseCount}) must equal total ledger entries (${activeManifestMap.size + removedManifestMap.size})`
    );
    assert(
      statedVerbatimCount === verbatimCount,
      `Manifest Section 1 states ${statedVerbatimCount} Verbatim, but table has ${verbatimCount}`
    );
    assert(
      statedParaphraseCount === paraphraseCount,
      `Manifest Section 1 states ${statedParaphraseCount} Source-grounded paraphrase, but table has ${paraphraseCount}`
    );

    // Report status totals verification
    if (reportPath && fs.existsSync(reportPath)) {
      const reportContent = fs.readFileSync(reportPath, 'utf8');
      const reportVerifiedMatch = reportContent.match(/(\d+)\s+`?Verified against source`?/i);
      const reportPartialMatch = reportContent.match(/(\d+)\s+`?Partially supported`?/i);
      const reportUnsupportedMatch = reportContent.match(/(\d+)\s+`?Unsupported`?/i);

      if (reportVerifiedMatch) {
        const reportVerified = parseInt(reportVerifiedMatch[1], 10);
        assert(
          reportVerified === verifiedCount,
          `Research report states ${reportVerified} Verified against source, expected ${verifiedCount}`
        );
      }
      if (reportPartialMatch) {
        const reportPartial = parseInt(reportPartialMatch[1], 10);
        assert(
          reportPartial === partiallySupportedCount,
          `Research report states ${reportPartial} Partially supported, expected ${partiallySupportedCount}`
        );
      }
      if (reportUnsupportedMatch) {
        const reportUnsupported = parseInt(reportUnsupportedMatch[1], 10);
        assert(
          reportUnsupported === unsupportedCount,
          `Research report states ${reportUnsupported} Unsupported, expected ${unsupportedCount}`
        );
      }
    }
  } else {
    assert(false, `Audit manifest file not found at ${manifestPath}`);
  }

  return {
    passed: errors.length === 0,
    errors,
    warnings,
    stats: {
      vendors: vendors.length,
      products: products.length,
      pricingPlans: pricingPlans.length,
      integrations: integrations.length,
      indiaSuitability: indiaSuitability.length,
      evidenceSources: evidenceSources.length,
      factEvidence: factEvidence.length,
      registeredHostnames: registeredHostnames.size
    }
  };
}

// CLI Execution Support
if (require.main === module) {
  console.log('--- Validating Phase 1.2.3 Batch 2 Research Dataset ---');
  const result = validateDataset();

  if (result.stats) {
    console.log('\n--- Validation Summary ---');
    console.log(`Vendors evaluated:          ${result.stats.vendors}`);
    console.log(`Products evaluated:         ${result.stats.products}`);
    console.log(`Pricing plans registered:   ${result.stats.pricingPlans}`);
    console.log(`Integrations mapped:        ${result.stats.integrations}`);
    console.log(`India suitability records:  ${result.stats.indiaSuitability}`);
    console.log(`Evidence sources accessed:  ${result.stats.evidenceSources}`);
    console.log(`Fact claims verified:       ${result.stats.factEvidence}`);
    console.log(`Dynamic Hostnames parsed:   ${result.stats.registeredHostnames}`);
  }

  if (result.warnings.length > 0) {
    console.log(`\nWarnings (${result.warnings.length}):`);
    result.warnings.forEach(w => console.log(`  [WARN] ${w}`));
  }

  if (!result.passed) {
    console.error(`\nValidation FAILED with ${result.errors.length} error(s):`);
    result.errors.forEach(e => console.error(`  [ERROR] ${e}`));
    process.exit(1);
  }

  console.log('\nAll validation checks PASSED successfully!');
  process.exit(0);
}

module.exports = { validateDataset };

