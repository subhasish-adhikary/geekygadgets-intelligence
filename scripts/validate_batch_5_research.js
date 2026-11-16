#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Validation script for Phase 2 Batch 5 Manual Product Profiling (Workflow Automation & Analytics).
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 *
 * Enforces:
 * 1. Canonical schema compliance & foreign key referential integrity per Data Dictionary v1.5.4.
 * 2. Exactly 7 approved products (Zapier, n8n, Workato, PostHog, Amplitude, Plausible, June.so) & 7 vendors.
 * 3. Strict exclusion of held candidates (LeadSquared, Lusha, Hunter.io, Brevo, Saleshandy, Outreach, WebEngage, Factors.ai)
 *    and conditional candidates pending approval (Lemlist, ActiveCampaign).
 * 4. Dynamic Source Register Section 6 table parsing by column header to enforce:
 *    - Exactly 78 registered hostnames with zero duplicates
 *    - All 13 Batch 5 hostnames registered with:
 *      * Manual Research == Allowed
 *      * Factual Storage == Allowed (rejects Permission required / Prohibited / Unknown)
 *      * Final Determination == approved_manual_only
 *    - All evidence sources cite only the 13 permitted Batch 5 Category A hostnames
 * 5. Full 8-dimension India suitability with nested evidence references and conservative unverified handling.
 * 6. Integration types, directionality, trigger models, and developer doc citations with matching evidence references and URLs.
 * 7. Evidence authenticity, non-synthetic excerpts (<=300 chars), zero PII, canonical enums, and claim-specific source_section.
 * 8. Decoupled reviewer_status and evidence_type evaluation.
 * 9. Cross-reconciliation with BATCH_5_EVIDENCE_AUDIT_MANIFEST.md and research report.
 */

const fs = require('fs');
const path = require('path');

const defaultBaseDir = path.join(__dirname, '..');
const defaultResearchDir = path.join(defaultBaseDir, 'data', 'research', 'batch-5');
const defaultSourceRegisterPath = path.join(defaultBaseDir, 'docs', 'SOURCE_REGISTER.md');
const defaultManifestPath = path.join(defaultBaseDir, 'docs', 'BATCH_5_EVIDENCE_AUDIT_MANIFEST.md');
const defaultReportPath = path.join(defaultBaseDir, 'docs', 'PHASE_2_BATCH_5_MANUAL_PRODUCT_PROFILES.md');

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

  // 2. Strict Cohort Boundaries (Exactly 7 approved products, 7 vendors)
  assert(vendors.length === 7, `Batch 5 must contain exactly 7 vendors, got ${vendors.length}`);
  assert(products.length === 7, `Batch 5 must contain exactly 7 products, got ${products.length}`);
  assert(indiaSuitability.length === 7, `Batch 5 must contain exactly 7 India suitability records, got ${indiaSuitability.length}`);

  const approvedProductIds = new Set([
    'prod_zapier',
    'prod_n8n',
    'prod_workato',
    'prod_posthog',
    'prod_amplitude',
    'prod_plausible',
    'prod_june'
  ]);
  const approvedVendorIds = new Set([
    'ven_zapier',
    'ven_n8n',
    'ven_workato',
    'ven_posthog',
    'ven_amplitude',
    'ven_plausible',
    'ven_june'
  ]);

  const approvedCandidateIds = new Set([
    'cand_wrk_002',
    'cand_wrk_003',
    'cand_wrk_005',
    'cand_ana_001',
    'cand_ana_003',
    'cand_ana_004',
    'cand_ana_005'
  ]);

  for (const v of vendors) {
    assert(approvedVendorIds.has(v.vendor_id), `Unexpected vendor_id in Batch 5: ${v.vendor_id}`);
    assert(approvedCandidateIds.has(v.candidate_id), `Unexpected candidate_id in Batch 5: ${v.candidate_id}`);
  }
  for (const p of products) {
    assert(approvedProductIds.has(p.product_id), `Unexpected product_id in Batch 5: ${p.product_id}`);
  }

  // Strict Exclusion of Held, Gated, and Conditional Candidates
  const excludedKeywords = [
    'cand_crm_004', 'leadsquared', 'ven_leadsquared', 'prod_leadsquared',
    'cand_pro_003', 'lusha', 'ven_lusha', 'prod_lusha',
    'cand_pro_004', 'hunter.io', 'ven_hunter', 'prod_hunter',
    'cand_mkt_003', 'brevo', 'ven_brevo', 'prod_brevo',
    'cand_out_003', 'lemlist', 'ven_lemlist', 'prod_lemlist',
    'cand_out_004', 'saleshandy', 'ven_saleshandy', 'prod_saleshandy',
    'cand_out_005', 'outreach', 'ven_outreach', 'prod_outreach',
    'cand_mkt_002', 'activecampaign', 'ven_activecampaign', 'prod_activecampaign',
    'cand_mkt_004', 'webengage', 'ven_webengage', 'prod_webengage',
    'cand_mkt_005', 'factors.ai', 'factorsai', 'ven_factors', 'prod_factors'
  ];

  for (const filename of requiredFiles) {
    const jsonStr = JSON.stringify(data[filename]).toLowerCase();
    for (const kw of excludedKeywords) {
      assert(
        !jsonStr.includes(kw),
        `Held, gated, or conditional candidate keyword '${kw}' found in ${filename}. Factual storage is barred.`
      );
    }
  }

  // 3. Dynamic Source Register Section 6 Header-based Table Parsing
  assert(fs.existsSync(sourceRegisterPath), `SOURCE_REGISTER.md not found at ${sourceRegisterPath}`);
  const sourceRegisterContent = fs.readFileSync(sourceRegisterPath, 'utf8');

  // Match Section 6 table
  const section6Match = sourceRegisterContent.match(/## 6\.\s+Comprehensive Six-Dimension Source Decision Register[\s\S]*?\n(\|\s*#\s*\|[\s\S]*?)(?=\n+### 6\.1|\n+## 7)/);
  assert(section6Match, 'Could not locate Section 6 table in docs/SOURCE_REGISTER.md');

  const registeredHostnames = new Map();
  const backtick = String.fromCharCode(96);
  let duplicateHostnamesCount = 0;

  if (section6Match) {
    const tableLines = section6Match[1].trim().split(/\r?\n/);
    assert(tableLines.length >= 3, 'Section 6 table does not contain header and rows');

    const headerParts = tableLines[0].split('|').map(s => s.trim().replaceAll(backtick, '').toLowerCase());
    
    // Find column indexes dynamically from headers
    const colHostname = headerParts.findIndex(h => h.includes('hostname'));
    const colCategory = headerParts.findIndex(h => h.includes('category'));
    const colManual = headerParts.findIndex(h => h.includes('manual research'));
    const colPublicApi = headerParts.findIndex(h => h.includes('public api'));
    const colAutoMon = headerParts.findIndex(h => h.includes('auto monitoring'));
    const colAutoExt = headerParts.findIndex(h => h.includes('auto extraction'));
    const colFactStorage = headerParts.findIndex(h => h.includes('fact storage'));
    const colRepub = headerParts.findIndex(h => h.includes('commercial republication'));
    const colDetermination = headerParts.findIndex(h => h.includes('final source decision') || h.includes('determination'));

    assert(colHostname !== -1, "Could not find 'Source Hostname' column header in Section 6 table");
    assert(colManual !== -1, "Could not find 'Manual Research' column header in Section 6 table");
    assert(colFactStorage !== -1, "Could not find 'Fact Storage' column header in Section 6 table");
    assert(colDetermination !== -1, "Could not find 'Final Source Decision' column header in Section 6 table");

    const categoryMapping = {
      'official vendor': 'Official Vendor Info',
      'adoption signals': 'Public Adoption Signal',
      'buyer-pain signals': 'Public Buyer Pain',
      'tech limitations': 'Public Buyer Pain',
      'category directory': 'Category Research'
    };

    for (let i = 2; i < tableLines.length; i++) {
      const parts = tableLines[i].split('|').map(s => s.trim());
      if (parts.length > colDetermination) {
        const rawHost = parts[colHostname].replaceAll(backtick, '').toLowerCase();
        const rawCat = parts[colCategory] ? parts[colCategory].replaceAll(backtick, '').toLowerCase() : '';
        const rawManual = parts[colManual] ? parts[colManual].replaceAll(backtick, '').toLowerCase() : '';
        const rawApi = colPublicApi !== -1 && parts[colPublicApi] ? parts[colPublicApi].replaceAll(backtick, '').toLowerCase() : '';
        const rawAutoMon = colAutoMon !== -1 && parts[colAutoMon] ? parts[colAutoMon].replaceAll(backtick, '').toLowerCase() : '';
        const rawAutoExt = colAutoExt !== -1 && parts[colAutoExt] ? parts[colAutoExt].replaceAll(backtick, '').toLowerCase() : '';
        const rawFact = parts[colFactStorage] ? parts[colFactStorage].replaceAll(backtick, '').toLowerCase() : '';
        const rawRepub = colRepub !== -1 && parts[colRepub] ? parts[colRepub].replaceAll(backtick, '').toLowerCase() : '';
        const rawDet = parts[colDetermination] ? parts[colDetermination].replaceAll(backtick, '').toLowerCase() : '';

        if (rawHost) {
          if (registeredHostnames.has(rawHost)) {
            duplicateHostnamesCount++;
            errors.push(`Duplicate hostname in Source Register Section 6: '${rawHost}'`);
          }
          registeredHostnames.set(rawHost, {
            hostname: rawHost,
            expectedCategory: categoryMapping[rawCat] || rawCat,
            manualResearch: rawManual,
            publicApi: rawApi,
            autoMonitoring: rawAutoMon,
            autoExtraction: rawAutoExt,
            factStorage: rawFact,
            commercialRepublication: rawRepub,
            determination: rawDet
          });
        }
      }
    }
  }

  assert(duplicateHostnamesCount === 0, `Section 6 contains duplicate hostnames (found ${duplicateHostnamesCount})`);
  assert(registeredHostnames.size === 78, `Expected exactly 78 hostnames in Source Register Section 6, parsed ${registeredHostnames.size}`);

  // Permitted 13 Batch 5 Category A Hostnames
  const permittedBatch5Hostnames = new Set([
    'amplitude.com',
    'docs.n8n.io',
    'docs.workato.com',
    'docs.zapier.com',
    'help.june.so',
    'n8n.io',
    'platform.zapier.com',
    'plausible.io',
    'posthog.com',
    'www.amplitude.com',
    'www.june.so',
    'www.workato.com',
    'zapier.com'
  ]);

  for (const host of permittedBatch5Hostnames) {
    assert(registeredHostnames.has(host), `Required Batch 5 hostname '${host}' missing from Source Register Section 6`);
  }

  // 4. Validate Evidence Sources
  const sourceIds = new Set();
  const evidenceSourcesMap = new Map();
  const validAccessMethods = new Set(['manual_browser_review', 'official_public_api', 'licensed_data_feed', 'other_approved_method']);
  const validSourceVerificationStatuses = new Set(['verified_canonical_url', 'unverified']);

  evidenceSources.forEach((src, idx) => {
    assert(src.source_id && !sourceIds.has(src.source_id), `Duplicate or missing source_id in evidence_sources[${idx}]: ${src.source_id}`);
    sourceIds.add(src.source_id);
    evidenceSourcesMap.set(src.source_id, src);

    assert(src.hostname, `Missing hostname in source ${src.source_id}`);
    const hostLower = src.hostname.toLowerCase();
    
    // Check registration in Source Register
    assert(registeredHostnames.has(hostLower), `Source ${src.source_id} hostname '${src.hostname}' is not registered in docs/SOURCE_REGISTER.md`);

    // Strict check: Must be in permitted 13 Batch 5 hostnames
    assert(
      permittedBatch5Hostnames.has(hostLower),
      `Source ${src.source_id} cites hostname '${src.hostname}' which is outside the 13 permitted Batch 5 hostnames`
    );

    const hostData = registeredHostnames.get(hostLower);
    if (hostData) {
      // 1. Determination check
      assert(
        hostData.determination === 'approved_manual_only',
        `Source ${src.source_id} hostname '${src.hostname}' determination is '${hostData.determination}', expected 'approved_manual_only'`
      );

      // 2. Manual Research check
      assert(
        hostData.manualResearch.includes('allowed'),
        `Source ${src.source_id} hostname '${src.hostname}' Manual Research is '${hostData.manualResearch}', expected 'Allowed'`
      );

      // 3. CRITICAL GOVERNANCE ENFORCEMENT: Factual Storage permission check
      assert(
        hostData.factStorage === 'allowed',
        `Source ${src.source_id} hostname '${src.hostname}' has Factual Storage '${hostData.factStorage}', expected 'allowed'`
      );

      // Category check
      assert(
        src.source_category === hostData.expectedCategory,
        `Source ${src.source_id} category '${src.source_category}' does not match registered category '${hostData.expectedCategory}'`
      );
    }

    // 5 Required Metadata Fields per Data Dictionary Section 3.7 Entity 7A
    assert(validAccessMethods.has(src.access_method), `Source ${src.source_id} has invalid access_method: ${src.access_method}`);
    assert(typeof src.metadata_verification_method === 'string' && src.metadata_verification_method.length > 0, `Source ${src.source_id} missing metadata_verification_method`);
    assert(typeof src.research_use_permission === 'string' && src.research_use_permission.length > 0, `Source ${src.source_id} missing research_use_permission`);
    assert(typeof src.reuse_restriction === 'string' && src.reuse_restriction.length > 0, `Source ${src.source_id} missing reuse_restriction`);
    assert(validSourceVerificationStatuses.has(src.source_verification_status), `Source ${src.source_id} has invalid source_verification_status: ${src.source_verification_status}`);

    assert(src.source_permission_status === 'approved_manual_only', `Source ${src.source_id} permission status must be 'approved_manual_only'`);
    assert(/^https?:\/\/.+/.test(src.exact_source_url), `Invalid exact_source_url in ${src.source_id}: ${src.exact_source_url}`);
    
    // Check that exact_source_url hostname matches declared hostname
    try {
      const u = new URL(src.exact_source_url);
      assert(u.hostname.toLowerCase() === hostLower, `Source ${src.source_id} URL hostname '${u.hostname}' does not match declared hostname '${src.hostname}'`);
    } catch (err) {
      errors.push(`Source ${src.source_id} has malformed URL: ${err.message}`);
    }

    assert(/^\d{4}-\d{2}-\d{2}$/.test(src.accessed_on), `Invalid accessed_on date format in ${src.source_id}: ${src.accessed_on}`);
  });

  // 5. Validate Vendors
  const vendorIds = new Set();
  vendors.forEach(v => {
    assert(v.vendor_id && !vendorIds.has(v.vendor_id), `Duplicate or missing vendor_id: ${v.vendor_id}`);
    vendorIds.add(v.vendor_id);
    assert(v.vendor_name, `Vendor ${v.vendor_id} missing vendor_name`);
    assert(Array.isArray(v.associated_legal_entities) && v.associated_legal_entities.length > 0, `Vendor ${v.vendor_id} must have associated_legal_entities`);
    
    // Check legal entities
    for (const ent of v.associated_legal_entities) {
      assert(ent.entity_name, `Missing entity_name in ${v.vendor_id}`);
      assert(ent.jurisdiction, `Missing jurisdiction in ${v.vendor_id}`);
      assert(ent.entity_role, `Missing entity_role in ${v.vendor_id}`);
      assert(ent.evidence_reference, `Missing evidence_reference in legal entity for ${v.vendor_id}`);
    }

    // June vendor entity reconciliation: June Inc. must be named, and Delaware incorporation must not be asserted without support
    if (v.vendor_id === 'ven_june') {
      assert(v.vendor_name === 'June Inc.', `June vendor_name must be 'June Inc.', got '${v.vendor_name}'`);
      for (const ent of v.associated_legal_entities) {
        assert(ent.entity_name === 'June Inc.', `June legal entity_name must be 'June Inc.', got '${ent.entity_name}'`);
        assert(
          !ent.jurisdiction.toLowerCase().includes('delaware') || ent.jurisdiction.toLowerCase().includes('not established') || ent.jurisdiction.toLowerCase().includes('unverified'),
          `June legal entity improperly asserted Delaware incorporation without source evidence`
        );
      }
    }
  });

  // 6. Validate Products
  const productIds = new Set();
  const canonicalCategories = new Set([
    'CRM and Revenue Operations',
    'Prospecting and Enrichment',
    'Sales Engagement and Outbound',
    'Marketing Automation and ABM',
    'Workflow Automation',
    'Analytics and Attribution'
  ]);

  products.forEach(p => {
    assert(p.product_id && !productIds.has(p.product_id), `Duplicate or missing product_id: ${p.product_id}`);
    productIds.add(p.product_id);
    assert(vendorIds.has(p.vendor_id), `Product ${p.product_id} references non-existent vendor_id: ${p.vendor_id}`);
    assert(canonicalCategories.has(p.primary_category), `Invalid primary_category in ${p.product_id}: ${p.primary_category}`);
    assert(Array.isArray(p.primary_use_cases) && p.primary_use_cases.length >= 3, `Product ${p.product_id} must have at least 3 primary use cases`);
    assert(Array.isArray(p.target_customer_segments) && p.target_customer_segments.length >= 2, `Product ${p.product_id} must have at least 2 customer segments`);
    if (reportPath && fs.existsSync(reportPath)) {
      const reportContent = fs.readFileSync(reportPath, 'utf8');
      assert(reportContent.includes(p.product_id), `Research report missing product ID ${p.product_id}`);
    }
  });

  // 7. Validate Pricing Plans
  const pricingIds = new Set();
  const validBillingIntervals = new Set(['Monthly', 'Annual', 'Quarterly', 'Usage-based', 'One-time', 'Not applicable']);
  const validBillingBases = new Set(['Per User / Per Seat', 'Per Account', 'Per Volume / Usage Metric', 'Flat Rate', 'Custom']);
  const validPricingStatuses = new Set(['Publicly listed', 'Custom / quote-based', 'Requires verification', 'Unavailable', 'Unknown', 'Not applicable']);
  const validTaxTreatments = new Set(['Tax Exclusive', 'Tax Inclusive', 'GST Documented / Added at Checkout', 'Exclusive of Taxes / Added at Checkout', 'Unknown']);

  pricingPlans.forEach(plan => {
    assert(plan.pricing_id && !pricingIds.has(plan.pricing_id), `Duplicate pricing_id: ${plan.pricing_id}`);
    pricingIds.add(plan.pricing_id);
    assert(productIds.has(plan.product_id), `Pricing plan ${plan.pricing_id} references non-existent product_id: ${plan.product_id}`);
    assert(validBillingIntervals.has(plan.billing_interval), `Invalid billing_interval in ${plan.pricing_id}: ${plan.billing_interval}`);
    assert(validBillingBases.has(plan.billing_basis), `Invalid billing_basis in ${plan.pricing_id}: ${plan.billing_basis}`);
    assert(validPricingStatuses.has(plan.pricing_status), `Invalid pricing_status in ${plan.pricing_id}: ${plan.pricing_status}`);
    assert(validTaxTreatments.has(plan.tax_treatment), `Invalid tax_treatment in ${plan.pricing_id}: ${plan.tax_treatment}`);
    assert(
      typeof plan.annual_commitment === 'boolean' || plan.annual_commitment === null,
      `annual_commitment must be boolean or null in ${plan.pricing_id}`
    );

    // If publicly listed, price must be a valid number >= 0
    if (plan.pricing_status === 'Publicly listed') {
      assert(typeof plan.listed_price === 'number' && plan.listed_price >= 0, `Publicly listed plan ${plan.pricing_id} must have listed_price >= 0`);
      assert(typeof plan.currency === 'string' && plan.currency.length === 3, `Publicly listed plan ${plan.pricing_id} must have 3-letter currency`);
    } else if (plan.pricing_status === 'Custom / quote-based') {
      assert(plan.listed_price === null, `Custom / quote-based plan ${plan.pricing_id} must have listed_price = null, got ${plan.listed_price}`);
    }

    // Hostname check on pricing source URL
    try {
      const u = new URL(plan.pricing_source);
      const host = u.hostname.toLowerCase();
      assert(registeredHostnames.has(host), `Pricing plan ${plan.pricing_id} source hostname '${host}' is not registered`);
    } catch (err) {
      errors.push(`Pricing plan ${plan.pricing_id} has invalid pricing_source URL: ${err.message}`);
    }
  });

  // 8. Validate Integrations
  const integrationIds = new Set();
  const validIntegrationTypes = new Set(['Native integration', 'API access', 'Webhook support', 'Third-party connector', 'Unverified compatibility']);
  const validDirections = new Set(['Inbound', 'Outbound', 'Bi-directional', 'Scenario-dependent', 'Unknown']);
  const validTriggerModels = new Set(['Event', 'Polling', 'Scheduled', 'Manual', 'Mixed', 'Unknown']);

  integrations.forEach(i => {
    assert(i.integration_id && !integrationIds.has(i.integration_id), `Duplicate integration_id: ${i.integration_id}`);
    integrationIds.add(i.integration_id);
    assert(productIds.has(i.product_id), `Integration ${i.integration_id} references non-existent product_id: ${i.product_id}`);
    assert(i.target_product_or_service, `Missing target_product_or_service in ${i.integration_id}`);
    assert(validIntegrationTypes.has(i.integration_type), `Invalid integration_type in ${i.integration_id}: ${i.integration_type}`);
    assert(validDirections.has(i.directionality), `Invalid directionality in ${i.integration_id}: ${i.directionality}`);
    assert(validTriggerModels.has(i.trigger_model), `Invalid trigger_model in ${i.integration_id}: ${i.trigger_model}`);
    assert(i.plan_dependency, `Missing plan_dependency in ${i.integration_id}`);

    // Check API_documentation_url
    if (i.API_documentation_url) {
      try {
        const u = new URL(i.API_documentation_url);
        const host = u.hostname.toLowerCase();
        assert(registeredHostnames.has(host), `Integration ${i.integration_id} API documentation hostname '${host}' is not registered`);
      } catch (err) {
        errors.push(`Integration ${i.integration_id} has malformed API_documentation_url: ${err.message}`);
      }
    }
  });

  // 9. Validate India Suitability (8 dimensions per product)
  const indiaProductIds = new Set();
  indiaSuitability.forEach(ind => {
    assert(ind.product_id && !indiaProductIds.has(ind.product_id), `Duplicate India record for product: ${ind.product_id}`);
    indiaProductIds.add(ind.product_id);
    assert(productIds.has(ind.product_id), `India record references non-existent product: ${ind.product_id}`);

    assert(ind.legal_contracting_entity, `Missing legal_contracting_entity in India record for ${ind.product_id}`);
    assert(['confirmed', 'unsupported', 'unknown'].includes(ind.INR_billing_status), `Invalid INR_billing_status in ${ind.product_id}: ${ind.INR_billing_status}`);
    assert(['confirmed', 'unsupported', 'unknown'].includes(ind.GST_invoice_status), `Invalid GST_invoice_status in ${ind.product_id}: ${ind.GST_invoice_status}`);
    assert(ind.support_region, `Missing support_region in ${ind.product_id}`);
    assert(ind.support_hours, `Missing support_hours in ${ind.product_id}`);
    assert(ind.India_data_coverage, `Missing India_data_coverage in ${ind.product_id}`);
    assert(ind.data_residency_options, `Missing data_residency_options in ${ind.product_id}`);
    assert(ind.local_availability, `Missing local_availability in ${ind.product_id}`);

    assert(ind.evidence_reference, `Missing primary evidence_reference in ${ind.product_id}`);
    assert(Array.isArray(ind.evidence_references) && ind.evidence_references.length === 8, `India record for ${ind.product_id} must have exactly 8 dimension evidence_references`);

    // Verify all 8 references are unique
    const uniqueRefs = new Set(ind.evidence_references);
    assert(uniqueRefs.size === 8, `India record for ${ind.product_id} has duplicate evidence references (expected 8 unique, got ${uniqueRefs.size})`);
  });

  // 10. Validate Fact Evidence
  const evidenceIds = new Set();
  const entityEvidenceMap = new Map();

  const validEntityTypes = new Set(['Vendor', 'Product', 'Pricing', 'Integration', 'IndiaSuitability', 'PublicSignal', 'PublicBuyerPain']);
  const validClaimTypes = new Set([
    'corporate_identity', 'pricing_fact', 'capability_statement', 'technical_specification',
    'support_sla', 'integration_evidence', 'regional_billing', 'customer_reference',
    'vendor_engineering_reference', 'public_adoption_signal', 'public_buyer_pain'
  ]);
  const validReviewerStatuses = new Set(['Verified against source', 'Partially supported', 'Unsupported', 'Unable to verify']);
  const validEvidenceTypes = new Set(['Verbatim', 'Source-grounded paraphrase']);

  const forbiddenTemplatePatterns = [
    /\[insert\s+/i,
    /\[tbd\]/i,
    /lorem ipsum/i,
    /placeholder/i,
    /TODO/i,
    /<fill\s+/i
  ];

  const genericSectionPatterns = [
    /^general$/i,
    /^pricing$/i,
    /^pricing section$/i,
    /^documentation$/i,
    /^official documentation$/i,
    /^overview$/i,
    /^features$/i,
    /^support$/i,
    /^terms$/i,
    /^terms of service$/i,
    /^privacy policy$/i,
    /^none$/i,
    /^unknown$/i,
    /exact subsection was not captured/i,
    /disclosed hosting locations/i,
    /^page-level citation only/i
  ];

  factEvidence.forEach((ev, idx) => {
    assert(ev.evidence_id && !evidenceIds.has(ev.evidence_id), `Duplicate or missing evidence_id in fact_evidence[${idx}]: ${ev.evidence_id}`);
    evidenceIds.add(ev.evidence_id);

    // Entity Type Validation (strict rejection of invalid types like 'PricingPlan')
    assert(validEntityTypes.has(ev.entity_type), `Invalid entity_type '${ev.entity_type}' in evidence ${ev.evidence_id}. Allowed: ${Array.from(validEntityTypes).join(', ')}`);

    // Claim Type Validation
    assert(validClaimTypes.has(ev.claim_type), `Invalid claim_type '${ev.claim_type}' in evidence ${ev.evidence_id}. Allowed: ${Array.from(validClaimTypes).join(', ')}`);

    // Reviewer Status and Evidence Type Validation
    if (ev.reviewer_status) {
      assert(validReviewerStatuses.has(ev.reviewer_status), `Invalid reviewer_status '${ev.reviewer_status}' in evidence ${ev.evidence_id}`);
    }
    if (ev.evidence_type) {
      assert(validEvidenceTypes.has(ev.evidence_type), `Invalid evidence_type '${ev.evidence_type}' in evidence ${ev.evidence_id}`);
    }

    // Decoupling and Confidence Calibration Validation
    if (ev.reviewer_status === 'Verified against source') {
      assert(
        ['High', 'Medium'].includes(ev.confidence),
        `Evidence ${ev.evidence_id} with reviewer_status 'Verified against source' must have High or Medium confidence, got '${ev.confidence}'`
      );
    } else if (ev.reviewer_status === 'Partially supported') {
      assert(
        ['High', 'Medium'].includes(ev.confidence),
        `Evidence ${ev.evidence_id} with reviewer_status 'Partially supported' must have High or Medium confidence, got '${ev.confidence}'`
      );
    } else if (ev.reviewer_status === 'Unable to verify') {
      assert(
        ev.confidence === 'Unknown',
        `Evidence ${ev.evidence_id} with reviewer_status 'Unable to verify' must have 'Unknown' confidence, got '${ev.confidence}'`
      );
    }

    // Validate source_section presence and non-generic nature
    assert(
      typeof ev.source_section === 'string' && ev.source_section.trim().length > 0,
      `Evidence ${ev.evidence_id} is missing source_section`
    );
    if (ev.source_section) {
      const trimmed = ev.source_section.trim();
      assert(
        !genericSectionPatterns.some(p => p.test(trimmed)),
        `Evidence ${ev.evidence_id} has generic placeholder source_section: '${trimmed}'`
      );

      // Page-level fallback validation: must contain quoted title and explicit no-subsection statement
      if (trimmed.toLowerCase().includes('page-level')) {
        assert(
          /^Page-level citation:\s*"[^"]+"\s*\(.*no discrete subsection displayed\)\.?$/i.test(trimmed),
          `Evidence ${ev.evidence_id} has invalid page-level fallback format. Expected 'Page-level citation: "<Page Title>" (<explanation>; no discrete subsection displayed).', got: '${trimmed}'`
        );
      }
    }

    assert(sourceIds.has(ev.source_id), `Evidence ${ev.evidence_id} references non-existent source_id: ${ev.source_id}`);
    assert(typeof ev.evidence_excerpt === 'string' && ev.evidence_excerpt.length >= 10, `Evidence ${ev.evidence_id} excerpt too short or missing`);
    assert(ev.evidence_excerpt.length <= 300, `Evidence ${ev.evidence_id} excerpt exceeds 300 characters (length: ${ev.evidence_excerpt.length})`);
    assert(ev.publication_status === 'Internal only', `Evidence ${ev.evidence_id} publication_status must be 'Internal only'`);
    assert(['High', 'Medium', 'Low', 'Unknown'].includes(ev.confidence), `Invalid confidence in ${ev.evidence_id}: ${ev.confidence}`);
    assert(/^\d{4}-\d{2}-\d{2}$/.test(ev.verified_at), `Invalid verified_at date format in ${ev.evidence_id}: ${ev.verified_at}`);

    // Non-synthetic template pattern check
    for (const pat of forbiddenTemplatePatterns) {
      assert(!pat.test(ev.evidence_excerpt), `Synthetic template pattern detected in evidence ${ev.evidence_id}: "${ev.evidence_excerpt}"`);
    }

    // Zero-PII check
    const lowerExcerpt = ev.evidence_excerpt.toLowerCase();
    const lowerClaim = ev.claim_value.toLowerCase();
    assert(!lowerExcerpt.includes('@') && !lowerClaim.includes('@'), `Possible email PII detected in ${ev.evidence_id}`);

    // Phone number pattern check
    const phonePattern = /\b(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b/;
    assert(!phonePattern.test(ev.evidence_excerpt), `Possible phone number PII detected in evidence ${ev.evidence_id}`);

    // June corporate identity check: reject silent conflation of June Technology Inc. with June Inc.
    if (ev.entity_id === 'ven_june') {
      assert(
        !ev.claim_value.includes('June Technology Inc.'),
        `Evidence ${ev.evidence_id} for June vendor silently asserts 'June Technology Inc.' without establishing corporate relationship with June Inc.`
      );
      assert(
        !ev.evidence_excerpt.includes('June Technology Inc.'),
        `Evidence ${ev.evidence_id} excerpt for June vendor cites 'June Technology Inc.' without establishing corporate relationship with June Inc.`
      );
    }

    // Entity linkage check
    if (ev.entity_type === 'Vendor') {
      assert(vendorIds.has(ev.entity_id), `Evidence ${ev.evidence_id} references unknown vendor_id: ${ev.entity_id}`);
    } else if (ev.entity_type === 'Product') {
      assert(productIds.has(ev.entity_id), `Evidence ${ev.evidence_id} references unknown product_id: ${ev.entity_id}`);
    } else if (ev.entity_type === 'Pricing') {
      assert(pricingIds.has(ev.entity_id), `Evidence ${ev.evidence_id} references unknown pricing_id: ${ev.entity_id}`);
    } else if (ev.entity_type === 'Integration') {
      assert(integrationIds.has(ev.entity_id), `Evidence ${ev.evidence_id} references unknown integration_id: ${ev.entity_id}`);
    } else if (ev.entity_type === 'IndiaSuitability') {
      assert(productIds.has(ev.entity_id), `Evidence ${ev.evidence_id} references unknown product_id for IndiaSuitability: ${ev.entity_id}`);
    }

    // Developer documentation verification for API claims
    if (ev.claim_type === 'technical_specification' && ev.field_name.toLowerCase().includes('api')) {
      const src = evidenceSourcesMap.get(ev.source_id);
      if (src) {
        const approvedDevHosts = new Set([
          'platform.zapier.com',
          'docs.zapier.com',
          'docs.n8n.io',
          'docs.workato.com',
          'posthog.com',
          'www.amplitude.com',
          'plausible.io',
          'help.june.so'
        ]);
        assert(
          approvedDevHosts.has(src.hostname),
          `API technical claim ${ev.evidence_id} cites non-developer host '${src.hostname}' (expected developer documentation)`
        );
      }
    }

    // Map by entity_id
    if (!entityEvidenceMap.has(ev.entity_id)) {
      entityEvidenceMap.set(ev.entity_id, []);
    }
    entityEvidenceMap.get(ev.entity_id).push(ev);
  });

  // Verify that all products, pricing plans, integrations, and India records have evidence
  for (const p of products) {
    assert(entityEvidenceMap.has(p.product_id), `Product ${p.product_id} has no linked evidence in fact_evidence.json`);
  }
  for (const plan of pricingPlans) {
    assert(entityEvidenceMap.has(plan.pricing_id), `Pricing plan ${plan.pricing_id} has no linked evidence in fact_evidence.json`);
  }
  for (const i of integrations) {
    assert(evidenceIds.has(i.evidence_reference), `Integration ${i.integration_id} references missing evidence_reference: ${i.evidence_reference}`);
    const linkedFact = factEvidence.find(f => f.evidence_id === i.evidence_reference);
    if (linkedFact) {
      assert(
        linkedFact.entity_id === i.integration_id,
        `Integration ${i.integration_id} linked evidence ${linkedFact.evidence_id} has mismatched entity_id '${linkedFact.entity_id}'`
      );
      assert(
        linkedFact.entity_type === 'Integration',
        `Integration ${i.integration_id} linked evidence ${linkedFact.evidence_id} has entity_type '${linkedFact.entity_type}' (expected 'Integration')`
      );
      if (i.API_documentation_url) {
        const linkedSource = evidenceSourcesMap.get(linkedFact.source_id);
        if (linkedSource) {
          assert(
            linkedSource.exact_source_url === i.API_documentation_url,
            `Integration ${i.integration_id} API_documentation_url does not match linked source exact_source_url`
          );
        }
      }
    }
  }
  for (const ind of indiaSuitability) {
    assert(evidenceIds.has(ind.evidence_reference), `India record ${ind.product_id} references missing primary evidence_reference`);
    for (const ref of ind.evidence_references) {
      assert(evidenceIds.has(ref), `India record ${ind.product_id} references missing dimension evidence_reference: ${ref}`);
    }
  }

  // 11. Cross-Reconciliation with Audit Manifest
  if (fs.existsSync(manifestPath)) {
    const manifestContent = fs.readFileSync(manifestPath, 'utf8');
    
    // Check that every active evidence ID is in the manifest
    for (const ev of factEvidence) {
      assert(manifestContent.includes(ev.evidence_id), `Active evidence ${ev.evidence_id} not found in audit manifest ${manifestPath}`);
    }

    // Check count reconciliation in manifest Section 1
    const activeCountMatch = manifestContent.match(/Total Ledger Tracked:\*\*?\s*(\d+)\s*claims\s*\((\d+)\s*active/i);
    if (activeCountMatch) {
      const manifestActive = parseInt(activeCountMatch[2], 10);
      assert(manifestActive === factEvidence.length, `Manifest active claims count (${manifestActive}) does not match fact_evidence.json length (${factEvidence.length})`);
    }

    const verifiedMatch = manifestContent.match(/Verified against source:\*\*?\s*(\d+)\s*claims/i);
    if (verifiedMatch) {
      const statedVerified = parseInt(verifiedMatch[1], 10);
      const actualVerified = factEvidence.filter(e => e.reviewer_status === 'Verified against source').length;
      assert(statedVerified === actualVerified, `Manifest verified count (${statedVerified}) does not match fact_evidence verified count (${actualVerified})`);
    }

    const partialMatch = manifestContent.match(/Partially supported:\*\*?\s*(\d+)\s*claims/i);
    if (partialMatch) {
      const statedPartial = parseInt(partialMatch[1], 10);
      const actualPartial = factEvidence.filter(e => e.reviewer_status === 'Partially supported').length;
      assert(statedPartial === actualPartial, `Manifest partially supported count (${statedPartial}) does not match fact_evidence count (${actualPartial})`);
    }

    const unableMatch = manifestContent.match(/Unable to verify:\*\*?\s*(\d+)\s*claims/i);
    if (unableMatch) {
      const statedUnable = parseInt(unableMatch[1], 10);
      const actualUnable = factEvidence.filter(e => e.reviewer_status === 'Unable to verify').length;
      assert(statedUnable === actualUnable, `Manifest unable-to-verify count (${statedUnable}) does not match fact_evidence count (${actualUnable})`);
    }

    const verbatimMatch = manifestContent.match(/Verbatim:\*\*?\s*(\d+)\s*claims/i);
    if (verbatimMatch) {
      const statedVerbatim = parseInt(verbatimMatch[1], 10);
      const actualVerbatim = factEvidence.filter(e => e.evidence_type === 'Verbatim').length;
      assert(statedVerbatim === actualVerbatim, `Manifest verbatim count (${statedVerbatim}) does not match fact_evidence count (${actualVerbatim})`);
    }

    const paraphraseMatch = manifestContent.match(/Source-grounded paraphrase:\*\*?\s*(\d+)\s*claims/i);
    if (paraphraseMatch) {
      const statedParaphrase = parseInt(paraphraseMatch[1], 10);
      const actualParaphrase = factEvidence.filter(e => e.evidence_type === 'Source-grounded paraphrase').length;
      assert(statedParaphrase === actualParaphrase, `Manifest paraphrase count (${statedParaphrase}) does not match fact_evidence count (${actualParaphrase})`);
    }
  } else {
    warnings.push(`Audit manifest not found at ${manifestPath} (skipped cross-reconciliation)`);
  }

  return {
    passed: errors.length === 0,
    errors,
    warnings,
    metrics: {
      vendors: vendors.length,
      products: products.length,
      pricingPlans: pricingPlans.length,
      integrations: integrations.length,
      indiaSuitability: indiaSuitability.length,
      evidenceSources: evidenceSources.length,
      factEvidence: factEvidence.length,
      confidenceDistribution: {
        High: factEvidence.filter(e => e.confidence === 'High').length,
        Medium: factEvidence.filter(e => e.confidence === 'Medium').length,
        Low: factEvidence.filter(e => e.confidence === 'Low').length,
        Unknown: factEvidence.filter(e => e.confidence === 'Unknown').length
      },
      reviewerStatusDistribution: {
        verifiedAgainstSource: factEvidence.filter(e => e.reviewer_status === 'Verified against source').length,
        partiallySupported: factEvidence.filter(e => e.reviewer_status === 'Partially supported').length,
        unsupported: factEvidence.filter(e => e.reviewer_status === 'Unsupported').length,
        unableToVerify: factEvidence.filter(e => e.reviewer_status === 'Unable to verify').length
      },
      evidenceTypeDistribution: {
        verbatim: factEvidence.filter(e => e.evidence_type === 'Verbatim').length,
        sourceGroundedParaphrase: factEvidence.filter(e => e.evidence_type === 'Source-grounded paraphrase').length
      }
    }
  };
}

if (require.main === module) {
  console.log('--- Validating Phase 2 Batch 5 Research Dataset ---');
  const res = validateDataset();

  if (res.passed) {
    console.log('\n--- Validation Summary ---');
    console.log(`Vendors evaluated:          ${res.metrics.vendors}`);
    console.log(`Products evaluated:         ${res.metrics.products}`);
    console.log(`Pricing plans registered:   ${res.metrics.pricingPlans}`);
    console.log(`Integrations mapped:        ${res.metrics.integrations}`);
    console.log(`India suitability records:  ${res.metrics.indiaSuitability}`);
    console.log(`Evidence sources accessed:  ${res.metrics.evidenceSources}`);
    console.log(`Fact claims verified:       ${res.metrics.factEvidence}`);
    console.log(`Confidence distribution:    High=${res.metrics.confidenceDistribution.High}, Medium=${res.metrics.confidenceDistribution.Medium}, Low=${res.metrics.confidenceDistribution.Low}, Unknown=${res.metrics.confidenceDistribution.Unknown}`);
    console.log(`Reviewer status breakdown:  Verified=${res.metrics.reviewerStatusDistribution.verifiedAgainstSource}, PartiallySupported=${res.metrics.reviewerStatusDistribution.partiallySupported}, UnableToVerify=${res.metrics.reviewerStatusDistribution.unableToVerify}`);
    console.log(`Evidence type breakdown:    Verbatim=${res.metrics.evidenceTypeDistribution.verbatim}, Paraphrase=${res.metrics.evidenceTypeDistribution.sourceGroundedParaphrase}`);
    console.log('\nAll validation checks PASSED successfully!');
    process.exit(0);
  } else {
    console.error('\n--- Validation Failures ---');
    res.errors.forEach((err, idx) => {
      console.error(`${idx + 1}. [FAIL] ${err}`);
    });
    process.exit(1);
  }
}

module.exports = { validateDataset };
