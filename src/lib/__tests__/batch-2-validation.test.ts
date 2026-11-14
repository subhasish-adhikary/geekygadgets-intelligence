import { describe, it, expect } from 'vitest';
import path from 'path';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { validateDataset } = require('../../../scripts/validate_batch_2_research');

describe('Batch 2 Research Dataset Validation', () => {
  const baseDir = path.resolve(__dirname, '../../..');
  const researchDir = path.join(baseDir, 'data', 'research', 'batch-2');
  const sourceRegisterPath = path.join(baseDir, 'docs', 'SOURCE_REGISTER.md');

  it('validates canonical research dataset successfully with zero errors', () => {
    const result = validateDataset(researchDir, sourceRegisterPath);
    expect(result.passed).toBe(true);
    expect(result.errors).toHaveLength(0);
    expect(result.stats.vendors).toBe(5);
    expect(result.stats.products).toBe(5);
    expect(result.stats.pricingPlans).toBe(35);
    expect(result.stats.integrations).toBe(23);
    expect(result.stats.indiaSuitability).toBe(5);
    expect(result.stats.evidenceSources).toBe(25);
    expect(result.stats.factEvidence).toBe(125);
  });
});

