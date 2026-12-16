#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Automated Negative Regression Test Suite for Batch 1 Research Validation.
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 *
 * Tests all ten audit corruption scenarios plus twelve additional integrity checks
 * against isolated temporary dataset copies without touching the working data.
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const { validateDataset } = require('./validate_batch_1_research');

const baseDir = path.join(__dirname, '..');
const canonicalDir = path.join(baseDir, 'data', 'research', 'batch-1');
const sourceRegisterPath = path.join(baseDir, 'docs', 'SOURCE_REGISTER.md');

console.log('=== Running Research Validation Regression Test Suite ===\n');

// 1. Verify that canonical dataset passes cleanly
const baselineResult = validateDataset(canonicalDir, sourceRegisterPath);
if (!baselineResult.passed) {
  console.error('CRITICAL: Canonical dataset failed baseline validation!');
  baselineResult.errors.forEach(e => console.error(`  - ${e}`));
  process.exit(1);
}
console.log('✓ Baseline check PASSED: Canonical dataset is valid with 0 errors.\n');

// Setup isolated temporary directory for negative testing
const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'batch1-regression-'));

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
  modifierFn(data);

  // Write modified dataset
  for (const f of requiredFiles) {
    fs.writeFileSync(path.join(caseDir, f), JSON.stringify(data[f], null, 2), 'utf8');
  }

  // Run validation on corrupted copy
  const result = validateDataset(caseDir, sourceRegisterPath);

  if (result.passed) {
    console.error(`✗ [FAIL] Test ${testId}: ${description} - Validator incorrectly ACCEPTED corrupted dataset!`);
    failedTests++;
    return;
  }

  const matched = result.errors.some(err => {
    if (typeof expectedErrorMatcher === 'string') {
      return err.toLowerCase().includes(expectedErrorMatcher.toLowerCase());
    } else if (expectedErrorMatcher instanceof RegExp) {
      return expectedErrorMatcher.test(err);
    }
    return false;
  });

  if (!matched) {
    console.error(`✗ [FAIL] Test ${testId}: ${description} - Rejected, but did not match expected error pattern.`);
    console.error(`  Expected: ${expectedErrorMatcher}`);
    console.error(`  Actual errors:`);
    result.errors.forEach(e => console.error(`    - ${e}`));
    failedTests++;
  } else {
    console.log(`✓ [PASS] Test ${testId}: ${description}`);
    passedTests++;
  }
}

try {
  // Scenario 1: Changing a pricing plan price without updating matching evidence
  runNegativeTest(
    1,
    'Changing a pricing plan price without updating matching evidence',
    (data) => {
      // Modify Freshsales Growth Monthly price from 11.0 to 19.99
      const plan = data['pricing_plans.json'].find(p => p.pricing_id === 'prc_freshsales_growth_monthly');
      plan.listed_price = 19.99;
    },
    /Price mismatch|listed_price/i
  );

  // Scenario 2: Changing a Pricing evidence claim value without matching the pricing record
  runNegativeTest(
    2,
    'Changing a Pricing evidence claim value without matching the pricing record',
    (data) => {
      // Modify Freshsales Growth Monthly evidence claim value to $25.00
      const evd = data['fact_evidence.json'].find(e => e.entity_id === 'prc_freshsales_growth_monthly');
      evd.claim_value = 'Freshsales Growth is listed at $25.00 USD (Monthly).';
    },
    /Price claim mismatch|Price mismatch/i
  );

  // Scenario 3: Changing India support hours without updating supporting evidence
  runNegativeTest(
    3,
    'Changing India support hours without updating supporting evidence',
    (data) => {
      // Change support_hours in Freshsales India suitability record
      const ind = data['india_suitability.json'].find(i => i.product_id === 'prod_freshsales');
      ind.support_hours = '24x7 IST round-the-clock support';
    },
    /India suitability dimension 'support_hours' mismatch/i
  );

  // Scenario 4: Reusing duplicate India evidence references to satisfy the required count
  runNegativeTest(
    4,
    'Reusing duplicate India evidence references to satisfy the required count',
    (data) => {
      // Duplicate an evidence reference in Freshsales India suitability
      const ind = data['india_suitability.json'].find(i => i.product_id === 'prod_freshsales');
      ind.evidence_references[1] = ind.evidence_references[0];
    },
    /Duplicate evidence references detected/i
  );

  // Scenario 5: Changing integration directionality without updating evidence
  runNegativeTest(
    5,
    'Changing integration directionality without updating evidence',
    (data) => {
      // Change Gmail integration directionality to Inbound without updating evidence
      const intg = data['integrations.json'].find(i => i.integration_id === 'int_freshsales_gmail');
      intg.directionality = 'Inbound';
    },
    /directionality 'Inbound' is not reflected in evidence/i
  );

  // Scenario 6: Changing target customer segments without updating product evidence
  runNegativeTest(
    6,
    'Changing target customer segments without updating product evidence',
    (data) => {
      // Add Enterprise segment to Instantly without updating evidence
      const prod = data['products.json'].find(p => p.product_id === 'prod_instantly');
      prod.target_customer_segments.push('Enterprise');
    },
    /target_customer_segments evidence claim mismatch|customer segment/i
  );

  // Scenario 7: Breaking a nested legal-entity evidence reference
  runNegativeTest(
    7,
    'Breaking a nested legal-entity evidence reference',
    (data) => {
      // Break the US legal entity reference in Freshworks
      const ven = data['vendors.json'].find(v => v.vendor_id === 'ven_freshworks');
      ven.associated_legal_entities[0].evidence_reference = 'evd_nonexistent_legal_ref';
    },
    /Broken nested legal-entity evidence reference/i
  );

  // Scenario 8: Replacing a pricing source with an unregistered hostname
  runNegativeTest(
    8,
    'Replacing a pricing source with an unregistered hostname',
    (data) => {
      // Change pricing source to unknown domain
      const plan = data['pricing_plans.json'][0];
      plan.pricing_source = 'https://unregistered-pricing-tracker.org/plans';
    },
    /is not registered in docs\/SOURCE_REGISTER\.md/i
  );

  // Scenario 9: Changing source category to one that differs from the Source Register
  runNegativeTest(
    9,
    'Changing source category to one that differs from the Source Register',
    (data) => {
      // Change Freshworks corporate source category to Category Research
      const src = data['evidence_sources.json'].find(s => s.source_id === 'src_batch1_freshworks_corporate');
      src.source_category = 'Category Research';
    },
    /does not match registered category/i
  );

  // Scenario 10: Adding duplicate Pricing evidence records for an existing pricing plan
  runNegativeTest(
    10,
    'Adding duplicate Pricing evidence records for an existing pricing plan',
    (data) => {
      // Add duplicate Pricing evidence for Freshsales Free
      const originalEvd = data['fact_evidence.json'].find(e => e.entity_id === 'prc_freshsales_free');
      const dup = { ...originalEvd, evidence_id: 'evd_batch1_freshsales_prc_free_dup' };
      data['fact_evidence.json'].push(dup);
    },
    /Duplicate Pricing evidence records/i
  );

  // Scenario 11: Missing evidence
  runNegativeTest(
    11,
    'Missing evidence for a pricing plan',
    (data) => {
      // Remove Pricing evidence for Freshsales Free
      data['fact_evidence.json'] = data['fact_evidence.json'].filter(e => e.entity_id !== 'prc_freshsales_free');
    },
    /lacks corresponding Pricing evidence record/i
  );

  // Scenario 12: Invalid foreign keys
  runNegativeTest(
    12,
    'Invalid foreign key in product.vendor_id',
    (data) => {
      const prod = data['products.json'][0];
      prod.vendor_id = 'ven_nonexistent_vendor';
    },
    /Unresolved vendor_id in product/i
  );

  // Scenario 13: Unsupported active prices (Publicly listed plan with null price)
  runNegativeTest(
    13,
    'Unsupported active prices (Publicly listed plan with null price)',
    (data) => {
      const plan = data['pricing_plans.json'].find(p => p.pricing_id === 'prc_freshsales_growth_monthly');
      plan.listed_price = null;
    },
    /must have a numeric listed_price/i
  );

  // Scenario 14: Unknown source hostnames in evidence sources
  runNegativeTest(
    14,
    'Unknown source hostname in evidence_sources.json',
    (data) => {
      const src = data['evidence_sources.json'][0];
      src.hostname = 'unregistered-domain-123.com';
      src.exact_source_url = 'https://unregistered-domain-123.com/page';
    },
    /is not dynamically registered in docs\/SOURCE_REGISTER\.md/i
  );

  // Scenario 15: Permission mismatch in evidence sources
  runNegativeTest(
    15,
    'Permission mismatch in evidence sources (source marked prohibited in register)',
    (data) => {
      // LinkedIn is prohibited in SOURCE_REGISTER.md
      const src = data['evidence_sources.json'][0];
      src.hostname = 'www.linkedin.com';
      src.exact_source_url = 'https://www.linkedin.com/company/freshworks';
    },
    /has determination 'prohibited', expected 'approved_manual_only'/i
  );

  // Scenario 16: Duplicate evidence IDs
  runNegativeTest(
    16,
    'Duplicate evidence IDs in fact_evidence.json',
    (data) => {
      const dup = { ...data['fact_evidence.json'][0] };
      data['fact_evidence.json'].push(dup);
    },
    /Duplicate or missing evidence_id/i
  );

  // Scenario 17: Wrong evidence entity types
  runNegativeTest(
    17,
    'Wrong evidence entity type referencing a pricing plan',
    (data) => {
      const evd = data['fact_evidence.json'].find(e => e.entity_id === 'prc_freshsales_free');
      evd.entity_type = 'Vendor';
    },
    /fact_evidence .* references non-existent vendor_id/i
  );

  // Scenario 18: Incorrect India field coverage (missing a required dimension)
  runNegativeTest(
    18,
    'Incorrect India field coverage (less than 8 dimensions)',
    (data) => {
      const ind = data['india_suitability.json'][0];
      ind.evidence_references.pop(); // Remove 8th reference
    },
    /must have evidence_references array with exactly 8 field-level claims/i
  );

  // Scenario 19: Missing legal-entity evidence reference
  runNegativeTest(
    19,
    'Missing legal-entity evidence reference',
    (data) => {
      const ven = data['vendors.json'][0];
      ven.associated_legal_entities[0].evidence_reference = '';
    },
    /Missing evidence_reference in associated_legal_entities/i
  );

  // Scenario 20: Invalid calendar dates (e.g. February 31)
  runNegativeTest(
    20,
    'Invalid calendar dates (February 31)',
    (data) => {
      const evd = data['fact_evidence.json'][0];
      evd.verified_at = '2026-02-31';
    },
    /Invalid or impossible calendar date in verified_at/i
  );

  // Scenario 21: Brevo appearing in research data
  runNegativeTest(
    21,
    'Brevo appearing in research data',
    (data) => {
      data['products.json'][0].product_description += ' Competes with Brevo marketing.';
    },
    /Brevo is strictly excluded from Batch 1 profiling/i
  );

  // Scenario 22: Publication status other than Internal only
  runNegativeTest(
    22,
    'Publication status other than Internal only',
    (data) => {
      const evd = data['fact_evidence.json'][0];
      evd.publication_status = 'Approved for publication';
    },
    /All Batch 1 claims must have publication_status = 'Internal only'/i
  );

  // Scenario 23: Missing reviewer_status in fact_evidence
  runNegativeTest(
    23,
    'Missing reviewer_status in fact_evidence',
    (data) => {
      delete data['fact_evidence.json'][0].reviewer_status;
    },
    /missing or invalid reviewer_status/i
  );

  // Scenario 24: Unknown trigger_model in Verified Batch 1 integration
  runNegativeTest(
    24,
    'Unknown trigger_model in Verified Batch 1 integration',
    (data) => {
      const verifiedIntg = data['integrations.json'].find(i => i.verification_status === 'Verified');
      verifiedIntg.trigger_model = 'Unknown';
    },
    /must define a concrete non-Unknown trigger_model/i
  );

  // Scenario 25: Missing canonical API_documentation_url on a Verified Batch 1 integration
  runNegativeTest(
    25,
    'Verified Batch 1 integration without canonical API_documentation_url',
    (data) => {
      const verifiedIntg = data['integrations.json'].find(i => i.verification_status === 'Verified');
      verifiedIntg.API_documentation_url = null;
    },
    /must define a canonical API_documentation_url/i
  );

} finally {
  // Clean up temporary directory
  try {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  } catch {
    // Ignore cleanup errors on windows locks
  }
}

console.log('\n=== Regression Test Results ===');
console.log(`Total tests executed: ${passedTests + failedTests}`);
console.log(`Passed:               ${passedTests}`);
console.log(`Failed:               ${failedTests}`);

if (failedTests > 0) {
  console.error(`\nTest suite FAILED with ${failedTests} failing tests.`);
  process.exit(1);
}

console.log(`\nAll ${passedTests} regression tests PASSED successfully!`);
process.exit(0);
