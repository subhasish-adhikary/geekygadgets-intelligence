import { describe, it, expect } from 'vitest';
import path from 'path';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { validatePilotDataset } = require('../../../scripts/validate_public_signals_pilot');

describe('Phase 1.3.1 Public Signals Pilot Dataset Validation', () => {
  const baseDir = path.resolve(__dirname, '../../..');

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
