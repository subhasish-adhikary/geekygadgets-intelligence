#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Validation script for Phase 1.2.3 Batch 1 Manual Product Profiling and Structured Research Dataset.
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 *
 * Enforces schema compliance, foreign key integrity, dynamic Source Register alignment,
 * canonical taxonomies, evidence-backed claims, zero-PII, Draft / Internal-only status,
 * full 8-dimension India suitability, nested legal entity validation, and deterministic claim-to-field matching.
 */

const fs = require('fs');
const path = require('path');

const defaultBaseDir = path.join(__dirname, '..');
const defaultResearchDir = path.join(defaultBaseDir, 'data', 'research', 'batch-1');
const defaultSourceRegisterPath = path.join(defaultBaseDir, 'docs', 'SOURCE_REGISTER.md');

function validateDataset(researchDir = defaultResearchDir, sourceRegisterPath = defaultSourceRegisterPath) {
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
      assert(!emailRegex.test(obj), `PII violation: Possible email address found in ${pathLabel}: "${obj.substring(0, 80)}"`);
      assert(!phoneRegex.test(obj), `PII violation: Possible phone number found in ${pathLabel}: "${obj.substring(0, 80)}"`);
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
      `Brevo is strictly excluded from Batch 1 profiling. Found reference in ${filename}.`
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
    // Format: | # | Source Hostname | Owner | Category | Manual Research | ... | Final Source Decision |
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

      // Check 9: Changing source category to one that differs from the Source Register
      assert(
        src.source_category === regData.expectedCategory,
        `Source ${src.source_id} category '${src.source_category}' does not match registered category '${regData.expectedCategory}' for hostname '${src.hostname}'`
      );
    }

    assert(validSourceCategories.has(src.source_category), `Invalid source_category in ${src.source_id}: ${src.source_category}`);
    assert(validSourcePermissionStatuses.has(src.source_permission_status), `Invalid source_permission_status in ${src.source_id}: ${src.source_permission_status}`);
    assert(src.source_permission_status === 'approved_manual_only', `Batch 1 sources must be 'approved_manual_only', got '${src.source_permission_status}' in ${src.source_id}`);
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
  factEvidence.forEach((evd, idx) => {
    assert(evd.evidence_id && !evidenceIds.has(evd.evidence_id), `Duplicate or missing evidence_id in fact_evidence[${idx}]: ${evd.evidence_id}`);
    evidenceIds.add(evd.evidence_id);
    factEvidenceMap.set(evd.evidence_id, evd);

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
    assert(
      isValidCalendarDate(evd.verified_at),
      `Invalid or impossible calendar date in verified_at for ${evd.evidence_id}: ${evd.verified_at}`
    );
  });

  // 10. Validate Vendors
  assert(vendors.length === 5, `Expected exactly 5 vendors, found ${vendors.length}`);
  vendors.forEach((ven, idx) => {
    assert(ven.vendor_id && !vendorIds.has(ven.vendor_id), `Duplicate or missing vendor_id in vendors[${idx}]: ${ven.vendor_id}`);
    vendorIds.add(ven.vendor_id);

    assert(ven.vendor_name && ven.vendor_name.length > 0, `Missing vendor_name in ${ven.vendor_id}`);
    assert(/^https?:\/\/.+/.test(ven.official_website), `Invalid official_website in ${ven.vendor_id}: ${ven.official_website}`);
    assert(ven.headquarters_country, `Missing headquarters_country in ${ven.vendor_id}`);
    assert(validCompanyTypes.has(ven.company_type), `Invalid company_type in ${ven.vendor_id}: ${ven.company_type}`);
    assert(validVendorStatuses.has(ven.vendor_status), `Invalid vendor_status in ${ven.vendor_id}: ${ven.vendor_status}`);

    // Check 7: Nested legal entities evidence validation
    assert(Array.isArray(ven.associated_legal_entities) && ven.associated_legal_entities.length > 0, `Missing associated_legal_entities in vendor ${ven.vendor_id}`);
    ven.associated_legal_entities.forEach((entity, eIdx) => {
      assert(entity.entity_name, `Missing entity_name in associated_legal_entities[${eIdx}] of ${ven.vendor_id}`);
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
          srcHost.includes(venWebHost) || venWebHost.includes(srcHost) || src.hostname.includes('freshsales.io') || src.hostname.includes('pabbly.com'),
          `Vendor ${ven.vendor_id} source hostname '${src.hostname}' does not match vendor website '${ven.official_website}'`
        );
      }
    }
  });

  // 11. Validate Products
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

    // Check 6: Changing target customer segments without updating product evidence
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
      // Also verify evidence doesn't assert extra segments not in the structured array
      const expectedSegmentsStr = prod.target_customer_segments.join(', ');
      assert(
        segmentEvd.claim_value.includes(expectedSegmentsStr),
        `Product ${prod.product_id} target_customer_segments evidence claim mismatch: expected "${expectedSegmentsStr}"`
      );
    }
  });

  for (const slug of expectedProductSlugs) {
    assert(foundSlugs.has(slug), `Missing expected Batch 1 product slug: ${slug}`);
  }

  // 12. Validate Pricing Plans
  assert(pricingPlans.length >= 15, `Expected comprehensive pricing plans, found ${pricingPlans.length}`);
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

    // Check 8: Replacing a pricing source with an unregistered hostname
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

    // Check 10: Adding duplicate Pricing evidence records for an existing pricing plan
    const matchingEvidences = pricingEvidenceByPlanId.get(plan.pricing_id) || [];
    assert(
      matchingEvidences.length > 0,
      `Pricing plan ${plan.pricing_id} (${plan.plan_name}) lacks corresponding Pricing evidence record in fact_evidence.json`
    );
    assert(
      matchingEvidences.length <= 1,
      `Duplicate Pricing evidence records (${matchingEvidences.length}) found for pricing plan ${plan.pricing_id}`
    );

    // Check 4: minimum_seats must be null unless an explicit documented minimum integer is present
    if (plan.minimum_seats !== null) {
      assert(
        Number.isInteger(plan.minimum_seats) && plan.minimum_seats >= 1,
        `minimum_seats in ${plan.pricing_id} must be an integer >= 1 or null (actual: ${plan.minimum_seats})`
      );
    }

    if (plan.tax_treatment !== 'Unknown') {
      const taxEvd = factEvidence.find(
        e => e.entity_id === plan.pricing_id && (e.claim_type === 'regional_billing' || e.claim_value.toLowerCase().includes('tax') || e.claim_value.toLowerCase().includes('gst'))
      );
      assert(
        taxEvd !== undefined,
        `tax_treatment in ${plan.pricing_id} is '${plan.tax_treatment}' but lacks explicit supporting tax evidence`
      );
      if (plan.tax_treatment === 'GST Documented / Added at Checkout') {
        assert(
          ['prod_freshsales', 'prod_pabbly_connect'].includes(plan.product_id),
          `Unsupported GST tax treatment on ${plan.pricing_id}`
        );
      }
    }

    // Check 1 & Check 2 & Check 3: Deterministic Price Matching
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
        // Compare structured listed_price with claim_value deterministically across supported currencies
        const currencySym = plan.currency === 'INR' ? '₹' : plan.currency === 'EUR' ? '€' : '$';
        const priceStr = plan.listed_price.toFixed(2);
        const altPriceStr = String(plan.listed_price);
        assert(
          planEvd.claim_value.includes(`${currencySym}${priceStr}`) || planEvd.claim_value.includes(`${currencySym}${altPriceStr}`),
          `Price mismatch: Plan ${plan.pricing_id} listed_price (${currencySym}${plan.listed_price}) is not reflected in evidence claim_value: "${planEvd.claim_value}"`
        );

        // Extract currency price from evidence claim_value to verify exact reverse alignment
        const priceRegex = new RegExp(`\\${currencySym}([0-9]+(?:\\.[0-9]+)?)`);
        const priceMatch = planEvd.claim_value.match(priceRegex);
        if (priceMatch) {
          const evdPrice = parseFloat(priceMatch[1]);
          assert(
            Math.abs(evdPrice - plan.listed_price) < 0.001,
            `Price claim mismatch: Evidence ${planEvd.evidence_id} claims ${currencySym}${evdPrice} but plan ${plan.pricing_id} listed_price is ${currencySym}${plan.listed_price}`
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
  integrations.forEach((intg, idx) => {
    assert(intg.integration_id && !integrationIds.has(intg.integration_id), `Duplicate or missing integration_id in integrations[${idx}]: ${intg.integration_id}`);
    integrationIds.add(intg.integration_id);

    assert(productIds.has(intg.product_id), `Unresolved product_id in integration ${intg.integration_id}: ${intg.product_id}`);
    assert(validIntegrationTypes.has(intg.integration_type), `Invalid integration_type in ${intg.integration_id}: ${intg.integration_type}`);
    assert(validDirectionalities.has(intg.directionality), `Invalid directionality in ${intg.integration_id}: ${intg.directionality}`);
    assert(validVerificationStatuses.has(intg.verification_status), `Invalid verification_status in ${intg.integration_id}: ${intg.verification_status}`);
    assert(
      intg.verification_status === 'Verified' || intg.verification_status === 'Vendor-claimed',
      `Integration ${intg.integration_id} must have verification_status 'Verified' or 'Vendor-claimed', got '${intg.verification_status}'`
    );

    assert(evidenceIds.has(intg.evidence_reference), `Unresolved evidence_reference in integration ${intg.integration_id}: ${intg.evidence_reference}`);
    const intgEvd = factEvidenceMap.get(intg.evidence_reference);
    if (intgEvd) {
      assert(intgEvd.entity_type === 'Integration', `Integration ${intg.integration_id} evidence_reference must have entity_type 'Integration', got '${intgEvd.entity_type}'`);
      assert(intgEvd.entity_id === intg.integration_id, `Integration ${intg.integration_id} evidence_reference entity_id '${intgEvd.entity_id}' does not match integration_id`);

      // Check 5: Changing integration directionality without updating evidence
      assert(
        intgEvd.claim_value.includes(`Directionality: ${intg.directionality}`) || intgEvd.claim_value.includes(intg.directionality),
        `Integration ${intg.integration_id} directionality '${intg.directionality}' is not reflected in evidence claim_value: "${intgEvd.claim_value}"`
      );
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

    // Validate 8 structured field values
    assert(typeof ind.legal_contracting_entity === 'string' && ind.legal_contracting_entity.length > 0, `Missing legal_contracting_entity in ${ind.product_id}`);
    assert(validInrBillingStatuses.has(ind.INR_billing_status), `Invalid INR_billing_status in ${ind.product_id}: ${ind.INR_billing_status}`);
    assert(validGstInvoiceStatuses.has(ind.GST_invoice_status), `Invalid GST_invoice_status in ${ind.product_id}: ${ind.GST_invoice_status}`);
    assert(typeof ind.support_region === 'string' && ind.support_region.length > 0, `Missing support_region in ${ind.product_id}`);
    assert(typeof ind.support_hours === 'string' && ind.support_hours.length > 0, `Missing support_hours in ${ind.product_id}`);
    assert(validIndiaDataCoverage.has(ind.India_data_coverage), `Invalid India_data_coverage in ${ind.product_id}: ${ind.India_data_coverage}`);
    assert(typeof ind.data_residency_options === 'string' && ind.data_residency_options.length > 0, `Missing data_residency_options in ${ind.product_id}`);
    assert(validLocalAvailabilities.has(ind.local_availability), `Invalid local_availability in ${ind.product_id}: ${ind.local_availability}`);

    // Check 4: Reusing duplicate India evidence references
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

    // Verify 8 distinct field-level claim matches (Check 3: support hours and all other dimensions)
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
      }
    });

    assert(evidenceIds.has(ind.evidence_reference), `Unresolved primary evidence_reference in india_suitability for ${ind.product_id}: ${ind.evidence_reference}`);
  });

  // 15. Cross-Entity Evidence Integrity & P1 Hygiene Invariants
  const validProductStatuses = new Set(['Active', 'Discontinued', 'Archived']);
  const validReviewerStatuses = new Set(['Verified against source', 'Partially supported', 'Unsupported', 'Unable to verify']);
  const validEvidenceTypes = new Set(['Verbatim', 'Source-grounded paraphrase']);
  const validIntegrationTriggerModels = new Set(['Event', 'Polling', 'Scheduled', 'Manual', 'Mixed', 'Unknown']);

  products.forEach(prod => {
    assert(
      typeof prod.product_status === 'string' && validProductStatuses.has(prod.product_status),
      `Product ${prod.product_id} has missing or invalid product_status: '${prod.product_status}'`
    );
  });

  integrations.forEach(intg => {
    assert(
      typeof intg.trigger_model === 'string' && validIntegrationTriggerModels.has(intg.trigger_model),
      `Batch 1 integration ${intg.integration_id} must define a valid trigger_model, got '${intg.trigger_model}'`
    );
    if (intg.verification_status === 'Verified') {
      assert(
        intg.trigger_model !== 'Unknown',
        `Batch 1 verified integration ${intg.integration_id} must define a concrete non-Unknown trigger_model, got '${intg.trigger_model}'`
      );
      assert(
        typeof intg.API_documentation_url === 'string' && /^https?:\/\/.+/.test(intg.API_documentation_url),
        `Batch 1 verified integration ${intg.integration_id} must define a canonical API_documentation_url, got '${intg.API_documentation_url}'`
      );
    } else if (intg.API_documentation_url !== null) {
      assert(
        typeof intg.API_documentation_url === 'string' && /^https?:\/\/.+/.test(intg.API_documentation_url),
        `Batch 1 non-verified integration ${intg.integration_id} must define a valid URL or null API_documentation_url, got '${intg.API_documentation_url}'`
      );
    }
  });

  factEvidence.forEach(evd => {
    assert(
      typeof evd.reviewer_status === 'string' && validReviewerStatuses.has(evd.reviewer_status),
      `Evidence ${evd.evidence_id} has missing or invalid reviewer_status: '${evd.reviewer_status}'`
    );
    assert(
      typeof evd.evidence_type === 'string' && validEvidenceTypes.has(evd.evidence_type),
      `Evidence ${evd.evidence_id} has missing or invalid evidence_type: '${evd.evidence_type}'`
    );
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
  console.log('--- Validating Phase 1.2.3 Batch 1 Research Dataset ---');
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
