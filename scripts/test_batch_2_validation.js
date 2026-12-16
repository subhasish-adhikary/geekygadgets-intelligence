#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Automated Negative Regression Test Suite for Batch 2 Research Validation.
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 *
 * Tests all corruption scenarios plus additional integrity checks
 * against isolated temporary dataset copies without touching the working data.
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const assert = require('assert');
const { validateDataset } = require('./validate_batch_2_research');

const baseDir = path.join(__dirname, '..');
const canonicalDir = path.join(baseDir, 'data', 'research', 'batch-2');
const sourceRegisterPath = path.join(baseDir, 'docs', 'SOURCE_REGISTER.md');
const manifestPath = path.join(baseDir, 'docs', 'BATCH_2_EVIDENCE_AUDIT_MANIFEST.md');
const defaultReportPath = path.join(baseDir, 'docs', 'PHASE_1_2_3_BATCH_2_MANUAL_PRODUCT_PROFILES.md');

console.log('=== Running Batch 2 Research Validation Regression Test Suite ===\n');

// 1. Verify that canonical dataset passes cleanly
const baselineResult = validateDataset(canonicalDir, sourceRegisterPath, manifestPath, defaultReportPath);
if (!baselineResult.passed) {
  console.error('CRITICAL: Canonical dataset failed baseline validation!');
  baselineResult.errors.forEach(e => console.error(`  - ${e}`));
  process.exit(1);
}
console.log('✓ Baseline check PASSED: Canonical dataset is valid with 0 errors.\n');

// Setup isolated temporary directory for negative testing
const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'batch2-regression-'));

let passedTests = 0;
let failedTests = 0;

function runNegativeTest(testId, description, modifierFn, expectedErrorMatcher, manifestModifierFn = null, reportModifierFn = null) {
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

  let targetManifestPath = manifestPath;
  if (manifestModifierFn) {
    const rawManifest = fs.readFileSync(manifestPath, 'utf8');
    const modifiedManifest = manifestModifierFn(rawManifest);
    targetManifestPath = path.join(caseDir, 'BATCH_2_EVIDENCE_AUDIT_MANIFEST.md');
    fs.writeFileSync(targetManifestPath, modifiedManifest, 'utf8');
  }

  let targetReportPath = defaultReportPath;
  if (reportModifierFn) {
    const rawReport = fs.readFileSync(defaultReportPath, 'utf8');
    const modifiedReport = reportModifierFn(rawReport);
    targetReportPath = path.join(caseDir, 'PHASE_1_2_3_BATCH_2_MANUAL_PRODUCT_PROFILES.md');
    fs.writeFileSync(targetReportPath, modifiedReport, 'utf8');
  }

  // Run validation on corrupted copy
  const result = validateDataset(caseDir, sourceRegisterPath, targetManifestPath, targetReportPath);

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

function runPositiveTest(testId, description, modifierFn, manifestModifierFn, reportModifierFn) {
  const caseDir = path.join(tempRoot, `pos_case_${testId}`);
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

  const data = {};
  for (const f of requiredFiles) {
    data[f] = JSON.parse(fs.readFileSync(path.join(canonicalDir, f), 'utf8'));
  }

  if (modifierFn) {
    modifierFn(data);
  }

  for (const f of requiredFiles) {
    fs.writeFileSync(path.join(caseDir, f), JSON.stringify(data[f], null, 2), 'utf8');
  }

  let targetManifestPath = manifestPath;
  if (manifestModifierFn) {
    const rawManifest = fs.readFileSync(manifestPath, 'utf8');
    const modifiedManifest = manifestModifierFn(rawManifest);
    targetManifestPath = path.join(caseDir, 'BATCH_2_EVIDENCE_AUDIT_MANIFEST.md');
    fs.writeFileSync(targetManifestPath, modifiedManifest, 'utf8');
  }

  let targetReportPath = defaultReportPath;
  if (reportModifierFn) {
    const rawReport = fs.readFileSync(defaultReportPath, 'utf8');
    const modifiedReport = reportModifierFn(rawReport);
    targetReportPath = path.join(caseDir, 'PHASE_1_2_3_BATCH_2_MANUAL_PRODUCT_PROFILES.md');
    fs.writeFileSync(targetReportPath, modifiedReport, 'utf8');
  }

  const result = validateDataset(caseDir, sourceRegisterPath, targetManifestPath, targetReportPath);

  if (!result.passed) {
    console.error(`✗ [FAIL] Test ${testId}: ${description} - Validator incorrectly REJECTED valid dataset!`);
    result.errors.forEach(e => console.error(`    - ${e}`));
    failedTests++;
    return;
  }

  console.log(`✓ [PASS] Test ${testId}: ${description}`);
  passedTests++;
}

try {
  // Scenario 1: Changing a pricing plan price without updating matching evidence
  runNegativeTest(
    1,
    'Changing a pricing plan price without updating matching evidence',
    (data) => {
      const plan = data['pricing_plans.json'].find(p => p.pricing_id === 'prc_zohocrm_standard_monthly');
      plan.listed_price = 45.0;
    },
    /Price mismatch|listed_price/i
  );

  // Scenario 2: Changing a Pricing evidence claim value without matching the pricing record
  runNegativeTest(
    2,
    'Changing a Pricing evidence claim value without matching the pricing record',
    (data) => {
      const evd = data['fact_evidence.json'].find(e => e.entity_id === 'prc_zohocrm_standard_monthly');
      evd.claim_value = 'Standard (Monthly) is listed at $99.00 USD (Monthly).';
    },
    /Price claim mismatch|Price mismatch/i
  );

  // Scenario 3: Changing India support hours without updating supporting evidence
  runNegativeTest(
    3,
    'Changing India support hours without updating supporting evidence',
    (data) => {
      const ind = data['india_suitability.json'].find(i => i.product_id === 'prod_zoho_crm');
      ind.support_hours = '24x7 round-the-clock emergency support';
    },
    /India suitability dimension 'support_hours' mismatch/i
  );

  // Scenario 4: Reusing duplicate India evidence references within a product
  runNegativeTest(
    4,
    'Reusing duplicate India evidence references within a product',
    (data) => {
      const ind = data['india_suitability.json'].find(i => i.product_id === 'prod_zoho_crm');
      ind.evidence_references[1] = ind.evidence_references[0];
    },
    /Duplicate evidence references detected/i
  );

  // Scenario 5: Changing integration directionality without updating evidence
  runNegativeTest(
    5,
    'Changing integration directionality without updating evidence',
    (data) => {
      const intg = data['integrations.json'].find(i => i.integration_id === 'int_zohocrm_google_workspace');
      intg.directionality = 'Inbound';
      intg.data_flow_direction = 'Inbound';
    },
    /directionality, data flow or trigger model is not reflected in evidence claim_value/i
  );

  // Scenario 6: Changing target customer segments without updating product evidence
  runNegativeTest(
    6,
    'Changing target customer segments without updating product evidence',
    (data) => {
      const prod = data['products.json'].find(p => p.product_id === 'prod_smartlead');
      prod.target_customer_segments.push('Enterprise');
    },
    /target_customer_segments evidence claim mismatch|customer segment/i
  );

  // Scenario 7: Breaking a nested legal-entity evidence reference
  runNegativeTest(
    7,
    'Breaking a nested legal-entity evidence reference',
    (data) => {
      const ven = data['vendors.json'].find(v => v.vendor_id === 'ven_zoho');
      ven.associated_legal_entities[0].evidence_reference = 'evd_nonexistent_legal_ref';
    },
    /Broken nested legal-entity evidence reference/i
  );

  // Scenario 8: Replacing a pricing source with an unregistered hostname
  runNegativeTest(
    8,
    'Replacing a pricing source with an unregistered hostname',
    (data) => {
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
      const src = data['evidence_sources.json'].find(s => s.source_id === 'src_batch2_zoho_corporate');
      src.source_category = 'Category Research';
    },
    /does not match registered category/i
  );

  // Scenario 10: Adding duplicate Pricing evidence records for an existing pricing plan
  runNegativeTest(
    10,
    'Adding duplicate Pricing evidence records for an existing pricing plan',
    (data) => {
      const originalEvd = data['fact_evidence.json'].find(e => e.entity_id === 'prc_zohocrm_free');
      const dup = { ...originalEvd, evidence_id: 'evd_batch2_zohocrm_prc_free_dup' };
      data['fact_evidence.json'].push(dup);
    },
    /Duplicate Pricing evidence records/i
  );

  // Scenario 11: Missing evidence for a pricing plan
  runNegativeTest(
    11,
    'Missing evidence for a pricing plan',
    (data) => {
      data['fact_evidence.json'] = data['fact_evidence.json'].filter(e => e.entity_id !== 'prc_zohocrm_free');
    },
    /lacks corresponding Pricing evidence record/i
  );

  // Scenario 12: Invalid foreign key in product.vendor_id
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
      const plan = data['pricing_plans.json'].find(p => p.pricing_id === 'prc_zohocrm_standard_monthly');
      plan.listed_price = null;
    },
    /must have a numeric listed_price/i
  );

  // Scenario 14: Unknown source hostname in evidence_sources.json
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

  // Scenario 15: Permission mismatch in evidence sources (source marked prohibited in register)
  runNegativeTest(
    15,
    'Permission mismatch in evidence sources (source marked prohibited in register)',
    (data) => {
      const src = data['evidence_sources.json'][0];
      src.hostname = 'www.linkedin.com';
      src.exact_source_url = 'https://www.linkedin.com/company/zoho';
    },
    /has determination 'prohibited', expected 'approved_manual_only'/i
  );

  // Scenario 16: Duplicate evidence IDs in fact_evidence.json
  runNegativeTest(
    16,
    'Duplicate evidence IDs in fact_evidence.json',
    (data) => {
      const dup = { ...data['fact_evidence.json'][0] };
      data['fact_evidence.json'].push(dup);
    },
    /Duplicate or missing evidence_id/i
  );

  // Scenario 17: Wrong evidence entity type referencing a pricing plan
  runNegativeTest(
    17,
    'Wrong evidence entity type referencing a pricing plan',
    (data) => {
      const evd = data['fact_evidence.json'].find(e => e.entity_id === 'prc_zohocrm_free');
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
      ind.evidence_references.pop();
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

  // Scenario 20: Invalid calendar dates (February 31)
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
    /Brevo is strictly excluded from research profiling/i
  );

  // Scenario 22: Publication status other than Internal only
  runNegativeTest(
    22,
    'Publication status other than Internal only',
    (data) => {
      const evd = data['fact_evidence.json'][0];
      evd.publication_status = 'Approved for publication';
    },
    /All Batch 2 claims must have publication_status = 'Internal only'/i
  );

  // Scenario 23: Synthetic generated excerpts (artificial template pattern in evidence_excerpt)
  runNegativeTest(
    23,
    'Synthetic generated excerpts with artificial template pattern',
    (data) => {
      data['fact_evidence.json'][0].evidence_excerpt = 'Official technical documentation confirms the integration setup.';
    },
    /Synthetic template pattern detected/i
  );

  // Scenario 24: Unsupported integration directionality (Bi-directional without two-way sync evidence)
  runNegativeTest(
    24,
    'Unsupported integration directionality (Bi-directional without two-way sync evidence)',
    (data) => {
      const intg = data['integrations.json'].find(i => i.integration_id === 'int_smartlead_webhooks');
      intg.directionality = 'Bi-directional';
    },
    /Bi-directional integration .* lacks documented two-way sync evidence/i
  );

  // Scenario 25: Incorrect native vs third-party mechanism (Native claiming Zapier connector)
  runNegativeTest(
    25,
    'Incorrect native vs third-party mechanism (Native integration using third-party connector in evidence)',
    (data) => {
      const intg = data['integrations.json'].find(i => i.integration_id === 'int_customerio_zapier');
      intg.integration_type = 'Native integration';
    },
    /Native integration .* incorrectly uses third-party connector mechanism/i
  );

  // Scenario 26: Missing plan dependency in integration
  runNegativeTest(
    26,
    'Missing plan dependency in integration',
    (data) => {
      const intg = data['integrations.json'][0];
      delete intg.plan_dependency;
    },
    /Missing plan_dependency in integration/i
  );

  // Scenario 27: India field linked to evidence for a different field
  runNegativeTest(
    27,
    'India field linked to evidence for a different field (mismatched dimension coverage)',
    (data) => {
      const ind = data['india_suitability.json'].find(i => i.product_id === 'prod_zoho_crm');
      ind.evidence_references[1] = 'evd_batch2_zoho_ind_hours';
    },
    /Duplicate evidence references detected|lacks evidence covering dimension 'INR_billing_status'/i
  );

  // Scenario 28: Unsupported tax treatment on foreign vendor (GST Documented on overseas entity)
  runNegativeTest(
    28,
    'Unsupported tax treatment on foreign vendor (GST Documented on overseas entity)',
    (data) => {
      const plan = data['pricing_plans.json'].find(p => p.product_id === 'prod_apollo');
      plan.tax_treatment = 'GST Documented / Added at Checkout';
    },
    /Unsupported tax treatment: 'GST Documented \/ Added at Checkout'/i
  );

  // Scenario 29: Missing canonical vendor entity role
  runNegativeTest(
    29,
    'Missing canonical vendor entity role in associated_legal_entities',
    (data) => {
      const ven = data['vendors.json'][0];
      delete ven.associated_legal_entities[0].entity_role;
    },
    /Invalid or missing entity_role in associated_legal_entities/i
  );

  // Scenario 30: Missing canonical pricing field (annual_commitment)
  runNegativeTest(
    30,
    'Missing canonical pricing field (annual_commitment)',
    (data) => {
      const plan = data['pricing_plans.json'][0];
      delete plan.annual_commitment;
    },
    /Missing or non-boolean annual_commitment in pricing plan/i
  );

  // Scenario 31: Missing canonical pricing field (usage_limits)
  runNegativeTest(
    31,
    'Missing canonical pricing field (usage_limits)',
    (data) => {
      const plan = data['pricing_plans.json'][0];
      delete plan.usage_limits;
    },
    /Missing or empty usage_limits in pricing plan/i
  );

  // Scenario 32: Missing canonical integration field (target_product_or_service)
  runNegativeTest(
    32,
    'Missing canonical integration field (target_product_or_service)',
    (data) => {
      const intg = data['integrations.json'][0];
      delete intg.target_product_or_service;
    },
    /Missing target_product_or_service in integration/i
  );

  // Scenario 33: False High confidence on weak/unavailable evidence (Vendor-claimed integration with High confidence)
  runNegativeTest(
    33,
    'False High confidence on weak/unavailable evidence (Vendor-claimed integration with High confidence)',
    (data) => {
      const evd = data['fact_evidence.json'].find(e => e.evidence_id === 'evd_batch2_customerio_int_zapier');
      evd.confidence = 'High';
    },
    /Vendor-claimed integration .* cannot have High confidence/i
  );

  // Scenario 34: False High confidence on unconfirmed India dimension (Unknown INR billing with High confidence)
  runNegativeTest(
    34,
    'False High confidence on unconfirmed India dimension (Unknown INR billing with High confidence)',
    (data) => {
      const evd = data['fact_evidence.json'].find(e => e.evidence_id === 'evd_batch2_apollo_ind_inr');
      evd.confidence = 'High';
    },
    /India suitability dimension 'INR_billing_status' is 'unknown' for prod_apollo and cannot have High confidence/i
  );

  // Scenario 35: Misattributed local data coverage on CRM / first-party workflow platform
  runNegativeTest(
    35,
    'Misattributed local data coverage on CRM / first-party workflow platform',
    (data) => {
      const ind = data['india_suitability.json'].find(i => i.product_id === 'prod_customerio');
      ind.India_data_coverage = 'Moderate (Global aggregation with India samples)';
    },
    /Product prod_customerio in category 'Marketing Automation and ABM' operates on first-party data; India_data_coverage must be 'Not applicable'/i
  );

  // Scenario 36: Manifest entry missing for an active evidence record
  runNegativeTest(
    36,
    'Manifest entry missing for an active evidence record',
    null,
    /fact_evidence record evd_batch2_zoho_corp_primary lacks corresponding entry in BATCH_2_EVIDENCE_AUDIT_MANIFEST\.md/i,
    (raw) => raw.replace(/\| `evd_batch2_zoho_corp_primary` \|[^\n]*\n/, '')
  );

  // Scenario 37: Manifest entry marked Partially supported having High confidence in fact_evidence.json
  runNegativeTest(
    37,
    'Manifest entry marked Partially supported having High confidence in fact_evidence.json',
    null,
    /Manifest entry evd_batch2_zoho_corp_primary has reviewer status 'Partially supported' and cannot have High confidence/i,
    (raw) => raw.replace(
      '| `evd_batch2_zoho_corp_primary` | Vendor | `ven_zoho` | https://www.zoho.com/ | About Zoho - Global Corporate Headquarters | Source-grounded paraphrase | Verified against source | High |',
      '| `evd_batch2_zoho_corp_primary` | Vendor | `ven_zoho` | https://www.zoho.com/ | About Zoho - Global Corporate Headquarters | Source-grounded paraphrase | Partially supported | High |'
    )
  );

  // Scenario 38: Manifest entry marked Unsupported appearing in active fact_evidence.json
  runNegativeTest(
    38,
    'Manifest entry marked Unsupported appearing in active fact_evidence.json',
    (data) => {
      const evd = { ...data['fact_evidence.json'][0], evidence_id: 'evd_batch2_apollo_int_linkedin' };
      data['fact_evidence.json'].push(evd);
    },
    /Unsupported evidence evd_batch2_apollo_int_linkedin must not be present in active fact_evidence\.json/i
  );

  // Scenario 39: Manifest entry with invalid reviewer status
  runNegativeTest(
    39,
    'Manifest entry with invalid reviewer status',
    null,
    /Invalid reviewer status 'Approved' for manifest entry evd_batch2_zoho_corp_primary/i,
    (raw) => raw.replace(
      '| `evd_batch2_zoho_corp_primary` | Vendor | `ven_zoho` | https://www.zoho.com/ | About Zoho - Global Corporate Headquarters | Source-grounded paraphrase | Verified against source | High |',
      '| `evd_batch2_zoho_corp_primary` | Vendor | `ven_zoho` | https://www.zoho.com/ | About Zoho - Global Corporate Headquarters | Source-grounded paraphrase | Approved | High |'
    )
  );

  // Scenario 40: Invalid integration data_flow_direction enum
  runNegativeTest(
    40,
    'Invalid integration data_flow_direction enum',
    (data) => {
      const intg = data['integrations.json'][0];
      intg.data_flow_direction = 'InvalidFlowDirection';
    },
    /Invalid data_flow_direction in int_zohocrm_google_workspace: InvalidFlowDirection/i
  );

  // Scenario 41: Invalid integration trigger_model enum
  runNegativeTest(
    41,
    'Invalid integration trigger_model enum',
    (data) => {
      const intg = data['integrations.json'][0];
      intg.trigger_model = 'InvalidTrigger';
    },
    /Invalid trigger_model in int_zohocrm_google_workspace: InvalidTrigger/i
  );

  // Scenario 42: Manifest Section 1 summary count mismatch
  runNegativeTest(
    42,
    'Manifest Section 1 summary count mismatch',
    null,
    /Manifest Section 1 states 113 Verified against source, but table has 112/i,
    (raw) => raw.replace(
      '- **Verified against source:** 112 claims',
      '- **Verified against source:** 113 claims'
    )
  );

  // Scenario 43: Missing removed-evidence entry in Section 3
  runNegativeTest(
    43,
    'Missing removed-evidence entry in Section 3',
    null,
    /Expected exactly 2 removed unsupported manifest entries, found 1|Missing expected removed evidence entry evd_batch2_apollo_int_linkedin/i,
    (raw) => raw.replace(/\| `evd_batch2_apollo_int_linkedin` \|[^\n]*\n/, '')
  );

  // Scenario 44: Duplicate unsupported entry in Section 3
  runNegativeTest(
    44,
    'Duplicate unsupported entry in Section 3',
    null,
    /Duplicate removed\/unsupported manifest entry for evidence ID: evd_batch2_apollo_int_linkedin/i,
    (raw) => {
      const match = raw.match(/\| `evd_batch2_apollo_int_linkedin` \|[^\n]*\n/);
      return raw.replace(match[0], match[0] + match[0]);
    }
  );

  // Scenario 45: Invalid evidence type for a manifest entry rejected
  runNegativeTest(
    45,
    'Invalid evidence type for a manifest entry rejected',
    null,
    /Invalid evidence type 'InvalidType' for manifest entry evd_batch2_zoho_corp_primary/i,
    (raw) => raw.replace(
      '| `evd_batch2_zoho_corp_primary` | Vendor | `ven_zoho` | https://www.zoho.com/ | About Zoho - Global Corporate Headquarters | Source-grounded paraphrase | Verified against source | High |',
      '| `evd_batch2_zoho_corp_primary` | Vendor | `ven_zoho` | https://www.zoho.com/ | About Zoho - Global Corporate Headquarters | InvalidType | Verified against source | High |'
    )
  );

  // Scenario 46: Source URL mismatch between manifest and evidence source
  runNegativeTest(
    46,
    'Source URL mismatch between manifest and evidence source',
    null,
    /Source URL mismatch for manifest entry evd_batch2_zoho_legal_in/i,
    (raw) => raw.replace(
      'https://www.zoho.com/legal/zoho-contracting-entities.html',
      'https://www.zoho.com/wrong-url.html'
    )
  );

  // Scenario 47: Research report status totals mismatch
  runNegativeTest(
    47,
    'Research report status totals mismatch',
    null,
    /Research report states 113 Verified against source, expected 112/i,
    null,
    (raw) => raw.replace(
      '112 `Verified against source`',
      '113 `Verified against source`'
    )
  );

  // Scenario 48: Verified against source + Verbatim accepted (Positive test)
  runPositiveTest(
    48,
    'Verified against source + Verbatim accepted',
    null,
    (raw) => {
      assert(raw.includes('| `evd_batch2_apollo_int_zapier` | Integration | `int_apollo_zapier` | https://zapier.com/apps/apollo/integrations | Zapier App Directory - ApolloCLIAPI Integrations | Verbatim | Verified against source | High |'));
      return raw;
    }
  );

  // Scenario 49: Verified against source + Source-grounded paraphrase accepted (Positive test)
  runPositiveTest(
    49,
    'Verified against source + Source-grounded paraphrase accepted',
    null,
    (raw) => {
      assert(raw.includes('| `evd_batch2_zoho_corp_primary` | Vendor | `ven_zoho` | https://www.zoho.com/ | About Zoho - Global Corporate Headquarters | Source-grounded paraphrase | Verified against source | High |'));
      return raw;
    }
  );

  // Scenario 50: Partially supported + Source-grounded paraphrase accepted (Positive test)
  runPositiveTest(
    50,
    'Partially supported + Source-grounded paraphrase accepted',
    null,
    (raw) => {
      assert(raw.includes('| `evd_batch2_zohocrm_segments` | Product | `prod_zoho_crm` | https://www.zoho.com/crm/zohocrm-pricing.html | Zoho CRM Pricing - Edition Limits & Add-ons | Source-grounded paraphrase | Partially supported | Medium |'));
      return raw;
    }
  );

  // Scenario 51: Active manifest entry not found in fact_evidence.json rejected
  runNegativeTest(
    51,
    'Active manifest entry not found in fact_evidence.json rejected',
    (data) => {
      data['fact_evidence.json'] = data['fact_evidence.json'].filter(e => e.evidence_id !== 'evd_batch2_zoho_corp_primary');
    },
    /Active manifest entry evd_batch2_zoho_corp_primary not found in fact_evidence\.json/i
  );

  // Scenario 52: Unsupported evidence appearing in active fact_evidence.json rejected
  runNegativeTest(
    52,
    'Unsupported evidence appearing in active fact_evidence.json rejected',
    (data) => {
      const unsupportedEvd = {
        evidence_id: 'evd_batch2_smartlead_int_clay',
        entity_type: 'Integration',
        entity_id: 'int_smartlead_hubspot',
        field_name: 'integration_type',
        claim_value: 'Integration claim',
        claim_type: 'integration_evidence',
        source_id: 'src_batch2_smartlead_webhooks_docs',
        evidence_excerpt: 'Excerpt',
        verified_at: '2026-11-14',
        confidence: 'Low',
        publication_status: 'Internal only'
      };
      data['fact_evidence.json'].push(unsupportedEvd);
    },
    /Unsupported evidence evd_batch2_smartlead_int_clay must not be present in active fact_evidence\.json/i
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

console.log('\nAll 52 regression tests PASSED successfully!');
process.exit(0);

