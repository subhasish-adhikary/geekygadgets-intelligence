#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Standalone Validator for Phase 1.3.1 Public Technology Adoption Signals Pilot Dataset
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 * Branch: research/phase-1.3.1-public-adoption-signals
 */

const fs = require('fs');
const path = require('path');

function isValidCalendarDate(dateStr) {
  if (typeof dateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return false;
  }
  const [yearStr, monthStr, dayStr] = dateStr.split('-');
  const year = parseInt(yearStr, 10);
  const month = parseInt(monthStr, 10);
  const day = parseInt(dayStr, 10);

  if (month < 1 || month > 12) return false;
  if (day < 1 || day > 31) return false;

  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year &&
         date.getUTCMonth() === month - 1 &&
         date.getUTCDate() === day;
}

function validatePilotDataset(baseDir, overrides = {}) {
  const errors = [];
  const warnings = [];

  const pilotDir = overrides.pilotDir || path.join(baseDir, 'data', 'research', 'public-signals-pilot');
  const batch1Dir = overrides.batch1Dir || path.join(baseDir, 'data', 'research', 'batch-1');
  const sourceRegisterPath = overrides.sourceRegisterPath || path.join(baseDir, 'docs', 'SOURCE_REGISTER.md');

  // 1. Verify existence of required pilot files
  const requiredFiles = ['public_technology_signals.json', 'evidence_sources.json', 'fact_evidence.json'];
  for (const f of requiredFiles) {
    const fullPath = path.join(pilotDir, f);
    if (!fs.existsSync(fullPath)) {
      errors.push(`Missing required pilot file: ${f}`);
    }
  }
  if (errors.length > 0) return { passed: false, errors, warnings };

  // Parse JSON files
  let signals, sources, evidence;
  try {
    signals = overrides.signals || JSON.parse(fs.readFileSync(path.join(pilotDir, 'public_technology_signals.json'), 'utf8'));
  } catch (err) {
    errors.push(`Failed to parse public_technology_signals.json: ${err.message}`);
  }
  try {
    sources = overrides.sources || JSON.parse(fs.readFileSync(path.join(pilotDir, 'evidence_sources.json'), 'utf8'));
  } catch (err) {
    errors.push(`Failed to parse evidence_sources.json: ${err.message}`);
  }
  try {
    evidence = overrides.evidence || JSON.parse(fs.readFileSync(path.join(pilotDir, 'fact_evidence.json'), 'utf8'));
  } catch (err) {
    errors.push(`Failed to parse fact_evidence.json: ${err.message}`);
  }
  if (errors.length > 0) return { passed: false, errors, warnings };

  // 2. Parse Source Register for approved hostnames
  const registerContent = fs.readFileSync(sourceRegisterPath, 'utf8');
  const registeredHostnames = new Set();
  const regLines = registerContent.split('\n');
  for (const line of regLines) {
    const match = line.match(/\|\s*\d+\s*\|\s*`([^`]+)`/);
    if (match) {
      registeredHostnames.add(match[1].trim());
    }
  }

  // Canonical product categories enum from docs/RESEARCH_DATA_DICTIONARY.md (Section 2)
  const validProductCategories = new Set([
    'CRM and Revenue Operations',
    'Prospecting and Enrichment',
    'Sales Engagement and Outbound',
    'Marketing Automation and ABM',
    'Workflow Automation',
    'Analytics and Attribution'
  ]);

  // Valid source categories enum from docs/RESEARCH_DATA_DICTIONARY.md (Entity 7A)
  const validSourceCategories = new Set([
    'Official Vendor Info',
    'Public Adoption Signal',
    'Public Buyer Pain',
    'Category Research'
  ]);

  // Valid signal types enum from docs/RESEARCH_DATA_DICTIONARY.md (Entity 6)
  const validSignalTypes = new Set([
    'Hiring requirement',
    'Public customer deployment',
    'Vendor-reported customer',
    'Technical implementation reference',
    'Procurement record',
    'Other publicly disclosed evidence'
  ]);

  // Valid claim types enum from docs/RESEARCH_DATA_DICTIONARY.md (Entity 7B + Section 4.3 extension)
  const validClaimTypes = new Set([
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
  ]);

  // Valid confidence levels
  const validConfidence = new Set(['High', 'Medium', 'Low', 'Unknown']);

  // 3. Validate Evidence Sources
  const sourceIds = new Set();
  const sourceUrls = new Set();
  const sourceById = new Map();

  for (const s of sources) {
    if (!s.source_id || !/^src_[a-z0-9_]+$/.test(s.source_id)) {
      errors.push(`Invalid source_id format: ${s.source_id}`);
    }
    if (sourceIds.has(s.source_id)) {
      errors.push(`Duplicate source_id detected: ${s.source_id}`);
    }
    sourceIds.add(s.source_id);
    sourceById.set(s.source_id, s);

    if (!validSourceCategories.has(s.source_category)) {
      errors.push(`Source ${s.source_id} has invalid source_category: '${s.source_category}'. Must be one of: ${Array.from(validSourceCategories).join(', ')}`);
    } else if (s.source_category !== 'Public Adoption Signal') {
      errors.push(`Source ${s.source_id} source_category must be 'Public Adoption Signal', got '${s.source_category}'`);
    }

    if (!registeredHostnames.has(s.hostname)) {
      errors.push(`Source ${s.source_id} hostname not found in SOURCE_REGISTER.md: ${s.hostname}`);
    }

    try {
      const u = new URL(s.exact_source_url);
      if (u.hostname !== s.hostname) {
        errors.push(`Source ${s.source_id} URL hostname ${u.hostname} does not match declared hostname ${s.hostname}`);
      }
      sourceUrls.add(s.exact_source_url);
    } catch {
      errors.push(`Source ${s.source_id} has malformed exact_source_url: ${s.exact_source_url}`);
    }

    if (s.source_permission_status !== 'approved_manual_only') {
      errors.push(`Source ${s.source_id} permission status must be approved_manual_only, got '${s.source_permission_status}'`);
    }

    if (!s.accessed_on || !isValidCalendarDate(s.accessed_on)) {
      errors.push(`Source ${s.source_id} has missing or invalid accessed_on calendar date: '${s.accessed_on}'`);
    }
  }

  // 4. Validate Public Signals
  const signalIds = new Set();
  const organisations = new Set();
  const signalTypesObserved = new Set();
  const signalById = new Map();

  for (const sig of signals) {
    if (!sig.signal_id || !/^sig_[a-z0-9_]+$/.test(sig.signal_id)) {
      errors.push(`Invalid signal_id format: ${sig.signal_id}`);
    }
    if (signalIds.has(sig.signal_id)) {
      errors.push(`Duplicate signal_id detected: ${sig.signal_id}`);
    }
    signalIds.add(sig.signal_id);
    signalById.set(sig.signal_id, sig);

    if (!sig.organisation_name || typeof sig.organisation_name !== 'string') {
      errors.push(`Signal ${sig.signal_id} missing organisation_name`);
    } else {
      organisations.add(sig.organisation_name);
    }

    if (!sig.organisation_website || !sig.organisation_website.startsWith('https://')) {
      errors.push(`Signal ${sig.signal_id} has invalid organisation_website: ${sig.organisation_website}`);
    }

    if (!validSignalTypes.has(sig.signal_type)) {
      errors.push(`Signal ${sig.signal_id} has invalid signal_type: '${sig.signal_type}'. Allowed values: ${Array.from(validSignalTypes).join(', ')}`);
    } else {
      signalTypesObserved.add(sig.signal_type);
    }

    if (!validProductCategories.has(sig.product_category)) {
      errors.push(`Signal ${sig.signal_id} has invalid canonical product_category: '${sig.product_category}'. Allowed values: ${Array.from(validProductCategories).join(', ')}`);
    }

    if (!validConfidence.has(sig.confidence)) {
      errors.push(`Signal ${sig.signal_id} has invalid confidence: ${sig.confidence}`);
    }

    if (!sig.limitations || typeof sig.limitations !== 'string' || sig.limitations.length < 20) {
      errors.push(`Signal ${sig.signal_id} missing required explanatory limitations disclaimer (min 20 chars)`);
    }

    if (sig.publication_status !== 'Internal only') {
      errors.push(`Signal ${sig.signal_id} publication_status must be 'Internal only', got '${sig.publication_status}'`);
    }

    if (!sig.observation_date || !isValidCalendarDate(sig.observation_date)) {
      errors.push(`Signal ${sig.signal_id} observation_date must be valid YYYY-MM-DD calendar date: '${sig.observation_date}'`);
    }

    if (sig.source_date !== null && !isValidCalendarDate(sig.source_date)) {
      errors.push(`Signal ${sig.signal_id} source_date must be null or valid YYYY-MM-DD calendar date: '${sig.source_date}'`);
    }

    // Verify signal source_url matches an exact source in evidence_sources.json
    if (!sourceUrls.has(sig.source_url)) {
      errors.push(`Signal ${sig.signal_id} source_url '${sig.source_url}' does not match any exact_source_url in evidence_sources.json`);
    }

    try {
      const u = new URL(sig.source_url);
      if (!registeredHostnames.has(u.hostname)) {
        errors.push(`Signal ${sig.signal_id} source_url uses unregistered hostname: ${u.hostname}`);
      }
    } catch {
      errors.push(`Signal ${sig.signal_id} has malformed source_url: ${sig.source_url}`);
    }
  }

  // 5. Validate Fact Evidence
  const evidenceIds = new Set();
  const signalsWithEvidence = new Set();

  for (const evd of evidence) {
    if (!evd.evidence_id || !/^evd_[a-z0-9_]+$/.test(evd.evidence_id)) {
      errors.push(`Invalid evidence_id format: ${evd.evidence_id}`);
    }
    if (evidenceIds.has(evd.evidence_id)) {
      errors.push(`Duplicate evidence_id detected: ${evd.evidence_id}`);
    }
    evidenceIds.add(evd.evidence_id);

    if (evd.entity_type !== 'PublicSignal') {
      errors.push(`Evidence ${evd.evidence_id} entity_type must be 'PublicSignal', got '${evd.entity_type}'`);
    }

    if (!signalIds.has(evd.entity_id)) {
      errors.push(`Evidence ${evd.evidence_id} references non-existent signal entity_id: ${evd.entity_id}`);
    } else {
      signalsWithEvidence.add(evd.entity_id);
    }

    if (!sourceIds.has(evd.source_id)) {
      errors.push(`Evidence ${evd.evidence_id} references non-existent source_id: ${evd.source_id}`);
    }

    // Verify signal-to-source linkage consistency
    const refSignal = signalById.get(evd.entity_id);
    const refSource = sourceById.get(evd.source_id);
    if (refSignal && refSource && refSignal.source_url !== refSource.exact_source_url) {
      errors.push(`Evidence ${evd.evidence_id} linkage mismatch: signal ${evd.entity_id} source_url ('${refSignal.source_url}') does not match source ${evd.source_id} exact_source_url ('${refSource.exact_source_url}')`);
    }

    if (!validClaimTypes.has(evd.claim_type)) {
      errors.push(`Evidence ${evd.evidence_id} has invalid claim_type: '${evd.claim_type}'. Allowed values: ${Array.from(validClaimTypes).join(', ')}`);
    } else if (evd.claim_type !== 'public_adoption_signal') {
      errors.push(`Evidence ${evd.evidence_id} claim_type must be 'public_adoption_signal', got '${evd.claim_type}'`);
    }

    if (!evd.evidence_excerpt || typeof evd.evidence_excerpt !== 'string' || evd.evidence_excerpt.length > 300) {
      errors.push(`Evidence ${evd.evidence_id} excerpt exceeds 300 characters or is empty (length: ${evd.evidence_excerpt?.length})`);
    }

    if (evd.publication_status !== 'Internal only') {
      errors.push(`Evidence ${evd.evidence_id} publication_status must be 'Internal only', got '${evd.publication_status}'`);
    }

    // Check for legacy verification_date field
    if ('verification_date' in evd) {
      errors.push(`Evidence ${evd.evidence_id} uses legacy 'verification_date'. Field must be renamed to 'verified_at'`);
    }

    // Check verified_at field
    if (!evd.verified_at || !isValidCalendarDate(evd.verified_at)) {
      errors.push(`Evidence ${evd.evidence_id} verified_at must be valid YYYY-MM-DD calendar date: '${evd.verified_at}'`);
    }

    if (!validConfidence.has(evd.confidence)) {
      errors.push(`Evidence ${evd.evidence_id} has invalid confidence: '${evd.confidence}'`);
    }
  }

  // Check that every signal has linked evidence
  for (const sigId of signalIds) {
    if (!signalsWithEvidence.has(sigId)) {
      errors.push(`Signal ${sigId} has no corresponding fact_evidence record`);
    }
  }

  // 6. Zero PII verification (ignore URLs so numeric IDs in paths do not trigger false phone flags)
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const phoneRegex = /(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g;

  function scanPii(obj, fileLabel) {
    const textWithoutUrls = JSON.stringify(obj).replace(/https?:\/\/[^\s",]+/g, '');
    const emails = textWithoutUrls.match(emailRegex) || [];
    const validEmails = emails.filter(e => !e.endsWith('@example.com') && !e.includes('git@'));
    if (validEmails.length > 0) {
      errors.push(`PII Alert: Email address detected in ${fileLabel}: ${validEmails.join(', ')}`);
    }
    const phones = textWithoutUrls.match(phoneRegex) || [];
    if (phones.length > 0) {
      errors.push(`PII Alert: Phone number pattern detected in ${fileLabel}: ${phones.join(', ')}`);
    }
  }

  scanPii(signals, 'public_technology_signals.json');
  scanPii(sources, 'evidence_sources.json');
  scanPii(evidence, 'fact_evidence.json');

  // 7. Verify Batch 1 files are untouched and present
  const batch1Files = ['vendors.json', 'products.json', 'pricing_plans.json', 'integrations.json', 'india_suitability.json', 'evidence_sources.json', 'fact_evidence.json'];
  for (const b of batch1Files) {
    if (!fs.existsSync(path.join(batch1Dir, b))) {
      errors.push(`Integrity Error: Batch 1 file missing: ${b}`);
    }
  }

  // 8. Cohort thresholds
  if (signals.length < 8) {
    errors.push(`Pilot cohort target unmet: minimum 8 signals required, found ${signals.length}`);
  }
  if (organisations.size < 5) {
    errors.push(`Pilot cohort target unmet: minimum 5 distinct organisations required, found ${organisations.size}`);
  }
  if (signalTypesObserved.size < 2) {
    errors.push(`Pilot cohort target unmet: minimum 2 distinct signal types required, found ${signalTypesObserved.size}`);
  }

  return {
    passed: errors.length === 0,
    errors,
    warnings,
    stats: {
      signals: signals.length,
      distinctOrganisations: organisations.size,
      distinctSignalTypes: signalTypesObserved.size,
      evidenceSources: sources.length,
      factEvidenceClaims: evidence.length
    }
  };
}

if (require.main === module) {
  const baseDir = path.resolve(__dirname, '..');
  console.log('--- Validating Phase 1.3.1 Public Signals Pilot Dataset ---\n');
  const result = validatePilotDataset(baseDir);

  if (result.passed) {
    console.log('--- Validation Summary ---');
    console.log(`Signals registered:         ${result.stats.signals}`);
    console.log(`Distinct organisations:     ${result.stats.distinctOrganisations}`);
    console.log(`Distinct signal types:      ${result.stats.distinctSignalTypes}`);
    console.log(`Evidence sources accessed:  ${result.stats.evidenceSources}`);
    console.log(`Fact evidence verified:     ${result.stats.factEvidenceClaims}`);
    console.log('\nAll validation checks PASSED successfully!');
    process.exit(0);
  } else {
    console.error('--- Validation FAILED with errors ---');
    result.errors.forEach(e => console.error(`  - ${e}`));
    process.exit(1);
  }
}

module.exports = { validatePilotDataset };
