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
      accessed_on: '2026-11-14',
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
      accessed_on: '2026-11-14',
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

// Test 5: Brevo keyword appearing in products JSON
runNegativeTest(
  5,
  'Reject Brevo candidate keyword appearing in products JSON',
  (data) => {
    data['products.json'][0].product_description += ' Migrated from Brevo platform.';
  },
  /Held candidate or prohibited keyword 'brevo' found in products.json/i
);

// Test 6: Unregistered source hostname rejected
runNegativeTest(
  6,
  'Reject unregistered source hostname',
  (data) => {
    data['evidence_sources.json'].push({
      source_id: 'src_batch3_unregistered_demo',
      hostname: 'unregistered-vendor-portal.com',
      source_category: 'Official Vendor Info',
      source_permission_status: 'approved_manual_only',
      exact_source_url: 'https://unregistered-vendor-portal.com/pricing',
      accessed_on: '2026-11-14',
      notes: 'Unregistered hostname test.'
    });
  },
  /not registered in docs\/SOURCE_REGISTER.md/i
);

// Test 7: Prohibited Category D source hostname rejected
runNegativeTest(
  7,
  'Reject prohibited source hostname (G2)',
  (data) => {
    data['evidence_sources.json'].push({
      source_id: 'src_batch3_g2_review',
      hostname: 'www.g2.com',
      source_category: 'Category Research',
      source_permission_status: 'approved_manual_only',
      exact_source_url: 'https://www.g2.com/products/hubspot-sales-hub/reviews',
      accessed_on: '2026-11-14',
      notes: 'Testing rejection of prohibited directory.'
    });
  },
  /determination is 'prohibited', expected 'approved_manual_only'/i
);

// Test 8: PII detection in evidence excerpt (email address)
runNegativeTest(
  8,
  'Detect and reject email PII in evidence excerpt',
  (data) => {
    data['fact_evidence.json'][0].evidence_excerpt += ' Contact sales rep at john.doe@hubspot.com for details.';
  },
  /Possible email PII detected in/i
);

// Test 9: PII detection in claim value (email address)
runNegativeTest(
  9,
  'Detect and reject email PII in claim value',
  (data) => {
    data['fact_evidence.json'][0].claim_value += ' Contact: contact.sales@pipedrive.com';
  },
  /Possible email PII detected in/i
);

// Test 10: Unsupported numerical price on quote-based plan (ZoomInfo)
runNegativeTest(
  10,
  'Reject numerical listed_price on custom / quote-based plan',
  (data) => {
    const ziPlan = data['pricing_plans.json'].find(p => p.pricing_id === 'prc_batch3_zoominfo_pro');
    ziPlan.listed_price = 15000;
  },
  /Custom \/ quote-based plan prc_batch3_zoominfo_pro must have listed_price = null/i
);

// Test 11: Missing evidence reference for a pricing plan
runNegativeTest(
  11,
  'Reject pricing plan without corresponding fact_evidence record',
  (data) => {
    data['fact_evidence.json'] = data['fact_evidence.json'].filter(e => e.entity_id !== 'prc_batch3_hubspot_free');
  },
  /Pricing plan prc_batch3_hubspot_free has no linked evidence in fact_evidence.json/i
);

// Test 12: Missing evidence reference for an integration
runNegativeTest(
  12,
  'Reject integration referencing non-existent evidence_reference',
  (data) => {
    data['integrations.json'][0].evidence_reference = 'evd_batch3_nonexistent_reference';
  },
  /references missing evidence_reference: evd_batch3_nonexistent_reference/i
);

// Test 13: Incomplete India suitability dimension coverage (< 8 references)
runNegativeTest(
  13,
  'Reject India suitability record with fewer than 8 evidence references',
  (data) => {
    data['india_suitability.json'][0].evidence_references.pop();
  },
  /must have exactly 8 dimension evidence_references/i
);

// Test 14: Non-existent vendor_id in product
runNegativeTest(
  14,
  'Reject product referencing non-existent vendor_id',
  (data) => {
    data['products.json'][0].vendor_id = 'ven_nonexistent_corp';
  },
  /references non-existent vendor_id: ven_nonexistent_corp/i
);

// Test 15: Invalid primary category
runNegativeTest(
  15,
  'Reject invalid primary_category not in canonical taxonomy',
  (data) => {
    data['products.json'][0].primary_category = 'Sales Intelligence & Prospecting Automation';
  },
  /Invalid primary_category in prod_hubspot_crm/i
);

// Test 16: Invalid integration directionality enum
runNegativeTest(
  16,
  'Reject invalid integration directionality enum',
  (data) => {
    data['integrations.json'][0].directionality = 'Two-Way Sync';
  },
  /Invalid directionality in int_batch3_hubspot_google_workspace/i
);

// Test 17: Invalid integration trigger_model enum
runNegativeTest(
  17,
  'Reject invalid integration trigger_model enum',
  (data) => {
    data['integrations.json'][0].trigger_model = 'Webhook Push';
  },
  /Invalid trigger_model in int_batch3_hubspot_google_workspace/i
);

// Test 18: Non-internal publication status in evidence
runNegativeTest(
  18,
  'Reject publication_status other than Internal only',
  (data) => {
    data['fact_evidence.json'][0].publication_status = 'Public Draft';
  },
  /publication_status must be 'Internal only'/i
);

// Test 19: Invalid verified_at date format in evidence
runNegativeTest(
  19,
  'Reject invalid verified_at date format',
  (data) => {
    data['fact_evidence.json'][0].verified_at = '14-11-2026';
  },
  /Invalid verified_at date format in/i
);

// Test 20: Duplicate pricing_id
runNegativeTest(
  20,
  'Reject duplicate pricing_id in pricing_plans.json',
  (data) => {
    data['pricing_plans.json'].push({ ...data['pricing_plans.json'][0] });
  },
  /Duplicate pricing_id:/i
);

// Test 21: Duplicate evidence_id
runNegativeTest(
  21,
  'Reject duplicate evidence_id in fact_evidence.json',
  (data) => {
    data['fact_evidence.json'].push({ ...data['fact_evidence.json'][0] });
  },
  /Duplicate or missing evidence_id/i
);

// Test 22: Missing legal entity in vendor
runNegativeTest(
  22,
  'Reject vendor with missing associated_legal_entities',
  (data) => {
    data['vendors.json'][0].associated_legal_entities = [];
  },
  /must have associated_legal_entities/i
);

// Test 23: Less than 4 products in Batch 3
runNegativeTest(
  23,
  'Reject cohort with fewer than 4 products',
  (data) => {
    data['products.json'].pop();
  },
  /Batch 3 must contain exactly 4 products/i
);

// Test 24: Unapproved product added to Batch 3
runNegativeTest(
  24,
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
  /Batch 3 must contain exactly 4 products/i
);

// Test 25: Evidence excerpt too short (< 10 chars)
runNegativeTest(
  25,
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
  console.log('\nAll 25 regression tests PASSED successfully!');
  process.exit(0);
}

