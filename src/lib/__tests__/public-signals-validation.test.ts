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
    expect(result.stats.signals).toBe(13);
    expect(result.stats.distinctOrganisations).toBe(10);
    expect(result.stats.distinctSignalTypes).toBe(2);
    expect(result.stats.evidenceSources).toBe(12);
    expect(result.stats.factEvidenceClaims).toBe(13);
  });
});

