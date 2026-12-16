#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Automated Negative Regression Test Suite for Batch 3 Research Validation.
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 *
 * Tests all corruption scenarios plus additional integrity checks
 * against isolated temporary dataset copies without touching the working data.
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const { validateDataset } = require('./validate_batch_3_research');

const baseDir = path.join(__dirname, '..');
const canonicalDir = path.join(baseDir, 'data', 'research', 'batch-3');
const sourceRegisterPath = path.join(baseDir, 'docs', 'SOURCE_REGISTER.md');
const manifestPath = path.join(baseDir, 'docs', 'BATCH_3_EVIDENCE_AUDIT_MANIFEST.md');
const defaultReportPath = path.join(baseDir, 'docs', 'PHASE_2_BATCH_3_MANUAL_PRODUCT_PROFILES.md');

console.log('=== Running Batch 3 Research Validation Regression Test Suite ===\n');

// 1. Verify that canonical dataset passes cleanly
const baselineResult = validateDataset(canonicalDir, sourceRegisterPath, manifestPath, defaultReportPath);
if (!baselineResult.passed) {
  console.error('CRITICAL: Canonical dataset failed baseline validation!');
  baselineResult.errors.forEach(e => console.error(`  - ${e}`));
  process.exit(1);
}
console.log('✓ Baseline check PASSED: Canonical dataset is valid with 0 errors.\n');

// Setup isolated temporary directory for negative testing
const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'batch3-regression-'));

let passedTests = 0;
let failedTests = 0;

function runNegativeTest(testId, description, modifierFn, expectedErrorMatcher) {
  const caseDir = path.join(tempRoot, `case-${testId}`);
  fs.mkdirSync(caseDir, { recursive: true });

  const requiredFiles = [
    'vendors.json',
    'products.json',
    'pricing_plans.json',
    'integrations.json',
    'india_suitability.json',
    'evidence_sources.json',
    'fact_evidence.json'
  ];

  // Load fresh copies of all files
  const data = {};
  for (const f of requiredFiles) {
    data[f] = JSON.parse(fs.readFileSync(path.join(canonicalDir, f), 'utf8'));
  }

  // Apply corruption
  if (modifierFn) {
    modifierFn(data);
  }

  // Write modified dataset
  for (const f of requiredFiles) {
    fs.writeFileSync(path.join(caseDir, f), JSON.stringify(data[f], null, 2), 'utf8');
  }

  // Run validation
  const result = validateDataset(caseDir, sourceRegisterPath, manifestPath, defaultReportPath);

  if (result.passed) {
    console.error(`✗ [FAIL] Test ${testId}: Expected failure, but validation passed! (${description})`);
    failedTests++;
  } else {
    const errorMatches = result.errors.some(e => {
      if (typeof expectedErrorMatcher === 'string') {
        return e.includes(expectedErrorMatcher);
      } else if (expectedErrorMatcher instanceof RegExp) {
        return expectedErrorMatcher.test(e);
      }
      return false;
    });

    if (errorMatches) {
      console.log(`✓ [PASS] Test ${testId}: ${description}`);
      passedTests++;
    } else {
      console.error(`✗ [FAIL] Test ${testId}: Error message did not match expected pattern (${description})`);
      console.error(`  Expected matcher: ${expectedErrorMatcher}`);
      console.error('  Actual errors:');
      result.errors.forEach(e => console.error(`    - ${e}`));
      failedTests++;
    }
  }
}

// Test 1: LeadSquared source hostname rejected due to Factual Storage 'permission required'
runNegativeTest(
  1,
  "Reject LeadSquared source hostname (Factual Storage 'permission required')",
  (data) => {
    data['evidence_sources.json'].push({
      source_id: 'src_batch3_leadsquared_pricing',
      hostname: 'www.leadsquared.com',
      source_category: 'Official Vendor Info',
      source_permission_status: 'approved_manual_only',
      exact_source_url: 'https://www.leadsquared.com/pricing/',
      accessed_on: '2026-11-15',
      access_method: 'manual_browser_review',
      metadata_verification_method: 'manual_browser_review',
      research_use_permission: 'allowed_manual_research',
      reuse_restriction: 'internal_research_only_no_republication',
      source_verification_status: 'verified_canonical_url',
      notes: 'Testing rejection of LeadSquared factual storage.'
    });
  },
  /Factual Storage 'permission required', expected 'allowed'/i
);

// Test 2: LeadSquared keyword appearing in products JSON
runNegativeTest(
  2,
  'Reject LeadSquared candidate keyword appearing in products JSON',
  (data) => {
    data['products.json'][0].product_description += ' Competes with LeadSquared in the Indian market.';
  },
  /Held candidate or prohibited keyword 'leadsquared' found in products.json/i
);

// Test 3: Lusha source hostname rejected due to Factual Storage 'permission required'
runNegativeTest(
  3,
  "Reject Lusha source hostname (Factual Storage 'permission required')",
  (data) => {
    data['evidence_sources.json'].push({
      source_id: 'src_batch3_lusha_pricing',
      hostname: 'www.lusha.com',
      source_category: 'Official Vendor Info',
      source_permission_status: 'approved_manual_only',
      exact_source_url: 'https://www.lusha.com/pricing/',
      accessed_on: '2026-11-15',
      access_method: 'manual_browser_review',
      metadata_verification_method: 'manual_browser_review',
      research_use_permission: 'allowed_manual_research',
      reuse_restriction: 'internal_research_only_no_republication',
      source_verification_status: 'verified_canonical_url',
      notes: 'Testing rejection of Lusha factual storage.'
    });
  },
  /Factual Storage 'permission required', expected 'allowed'/i
);

// Test 4: Lusha candidate keyword appearing in vendors JSON
runNegativeTest(
  4,
  'Reject Lusha candidate keyword appearing in vendors JSON',
  (data) => {
    data['vendors.json'][0].vendor_name += ' dba Lusha partner';
  },
  /Held candidate or prohibited keyword 'lusha' found in vendors.json/i
);

// Test 5: Hunter.io source hostname rejected due to Factual Storage 'permission required'
runNegativeTest(
  5,
  "Reject Hunter.io source hostname (Factual Storage 'permission required')",
  (data) => {
    data['evidence_sources.json'].push({
      source_id: 'src_batch3_hunter_pricing',
      hostname: 'hunter.io',
      source_category: 'Official Vendor Info',
      source_permission_status: 'approved_manual_only',
      exact_source_url: 'https://hunter.io/pricing',
      accessed_on: '2026-11-15',
      access_method: 'manual_browser_review',
      metadata_verification_method: 'manual_browser_review',
      research_use_permission: 'allowed_manual_research',
      reuse_restriction: 'internal_research_only_no_republication',
      source_verification_status: 'verified_canonical_url',
      notes: 'Testing rejection of Hunter.io factual storage.'
    });
  },
  /Factual Storage 'permission required', expected 'allowed'/i
);

// Test 6: Hunter.io candidate keyword appearing in products JSON
runNegativeTest(
  6,
  'Reject Hunter candidate keyword appearing in products JSON',
  (data) => {
    data['products.json'][0].product_description += ' Integration with hunter.io email finder.';
  },
  /Held candidate or prohibited keyword 'hunter.io' found in products.json/i
);

// Test 7: Brevo keyword appearing in products JSON
runNegativeTest(
  7,
  'Reject Brevo candidate keyword appearing in products JSON',
  (data) => {
    data['products.json'][0].product_description += ' Migrated from Brevo platform.';
  },
  /Held candidate or prohibited keyword 'brevo' found in products.json/i
);

// Test 8: Unregistered source hostname rejected
runNegativeTest(
  8,
  'Reject unregistered source hostname',
  (data) => {
    data['evidence_sources.json'].push({
      source_id: 'src_batch3_unregistered_demo',
      hostname: 'unregistered-vendor-portal.com',
      source_category: 'Official Vendor Info',
      source_permission_status: 'approved_manual_only',
      exact_source_url: 'https://unregistered-vendor-portal.com/pricing',
      accessed_on: '2026-11-15',
      access_method: 'manual_browser_review',
      metadata_verification_method: 'manual_browser_review',
      research_use_permission: 'allowed_manual_research',
      reuse_restriction: 'internal_research_only_no_republication',
      source_verification_status: 'verified_canonical_url',
      notes: 'Unregistered hostname test.'
    });
  },
  /not registered in docs\/SOURCE_REGISTER.md/i
);

// Test 9: Prohibited Category D source hostname rejected
runNegativeTest(
  9,
  'Reject prohibited source hostname (G2)',
  (data) => {
    data['evidence_sources.json'].push({
      source_id: 'src_batch3_g2_review',
      hostname: 'www.g2.com',
      source_category: 'Category Research',
      source_permission_status: 'approved_manual_only',
      exact_source_url: 'https://www.g2.com/products/hubspot-sales-hub/reviews',
      accessed_on: '2026-11-15',
      access_method: 'manual_browser_review',
      metadata_verification_method: 'manual_browser_review',
      research_use_permission: 'allowed_manual_research',
      reuse_restriction: 'internal_research_only_no_republication',
      source_verification_status: 'verified_canonical_url',
      notes: 'Testing rejection of prohibited directory.'
    });
  },
  /determination is 'prohibited', expected 'approved_manual_only'/i
);

// Test 10: Source URL hostname mismatch
runNegativeTest(
  10,
  'Reject source URL hostname not matching declared hostname',
  (data) => {
    data['evidence_sources.json'][0].exact_source_url = 'https://other-domain.com/some/path';
  },
  /does not match declared hostname/i
);

// Test 11: Missing required metadata fields in evidence_sources
runNegativeTest(
  11,
  'Reject evidence source missing access_method',
  (data) => {
    delete data['evidence_sources.json'][0].access_method;
  },
  /invalid access_method/i
);

// Test 12: Invalid source_verification_status
runNegativeTest(
  12,
  'Reject evidence source with invalid source_verification_status',
  (data) => {
    data['evidence_sources.json'][0].source_verification_status = 'pending_verification';
  },
  /invalid source_verification_status/i
);

// Test 13: PII detection in evidence excerpt (email address)
runNegativeTest(
  13,
  'Detect and reject email PII in evidence excerpt',
  (data) => {
    data['fact_evidence.json'][0].evidence_excerpt = 'Contact sales rep at john.doe@hubspot.com for details on edition pricing.';
  },
  /Possible email PII detected in/i
);

// Test 14: PII detection in claim value (email address)
runNegativeTest(
  14,
  'Detect and reject email PII in claim value',
  (data) => {
    data['fact_evidence.json'][0].claim_value += ' Contact: contact.sales@pipedrive.com';
  },
  /Possible email PII detected in/i
);

// Test 15: Phone number PII in evidence excerpt
runNegativeTest(
  15,
  'Detect and reject phone number PII in evidence excerpt',
  (data) => {
    data['fact_evidence.json'][0].evidence_excerpt = 'Call customer sales at 1-800-555-0199 for contract details.';
  },
  /Possible phone number PII detected/i
);

// Test 16: Invalid entity_type in fact_evidence ('PricingPlan')
runNegativeTest(
  16,
  "Reject invalid entity_type 'PricingPlan' in fact_evidence",
  (data) => {
    data['fact_evidence.json'][0].entity_type = 'PricingPlan';
  },
  /Invalid entity_type 'PricingPlan'/i
);

// Test 17: Invalid claim_type in fact_evidence ('product_overview')
runNegativeTest(
  17,
  "Reject invalid claim_type 'product_overview' in fact_evidence",
  (data) => {
    data['fact_evidence.json'][0].claim_type = 'product_overview';
  },
  /Invalid claim_type 'product_overview'/i
);

// Test 18: Evidence excerpt exceeding 300 characters
runNegativeTest(
  18,
  'Reject evidence excerpt exceeding 300 characters',
  (data) => {
    data['fact_evidence.json'][0].evidence_excerpt = 'A'.repeat(305);
  },
  /excerpt exceeds 300 characters/i
);

// Test 19: Synthetic template pattern in evidence excerpt
runNegativeTest(
  19,
  'Reject synthetic template pattern in evidence excerpt',
  (data) => {
    data['fact_evidence.json'][0].evidence_excerpt = 'Platform pricing is [INSERT PLAN DETAILS] per month.';
  },
  /Synthetic template pattern detected/i
);

// Test 20: Evidence referencing non-existent entity_id
runNegativeTest(
  20,
  'Reject evidence referencing non-existent vendor_id',
  (data) => {
    const ev = data['fact_evidence.json'].find(e => e.entity_type === 'Vendor');
    ev.entity_id = 'ven_nonexistent_corp';
  },
  /references unknown vendor_id: ven_nonexistent_corp/i
);

// Test 21: Unsupported numerical price on quote-based plan (ZoomInfo)
runNegativeTest(
  21,
  'Reject numerical listed_price on custom / quote-based plan',
  (data) => {
    const ziPlan = data['pricing_plans.json'].find(p => p.pricing_id === 'prc_zoominfo_gtm_one_enterprise');
    ziPlan.listed_price = 15000;
  },
  /Custom \/ quote-based plan prc_zoominfo_gtm_one_enterprise must have listed_price = null/i
);

// Test 22: Invalid tax_treatment enum on pricing plan
runNegativeTest(
  22,
  'Reject invalid tax_treatment on pricing plan',
  (data) => {
    data['pricing_plans.json'][0].tax_treatment = 'Taxes Apply';
  },
  /Invalid tax_treatment in/i
);

// Test 23: Missing evidence reference for a pricing plan
runNegativeTest(
  23,
  'Reject pricing plan without corresponding fact_evidence record',
  (data) => {
    data['fact_evidence.json'] = data['fact_evidence.json'].filter(e => e.entity_id !== 'prc_hubspot_crm_free');
  },
  /Pricing plan prc_hubspot_crm_free has no linked evidence in fact_evidence.json/i
);

// Test 24: Missing evidence reference for an integration
runNegativeTest(
  24,
  'Reject integration referencing non-existent evidence_reference',
  (data) => {
    data['integrations.json'][0].evidence_reference = 'evd_batch3_nonexistent_reference';
  },
  /references missing evidence_reference: evd_batch3_nonexistent_reference/i
);

// Test 25: HubSpot Slack integration misclassified as Bi-directional
runNegativeTest(
  25,
  'Reject HubSpot Slack integration misclassified as Bi-directional',
  (data) => {
    const slackInt = data['integrations.json'].find(i => i.integration_id === 'int_batch3_hubspot_slack');
    slackInt.directionality = 'Bi-directional';
  },
  /HubSpot Slack integration must have directionality 'Outbound'/i
);

// Test 26: API technical claim citing non-developer hostname
runNegativeTest(
  26,
  'Reject API technical claim citing non-developer hostname',
  (data) => {
    const apiEv = data['fact_evidence.json'].find(e => e.evidence_id === 'evd_batch3_hubspot_prod_api');
    apiEv.source_id = 'src_batch3_hubspot_corp';
  },
  /cites non-developer host 'www.hubspot.com' \(expected developer documentation\)/i
);

// Test 27: Incomplete India suitability dimension coverage (< 8 references)
runNegativeTest(
  27,
  'Reject India suitability record with fewer than 8 evidence references',
  (data) => {
    data['india_suitability.json'][0].evidence_references.pop();
  },
  /must have exactly 8 dimension evidence_references/i
);

// Test 28: Duplicate evidence references in India suitability record
runNegativeTest(
  28,
  'Reject duplicate evidence references in India suitability record',
  (data) => {
    data['india_suitability.json'][0].evidence_references[1] = data['india_suitability.json'][0].evidence_references[0];
  },
  /has duplicate evidence references/i
);

// Test 29: HubSpot missing HubSpot India Private Limited contracting entity
runNegativeTest(
  29,
  'Reject HubSpot India record without HubSpot India Private Limited',
  (data) => {
    data['india_suitability.json'].find(ind => ind.product_id === 'prod_hubspot_crm').legal_contracting_entity = 'HubSpot, Inc. (United States)';
  },
  /HubSpot India contracting entity must mention 'HubSpot India Private Limited'/i
);

// Test 30: Non-existent vendor_id in product
runNegativeTest(
  30,
  'Reject product referencing non-existent vendor_id',
  (data) => {
    data['products.json'][0].vendor_id = 'ven_nonexistent_corp';
  },
  /references non-existent vendor_id: ven_nonexistent_corp/i
);

// Test 31: Invalid primary category
runNegativeTest(
  31,
  'Reject invalid primary_category not in canonical taxonomy',
  (data) => {
    data['products.json'][0].primary_category = 'Sales Intelligence & Prospecting Automation';
  },
  /Invalid primary_category in prod_hubspot_crm/i
);

// Test 32: Invalid integration directionality enum
runNegativeTest(
  32,
  'Reject invalid integration directionality enum',
  (data) => {
    data['integrations.json'][0].directionality = 'Two-Way Sync';
  },
  /Invalid directionality in int_batch3_hubspot_google_workspace/i
);

// Test 33: Cohort with fewer than 3 products
runNegativeTest(
  33,
  'Reject cohort with fewer than 3 products',
  (data) => {
    data['products.json'].pop();
  },
  /Batch 3 must contain exactly 3 products/i
);

// Test 34: Unapproved product added to Batch 3
runNegativeTest(
  34,
  'Reject unapproved product added to Batch 3',
  (data) => {
    data['products.json'].push({
      product_id: 'prod_unapproved_crm',
      vendor_id: 'ven_hubspot',
      product_name: 'Unapproved CRM',
      slug: 'unapproved-crm',
      primary_category: 'CRM and Revenue Operations',
      secondary_category: ['sales-automation'],
      product_url: 'https://example.com/crm',
      product_description: 'An unapproved test product record.',
      primary_use_cases: ['Lead management', 'Deal tracking', 'Pipeline reporting'],
      target_customer_segments: ['Startup', 'Growth'],
      deployment_type: 'Cloud / SaaS',
      API_status: 'Documented Public API',
      free_plan_status: 'Available',
      trial_status: 'Free Trial Available'
    });
  },
  /Batch 3 must contain exactly 3 products/i
);

// Test 35: Evidence excerpt too short (< 10 chars)
runNegativeTest(
  35,
  'Reject evidence excerpt too short (< 10 chars)',
  (data) => {
    data['fact_evidence.json'][0].evidence_excerpt = 'Short';
  },
  /excerpt too short or missing/i
);

console.log('\n=== Regression Test Results ===');
console.log(`Total tests executed: ${passedTests + failedTests}`);
console.log(`Passed:               ${passedTests}`);
console.log(`Failed:               ${failedTests}`);

if (failedTests > 0) {
  process.exit(1);
} else {
  console.log(`\nAll ${passedTests} regression tests PASSED successfully!`);
  process.exit(0);
}
