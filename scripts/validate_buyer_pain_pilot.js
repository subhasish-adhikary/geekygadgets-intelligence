#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Standalone Validator for Phase 1.3.2 Public Buyer-Pain Signals Pilot Dataset
 * Repository: subhasish-adhikary/geekygadgets-intelligence
 * Branch: research/phase-1.3.2-public-buyer-pain-pilot
 *
 * Remediated for Evidence Quality, Provenance, and Research Integrity:
 * - Dynamic enum parsing from docs/RESEARCH_DATA_DICTIONARY.md including evidence_classification,
 *   access_method, research_use_permission, reuse_restriction, source_verification_status.
 * - Source permission & method matching against SOURCE_REGISTER.md.
 * - Strict calendar date validation (rejects impossible dates like Feb 30, Nov 31).
 * - Distinguishes buyer-reported operational problems from technical defects and discussions.
 * - Confidence consistency and evidence linkage checks.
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

  // Days in month validation (including leap years)
  const daysInMonths = [31, (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (day > daysInMonths[month - 1]) return false;

  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year &&
         date.getUTCMonth() === month - 1 &&
         date.getUTCDate() === day;
}

/**
 * Parses canonical taxonomy and enums directly from docs/RESEARCH_DATA_DICTIONARY.md
 * to ensure single-source-of-truth validation and prevent taxonomy drift.
 */
function parseCanonicalDataDictionary(dictPath) {
  if (!fs.existsSync(dictPath)) {
    throw new Error(`RESEARCH_DATA_DICTIONARY.md not found at: ${dictPath}`);
  }
  const content = fs.readFileSync(dictPath, 'utf8');
  const lines = content.split(/\r?\n/);

  // 1. Categories from Section 2 table (| # | **Category Name** | ...)
  const categories = [];
  for (const line of lines) {
    const match = line.match(/^\|\s*\d+\s*\|\s*\*\*([^*]+)\*\*\s*\|/);
    if (match) {
      categories.push(match[1].trim());
    }
  }

  // 2. Field enums from entity specifications
  function extractFieldEnum(fieldName) {
    const row = lines.find(l => l.includes(`| \`${fieldName}\` |`));
    if (!row) return [];
    const cells = row.split('|').map(c => c.trim());
    if (cells.length > 4) {
      return cells[4].split(',').map(v => v.replace(/`/g, '').trim()).filter(Boolean);
    }
    return [];
  }

  return {
    categories: new Set(categories),
    sourceCategories: new Set(extractFieldEnum('source_category')),
    problemCategories: new Set(extractFieldEnum('problem_category')),
    sourceTypes: new Set(extractFieldEnum('source_type')),
    geographicScopes: new Set(extractFieldEnum('geographic_scope')),
    evidenceClassifications: new Set(extractFieldEnum('evidence_classification')),
    accessMethods: new Set(extractFieldEnum('access_method')),
    metadataVerificationMethods: new Set(extractFieldEnum('metadata_verification_method')),
    researchUsePermissions: new Set(extractFieldEnum('research_use_permission')),
    reuseRestrictions: new Set(extractFieldEnum('reuse_restriction')),
    sourceVerificationStatuses: new Set(extractFieldEnum('source_verification_status')),
    entityTypes: new Set(extractFieldEnum('entity_type')),
    claimTypes: new Set(extractFieldEnum('claim_type')),
    confidenceLevels: new Set(extractFieldEnum('confidence')),
    publicationStatuses: new Set(extractFieldEnum('publication_status'))
  };
}

function validateBuyerPainDataset(baseDir, overrides = {}) {
  const errors = [];
  const warnings = [];

  const pilotDir = overrides.pilotDir || path.join(baseDir, 'data', 'research', 'buyer-pain-pilot');
  const batch1Dir = overrides.batch1Dir || path.join(baseDir, 'data', 'research', 'batch-1');
  const adoptionDir = overrides.adoptionDir || path.join(baseDir, 'data', 'research', 'public-signals-pilot');
  const sourceRegisterPath = overrides.sourceRegisterPath || path.join(baseDir, 'docs', 'SOURCE_REGISTER.md');
  const dictPath = overrides.dictPath || path.join(baseDir, 'docs', 'RESEARCH_DATA_DICTIONARY.md');

  // 1. Verify existence of required pilot files
  const requiredFiles = ['buyer_pain_signals.json', 'evidence_sources.json', 'fact_evidence.json', 'recurrence_clusters.json'];
  for (const f of requiredFiles) {
    const fullPath = path.join(pilotDir, f);
    if (!fs.existsSync(fullPath)) {
      errors.push(`Missing required buyer-pain pilot file: ${f}`);
    }
  }
  if (errors.length > 0) return { passed: false, errors, warnings };

  // Parse JSON files
  let signals, sources, evidence, clusters;
  try {
    signals = overrides.signals || JSON.parse(fs.readFileSync(path.join(pilotDir, 'buyer_pain_signals.json'), 'utf8'));
  } catch (err) {
    errors.push(`Failed to parse buyer_pain_signals.json: ${err.message}`);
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
  try {
    clusters = overrides.clusters || overrides.recurrence_clusters || JSON.parse(fs.readFileSync(path.join(pilotDir, 'recurrence_clusters.json'), 'utf8'));
  } catch (err) {
    errors.push(`Failed to parse recurrence_clusters.json: ${err.message}`);
  }
  if (errors.length > 0) return { passed: false, errors, warnings };

  // 2. Parse Source Register for approved hostnames and permission mappings
  const registerContent = fs.readFileSync(sourceRegisterPath, 'utf8');
  const registeredHostnames = new Set();
  const regLines = registerContent.split('\n');
  for (const line of regLines) {
    const match = line.match(/\|\s*\d+\s*\|\s*`([^`]+)`/);
    if (match) {
      registeredHostnames.add(match[1].trim());
    }
  }

  // 3. Parse canonical enums from Data Dictionary (single source of truth)
  let canonicalEnums;
  try {
    canonicalEnums = parseCanonicalDataDictionary(dictPath);
  } catch (err) {
    errors.push(`Failed to parse canonical Data Dictionary: ${err.message}`);
    return { passed: false, errors, warnings };
  }

  const validProductCategories = canonicalEnums.categories;
  const validSourceCategories = canonicalEnums.sourceCategories;
  const validProblemCategories = canonicalEnums.problemCategories;
  const validSourceTypes = canonicalEnums.sourceTypes;
  const validGeographicScopes = canonicalEnums.geographicScopes;
  const validEvidenceClassifications = canonicalEnums.evidenceClassifications;
  const validAccessMethods = canonicalEnums.accessMethods;
  const validMetadataVerificationMethods = canonicalEnums.metadataVerificationMethods;
  const validResearchUsePermissions = canonicalEnums.researchUsePermissions;
  const validReuseRestrictions = canonicalEnums.reuseRestrictions;
  const validSourceVerificationStatuses = canonicalEnums.sourceVerificationStatuses;
  const validEntityTypes = canonicalEnums.entityTypes;
  const validClaimTypes = canonicalEnums.claimTypes;

  const forbiddenRegex = /(?:50%\s*(?:failure|fail)|(?:failure|fail).*50%|forced.*wire.*transfer)/i;

  // Drift safety checks
  if (validProductCategories.size === 0) {
    errors.push('Data Dictionary Drift: No categories could be parsed from docs/RESEARCH_DATA_DICTIONARY.md');
  }
  if (!validClaimTypes.has('public_buyer_pain')) {
    errors.push("Data Dictionary Drift: 'public_buyer_pain' not found in claim_type enums in docs/RESEARCH_DATA_DICTIONARY.md");
  }
  if (!validEntityTypes.has('PublicBuyerPain')) {
    errors.push("Data Dictionary Drift: 'PublicBuyerPain' not found in entity_type enums in docs/RESEARCH_DATA_DICTIONARY.md");
  }
  if (!validEvidenceClassifications.has('Buyer-reported operational problem')) {
    errors.push("Data Dictionary Drift: 'evidence_classification' enum missing in docs/RESEARCH_DATA_DICTIONARY.md");
  }
  if (!validMetadataVerificationMethods.has('authoritative_api_lookup')) {
    errors.push("Data Dictionary Drift: 'metadata_verification_method' enum missing in docs/RESEARCH_DATA_DICTIONARY.md");
  }

  const validConfidence = new Set(['High', 'Medium', 'Low', 'Unknown']);

  // 4. Validate Evidence Sources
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
    } else if (s.source_category !== 'Public Buyer Pain') {
      errors.push(`Source ${s.source_id} source_category must be 'Public Buyer Pain', got '${s.source_category}'`);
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

    if (s.source_permission_status !== 'approved_manual_only' && s.source_permission_status !== 'permission_required') {
      errors.push(`Source ${s.source_id} permission status must be approved_manual_only or permission_required, got '${s.source_permission_status}'`);
    }

    // Provenance extensions check
    if (!validAccessMethods.has(s.access_method)) {
      errors.push(`Source ${s.source_id} has invalid access_method: '${s.access_method}'. Allowed values: ${Array.from(validAccessMethods).join(', ')}`);
    }
    if (!validMetadataVerificationMethods.has(s.metadata_verification_method)) {
      errors.push(`Source ${s.source_id} has invalid metadata_verification_method: '${s.metadata_verification_method}'. Allowed values: ${Array.from(validMetadataVerificationMethods).join(', ')}`);
    }
    if (!validResearchUsePermissions.has(s.research_use_permission)) {
      errors.push(`Source ${s.source_id} has invalid research_use_permission: '${s.research_use_permission}'. Allowed values: ${Array.from(validResearchUsePermissions).join(', ')}`);
    }
    if (!validReuseRestrictions.has(s.reuse_restriction)) {
      errors.push(`Source ${s.source_id} has invalid reuse_restriction: '${s.reuse_restriction}'. Allowed values: ${Array.from(validReuseRestrictions).join(', ')}`);
    }
    if (!validSourceVerificationStatuses.has(s.source_verification_status)) {
      errors.push(`Source ${s.source_id} has invalid source_verification_status: '${s.source_verification_status}'. Allowed values: ${Array.from(validSourceVerificationStatuses).join(', ')}`);
    }

    // Source permission and method cross-validation per SOURCE_REGISTER.md
    if (s.hostname === 'community.hubspot.com') {
      if (s.source_permission_status !== 'approved_manual_only') {
        errors.push(`Source ${s.source_id} (${s.hostname}) permission status must be 'approved_manual_only', got '${s.source_permission_status}'`);
      }
      if (s.access_method !== 'manual_browser_review') {
        errors.push(`Source ${s.source_id} (${s.hostname}) access_method must be 'manual_browser_review', got '${s.access_method}'`);
      }
      if (s.metadata_verification_method !== 'unverified_static_inspection') {
        errors.push(`Source ${s.source_id} (${s.hostname}) metadata_verification_method must be 'unverified_static_inspection', got '${s.metadata_verification_method}'`);
      }
      if (s.research_use_permission !== 'allowed_manual_research') {
        errors.push(`Source ${s.source_id} (${s.hostname}) research_use_permission must be 'allowed_manual_research', got '${s.research_use_permission}'`);
      }
    }
    if (s.hostname === 'news.ycombinator.com') {
      if (s.source_permission_status !== 'approved_manual_only') {
        errors.push(`Source ${s.source_id} (${s.hostname}) permission status must be 'approved_manual_only', got '${s.source_permission_status}'`);
      }
      if (s.access_method !== 'manual_browser_review') {
        errors.push(`Source ${s.source_id} (${s.hostname}) access_method must be 'manual_browser_review', got '${s.access_method}'`);
      }
      if (s.metadata_verification_method !== 'authoritative_api_lookup') {
        errors.push(`Source ${s.source_id} (${s.hostname}) metadata_verification_method must be 'authoritative_api_lookup', got '${s.metadata_verification_method}'`);
      }
      if (s.research_use_permission !== 'allowed_manual_research') {
        errors.push(`Source ${s.source_id} (${s.hostname}) research_use_permission must be 'allowed_manual_research', got '${s.research_use_permission}'`);
      }
    }
    if (s.hostname === 'github.com') {
      if (s.source_permission_status !== 'permission_required') {
        errors.push(`Source ${s.source_id} (${s.hostname}) permission status must be 'permission_required', got '${s.source_permission_status}'`);
      }
      if (s.access_method !== 'manual_browser_review') {
        errors.push(`Source ${s.source_id} (${s.hostname}) access_method must be 'manual_browser_review', got '${s.access_method}'`);
      }
      if (s.metadata_verification_method !== 'authoritative_api_lookup') {
        errors.push(`Source ${s.source_id} (${s.hostname}) metadata_verification_method must be 'authoritative_api_lookup', got '${s.metadata_verification_method}'`);
      }
      if (s.research_use_permission !== 'terms_governed') {
        errors.push(`Source ${s.source_id} (${s.hostname}) research_use_permission must be 'terms_governed', got '${s.research_use_permission}'`);
      }
    }
    if (s.hostname === 'www.reddit.com') {
      if (s.access_method !== 'manual_browser_review') {
        errors.push(`Source ${s.source_id} (www.reddit.com) must use 'manual_browser_review' (Reddit API barred for commercial research), got '${s.access_method}'`);
      }
      if (s.source_permission_status !== 'permission_required') {
        errors.push(`Source ${s.source_id} (www.reddit.com) permission status must be 'permission_required', got '${s.source_permission_status}'`);
      }
      if (s.metadata_verification_method !== 'unverified_static_inspection') {
        errors.push(`Source ${s.source_id} (www.reddit.com) metadata_verification_method must be 'unverified_static_inspection', got '${s.metadata_verification_method}'`);
      }
      if (s.research_use_permission !== 'terms_governed') {
        errors.push(`Source ${s.source_id} (www.reddit.com) research_use_permission must be 'terms_governed', got '${s.research_use_permission}'`);
      }
    }

    if (!s.accessed_on || !isValidCalendarDate(s.accessed_on)) {
      errors.push(`Source ${s.source_id} has missing or invalid accessed_on calendar date: '${s.accessed_on}'`);
    }
  }

  // 5. Validate Buyer Pain Signals
  const signalIds = new Set();
  const signalById = new Map();
  const problemCategoriesObserved = new Set();
  const sourceTypesObserved = new Set();
  const geographicScopesObserved = new Set();
  const evidenceClassificationsObserved = new Set();
  const evidenceClassificationCounts = {
    'Buyer-reported operational problem': 0,
    'Technical defect or limitation': 0,
    'Architectural or practitioner discussion': 0,
    'Regulatory or policy context': 0
  };
  const confidenceCounts = { High: 0, Medium: 0, Low: 0, Unknown: 0 };

  for (const sig of signals) {
    if (!sig.pain_signal_id || !/^bps_[a-z0-9_]+$/.test(sig.pain_signal_id)) {
      errors.push(`Invalid pain_signal_id format: ${sig.pain_signal_id}`);
    }
    if (signalIds.has(sig.pain_signal_id)) {
      errors.push(`Duplicate pain_signal_id detected: ${sig.pain_signal_id}`);
    }
    signalIds.add(sig.pain_signal_id);
    signalById.set(sig.pain_signal_id, sig);

    if (!validEvidenceClassifications.has(sig.evidence_classification)) {
      errors.push(`Signal ${sig.pain_signal_id} has invalid evidence_classification: '${sig.evidence_classification}'. Allowed values: ${Array.from(validEvidenceClassifications).join(', ')}`);
    } else {
      evidenceClassificationsObserved.add(sig.evidence_classification);
      evidenceClassificationCounts[sig.evidence_classification] = (evidenceClassificationCounts[sig.evidence_classification] || 0) + 1;
    }

    if (!validProblemCategories.has(sig.problem_category)) {
      errors.push(`Signal ${sig.pain_signal_id} has invalid problem_category: '${sig.problem_category}'. Allowed values: ${Array.from(validProblemCategories).join(', ')}`);
    } else {
      problemCategoriesObserved.add(sig.problem_category);
    }

    if (!sig.problem_summary || typeof sig.problem_summary !== 'string' || sig.problem_summary.length > 255) {
      errors.push(`Signal ${sig.pain_signal_id} missing problem_summary or exceeds 255 characters (length: ${sig.problem_summary?.length})`);
    }

    if (!sig.affected_workflow || typeof sig.affected_workflow !== 'string') {
      errors.push(`Signal ${sig.pain_signal_id} missing required affected_workflow string`);
    }

    if (sig.affected_product_category !== null && !validProductCategories.has(sig.affected_product_category)) {
      errors.push(`Signal ${sig.pain_signal_id} has invalid affected_product_category: '${sig.affected_product_category}'. Must be null or one of: ${Array.from(validProductCategories).join(', ')}`);
    }

    if (!validSourceTypes.has(sig.source_type)) {
      errors.push(`Signal ${sig.pain_signal_id} has invalid source_type: '${sig.source_type}'. Allowed values: ${Array.from(validSourceTypes).join(', ')}`);
    } else {
      sourceTypesObserved.add(sig.source_type);
    }

    if (!validGeographicScopes.has(sig.geographic_scope)) {
      errors.push(`Signal ${sig.pain_signal_id} has invalid geographic_scope: '${sig.geographic_scope}'. Allowed values: ${Array.from(validGeographicScopes).join(', ')}`);
    } else {
      geographicScopesObserved.add(sig.geographic_scope);
    }

    if (!validConfidence.has(sig.confidence)) {
      errors.push(`Signal ${sig.pain_signal_id} has invalid confidence: ${sig.confidence}`);
    } else {
      confidenceCounts[sig.confidence]++;
    }

    if (!sig.limitations || typeof sig.limitations !== 'string' || sig.limitations.length < 20) {
      errors.push(`Signal ${sig.pain_signal_id} missing required explanatory limitations disclaimer (min 20 chars)`);
    }

    if (sig.publication_status !== 'Internal only') {
      errors.push(`Signal ${sig.pain_signal_id} publication_status must be 'Internal only', got '${sig.publication_status}'`);
    }

    if (!sig.observation_date || !isValidCalendarDate(sig.observation_date)) {
      errors.push(`Signal ${sig.pain_signal_id} observation_date must be valid YYYY-MM-DD calendar date: '${sig.observation_date}'`);
    }

    if (sig.source_date !== null) {
      if (!isValidCalendarDate(sig.source_date)) {
        errors.push(`Signal ${sig.pain_signal_id} source_date must be null or valid YYYY-MM-DD calendar date: '${sig.source_date}'`);
      } else if (sig.observation_date && sig.source_date > sig.observation_date) {
        errors.push(`Signal ${sig.pain_signal_id} source_date '${sig.source_date}' cannot be in the future relative to observation_date '${sig.observation_date}'`);
      }
    }

    // Verify date consistency with source metadata_verification_method
    const linkedSource = sources.find(s => s.exact_source_url === sig.source_url);
    if (linkedSource) {
      if (linkedSource.metadata_verification_method === 'unverified_static_inspection' && sig.source_date !== null) {
        errors.push(`Signal ${sig.pain_signal_id} has source_date '${sig.source_date}', but linked source ${linkedSource.source_id} has metadata_verification_method 'unverified_static_inspection' (source_date must be null)`);
      }
      if (linkedSource.metadata_verification_method === 'authoritative_api_lookup' && sig.source_date === null) {
        errors.push(`Signal ${sig.pain_signal_id} has null source_date, but linked source ${linkedSource.source_id} has metadata_verification_method 'authoritative_api_lookup' (source_date must be a verified YYYY-MM-DD calendar date)`);
      }
    }

    // Verify signal source_url matches an exact source in evidence_sources.json
    if (!sourceUrls.has(sig.source_url)) {
      errors.push(`Signal ${sig.pain_signal_id} source_url '${sig.source_url}' does not match any exact_source_url in evidence_sources.json`);
    }

    try {
      const u = new URL(sig.source_url);
      if (!registeredHostnames.has(u.hostname)) {
        errors.push(`Signal ${sig.pain_signal_id} source_url uses unregistered hostname: ${u.hostname}`);
      }
    } catch {
      errors.push(`Signal ${sig.pain_signal_id} has malformed source_url: ${sig.source_url}`);
    }

    // Check for unsupported quantified impact claims in explicit_reported_impact and problem_summary
    if (sig.explicit_reported_impact && forbiddenRegex.test(sig.explicit_reported_impact)) {
      errors.push(`Signal ${sig.pain_signal_id} contains unsupported quantified claim in explicit_reported_impact: '${sig.explicit_reported_impact}'`);
    }
    if (sig.problem_summary && forbiddenRegex.test(sig.problem_summary)) {
      errors.push(`Signal ${sig.pain_signal_id} contains unsupported quantified claim in problem_summary: '${sig.problem_summary}'`);
    }
  }

  // 6. Validate Fact Evidence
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

    if (evd.entity_type !== 'PublicBuyerPain') {
      errors.push(`Evidence ${evd.evidence_id} entity_type must be 'PublicBuyerPain', got '${evd.entity_type}'`);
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
    } else if (evd.claim_type !== 'public_buyer_pain') {
      errors.push(`Evidence ${evd.evidence_id} claim_type must be 'public_buyer_pain', got '${evd.claim_type}'`);
    }

    if (!evd.evidence_excerpt || typeof evd.evidence_excerpt !== 'string' || evd.evidence_excerpt.length > 300) {
      errors.push(`Evidence ${evd.evidence_id} excerpt exceeds 300 characters or is empty (length: ${evd.evidence_excerpt?.length})`);
    } else if (forbiddenRegex.test(evd.evidence_excerpt)) {
      errors.push(`Evidence ${evd.evidence_id} contains unsupported quantified claim in evidence_excerpt: '${evd.evidence_excerpt}'`);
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
    } else if (refSignal && evd.confidence !== refSignal.confidence) {
      errors.push(`Evidence ${evd.evidence_id} confidence '${evd.confidence}' does not match linked signal ${evd.entity_id} confidence '${refSignal.confidence}'`);
    }
  }

  // Check that every signal has linked evidence
  for (const sigId of signalIds) {
    if (!signalsWithEvidence.has(sigId)) {
      errors.push(`Signal ${sigId} has no corresponding fact_evidence record`);
    }
  }

  // 7. Automated Email & Phone Pattern Scan (Zero PII Enforcement)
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

  scanPii(signals, 'buyer_pain_signals.json');
  scanPii(sources, 'evidence_sources.json');
  scanPii(evidence, 'fact_evidence.json');

  // 8. Verify Batch 1 and Phase 1.3.1 files are untouched and present
  const batch1Files = ['vendors.json', 'products.json', 'pricing_plans.json', 'integrations.json', 'india_suitability.json', 'evidence_sources.json', 'fact_evidence.json'];
  for (const b of batch1Files) {
    if (!fs.existsSync(path.join(batch1Dir, b))) {
      errors.push(`Integrity Error: Batch 1 file missing: ${b}`);
    }
  }

  const adoptionFiles = ['public_technology_signals.json', 'evidence_sources.json', 'fact_evidence.json'];
  for (const a of adoptionFiles) {
    if (!fs.existsSync(path.join(adoptionDir, a))) {
      errors.push(`Integrity Error: Phase 1.3.1 Adoption file missing: ${a}`);
    }
  }

  // 9. Cohort thresholds
  if (signals.length < 20) {
    warnings.push(`Pilot cohort size below target range (20-30 signals): found ${signals.length}`);
  }
  if (sourceTypesObserved.size < 3) {
    errors.push(`Pilot cohort diversity unmet: minimum 3 distinct source types required, found ${sourceTypesObserved.size}`);
  }
  if (problemCategoriesObserved.size < 4) {
    errors.push(`Pilot cohort coverage unmet: minimum 4 distinct problem categories required, found ${problemCategoriesObserved.size}`);
  }
  if (evidenceClassificationsObserved.size < 3) {
    errors.push(`Pilot evidence classification diversity unmet: minimum 3 distinct classifications required, found ${evidenceClassificationsObserved.size}`);
  }

  // 10. Recurrence Clusters Validation & Report Reconciliation
  if (clusters) {
    const validSignalIds = new Set(signals.map(s => s.pain_signal_id));
    const signalById = new Map(signals.map(s => [s.pain_signal_id, s]));

    if (!Array.isArray(clusters.themes)) {
      errors.push('recurrence_clusters.json: themes must be an array.');
    }
    if (!Array.isArray(clusters.unclustered_observations)) {
      errors.push('recurrence_clusters.json: unclustered_observations must be an array.');
    }

    if (Array.isArray(clusters.themes) && Array.isArray(clusters.unclustered_observations)) {
      const seenSignalIds = new Set();
      const themeAssignments = new Map();
      let totalThemeSignalCount = 0;

      const computedClassification = {
        'Buyer-reported operational problem': 0,
        'Technical defect or limitation': 0,
        'Architectural or practitioner discussion': 0,
        'Regulatory or policy context': 0
      };
      const computedConfidence = {
        'High': 0,
        'Medium': 0,
        'Low': 0,
        'Unknown': 0
      };

      for (const theme of clusters.themes) {
        if (!theme.theme_id || typeof theme.theme_id !== 'string') {
          errors.push('recurrence_clusters.json: theme missing valid theme_id.');
        }
        if (!theme.theme_name || typeof theme.theme_name !== 'string') {
          errors.push(`recurrence_clusters.json: theme ${theme.theme_id || 'unknown'} missing valid theme_name.`);
        }
        if (!theme.description || typeof theme.description !== 'string') {
          errors.push(`recurrence_clusters.json: theme ${theme.theme_id || 'unknown'} missing valid description.`);
        }
        if (!theme.recurrence_classification || typeof theme.recurrence_classification !== 'string') {
          errors.push(`recurrence_clusters.json: theme ${theme.theme_id || 'unknown'} missing valid recurrence_classification.`);
        }
        if (!Array.isArray(theme.supporting_signal_ids)) {
          errors.push(`recurrence_clusters.json: theme ${theme.theme_id || 'unknown'} supporting_signal_ids must be an array.`);
          continue;
        }

        if (typeof theme.signal_count === 'number' && theme.signal_count !== theme.supporting_signal_ids.length) {
          errors.push(`recurrence_clusters.json: theme ${theme.theme_id} signal_count (${theme.signal_count}) does not match supporting_signal_ids.length (${theme.supporting_signal_ids.length}).`);
        }

        totalThemeSignalCount += theme.supporting_signal_ids.length;

        // Ensure no unwarranted buyer or organisation claims
        if (theme.inferred_buyers !== undefined || theme.buyer_count !== undefined) {
          errors.push(`recurrence_clusters.json: theme ${theme.theme_id} contains prohibited inferred buyer or organisation counts.`);
        }

        for (const sigId of theme.supporting_signal_ids) {
          if (!validSignalIds.has(sigId)) {
            errors.push(`recurrence_clusters.json: theme ${theme.theme_id} references unknown signal ID: ${sigId}`);
          }
          if (seenSignalIds.has(sigId)) {
            const prevTheme = themeAssignments.get(sigId);
            errors.push(`recurrence_clusters.json: signal ${sigId} is assigned to multiple themes (found in ${prevTheme} and ${theme.theme_id}) or duplicated.`);
          }
          seenSignalIds.add(sigId);
          themeAssignments.set(sigId, theme.theme_id);

          const sigObj = signalById.get(sigId);
          if (sigObj) {
            computedClassification[sigObj.evidence_classification] = (computedClassification[sigObj.evidence_classification] || 0) + 1;
            computedConfidence[sigObj.confidence] = (computedConfidence[sigObj.confidence] || 0) + 1;
          }
        }
      }

      // Check unclustered observations
      const totalUnclusteredCount = clusters.unclustered_observations.length;
      for (const unclustered of clusters.unclustered_observations) {
        const sigId = unclustered.signal_id;
        if (!sigId || typeof sigId !== 'string') {
          errors.push('recurrence_clusters.json: unclustered observation missing signal_id.');
          continue;
        }
        if (!unclustered.reason || typeof unclustered.reason !== 'string' || unclustered.reason.trim().length === 0) {
          errors.push(`recurrence_clusters.json: unclustered observation ${sigId} missing justification reason.`);
        }
        if (!validSignalIds.has(sigId)) {
          errors.push(`recurrence_clusters.json: unclustered observation references unknown signal ID: ${sigId}`);
        }
        if (seenSignalIds.has(sigId)) {
          errors.push(`recurrence_clusters.json: unclustered signal ${sigId} was already clustered in a theme or duplicated.`);
        }
        seenSignalIds.add(sigId);

        const sigObj = signalById.get(sigId);
        if (sigObj) {
          computedClassification[sigObj.evidence_classification] = (computedClassification[sigObj.evidence_classification] || 0) + 1;
          computedConfidence[sigObj.confidence] = (computedConfidence[sigObj.confidence] || 0) + 1;
        }
      }

      // Verify theme totals sum to 25
      if (totalThemeSignalCount !== 25) {
        errors.push(`recurrence_clusters.json: theme signals total (${totalThemeSignalCount}) does not equal expected 25.`);
      }

      // Verify unclustered totals sum to 5
      if (totalUnclusteredCount !== 5) {
        errors.push(`recurrence_clusters.json: unclustered observations total (${totalUnclusteredCount}) does not equal expected 5.`);
      }

      // Verify every signal from buyer_pain_signals appears exactly once
      for (const sigId of validSignalIds) {
        if (!seenSignalIds.has(sigId)) {
          errors.push(`recurrence_clusters.json: canonical signal ${sigId} is missing from recurrence mapping.`);
        }
      }

      // Verify summary object if present
      if (clusters.summary) {
        const s = clusters.summary;
        if (s.total_signals !== signals.length) {
          errors.push(`recurrence_clusters.json summary.total_signals (${s.total_signals}) does not match signals count (${signals.length}).`);
        }
        if (s.clustered_signals_count !== 25) {
          errors.push(`recurrence_clusters.json summary.clustered_signals_count (${s.clustered_signals_count}) does not equal 25.`);
        }
        if (s.unclustered_signals_count !== 5) {
          errors.push(`recurrence_clusters.json summary.unclustered_signals_count (${s.unclustered_signals_count}) does not equal 5.`);
        }
        if (s.classification_subtotals && s.classification_subtotals.total) {
          for (const [cls, expectedCount] of Object.entries(evidenceClassificationCounts)) {
            const reportedCount = s.classification_subtotals.total[cls] || 0;
            if (reportedCount !== expectedCount) {
              errors.push(`recurrence_clusters.json summary classification subtotal mismatch for ${cls}: reported ${reportedCount}, canonical has ${expectedCount}.`);
            }
          }
        }
        if (s.confidence_subtotals && s.confidence_subtotals.total) {
          for (const [conf, expectedCount] of Object.entries(confidenceCounts)) {
            const reportedCount = s.confidence_subtotals.total[conf] || 0;
            if (reportedCount !== expectedCount) {
              errors.push(`recurrence_clusters.json summary confidence subtotal mismatch for ${conf}: reported ${reportedCount}, canonical has ${expectedCount}.`);
            }
          }
        }
      }

      // Verify computed classification and confidence against canonical dataset
      for (const [cls, expectedCount] of Object.entries(evidenceClassificationCounts)) {
        if (computedClassification[cls] !== expectedCount) {
          errors.push(`recurrence_clusters.json computed classification subtotal mismatch for ${cls}: computed ${computedClassification[cls]}, canonical has ${expectedCount}.`);
        }
      }
      for (const [conf, expectedCount] of Object.entries(confidenceCounts)) {
        if (computedConfidence[conf] !== expectedCount) {
          errors.push(`recurrence_clusters.json computed confidence subtotal mismatch for ${conf}: computed ${computedConfidence[conf]}, canonical has ${expectedCount}.`);
        }
      }
    }

    // Reconcile report markdown recurrence tables against clusters
    const reportPath = overrides.reportPath || path.join(baseDir, 'docs', 'PHASE_1_3_2_PUBLIC_BUYER_PAIN_PILOT.md');
    if (fs.existsSync(reportPath) && Array.isArray(clusters.themes)) {
      const reportContent = fs.readFileSync(reportPath, 'utf8');
      const reportLines = reportContent.split(/\r?\n/);

      // Reconcile Section 8.2 theme rows
      for (const theme of clusters.themes) {
        if (!reportContent.includes(theme.theme_name)) {
          errors.push(`Report ${reportPath} does not contain theme name: ${theme.theme_name}`);
        }
        for (const line of reportLines) {
          const cells = line.split('|').map(c => c.trim());
          if (cells.length > 9 && cells[1] === theme.theme_name) {
            const rowSignals = parseInt(cells[3], 10);
            if (rowSignals !== theme.signal_count) {
              errors.push(`Report table signal count for "${theme.theme_name}" (${rowSignals}) does not match recurrence_clusters.json (${theme.signal_count}).`);
            }
            if (theme.classification_counts) {
              const rowBuyer = parseInt(cells[6], 10);
              const rowTech = parseInt(cells[7], 10);
              const rowArch = parseInt(cells[8], 10);
              const rowReg = parseInt(cells[9], 10);
              if (rowBuyer !== theme.classification_counts['Buyer-reported operational problem']) {
                errors.push(`Report table Buyer count for "${theme.theme_name}" (${rowBuyer}) does not match theme classification (${theme.classification_counts['Buyer-reported operational problem']}).`);
              }
              if (rowTech !== theme.classification_counts['Technical defect or limitation']) {
                errors.push(`Report table Tech count for "${theme.theme_name}" (${rowTech}) does not match theme classification (${theme.classification_counts['Technical defect or limitation']}).`);
              }
              if (rowArch !== theme.classification_counts['Architectural or practitioner discussion']) {
                errors.push(`Report table Arch count for "${theme.theme_name}" (${rowArch}) does not match theme classification (${theme.classification_counts['Architectural or practitioner discussion']}).`);
              }
              if (rowReg !== theme.classification_counts['Regulatory or policy context']) {
                errors.push(`Report table Reg/Pol count for "${theme.theme_name}" (${rowReg}) does not match theme classification (${theme.classification_counts['Regulatory or policy context']}).`);
              }
            }
          }
        }
      }

      // Reconcile Clustered Subtotal row
      for (const line of reportLines) {
        const cells = line.split('|').map(c => c.trim());
        if (cells.length > 9 && cells[1] === 'Clustered Subtotal') {
          const subtotalSignals = parseInt(cells[3], 10);
          if (subtotalSignals !== 25) {
            errors.push(`Report table Clustered Subtotal (${subtotalSignals}) does not equal 25.`);
          }
        }
      }

      // Reconcile Section 8.3 Grand Total Accounting row
      for (const line of reportLines) {
        const cells = line.split('|').map(c => c.trim());
        if (cells.length > 7 && cells[1] === 'Grand Total Dataset Accounting') {
          const grandTotalSignals = parseInt(cells[2], 10);
          if (grandTotalSignals !== 30) {
            errors.push(`Report table Grand Total (${grandTotalSignals}) does not equal 30.`);
          }
        }
      }
    }
  }

  return {
    passed: errors.length === 0,
    errors,
    warnings,
    stats: {
      signals: signals.length,
      distinctProblemCategories: problemCategoriesObserved.size,
      distinctSourceTypes: sourceTypesObserved.size,
      distinctGeographicScopes: geographicScopesObserved.size,
      distinctEvidenceClassifications: evidenceClassificationsObserved.size,
      confidenceDistribution: confidenceCounts,
      evidenceSources: sources.length,
      factEvidenceClaims: evidence.length,
      recurrenceThemes: clusters && clusters.themes ? clusters.themes.length : 0,
      clusteredSignals: clusters && clusters.summary ? clusters.summary.clustered_signals_count : 0,
      unclusteredSignals: clusters && clusters.summary ? clusters.summary.unclustered_signals_count : 0
    }
  };
}

if (require.main === module) {
  const baseDir = path.resolve(__dirname, '..');
  console.log('--- Validating Phase 1.3.2 Public Buyer-Pain Pilot Dataset ---\n');
  const result = validateBuyerPainDataset(baseDir);

  if (result.warnings.length > 0) {
    console.warn('--- Warnings ---');
    result.warnings.forEach(w => console.warn(`  ! ${w}`));
    console.warn();
  }

  if (result.passed) {
    console.log('--- Validation Summary ---');
    console.log(`Buyer-pain signals registered:    ${result.stats.signals}`);
    console.log(`Problem categories covered:       ${result.stats.distinctProblemCategories}`);
    console.log(`Source types utilized:            ${result.stats.distinctSourceTypes}`);
    console.log(`Geographic scopes identified:     ${result.stats.distinctGeographicScopes}`);
    console.log(`Evidence classifications:         ${result.stats.distinctEvidenceClassifications}`);
    console.log(`Confidence distribution:          High=${result.stats.confidenceDistribution.High}, Medium=${result.stats.confidenceDistribution.Medium}, Low=${result.stats.confidenceDistribution.Low}, Unknown=${result.stats.confidenceDistribution.Unknown}`);
    console.log(`Evidence sources accessed:        ${result.stats.evidenceSources}`);
    console.log(`Fact evidence claims verified:    ${result.stats.factEvidenceClaims}`);
    console.log(`Recurrence clusters mapped:       ${result.stats.recurrenceThemes} themes (${result.stats.clusteredSignals} clustered, ${result.stats.unclusteredSignals} unclustered)`);
    console.log('\nAll validation checks PASSED successfully!');
    process.exit(0);
  } else {
    console.error('--- Validation FAILED with errors ---');
    result.errors.forEach(e => console.error(`  - ${e}`));
    process.exit(1);
  }
}

module.exports = { validateBuyerPainDataset, parseCanonicalDataDictionary };
