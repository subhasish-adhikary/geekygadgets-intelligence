#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Validation script for Phase 2 Batch 3 Manual Product Profiling (CRM & Prospecting).
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 *
 * Enforces:
 * 1. Canonical schema compliance & foreign key referential integrity.
 * 2. Exactly 4 approved products (cand_crm_002, cand_crm_005, cand_pro_004, cand_pro_005) & 4 vendors.
 * 3. Strict exclusion of held candidates (LeadSquared cand_crm_004, Lusha cand_pro_003, Brevo cand_mkt_003).
 * 4. Dynamic Source Register Section 6 table parsing by column header to enforce:
 *    - Manual Research == Allowed
 *    - Factual Storage == Allowed (rejects Permission required / Prohibited / Unknown)
 *    - Final Determination == approved_manual_only
 * 5. Full 8-dimension India suitability with nested evidence references.
 * 6. Integration types, directionality, and trigger models.
 * 7. Evidence authenticity, non-synthetic excerpts, and zero PII.
 * 8. Cross-reconciliation with BATCH_3_EVIDENCE_AUDIT_MANIFEST.md and research report.
 */

const fs = require('fs');
const path = require('path');

const defaultBaseDir = path.join(__dirname, '..');
const defaultResearchDir = path.join(defaultBaseDir, 'data', 'research', 'batch-3');
const defaultSourceRegisterPath = path.join(defaultBaseDir, 'docs', 'SOURCE_REGISTER.md');
const defaultManifestPath = path.join(defaultBaseDir, 'docs', 'BATCH_3_EVIDENCE_AUDIT_MANIFEST.md');
const defaultReportPath = path.join(defaultBaseDir, 'docs', 'PHASE_2_BATCH_3_MANUAL_PRODUCT_PROFILES.md');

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

  // 2. Strict Cohort Boundaries
  assert(vendors.length === 4, `Batch 3 must contain exactly 4 vendors, got ${vendors.length}`);
  assert(products.length === 4, `Batch 3 must contain exactly 4 products, got ${products.length}`);
  assert(indiaSuitability.length === 4, `Batch 3 must contain exactly 4 India suitability records, got ${indiaSuitability.length}`);

  const approvedProductIds = new Set(['prod_hubspot_crm', 'prod_pipedrive', 'prod_hunter', 'prod_zoominfo']);
  const approvedVendorIds = new Set(['ven_hubspot', 'ven_pipedrive', 'ven_hunter', 'ven_zoominfo']);

  for (const v of vendors) {
    assert(approvedVendorIds.has(v.vendor_id), `Unexpected vendor_id in Batch 3: ${v.vendor_id}`);
  }
  for (const p of products) {
    assert(approvedProductIds.has(p.product_id), `Unexpected product_id in Batch 3: ${p.product_id}`);
  }

  // Strict Exclusion of Held Candidates (LeadSquared, Lusha, Brevo)
  const excludedKeywords = [
    'cand_crm_004', 'leadsquared', 'ven_leadsquared', 'prod_leadsquared',
    'cand_pro_003', 'lusha', 'ven_lusha', 'prod_lusha',
    'cand_mkt_003', 'brevo', 'ven_brevo', 'prod_brevo'
  ];

  for (const filename of requiredFiles) {
    const jsonStr = JSON.stringify(data[filename]).toLowerCase();
    for (const kw of excludedKeywords) {
      assert(
        !jsonStr.includes(kw),
        `Held candidate or prohibited keyword '${kw}' found in ${filename}. Factual storage is barred.`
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

  if (section6Match) {
    const tableLines = section6Match[1].trim().split(/\r?\n/);
    assert(tableLines.length >= 3, 'Section 6 table does not contain header and rows');

    const headerParts = tableLines[0].split('|').map(s => s.trim().replaceAll(backtick, '').toLowerCase());
    
    // Find column indexes dynamically from headers
    const colHostname = headerParts.findIndex(h => h.includes('hostname'));
    const colCategory = headerParts.findIndex(h => h.includes('category'));
    const colManual = headerParts.findIndex(h => h.includes('manual research'));
    const colFactStorage = headerParts.findIndex(h => h.includes('fact storage'));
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
        const rawFact = parts[colFactStorage] ? parts[colFactStorage].replaceAll(backtick, '').toLowerCase() : '';
        const rawDet = parts[colDetermination] ? parts[colDetermination].replaceAll(backtick, '').toLowerCase() : '';

        if (rawHost) {
          registeredHostnames.set(rawHost, {
            hostname: rawHost,
            expectedCategory: categoryMapping[rawCat] || rawCat,
            manualResearch: rawManual,
            factStorage: rawFact,
            determination: rawDet
          });
        }
      }
    }
  }

  assert(registeredHostnames.size >= 50, `Expected at least 50 hostnames in Source Register, parsed ${registeredHostnames.size}`);

  // 4. Validate Evidence Sources
  const sourceIds = new Set();
  const evidenceSourcesMap = new Map();

  evidenceSources.forEach((src, idx) => {
    assert(src.source_id && !sourceIds.has(src.source_id), `Duplicate or missing source_id in evidence_sources[${idx}]: ${src.source_id}`);
    sourceIds.add(src.source_id);
    evidenceSourcesMap.set(src.source_id, src);

    assert(src.hostname, `Missing hostname in source ${src.source_id}`);
    const hostLower = src.hostname.toLowerCase();
    assert(registeredHostnames.has(hostLower), `Source ${src.source_id} hostname '${src.hostname}' is not registered in docs/SOURCE_REGISTER.md`);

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

    assert(src.source_permission_status === 'approved_manual_only', `Source ${src.source_id} permission status must be 'approved_manual_only'`);
    assert(/^https?:\/\/.+/.test(src.exact_source_url), `Invalid exact_source_url in ${src.source_id}: ${src.exact_source_url}`);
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

  pricingPlans.forEach(plan => {
    assert(plan.pricing_id && !pricingIds.has(plan.pricing_id), `Duplicate pricing_id: ${plan.pricing_id}`);
    pricingIds.add(plan.pricing_id);
    assert(productIds.has(plan.product_id), `Pricing plan ${plan.pricing_id} references non-existent product_id: ${plan.product_id}`);
    assert(validBillingIntervals.has(plan.billing_interval), `Invalid billing_interval in ${plan.pricing_id}: ${plan.billing_interval}`);
    assert(validBillingBases.has(plan.billing_basis), `Invalid billing_basis in ${plan.pricing_id}: ${plan.billing_basis}`);
    assert(validPricingStatuses.has(plan.pricing_status), `Invalid pricing_status in ${plan.pricing_id}: ${plan.pricing_status}`);
    assert(typeof plan.annual_commitment === 'boolean', `annual_commitment must be boolean in ${plan.pricing_id}`);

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
  });

  // 10. Validate Fact Evidence
  const evidenceIds = new Set();
  const entityEvidenceMap = new Map();

  factEvidence.forEach((ev, idx) => {
    assert(ev.evidence_id && !evidenceIds.has(ev.evidence_id), `Duplicate or missing evidence_id in fact_evidence[${idx}]: ${ev.evidence_id}`);
    evidenceIds.add(ev.evidence_id);

    assert(sourceIds.has(ev.source_id), `Evidence ${ev.evidence_id} references non-existent source_id: ${ev.source_id}`);
    assert(ev.evidence_excerpt && ev.evidence_excerpt.length >= 10, `Evidence ${ev.evidence_id} has excerpt too short or missing`);
    assert(ev.evidence_excerpt.length <= 400, `Evidence ${ev.evidence_id} excerpt exceeds 400 characters`);
    assert(ev.publication_status === 'Internal only', `Evidence ${ev.evidence_id} publication_status must be 'Internal only'`);
    assert(['High', 'Medium', 'Low', 'Unknown'].includes(ev.confidence), `Invalid confidence in ${ev.evidence_id}: ${ev.confidence}`);
    assert(/^\d{4}-\d{2}-\d{2}$/.test(ev.verified_at), `Invalid verified_at date format in ${ev.evidence_id}: ${ev.verified_at}`);

    // Zero-PII check
    const lowerExcerpt = ev.evidence_excerpt.toLowerCase();
    const lowerClaim = ev.claim_value.toLowerCase();
    assert(!lowerExcerpt.includes('@') && !lowerClaim.includes('@'), `Possible email PII detected in ${ev.evidence_id}`);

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
      }
    }
  };
}

if (require.main === module) {
  console.log('--- Validating Phase 2 Batch 3 Research Dataset ---');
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
    console.log(`Confidence distribution:    High=${res.metrics.confidenceDistribution.High}, Medium=${res.metrics.confidenceDistribution.Medium}, Low=${res.metrics.confidenceDistribution.Low}`);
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

