import { describe, it, expect } from 'vitest';
import path from 'path';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { validatePilotDataset, parseCanonicalDataDictionary } = require('../../../scripts/validate_public_signals_pilot');

describe('Phase 1.3.1 Public Signals Pilot Dataset Validation', () => {
  const baseDir = path.resolve(__dirname, '../../..');
  const dictPath = path.join(baseDir, 'docs', 'RESEARCH_DATA_DICTIONARY.md');

  it('validates public signals pilot dataset successfully with zero errors', () => {
    const result = validatePilotDataset(baseDir);
    expect(result.passed).toBe(true);
    expect(result.errors).toHaveLength(0);
    expect(result.stats.signals).toBe(8);
    expect(result.stats.distinctOrganisations).toBe(7);
    expect(result.stats.distinctSignalTypes).toBe(2);
    expect(result.stats.evidenceSources).toBe(7);
    expect(result.stats.factEvidenceClaims).toBe(8);
  });

  it('verifies canonical taxonomy drift protection from Data Dictionary', () => {
    const enums = parseCanonicalDataDictionary(dictPath);
    expect(enums.categories.size).toBe(6);
    expect(enums.categories.has('Workflow Automation')).toBe(true);
    expect(enums.categories.has('Analytics and Attribution')).toBe(true);
    expect(enums.claimTypes.has('public_adoption_signal')).toBe(true);
    expect(enums.sourceCategories.has('Public Adoption Signal')).toBe(true);
  });

  it('permits null organisation_website for unverified websites while rejecting invalid http URLs', () => {
    const validNullResult = validatePilotDataset(baseDir);
    expect(validNullResult.passed).toBe(true);

    const invalidHttpResult = validatePilotDataset(baseDir, {
      signals: [
        {
          signal_id: 'sig_test_http_001',
          organisation_name: 'Test Org',
          organisation_website: 'http://insecure-website.com',
          signal_type: 'Hiring requirement',
          product_name: 'Test Tool',
          product_category: 'Workflow Automation',
          source_url: 'https://boards.greenhouse.io/test/jobs/123',
          source_date: null,
          observation_date: '2026-11-13',
          confidence: 'High',
          limitations: 'Test limitations disclaimer with sufficient length.',
          publication_status: 'Internal only'
        }
      ]
    });
    expect(invalidHttpResult.passed).toBe(false);
    expect(invalidHttpResult.errors.some((e: string) => e.includes('has invalid organisation_website'))).toBe(true);
  });

  it('detects invalid canonical category labels', () => {
    const result = validatePilotDataset(baseDir, {
      signals: [
        {
          signal_id: 'sig_test_001',
          organisation_name: 'Test Org',
          organisation_website: 'https://test.com',
          signal_type: 'Hiring requirement',
          product_name: 'Test Tool',
          product_category: 'Workflow Automation and Integration', // invalid legacy category
          source_url: 'https://boards.greenhouse.io/test/jobs/123',
          source_date: null,
          observation_date: '2026-11-13',
          confidence: 'High',
          limitations: 'Test limitations disclaimer with sufficient length.',
          publication_status: 'Internal only'
        }
      ]
    });
    expect(result.passed).toBe(false);
    expect(result.errors.some((e: string) => e.includes('invalid canonical product_category'))).toBe(true);
  });
});
