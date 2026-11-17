#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Automated Negative Regression Test Suite for Batch 5 Research Validation.
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 *
 * Tests corruption scenarios and integrity checks against isolated temporary dataset copies
 * without touching working data.
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const { validateDataset } = require('./validate_batch_5_research');

const baseDir = path.join(__dirname, '..');
const canonicalDir = path.join(baseDir, 'data', 'research', 'batch-5');
const sourceRegisterPath = path.join(baseDir, 'docs', 'SOURCE_REGISTER.md');
const manifestPath = path.join(baseDir, 'docs', 'BATCH_5_EVIDENCE_AUDIT_MANIFEST.md');
const defaultReportPath = path.join(baseDir, 'docs', 'PHASE_2_BATCH_5_MANUAL_PRODUCT_PROFILES.md');

console.log('=== Running Batch 5 Research Validation Regression Test Suite ===\n');

// 1. Verify that canonical dataset passes cleanly
const baselineResult = validateDataset(canonicalDir, sourceRegisterPath, manifestPath, defaultReportPath);
if (!baselineResult.passed) {
  console.error('CRITICAL: Canonical dataset failed baseline validation!');
  baselineResult.errors.forEach(e => console.error(`  - ${e}`));
  process.exit(1);
}
console.log('✓ Baseline check PASSED: Canonical dataset is valid with 0 errors.\n');

// Setup isolated temporary directory for negative testing
const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'batch5-regression-'));

let passedTests = 0;
let failedTests = 0;

function runNegativeTest(testId, description, modifierFn, expectedErrorMatcher, customRegisterModifier) {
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
    if (data[f] !== undefined) {
      fs.writeFileSync(path.join(caseDir, f), JSON.stringify(data[f], null, 2), 'utf8');
    }
  }

  let caseSourceRegisterPath = sourceRegisterPath;
  if (customRegisterModifier) {
    caseSourceRegisterPath = path.join(caseDir, 'SOURCE_REGISTER.md');
    let regContent = fs.readFileSync(sourceRegisterPath, 'utf8');
    regContent = customRegisterModifier(regContent);
    fs.writeFileSync(caseSourceRegisterPath, regContent, 'utf8');
  }

  // Run validation
  const result = validateDataset(caseDir, caseSourceRegisterPath, manifestPath, defaultReportPath);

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

// Test 1: Reject Lemlist candidate keyword (Batch 4 conditional hold)
runNegativeTest(
  1,
  'Reject Lemlist candidate keyword appearing in products JSON',
  (data) => {
    data['products.json'][0].product_description += ' Integration with lemlist outbound engine.';
  },
  /Held, gated, or conditional candidate keyword 'lemlist' found in products.json/i
);

// Test 2: Reject ActiveCampaign candidate keyword (Batch 4 conditional hold)
runNegativeTest(
  2,
  'Reject ActiveCampaign candidate keyword appearing in products JSON',
  (data) => {
    data['products.json'][0].product_description += ' Replaces activecampaign marketing automation.';
  },
  /Held, gated, or conditional candidate keyword 'activecampaign' found in products.json/i
);

// Test 3: Reject Saleshandy candidate keyword (Batch 4 administrative hold)
runNegativeTest(
  3,
  'Reject Saleshandy candidate keyword appearing in vendors JSON',
  (data) => {
    data['vendors.json'][0].vendor_name += ' partner of saleshandy';
  },
  /Held, gated, or conditional candidate keyword 'saleshandy' found in vendors.json/i
);

// Test 4: Reject Outreach candidate keyword (Batch 4 administrative hold)
runNegativeTest(
  4,
  'Reject Outreach candidate keyword appearing in products JSON',
  (data) => {
    data['products.json'][0].product_description += ' Competes with outreach sales platform.';
  },
  /Held, gated, or conditional candidate keyword 'outreach' found in products.json/i
);

// Test 5: Reject WebEngage candidate keyword (Batch 4 administrative hold)
runNegativeTest(
  5,
  'Reject WebEngage candidate keyword appearing in products JSON',
  (data) => {
    data['products.json'][0].product_description += ' Competes with webengage customer retention.';
  },
  /Held, gated, or conditional candidate keyword 'webengage' found in products.json/i
);

// Test 6: Reject Factors.ai candidate keyword (Batch 4 administrative hold)
runNegativeTest(
  6,
  'Reject Factors.ai candidate keyword appearing in products JSON',
  (data) => {
    data['products.json'][0].product_description += ' Benchmarked against factors.ai B2B analytics.';
  },
  /Held, gated, or conditional candidate keyword 'factors.ai' found in products.json/i
);

// Test 7: Reject Brevo candidate keyword (Batch 3/4 legal gate)
runNegativeTest(
  7,
  'Reject Brevo candidate keyword appearing in products JSON',
  (data) => {
    data['products.json'][0].product_description += ' Migrated from brevo email.';
  },
  /Held, gated, or conditional candidate keyword 'brevo' found in products.json/i
);

// Test 8: Reject LeadSquared candidate keyword (Batch 3 administrative hold)
runNegativeTest(
  8,
  'Reject LeadSquared candidate keyword appearing in products JSON',
  (data) => {
    data['products.json'][0].product_description += ' Compares with leadsquared CRM.';
  },
  /Held, gated, or conditional candidate keyword 'leadsquared' found in products.json/i
);

// Test 9: Reject unregistered source hostname
runNegativeTest(
  9,
  'Reject unregistered source hostname',
  (data) => {
    data['evidence_sources.json'].push({
      source_id: 'src_batch5_unregistered_demo',
      hostname: 'unregistered-automation-site.com',
      source_category: 'Official Vendor Info',
      source_permission_status: 'approved_manual_only',
      exact_source_url: 'https://unregistered-automation-site.com/pricing',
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

// Test 10: Reject prohibited source hostname (G2)
runNegativeTest(
  10,
  'Reject prohibited source hostname (G2)',
  (data) => {
    data['evidence_sources.json'].push({
      source_id: 'src_batch5_g2_review',
      hostname: 'www.g2.com',
      source_category: 'Category Research',
      source_permission_status: 'approved_manual_only',
      exact_source_url: 'https://www.g2.com/products/zapier/reviews',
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

// Test 11: Reject missing required file
runNegativeTest(
  11,
  'Reject missing required file (vendors.json)',
  (data) => {
    delete data['vendors.json'];
  },
  /Missing required file: vendors.json/i
);

// Test 12: Reject invalid product count (cohort boundary violation)
runNegativeTest(
  12,
  'Reject unexpected product count (8 products instead of 7)',
  (data) => {
    const extra = JSON.parse(JSON.stringify(data['products.json'][0]));
    extra.product_id = 'prod_extra_fake';
    data['products.json'].push(extra);
  },
  /Batch 5 must contain exactly 7 products/i
);

// Test 13: Reject invalid vendor count (cohort boundary violation)
runNegativeTest(
  13,
  'Reject unexpected vendor count (8 vendors instead of 7)',
  (data) => {
    const extra = JSON.parse(JSON.stringify(data['vendors.json'][0]));
    extra.vendor_id = 'ven_extra_fake';
    data['vendors.json'].push(extra);
  },
  /Batch 5 must contain exactly 7 vendors/i
);

// Test 14: Reject unapproved product ID
runNegativeTest(
  14,
  'Reject unapproved product_id',
  (data) => {
    data['products.json'][0].product_id = 'prod_unapproved_id';
  },
  /Unexpected product_id in Batch 5: prod_unapproved_id/i
);

// Test 15: Reject product with invalid primary category
runNegativeTest(
  15,
  'Reject invalid primary_category',
  (data) => {
    data['products.json'][0].primary_category = 'General AI Tools';
  },
  /Invalid primary_category in/i
);

// Test 16: Reject product with fewer than 3 use cases
runNegativeTest(
  16,
  'Reject product with fewer than 3 primary use cases',
  (data) => {
    data['products.json'][0].primary_use_cases = ['Only one use case'];
  },
  /must have at least 3 primary use cases/i
);

// Test 17: Reject publicly listed pricing plan with negative price
runNegativeTest(
  17,
  'Reject publicly listed pricing plan with negative price',
  (data) => {
    const pub = data['pricing_plans.json'].find(p => p.pricing_status === 'Publicly listed');
    pub.listed_price = -25;
  },
  /must have listed_price >= 0/i
);

// Test 18: Reject publicly listed plan with null price
runNegativeTest(
  18,
  'Reject publicly listed pricing plan with null price',
  (data) => {
    const pub = data['pricing_plans.json'].find(p => p.pricing_status === 'Publicly listed');
    pub.listed_price = null;
  },
  /must have listed_price >= 0/i
);

// Test 19: Reject quote-based plan with numerical price
runNegativeTest(
  19,
  'Reject Custom / quote-based pricing plan with non-null listed_price',
  (data) => {
    const quotePlan = data['pricing_plans.json'].find(p => p.pricing_status === 'Custom / quote-based');
    if (quotePlan) quotePlan.listed_price = 5000;
  },
  /must have listed_price = null/i
);

// Test 20: Reject invalid billing interval
runNegativeTest(
  20,
  'Reject invalid billing_interval enum',
  (data) => {
    data['pricing_plans.json'][0].billing_interval = 'Bi-Weekly';
  },
  /Invalid billing_interval/i
);

// Test 21: Reject invalid tax treatment
runNegativeTest(
  21,
  'Reject invalid tax_treatment enum',
  (data) => {
    data['pricing_plans.json'][0].tax_treatment = 'VAT Included';
  },
  /Invalid tax_treatment/i
);

// Test 22: Reject integration with invalid directionality
runNegativeTest(
  22,
  'Reject integration with invalid directionality enum',
  (data) => {
    data['integrations.json'][0].directionality = 'Sideways';
  },
  /Invalid directionality/i
);

// Test 23: Reject integration with invalid trigger model
runNegativeTest(
  23,
  'Reject integration with invalid trigger_model enum',
  (data) => {
    data['integrations.json'][0].trigger_model = 'Random';
  },
  /Invalid trigger_model/i
);

// Test 24: Reject integration referencing non-existent product_id
runNegativeTest(
  24,
  'Reject integration referencing non-existent product_id',
  (data) => {
    data['integrations.json'][0].product_id = 'prod_ghost_product';
  },
  /references non-existent product_id: prod_ghost_product/i
);

// Test 25: Reject India suitability record missing dimension references (<8)
runNegativeTest(
  25,
  'Reject India suitability record with fewer than 8 evidence_references',
  (data) => {
    data['india_suitability.json'][0].evidence_references = ['evd_only_one'];
  },
  /must have exactly 8 dimension evidence_references/i
);

// Test 26: Reject India suitability record with duplicate dimension references
runNegativeTest(
  26,
  'Reject India suitability record with duplicate evidence_references',
  (data) => {
    const firstRef = data['india_suitability.json'][0].evidence_references[0];
    data['india_suitability.json'][0].evidence_references[1] = firstRef;
  },
  /has duplicate evidence references/i
);

// Test 27: Reject fact evidence with invalid entity_type ('PricingPlan')
runNegativeTest(
  27,
  "Reject invalid entity_type ('PricingPlan')",
  (data) => {
    data['fact_evidence.json'][0].entity_type = 'PricingPlan';
  },
  /Invalid entity_type 'PricingPlan'/i
);

// Test 28: Reject fact evidence with invalid claim_type ('product_feature')
runNegativeTest(
  28,
  "Reject invalid claim_type ('product_feature')",
  (data) => {
    data['fact_evidence.json'][0].claim_type = 'product_feature';
  },
  /Invalid claim_type 'product_feature'/i
);

// Test 29: Reject fact evidence excerpt exceeding 300 characters
runNegativeTest(
  29,
  'Reject fact evidence excerpt exceeding 300 characters',
  (data) => {
    data['fact_evidence.json'][0].evidence_excerpt = 'A'.repeat(301);
  },
  /exceeds 300 characters/i
);

// Test 30: Reject fact evidence excerpt shorter than 10 characters
runNegativeTest(
  30,
  'Reject fact evidence excerpt shorter than 10 characters',
  (data) => {
    data['fact_evidence.json'][0].evidence_excerpt = 'Short';
  },
  /excerpt too short or missing/i
);

// Test 31: Reject fact evidence containing synthetic placeholder template
runNegativeTest(
  31,
  'Reject synthetic template pattern [insert pricing details]',
  (data) => {
    data['fact_evidence.json'][0].evidence_excerpt = 'The tier includes [insert pricing details] for customers.';
  },
  /Synthetic template pattern detected/i
);

// Test 32: Reject fact evidence containing email PII
runNegativeTest(
  32,
  'Reject fact evidence containing email PII',
  (data) => {
    data['fact_evidence.json'][0].evidence_excerpt = 'Contact enterprise sales at sales-director@zapier.com for volume pricing.';
  },
  /Possible email PII detected/i
);

// Test 33: Reject fact evidence containing phone number PII
runNegativeTest(
  33,
  'Reject fact evidence containing phone number PII',
  (data) => {
    data['fact_evidence.json'][0].evidence_excerpt = 'Direct line for phone support is +1 (415) 555-0199 during Pacific hours.';
  },
  /Possible phone number PII detected/i
);

// Test 34: Reject fact evidence referencing non-existent source_id
runNegativeTest(
  34,
  'Reject fact evidence referencing non-existent source_id',
  (data) => {
    data['fact_evidence.json'][0].source_id = 'src_batch5_missing_nonexistent';
  },
  /references non-existent source_id/i
);

// Test 35: Reject fact evidence referencing non-existent entity_id
runNegativeTest(
  35,
  'Reject fact evidence referencing unknown product entity_id',
  (data) => {
    const prodEv = data['fact_evidence.json'].find(e => e.entity_type === 'Product');
    if (prodEv) prodEv.entity_id = 'prod_ghost_unknown';
  },
  /references unknown product_id: prod_ghost_unknown/i
);

// Test 36: Reject publication status other than 'Internal only'
runNegativeTest(
  36,
  "Reject publication_status other than 'Internal only'",
  (data) => {
    data['fact_evidence.json'][0].publication_status = 'Public';
  },
  /publication_status must be 'Internal only'/i
);

// Test 37: Reject missing source_section in fact_evidence.json
runNegativeTest(
  37,
  'Reject missing source_section in fact_evidence.json',
  (data) => {
    data['fact_evidence.json'][0].source_section = '';
  },
  /missing source_section/i
);

// Test 38: Reject generic placeholder source_section in fact_evidence.json
runNegativeTest(
  38,
  'Reject generic placeholder source_section in fact_evidence.json',
  (data) => {
    data['fact_evidence.json'][0].source_section = 'Pricing Section';
  },
  /generic placeholder source_section/i
);

// Test 39: Reject source citing hostname outside 13 permitted Batch 5 hostnames
runNegativeTest(
  39,
  'Reject source citing hostname outside 13 permitted Batch 5 hostnames',
  (data) => {
    data['evidence_sources.json'][0].hostname = 'hubspot.com';
    data['evidence_sources.json'][0].exact_source_url = 'https://hubspot.com/';
  },
  /outside the 13 permitted Batch 5 hostnames/i
);

// Test 40: Reject mismatched integration evidence_reference linking to wrong entity_id
runNegativeTest(
  40,
  'Reject mismatched integration evidence_reference linking to wrong entity_id',
  (data) => {
    data['integrations.json'][0].evidence_reference = data['fact_evidence.json'].find(f => f.entity_type === 'Product').evidence_id;
  },
  /has mismatched entity_id|expected 'Integration'/i
);

// Test 41: Reject integration referencing unregistered API_documentation_url hostname
runNegativeTest(
  41,
  'Reject integration referencing unregistered API_documentation_url hostname',
  (data) => {
    data['integrations.json'][0].API_documentation_url = 'https://unregistered-docs.example.com/api';
  },
  /is not registered/i
);

// Test 42: Reject unapproved legal entity jurisdiction for June.so asserting Delaware without evidence
runNegativeTest(
  42,
  'Reject unapproved legal entity jurisdiction for June.so asserting Delaware without evidence',
  (data) => {
    const june = data['vendors.json'].find(v => v.vendor_id === 'ven_june');
    june.associated_legal_entities[0].jurisdiction = 'Delaware, USA';
  },
  /June legal entity improperly asserted Delaware/i
);

// Test 43: Reject Verified against source evidence with Unknown confidence
runNegativeTest(
  43,
  'Reject Verified against source evidence with Unknown confidence',
  (data) => {
    const verified = data['fact_evidence.json'].find(f => f.reviewer_status === 'Verified against source');
    verified.confidence = 'Unknown';
  },
  /must have High or Medium confidence/i
);

// Test 44: Reject candidate cross-contamination with unapproved candidate ID
runNegativeTest(
  44,
  'Reject candidate cross-contamination with unapproved candidate ID',
  (data) => {
    data['vendors.json'][0].candidate_id = 'cand_crm_001';
  },
  /Unexpected candidate_id in Batch 5/i
);

// Test 45: Reject duplicate hostname in Section 6 of Source Register
runNegativeTest(
  45,
  'Reject duplicate hostname in Section 6 of Source Register',
  null,
  /Duplicate hostname in Source Register Section 6/i,
  (regContent) => {
    const match = regContent.match(/(\|\s*1\s*\|\s*`www\.zoho\.com`[\s\S]*?\r?\n)/);
    if (match) {
      return regContent.replace(match[1], match[1] + match[1].replace(/\|\s*1\s*\|/, '| 79 |'));
    }
    return regContent;
  }
);

// Test 46: Reject fewer than 78 hostnames in Section 6 of Source Register
runNegativeTest(
  46,
  'Reject fewer than 78 hostnames in Section 6 of Source Register',
  null,
  /Expected exactly 78 hostnames in Source Register/i,
  (regContent) => {
    const lines = regContent.split(/\r?\n/);
    const idx = lines.findIndex(l => l.includes('| 78 |'));
    if (idx !== -1) {
      lines.splice(idx, 1);
    }
    return lines.join('\n');
  }
);

// Test 47: Reject page-level fallback without an actual title
runNegativeTest(
  47,
  'Reject page-level fallback without an actual title',
  (data) => {
    data['fact_evidence.json'][0].source_section = 'Page-level citation only; exact subsection was not captured in the original evidence record.';
  },
  /generic placeholder source_section|invalid page-level fallback format/i
);

// Test 48: Reject generic data-residency placeholder source_section
runNegativeTest(
  48,
  'Reject generic data-residency placeholder source_section',
  (data) => {
    data['fact_evidence.json'][0].source_section = 'Pricing or data-residency documentation > disclosed hosting locations.';
  },
  /generic placeholder source_section/i
);

// Test 49: Reject June fact evidence claim silently asserting June Technology Inc. for ven_june
runNegativeTest(
  49,
  'Reject June fact evidence claim silently asserting June Technology Inc. for ven_june',
  (data) => {
    const juneFact = data['fact_evidence.json'].find(f => f.entity_id === 'ven_june');
    juneFact.claim_value = 'June Technology Inc. is headquartered in San Francisco, California, USA.';
  },
  /silently asserts 'June Technology Inc\.'/i
);

// Test 50: Reject June fact evidence excerpt citing June Technology Inc. for ven_june
runNegativeTest(
  50,
  'Reject June fact evidence excerpt citing June Technology Inc. for ven_june',
  (data) => {
    const juneFact = data['fact_evidence.json'].find(f => f.entity_id === 'ven_june');
    juneFact.evidence_excerpt = 'June Technology Inc. is incorporated in Delaware and operates from San Francisco, CA.';
  },
  /cites 'June Technology Inc\.'/i
);

// Test 51: Reject page-level fallback missing explicit no-discrete-subsection indication
runNegativeTest(
  51,
  'Reject page-level fallback missing explicit no-discrete-subsection indication',
  (data) => {
    data['fact_evidence.json'][0].source_section = 'Page-level citation: "Zapier Homepage"';
  },
  /invalid page-level fallback format/i
);

// Clean up temporary testing root
try {
  fs.rmSync(tempRoot, { recursive: true, force: true });
} catch {
  // best effort
}

console.log(`\n=== Batch 5 Validation Regression Suite Results ===`);
console.log(`Total tests executed: ${passedTests + failedTests}`);
console.log(`Passed: ${passedTests}`);
console.log(`Failed: ${failedTests}`);

if (failedTests > 0) {
  console.error('\nRegression test suite FAILED.');
  process.exit(1);
} else {
  console.log('\nAll regression tests PASSED successfully!');
  process.exit(0);
}
