#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Regression Test Suite for Public Signals Pilot Validation
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 * Branch: research/phase-1.3.1-public-adoption-signals
 *
 * Verifies that validatePilotDataset catches negative anomalies, schema deviations,
 * taxonomy misalignments, date errors, linkage mismatches, and PII leaks.
 * Includes canonical taxonomy drift protection against docs/RESEARCH_DATA_DICTIONARY.md.
 */

const fs = require('fs');
const path = require('path');
const { validatePilotDataset, parseCanonicalDataDictionary } = require('./validate_public_signals_pilot');

const baseDir = path.resolve(__dirname, '..');
const pilotDir = path.join(baseDir, 'data', 'research', 'public-signals-pilot');
const dictPath = path.join(baseDir, 'docs', 'RESEARCH_DATA_DICTIONARY.md');

function loadCanonical() {
  return {
    signals: JSON.parse(fs.readFileSync(path.join(pilotDir, 'public_technology_signals.json'), 'utf8')),
    sources: JSON.parse(fs.readFileSync(path.join(pilotDir, 'evidence_sources.json'), 'utf8')),
    evidence: JSON.parse(fs.readFileSync(path.join(pilotDir, 'fact_evidence.json'), 'utf8'))
  };
}

let passedTests = 0;
let totalTests = 0;

function runTest(testName, mutateFn, expectedErrorSubstring) {
  totalTests++;
  const data = loadCanonical();
  mutateFn(data);

  const result = validatePilotDataset(baseDir, {
    signals: data.signals,
    sources: data.sources,
    evidence: data.evidence
  });

  if (result.passed) {
    console.error(`✗ [FAIL] ${testName}: Validator unexpectedly passed!`);
    return false;
  }

  const matched = result.errors.some(e => e.toLowerCase().includes(expectedErrorSubstring.toLowerCase()));
  if (!matched) {
    console.error(`✗ [FAIL] ${testName}: Expected error containing "${expectedErrorSubstring}", but got:`);
    result.errors.forEach(e => console.error(`    - ${e}`));
    return false;
  }

  console.log(`✓ [PASS] ${testName}`);
  passedTests++;
  return true;
}

console.log('=== Running Public Signals Validation Regression Test Suite ===\n');

// Baseline
const baseline = validatePilotDataset(baseDir);
if (!baseline.passed) {
  console.error('Baseline canonical dataset failed validation:', baseline.errors);
  process.exit(1);
}
console.log('✓ Baseline check PASSED: Canonical public signals pilot dataset is valid with 0 errors.\n');

// 0. Taxonomy Drift Protection Tests
totalTests++;
try {
  const enums = parseCanonicalDataDictionary(dictPath);
  const expectedCategories = [
    'CRM and Revenue Operations',
    'Prospecting and Enrichment',
    'Sales Engagement and Outbound',
    'Marketing Automation and ABM',
    'Workflow Automation',
    'Analytics and Attribution'
  ];
  const expectedSourceCategories = [
    'Official Vendor Info',
    'Public Adoption Signal',
    'Public Buyer Pain',
    'Category Research'
  ];
  const expectedSignalTypes = [
    'Hiring requirement',
    'Public customer deployment',
    'Vendor-reported customer',
    'Technical implementation reference',
    'Procurement record',
    'Other publicly disclosed evidence'
  ];
  const expectedClaimTypes = [
    'corporate_identity',
    'pricing_fact',
    'capability_statement',
    'technical_specification',
    'support_sla',
    'integration_evidence',
    'regional_billing',
    'customer_reference',
    'vendor_engineering_reference',
    'public_adoption_signal'
  ];

  let driftFound = false;
  for (const cat of expectedCategories) {
    if (!enums.categories.has(cat)) {
      console.error(`Taxonomy Drift: Category missing from Data Dictionary: ${cat}`);
      driftFound = true;
    }
  }
  for (const sc of expectedSourceCategories) {
    if (!enums.sourceCategories.has(sc)) {
      console.error(`Taxonomy Drift: Source category missing from Data Dictionary: ${sc}`);
      driftFound = true;
    }
  }
  for (const st of expectedSignalTypes) {
    if (!enums.signalTypes.has(st)) {
      console.error(`Taxonomy Drift: Signal type missing from Data Dictionary: ${st}`);
      driftFound = true;
    }
  }
  for (const ct of expectedClaimTypes) {
    if (!enums.claimTypes.has(ct)) {
      console.error(`Taxonomy Drift: Claim type missing from Data Dictionary: ${ct}`);
      driftFound = true;
    }
  }

  if (driftFound) {
    console.error('✗ [FAIL] Test 0: Canonical taxonomy drift detected in Data Dictionary parsing');
  } else {
    console.log('✓ [PASS] Test 0: Canonical taxonomy drift protection verified against docs/RESEARCH_DATA_DICTIONARY.md');
    passedTests++;
  }
} catch (err) {
  console.error(`✗ [FAIL] Test 0: Exception during taxonomy drift check: ${err.message}`);
}

// 1. Invalid Category: Legacy "Workflow Automation and Integration"
runTest(
  'Test 1: Invalid category label "Workflow Automation and Integration"',
  (data) => {
    data.signals[2].product_category = 'Workflow Automation and Integration';
  },
  'invalid canonical product_category'
);

// 2. Invalid Category: Legacy "Analytics, Attribution and PLG"
runTest(
  'Test 2: Invalid category label "Analytics, Attribution and PLG"',
  (data) => {
    data.signals[6].product_category = 'Analytics, Attribution and PLG';
  },
  'invalid canonical product_category'
);

// 3. Arbitrary invalid product category
runTest(
  'Test 3: Arbitrary invalid product category',
  (data) => {
    data.signals[0].product_category = 'General Cloud Software';
  },
  'invalid canonical product_category'
);

// 4. Invalid Source Category: Legacy "Adoption Signals"
runTest(
  'Test 4: Invalid source category "Adoption Signals"',
  (data) => {
    data.sources[0].source_category = 'Adoption Signals';
  },
  'invalid source_category'
);

// 5. Source category mismatch for signal source (e.g. Official Vendor Info)
runTest(
  'Test 5: Source category other than "Public Adoption Signal"',
  (data) => {
    data.sources[0].source_category = 'Official Vendor Info';
  },
  "source_category must be 'Public Adoption Signal'"
);

// 6. Invalid claim type: Legacy "adoption_signal"
runTest(
  'Test 6: Invalid claim type "adoption_signal"',
  (data) => {
    data.evidence[0].claim_type = 'adoption_signal';
  },
  "invalid claim_type: 'adoption_signal'"
);

// 6b. Non-adoption claim type on public signal evidence (pricing_fact)
runTest(
  'Test 6b: Non-adoption claim type on public signal evidence (pricing_fact)',
  (data) => {
    data.evidence[0].claim_type = 'pricing_fact';
  },
  "claim_type must be 'public_adoption_signal'"
);

// 7. Arbitrary invalid claim type
runTest(
  'Test 7: Arbitrary invalid claim type',
  (data) => {
    data.evidence[0].claim_type = 'unverified_claim';
  },
  'invalid claim_type'
);

// 8. Missing verified_at field
runTest(
  'Test 8: Missing verified_at field on evidence record',
  (data) => {
    delete data.evidence[0].verified_at;
  },
  'verified_at must be valid YYYY-MM-DD'
);

// 9. Legacy verification_date field detected
runTest(
  'Test 9: Legacy verification_date field used on evidence record',
  (data) => {
    data.evidence[0].verification_date = '2026-11-13';
  },
  "uses legacy 'verification_date'"
);

// 10. Invalid calendar date in verified_at (February 31)
runTest(
  'Test 10: Invalid calendar date in verified_at (2026-02-31)',
  (data) => {
    data.evidence[0].verified_at = '2026-02-31';
  },
  'verified_at must be valid YYYY-MM-DD calendar date'
);

// 11. Invalid calendar date in source accessed_on (April 31)
runTest(
  'Test 11: Invalid calendar date in source accessed_on (2026-04-31)',
  (data) => {
    data.sources[0].accessed_on = '2026-04-31';
  },
  'missing or invalid accessed_on calendar date'
);

// 12. Invalid calendar date in signal observation_date (November 32)
runTest(
  'Test 12: Invalid calendar date in signal observation_date (2026-11-32)',
  (data) => {
    data.signals[0].observation_date = '2026-11-32';
  },
  'observation_date must be valid YYYY-MM-DD calendar date'
);

// 13. Source URL mismatch between signal and evidence sources
runTest(
  'Test 13: Signal source URL does not match any source in evidence_sources.json',
  (data) => {
    data.signals[0].source_url = 'https://jobs.lever.co/Sprinto/unregistered-posting-id';
  },
  'does not match any exact_source_url'
);

// 14. Evidence references non-existent source_id
runTest(
  'Test 14: Evidence references non-existent source_id',
  (data) => {
    data.evidence[0].source_id = 'src_sig_ghost_source_999';
  },
  'references non-existent source_id'
);

// 15. Evidence references non-existent signal entity_id
runTest(
  'Test 15: Evidence references non-existent signal entity_id',
  (data) => {
    data.evidence[0].entity_id = 'sig_ghost_signal_999';
  },
  'references non-existent signal entity_id'
);

// 16. Evidence linkage mismatch (signal source_url != source exact_source_url)
runTest(
  'Test 16: Evidence linkage mismatch between signal and source URL',
  (data) => {
    // Point signal 0's evidence to source 1 (Neuron7 source instead of Sprinto source)
    data.evidence[0].source_id = data.sources[1].source_id;
  },
  'linkage mismatch'
);

// 17. Unregistered source hostname in evidence_sources
runTest(
  'Test 17: Unregistered source hostname in evidence_sources',
  (data) => {
    data.sources[0].hostname = 'unregistered-job-board.example.com';
    data.sources[0].exact_source_url = 'https://unregistered-job-board.example.com/jobs/123';
    data.signals[0].source_url = 'https://unregistered-job-board.example.com/jobs/123';
  },
  'hostname not found in SOURCE_REGISTER.md'
);

// 18. Publication status other than "Internal only" on signal
runTest(
  'Test 18: Signal publication status other than "Internal only"',
  (data) => {
    data.signals[0].publication_status = 'Approved for publication';
  },
  "publication_status must be 'Internal only'"
);

// 19. Publication status other than "Internal only" on evidence
runTest(
  'Test 19: Evidence publication status other than "Internal only"',
  (data) => {
    data.evidence[0].publication_status = 'Approved for publication';
  },
  "publication_status must be 'Internal only'"
);

// 20. PII Detection: Email address in signal limitations
runTest(
  'Test 20: PII Detection: Email address in signal limitations',
  (data) => {
    data.signals[0].limitations += ' Contact recruiter at hiring.lead@sprinto.com for details.';
  },
  'PII Alert: Email address detected'
);

// 21. PII Detection: Phone number in evidence excerpt
runTest(
  'Test 21: PII Detection: Phone number pattern in evidence excerpt',
  (data) => {
    data.evidence[0].evidence_excerpt += ' Inquiries call 987-654-3210.';
  },
  'PII Alert: Phone number pattern detected'
);

// 22. Signal missing claim-level evidence
runTest(
  'Test 22: Signal missing corresponding claim-level evidence',
  (data) => {
    data.evidence = data.evidence.filter(e => e.entity_id !== data.signals[0].signal_id);
  },
  'has no corresponding fact_evidence record'
);

// 23. Insufficient limitations disclaimer (too short)
runTest(
  'Test 23: Limitations disclaimer too short (< 20 chars)',
  (data) => {
    data.signals[0].limitations = 'Short note.';
  },
  'missing required explanatory limitations disclaimer'
);

// 24. Pilot cohort threshold: Fewer than 8 signals
runTest(
  'Test 24: Pilot cohort threshold: Fewer than 8 signals',
  (data) => {
    const droppedSigId = data.signals[0].signal_id;
    data.signals = data.signals.slice(1);
    data.evidence = data.evidence.filter(e => e.entity_id !== droppedSigId);
  },
  'minimum 8 signals required'
);

// 25. Invalid non-null organisation_website (non-https)
runTest(
  'Test 25: Invalid non-null organisation_website (http://)',
  (data) => {
    data.signals[0].organisation_website = 'http://sprinto.com';
  },
  'has invalid organisation_website'
);

console.log('\n=== Regression Test Results ===');
console.log(`Total tests executed: ${totalTests}`);
console.log(`Passed:               ${passedTests}`);
console.log(`Failed:               ${totalTests - passedTests}`);

if (passedTests === totalTests) {
  console.log(`\nAll ${totalTests} regression tests PASSED successfully!`);
  process.exit(0);
} else {
  console.error('\nSome regression tests FAILED.');
  process.exit(1);
}
