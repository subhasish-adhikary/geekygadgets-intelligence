#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Standalone Validator for Phase 1.3.1 Public Technology Adoption Signals Pilot Dataset
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 * Branch: research/phase-1.3.1-public-adoption-signals
 */

const fs = require('fs');
const path = require('path');

function validatePilotDataset(baseDir) {
  const errors = [];
  const warnings = [];

  const pilotDir = path.join(baseDir, 'data', 'research', 'public-signals-pilot');
  const batch1Dir = path.join(baseDir, 'data', 'research', 'batch-1');
  const sourceRegisterPath = path.join(baseDir, 'docs', 'SOURCE_REGISTER.md');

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
    signals = JSON.parse(fs.readFileSync(path.join(pilotDir, 'public_technology_signals.json'), 'utf8'));
  } catch (err) {
    errors.push(`Failed to parse public_technology_signals.json: ${err.message}`);
  }
  try {
    sources = JSON.parse(fs.readFileSync(path.join(pilotDir, 'evidence_sources.json'), 'utf8'));
  } catch (err) {
    errors.push(`Failed to parse evidence_sources.json: ${err.message}`);
  }
  try {
    evidence = JSON.parse(fs.readFileSync(path.join(pilotDir, 'fact_evidence.json'), 'utf8'));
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

  // Permitted hostnames specifically authorized for Phase 1.3.1 pilot
  const authorizedPilotHostnames = new Set([
    'boards.greenhouse.io',
    'jobs.lever.co',
    'www.chargebee.com',
    'www.browserstack.com',
    'saasboomi.org'
  ]);

  // Canonical categories enum
  const validCategories = new Set([
    'CRM and Revenue Operations',
    'Prospecting and Enrichment',
    'Sales Engagement and Outbound',
    'Marketing Automation and ABM',
    'Workflow Automation and Integration',
    'Analytics, Attribution and PLG'
  ]);

  // Valid signal types enum
  const validSignalTypes = new Set([
    'Hiring requirement',
    'Public customer deployment',
    'Vendor-reported customer',
    'Technical implementation reference',
    'Procurement record',
    'Other publicly disclosed evidence'
  ]);

  // Valid confidence levels
  const validConfidence = new Set(['High', 'Medium', 'Low', 'Unknown']);

  // 3. Validate Evidence Sources
  const sourceIds = new Set();
  for (const s of sources) {
    if (!s.source_id || !/^src_[a-z0-9_]+$/.test(s.source_id)) {
      errors.push(`Invalid source_id format: ${s.source_id}`);
    }
    if (sourceIds.has(s.source_id)) {
      errors.push(`Duplicate source_id detected: ${s.source_id}`);
    }
    sourceIds.add(s.source_id);

    if (!authorizedPilotHostnames.has(s.hostname)) {
      errors.push(`Source ${s.source_id} uses unapproved hostname for pilot: ${s.hostname}`);
    }
    if (!registeredHostnames.has(s.hostname)) {
      errors.push(`Source ${s.source_id} hostname not found in SOURCE_REGISTER.md: ${s.hostname}`);
    }

    try {
      const u = new URL(s.exact_source_url);
      if (u.hostname !== s.hostname) {
        errors.push(`Source ${s.source_id} URL hostname ${u.hostname} does not match declared hostname ${s.hostname}`);
      }
    } catch {
      errors.push(`Source ${s.source_id} has malformed exact_source_url: ${s.exact_source_url}`);
    }

    if (s.source_permission_status !== 'approved_manual_only') {
      errors.push(`Source ${s.source_id} permission status must be approved_manual_only`);
    }
  }

  // 4. Validate Public Signals
  const signalIds = new Set();
  const organisations = new Set();
  const signalTypesObserved = new Set();

  for (const sig of signals) {
    if (!sig.signal_id || !/^sig_[a-z0-9_]+$/.test(sig.signal_id)) {
      errors.push(`Invalid signal_id format: ${sig.signal_id}`);
    }
    if (signalIds.has(sig.signal_id)) {
      errors.push(`Duplicate signal_id detected: ${sig.signal_id}`);
    }
    signalIds.add(sig.signal_id);

    if (!sig.organisation_name || typeof sig.organisation_name !== 'string') {
      errors.push(`Signal ${sig.signal_id} missing organisation_name`);
    } else {
      organisations.add(sig.organisation_name);
    }

    if (!sig.organisation_website || !sig.organisation_website.startsWith('https://')) {
      errors.push(`Signal ${sig.signal_id} has invalid organisation_website: ${sig.organisation_website}`);
    }

    if (!validSignalTypes.has(sig.signal_type)) {
      errors.push(`Signal ${sig.signal_id} has invalid signal_type: ${sig.signal_type}`);
    } else {
      signalTypesObserved.add(sig.signal_type);
    }

    if (!validCategories.has(sig.product_category)) {
      errors.push(`Signal ${sig.signal_id} has invalid product_category: ${sig.product_category}`);
    }

    if (!validConfidence.has(sig.confidence)) {
      errors.push(`Signal ${sig.signal_id} has invalid confidence: ${sig.confidence}`);
    }

    if (!sig.limitations || typeof sig.limitations !== 'string' || sig.limitations.length < 20) {
      errors.push(`Signal ${sig.signal_id} missing required explanatory limitations disclaimer`);
    }

    if (sig.publication_status !== 'Internal only') {
      errors.push(`Signal ${sig.signal_id} publication_status must be 'Internal only', got '${sig.publication_status}'`);
    }

    try {
      const u = new URL(sig.source_url);
      if (!authorizedPilotHostnames.has(u.hostname)) {
        errors.push(`Signal ${sig.signal_id} source_url uses unauthorized hostname: ${u.hostname}`);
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

    if (!evd.evidence_excerpt || evd.evidence_excerpt.length > 300) {
      errors.push(`Evidence ${evd.evidence_id} excerpt exceeds 300 characters or is empty (length: ${evd.evidence_excerpt?.length})`);
    }

    if (evd.publication_status !== 'Internal only') {
      errors.push(`Evidence ${evd.evidence_id} publication_status must be 'Internal only'`);
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(evd.verification_date)) {
      errors.push(`Evidence ${evd.evidence_id} verification_date must be YYYY-MM-DD: ${evd.verification_date}`);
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
    // Strip URLs and path tokens before scanning for phone numbers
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
