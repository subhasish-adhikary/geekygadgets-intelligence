import { describe, it, expect } from 'vitest';
import {
  CAPABILITY_IDS,
  CAPABILITY_ID_VALUES,
  CapabilityIdSchema,
  isCapabilityId,
  resolveCapabilityId,
} from '../capability-taxonomy';

describe('capability taxonomy (PR 1A)', () => {
  it('has unique, well-formed IDs', () => {
    const values = Object.values(CAPABILITY_IDS);
    expect(new Set(values).size).toBe(values.length);
    for (const v of values) {
      expect(v).toMatch(/^[a-z]+\.[a-z_]+$/);
    }
  });

  it('isCapabilityId accepts registered IDs and rejects others', () => {
    expect(isCapabilityId(CAPABILITY_IDS.CRM_PIPELINE)).toBe(true);
    expect(isCapabilityId('crm.pipeline')).toBe(true);
    expect(isCapabilityId('not.a.capability')).toBe(false);
    expect(isCapabilityId('')).toBe(false);
    expect(isCapabilityId(null)).toBe(false);
    expect(isCapabilityId(42)).toBe(false);
  });

  it('Zod schema accepts valid IDs and rejects invalid', () => {
    expect(CapabilityIdSchema.safeParse(CAPABILITY_IDS.CRM_PIPELINE).success).toBe(true);
    expect(CapabilityIdSchema.safeParse('freeform wording').success).toBe(false);
  });

  it('resolveCapabilityId returns null for unknown labels', () => {
    expect(resolveCapabilityId(null)).toBeNull();
    expect(resolveCapabilityId('')).toBeNull();
    expect(resolveCapabilityId('some marketing phrase')).toBeNull();
  });

  it('CAPABILITY_ID_VALUES matches CAPABILITY_IDS', () => {
    expect([...CAPABILITY_ID_VALUES].sort()).toEqual(Object.values(CAPABILITY_IDS).sort());
  });
});
