#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Regression Test Suite for Buyer-Pain Pilot Validation
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 * Branch: research/phase-1.3.2-public-buyer-pain-pilot
 *
 * Remediated for Evidence Quality, Provenance, and Research Integrity:
 * - Taxonomy drift protection against Data Dictionary v1.5.2
 * - Negative tests for evidence_classification, access_method, permission mappings
 * - Strict date validation (rejects impossible calendar dates like Feb 30, Nov 31)
 * - Tests for unsupported quantified claims (e.g. 50% failure rates)
 * - PII detection, excerpt length, disclaimer enforcement, and confidence calibration
 * - Recurrence mapping validation: 5 themes (25 signals) + 5 unclustered observations
 */

const fs = require('fs');
const path = require('path');
const { validateBuyerPainDataset, parseCanonicalDataDictionary } = require('./validate_buyer_pain_pilot');

const baseDir = path.resolve(__dirname, '..');
const pilotDir = path.join(baseDir, 'data', 'research', 'buyer-pain-pilot');
const dictPath = path.join(baseDir, 'docs', 'RESEARCH_DATA_DICTIONARY.md');

function loadCanonical() {
  return {
    signals: JSON.parse(fs.readFileSync(path.join(pilotDir, 'buyer_pain_signals.json'), 'utf8')),
    sources: JSON.parse(fs.readFileSync(path.join(pilotDir, 'evidence_sources.json'), 'utf8')),
    evidence: JSON.parse(fs.readFileSync(path.join(pilotDir, 'fact_evidence.json'), 'utf8')),
    clusters: JSON.parse(fs.readFileSync(path.join(pilotDir, 'recurrence_clusters.json'), 'utf8'))
  };
}

let passedTests = 0;
let totalTests = 0;

function runTest(testName, mutateFn, expectedErrorSubstring) {
  totalTests++;
  const data = loadCanonical();
  mutateFn(data);

  const result = validateBuyerPainDataset(baseDir, {
    signals: data.signals,
    sources: data.sources,
    evidence: data.evidence,
    clusters: data.clusters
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

console.log('=== Running Buyer-Pain Validation Regression Test Suite ===\n');

// Baseline
const baseline = validateBuyerPainDataset(baseDir);
if (!baseline.passed) {
  console.error('Baseline canonical dataset failed validation:', baseline.errors);
  process.exit(1);
}
console.log('✓ Baseline check PASSED: Canonical buyer-pain pilot dataset is valid with 0 errors.\n');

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
  const expectedProblemCategories = [
    'CRM and Revenue Operations',
    'Prospecting and Enrichment',
    'Sales Engagement and Outbound',
    'Marketing Automation and ABM',
    'Workflow Automation',
    'Analytics and Attribution',
    'Cross-Category / Unclassified'
  ];
  const expectedSourceTypes = [
    'Vendor Community Forum',
    'Open Source Issue Tracker',
    'Technology Community Discussion',
    'Community Discussion Forum'
  ];
  const expectedGeographicScopes = [
    'India-specific',
    'Other named region',
    'Global or unspecified',
    'Unknown'
  ];
  const expectedEvidenceClassifications = [
    'Buyer-reported operational problem',
    'Technical defect or limitation',
    'Architectural or practitioner discussion',
    'Regulatory or policy context'
  ];
  const expectedAccessMethods = [
    'manual_browser_review',
    'official_public_api',
    'licensed_data_feed',
    'other_approved_method'
  ];
  const expectedMetadataVerificationMethods = [
    'authoritative_api_lookup',
    'manual_browser_review',
    'unverified_static_inspection',
    'none_null'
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
    'public_adoption_signal',
    'public_buyer_pain'
  ];

  for (const c of expectedCategories) {
    if (!enums.categories.has(c)) throw new Error(`Data Dictionary missing category: ${c}`);
  }
  for (const p of expectedProblemCategories) {
    if (!enums.problemCategories.has(p)) throw new Error(`Data Dictionary missing problem_category: ${p}`);
  }
  for (const st of expectedSourceTypes) {
    if (!enums.sourceTypes.has(st)) throw new Error(`Data Dictionary missing source_type: ${st}`);
  }
  for (const gs of expectedGeographicScopes) {
    if (!enums.geographicScopes.has(gs)) throw new Error(`Data Dictionary missing geographic_scope: ${gs}`);
  }
  for (const ec of expectedEvidenceClassifications) {
    if (!enums.evidenceClassifications.has(ec)) throw new Error(`Data Dictionary missing evidence_classification: ${ec}`);
  }
  for (const am of expectedAccessMethods) {
    if (!enums.accessMethods.has(am)) throw new Error(`Data Dictionary missing access_method: ${am}`);
  }
  for (const mvm of expectedMetadataVerificationMethods) {
    if (!enums.metadataVerificationMethods.has(mvm)) throw new Error(`Data Dictionary missing metadata_verification_method: ${mvm}`);
  }
  for (const ct of expectedClaimTypes) {
    if (!enums.claimTypes.has(ct)) throw new Error(`Data Dictionary missing claim_type: ${ct}`);
  }
  if (!enums.entityTypes.has('PublicBuyerPain')) {
    throw new Error('Data Dictionary missing entity_type: PublicBuyerPain');
  }

  console.log('✓ [PASS] Test 0: Canonical taxonomy drift check passed against Data Dictionary');
  passedTests++;
} catch (err) {
  console.error(`✗ [FAIL] Test 0: Canonical taxonomy drift error: ${err.message}`);
}

// 1. Invalid Problem Category
runTest(
  'Test 1: Reject invalid problem_category in signal',
  data => { data.signals[0].problem_category = 'Unknown Operational Friction'; },
  'invalid problem_category'
);

// 2. Invalid Affected Product Category
runTest(
  'Test 2: Reject invalid affected_product_category in signal',
  data => { data.signals[0].affected_product_category = 'NonExistent Category'; },
  'invalid affected_product_category'
);

// 3. Invalid Geographic Scope
runTest(
  'Test 3: Reject invalid geographic_scope in signal',
  data => { data.signals[0].geographic_scope = 'North America Regional'; },
  'invalid geographic_scope'
);

// 4. Invalid Source Type
runTest(
  'Test 4: Reject invalid source_type in signal',
  data => { data.signals[0].source_type = 'Personal Blog Post'; },
  'invalid source_type'
);

// 5. Invalid Evidence Classification
runTest(
  'Test 5: Reject invalid evidence_classification in signal',
  data => { data.signals[0].evidence_classification = 'Unverified Rumor'; },
  'invalid evidence_classification'
);

// 6. Invalid Access Method in Source
runTest(
  'Test 6: Reject invalid access_method in evidence source',
  data => { data.sources[0].access_method = 'headless_scraper'; },
  'invalid access_method'
);

// 7. Source Method and Permission Mismatch (HubSpot forum claiming automated scraping)
runTest(
  'Test 7: Reject source permission mismatch on manual-only forum',
  data => { data.sources[0].source_permission_status = 'approved_automated'; },
  'permission status must be approved_manual_only'
);

// 8. Reddit API Barred for Commercial Research
runTest(
  'Test 8: Reject automated API access method for Reddit source',
  data => {
    const redditSrc = data.sources.find(s => s.hostname === 'www.reddit.com');
    redditSrc.access_method = 'official_public_api';
  },
  'must use \'manual_browser_review\''
);

// 9. Unregistered Hostname in Evidence Sources
runTest(
  'Test 9: Reject unregistered hostname in evidence source',
  data => {
    data.sources[0].hostname = 'unauthorized-forum.xyz';
    data.sources[0].exact_source_url = 'https://unauthorized-forum.xyz/thread/123';
    data.signals[0].source_url = 'https://unauthorized-forum.xyz/thread/123';
  },
  'hostname not found in SOURCE_REGISTER.md'
);

// 10. Source URL Mismatch between Signal and Source
runTest(
  'Test 10: Reject signal source_url not matching evidence_sources.json',
  data => { data.signals[0].source_url = 'https://community.hubspot.com/t/nonexistent-thread/999999'; },
  'does not match any exact_source_url'
);

// 11. Missing or Invalid verified_at in Fact Evidence
runTest(
  'Test 11: Reject missing verified_at in fact_evidence',
  data => { delete data.evidence[0].verified_at; },
  'verified_at must be valid YYYY-MM-DD'
);

// 12. Invalid Calendar Date Format (e.g. 2026-02-30)
runTest(
  'Test 12: Reject invalid calendar date (e.g. 2026-02-30) in observation_date',
  data => { data.signals[0].observation_date = '2026-02-30'; },
  'observation_date must be valid YYYY-MM-DD'
);

// 13. Impossible Calendar Date (e.g. 2026-11-31)
runTest(
  'Test 13: Reject impossible calendar date (November 31) in source_date',
  data => { data.signals[5].source_date = '2025-11-31'; },
  'source_date must be null or valid YYYY-MM-DD'
);

// 14. Future Source Date Relative to Observation Date
runTest(
  'Test 14: Reject source_date in future relative to observation_date',
  data => { data.signals[5].source_date = '2027-01-01'; },
  'cannot be in the future relative to observation_date'
);

// 15. Non-Internal Publication Status in Signal
runTest(
  'Test 15: Reject non-internal publication_status in signal',
  data => { data.signals[0].publication_status = 'Approved for publication'; },
  'publication_status must be \'Internal only\''
);

// 16. Non-Internal Publication Status in Fact Evidence
runTest(
  'Test 16: Reject non-internal publication_status in fact_evidence',
  data => { data.evidence[0].publication_status = 'Public with caveat'; },
  'publication_status must be \'Internal only\''
);

// 17. Automated Email PII Detection
runTest(
  'Test 17: Detect email PII in problem_summary',
  data => { data.signals[0].problem_summary += ' Reported by admin@b2bcompany.in in review.'; },
  'PII Alert: Email address detected'
);

// 18. Automated Phone Number PII Detection
runTest(
  'Test 18: Detect phone number PII pattern in limitations',
  data => { data.signals[0].limitations += ' Contact support at +1 (555) 234-5678 for details.'; },
  'PII Alert: Phone number pattern detected'
);

// 19. Excerpt Exceeding 300 Characters
runTest(
  'Test 19: Reject evidence_excerpt exceeding 300 characters',
  data => { data.evidence[0].evidence_excerpt = 'x'.repeat(301); },
  'excerpt exceeds 300 characters'
);

// 20. Limitations Disclaimer Shorter than 20 Characters
runTest(
  'Test 20: Reject limitations shorter than 20 characters',
  data => { data.signals[0].limitations = 'Too short.'; },
  'missing required explanatory limitations disclaimer (min 20 chars)'
);

// 21. Duplicate Pain Signal ID
runTest(
  'Test 21: Reject duplicate pain_signal_id',
  data => { data.signals[1].pain_signal_id = data.signals[0].pain_signal_id; },
  'duplicate pain_signal_id'
);

// 22. Duplicate Evidence Source ID
runTest(
  'Test 22: Reject duplicate source_id in evidence_sources',
  data => { data.sources[1].source_id = data.sources[0].source_id; },
  'duplicate source_id'
);

// 23. Rejection of Legacy verification_date Field
runTest(
  'Test 23: Reject legacy verification_date field in fact_evidence',
  data => { data.evidence[0].verification_date = '2026-11-14'; },
  'legacy \'verification_date\''
);

// 24. Unmatched Signal Entity Reference in Evidence
runTest(
  'Test 24: Reject fact_evidence referencing non-existent signal entity_id',
  data => { data.evidence[0].entity_id = 'bps_nonexistent_signal_999'; },
  'references non-existent signal entity_id'
);

// 25. Signal with Missing Fact Evidence Linkage
runTest(
  'Test 25: Reject signal with no linked fact_evidence',
  data => { data.evidence = data.evidence.filter(e => e.entity_id !== data.signals[0].pain_signal_id); },
  'has no corresponding fact_evidence record'
);

// 26. Confidence Mismatch Between Signal and Evidence
runTest(
  'Test 26: Reject confidence mismatch between signal and fact_evidence',
  data => { data.evidence[0].confidence = 'Low'; },
  'confidence \'Low\' does not match linked signal'
);

// 27. Unsupported Quantified Claims in Reported Impact
runTest(
  'Test 27: Reject unsupported 50% failure rate claim in reported impact',
  data => { data.signals[0].explicit_reported_impact = 'SaaS renewal failure rates exceed 50% across buyers'; },
  'unsupported quantified claim in explicit_reported_impact'
);

// 28. Invalid Claim Type in Fact Evidence
runTest(
  'Test 28: Reject invalid claim_type in buyer-pain fact_evidence',
  data => { data.evidence[0].claim_type = 'pricing_fact'; },
  'claim_type must be \'public_buyer_pain\''
);

// 29. Invalid Entity Type in Fact Evidence
runTest(
  'Test 29: Reject invalid entity_type in buyer-pain fact_evidence',
  data => { data.evidence[0].entity_type = 'Product'; },
  'entity_type must be \'PublicBuyerPain\''
);

// 30. Invalid metadata_verification_method in Source
runTest(
  'Test 30: Reject invalid metadata_verification_method in source',
  data => { data.sources[0].metadata_verification_method = 'automated_crawler_guess'; },
  'invalid metadata_verification_method'
);

// 31. Metadata Verification Method Mismatch on Hacker News
runTest(
  'Test 31: Reject metadata_verification_method mismatch on Hacker News',
  data => {
    const hnSrc = data.sources.find(s => s.hostname === 'news.ycombinator.com');
    hnSrc.metadata_verification_method = 'unverified_static_inspection';
  },
  'metadata_verification_method must be \'authoritative_api_lookup\''
);

// 32. Source Permission Mismatch on Hacker News
runTest(
  'Test 32: Reject source_permission_status mismatch on Hacker News',
  data => {
    const hnSrc = data.sources.find(s => s.hostname === 'news.ycombinator.com');
    hnSrc.source_permission_status = 'permission_required';
  },
  'permission status must be \'approved_manual_only\''
);

// 33. Metadata Verification Method Mismatch on GitHub
runTest(
  'Test 33: Reject metadata_verification_method mismatch on GitHub',
  data => {
    const ghSrc = data.sources.find(s => s.hostname === 'github.com');
    ghSrc.metadata_verification_method = 'unverified_static_inspection';
  },
  'metadata_verification_method must be \'authoritative_api_lookup\''
);

// 34. Source Permission Mismatch on GitHub
runTest(
  'Test 34: Reject source_permission_status mismatch on GitHub',
  data => {
    const ghSrc = data.sources.find(s => s.hostname === 'github.com');
    ghSrc.source_permission_status = 'approved_manual_only';
  },
  'permission status must be \'permission_required\''
);

// 35. Metadata Verification Method Mismatch on Reddit
runTest(
  'Test 35: Reject metadata_verification_method mismatch on Reddit',
  data => {
    const redditSrc = data.sources.find(s => s.hostname === 'www.reddit.com');
    redditSrc.metadata_verification_method = 'authoritative_api_lookup';
  },
  'metadata_verification_method must be \'unverified_static_inspection\''
);

// 36. Unverified Static Inspection Source with Non-Null Source Date
runTest(
  'Test 36: Reject non-null source_date for unverified_static_inspection source',
  data => {
    const redditSig = data.signals.find(s => s.source_url.includes('reddit.com'));
    redditSig.source_date = '2026-05-15';
  },
  'source_date must be null'
);

// 37. Authoritative API Lookup Source with Null Source Date
runTest(
  'Test 37: Reject null source_date for authoritative_api_lookup source',
  data => {
    const ghSig = data.signals.find(s => s.source_url.includes('github.com'));
    ghSig.source_date = null;
  },
  'source_date must be a verified YYYY-MM-DD calendar date'
);

// 38. Unsupported Quantified Claim in problem_summary
runTest(
  'Test 38: Reject unsupported 50% failure rate claim in problem_summary',
  data => {
    data.signals[0].problem_summary = 'Enterprise payments fail with over 50% failure rate under e-mandate rules';
  },
  'unsupported quantified claim in problem_summary'
);

// 39. Unsupported Quantified Claim in evidence_excerpt
runTest(
  'Test 39: Reject unsupported 50% failure rate claim in evidence_excerpt',
  data => {
    data.evidence[0].evidence_excerpt = 'Discussion claims recurring payment failure rates exceed 50% for SaaS companies';
  },
  'unsupported quantified claim in evidence_excerpt'
);

// 40. Recurrence Mapping: Reject Missing Signal ID
runTest(
  'Test 40: Reject missing signal ID in recurrence mapping',
  data => {
    data.clusters.themes[0].supporting_signal_ids.pop();
    data.clusters.themes[0].signal_count = data.clusters.themes[0].supporting_signal_ids.length;
    data.clusters.summary.clustered_signals_count = 24;
  },
  'is missing from recurrence mapping'
);

// 41. Recurrence Mapping: Reject Duplicate Signal ID
runTest(
  'Test 41: Reject duplicate signal ID across recurrence mapping',
  data => {
    data.clusters.unclustered_observations.push({
      signal_id: data.clusters.themes[0].supporting_signal_ids[0],
      reason: 'Duplicate signal test reason'
    });
  },
  'was already clustered in a theme or duplicated'
);

// 42. Recurrence Mapping: Reject Unknown Signal ID
runTest(
  'Test 42: Reject unknown signal ID not in canonical dataset',
  data => {
    data.clusters.themes[0].supporting_signal_ids.push('bps_fictional_unknown_signal');
    data.clusters.themes[0].signal_count = data.clusters.themes[0].supporting_signal_ids.length;
  },
  'references unknown signal ID'
);

// 43. Recurrence Mapping: Reject Incorrect Theme Total
runTest(
  'Test 43: Reject incorrect theme total or signal_count mismatch',
  data => {
    data.clusters.themes[0].signal_count = 99;
  },
  'does not match supporting_signal_ids.length'
);

// 44. Recurrence Mapping: Reject Unclustered Observations Total Mismatch
runTest(
  'Test 44: Reject unclustered observations total not equaling 5',
  data => {
    data.clusters.unclustered_observations.pop();
  },
  'unclustered observations total (4) does not equal expected 5'
);

// 45. Recurrence Mapping: Reject Incorrect Classification Subtotal in Summary
runTest(
  'Test 45: Reject incorrect evidence classification subtotal in summary',
  data => {
    data.clusters.summary.classification_subtotals.total['Technical defect or limitation'] = 99;
  },
  'summary classification subtotal mismatch for Technical defect or limitation'
);

// 46. Recurrence Mapping: Reject Incorrect Confidence Subtotal in Summary
runTest(
  'Test 46: Reject incorrect confidence subtotal in summary',
  data => {
    data.clusters.summary.confidence_subtotals.total['High'] = 99;
  },
  'summary confidence subtotal mismatch for High'
);

// 47. Recurrence Mapping: Reject Signal Accidentally Assigned to Two Themes
runTest(
  'Test 47: Reject signal assigned to multiple themes',
  data => {
    const sharedSigId = data.clusters.themes[1].supporting_signal_ids[0];
    data.clusters.themes[0].supporting_signal_ids.push(sharedSigId);
    data.clusters.themes[0].signal_count = data.clusters.themes[0].supporting_signal_ids.length;
  },
  'is assigned to multiple themes'
);

console.log(`\n=== Regression Suite Summary: ${passedTests} / ${totalTests} tests PASSED ===`);

if (passedTests !== totalTests) {
  console.error(`FAILURE: ${totalTests - passedTests} tests failed.`);
  process.exit(1);
} else {
  console.log('All regression tests completed successfully.\n');
  process.exit(0);
}
