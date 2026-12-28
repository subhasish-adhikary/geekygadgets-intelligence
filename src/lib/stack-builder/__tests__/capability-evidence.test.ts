import { describe, it, expect } from 'vitest';
import {
  CapabilityVerificationStatusSchema,
  ProductCapabilityClaimSchema,
  ProductCapabilityEvidenceSchema,
  isCapabilityClaimObject,
} from '../capability-evidence';

const validClaim = {
  capability_id: 'crm.pipeline',
  source_reference: 'vendor-doc-1',
  verification_status: 'independently_verified' as const,
  last_verified_date: '2026-12-01',
};

describe('Capability evidence model', () => {
  it('accepts all five verification statuses and rejects unknown status values', () => {
    const statuses = [
      'independently_verified',
      'vendor_claimed',
      'unverified',
      'explicitly_absent',
      'unknown',
    ] as const;

    for (const status of statuses) {
      expect(CapabilityVerificationStatusSchema.safeParse(status).success).toBe(true);
      expect(
        ProductCapabilityClaimSchema.safeParse({
          ...validClaim,
          verification_status: status,
        }).success
      ).toBe(true);
    }

    expect(
      ProductCapabilityClaimSchema.safeParse({
        ...validClaim,
        verification_status: 'verified',
      }).success
    ).toBe(false);
  });

  it('distinguishes vendor_claimed from unverified verification statuses', () => {
    const vendorClaimed = ProductCapabilityClaimSchema.parse({
      ...validClaim,
      verification_status: 'vendor_claimed',
    });
    const unverified = ProductCapabilityClaimSchema.parse({
      ...validClaim,
      verification_status: 'unverified',
    });

    expect(vendorClaimed.verification_status).toBe('vendor_claimed');
    expect(unverified.verification_status).toBe('unverified');
    expect(vendorClaimed.verification_status).not.toBe(unverified.verification_status);
  });

  it('rejects malformed claims, invalid capability IDs, duplicate IDs, and invalid dates', () => {
    expect(
      ProductCapabilityClaimSchema.safeParse({
        capability_id: 'not.a.real.capability',
        source_reference: 'doc-1',
        verification_status: 'unverified',
        last_verified_date: '2026-12-01',
      }).success
    ).toBe(false);

    expect(
      ProductCapabilityClaimSchema.safeParse({
        capability_id: 'crm.pipeline',
        source_reference: '',
        verification_status: 'unverified',
        last_verified_date: '2026-12-01',
      }).success
    ).toBe(false);

    expect(
      ProductCapabilityClaimSchema.safeParse({
        capability_id: 'crm.pipeline',
        source_reference: 'doc-1',
        verification_status: 'unverified',
        last_verified_date: '12/01/2026',
      }).success
    ).toBe(false);

    expect(
      ProductCapabilityEvidenceSchema.safeParse({
        product_slug: 'synthetic-crm',
        claims: [validClaim, { ...validClaim, verification_status: 'unverified' }],
        explicitly_absent: [],
      }).success
    ).toBe(false);

    expect(
      ProductCapabilityEvidenceSchema.safeParse({
        product_slug: 'synthetic-crm',
        claims: [],
        explicitly_absent: ['not.a.real.capability'],
      }).success
    ).toBe(false);
  });

  it('accepts a valid explicit-absence record and rejects duplicate capability IDs', () => {
    const parsed = ProductCapabilityEvidenceSchema.parse({
      product_slug: 'synthetic-crm',
      claims: [validClaim],
      explicitly_absent: ['sales.outbound'],
    });

    expect(parsed.product_slug).toBe('synthetic-crm');
    expect(parsed.explicitly_absent).toContain('sales.outbound');

    expect(
      ProductCapabilityEvidenceSchema.safeParse({
        product_slug: 'synthetic-crm',
        claims: [validClaim, { ...validClaim, verification_status: 'vendor_claimed' }],
        explicitly_absent: [],
      }).success
    ).toBe(false);
  });

  it('rejects unexpected properties via strict schemas (M)', () => {
    // ProductCapabilityClaimSchema and ProductCapabilityEvidenceSchema are .strict(),
    // so unknown top-level keys must be rejected rather than silently dropped.
    expect(
      ProductCapabilityClaimSchema.safeParse({
        ...validClaim,
        unexpected_field: 'should be rejected',
      }).success
    ).toBe(false);

    expect(
      ProductCapabilityEvidenceSchema.safeParse({
        product_slug: 'synthetic-crm',
        claims: [validClaim],
        explicitly_absent: [],
        unexpected_top_level: 'should be rejected',
      }).success
    ).toBe(false);

    // Nested unknown keys inside a claim object are also rejected.
    expect(
      ProductCapabilityClaimSchema.safeParse({
        capability_id: 'crm.pipeline',
        source_reference: 'doc-1',
        verification_status: 'independently_verified',
        last_verified_date: '2026-12-01',
        extra: { nested: true },
      }).success
    ).toBe(false);
  });

  it('recognizes individual claim objects without requiring the full evidence wrapper', () => {
    expect(
      isCapabilityClaimObject({
        capability_id: 'crm.pipeline',
        source_reference: 'doc-1',
        verification_status: 'vendor_claimed',
        last_verified_date: '2026-12-01',
      })
    ).toBe(true);

    expect(
      isCapabilityClaimObject({
        capability_id: 'crm.pipeline',
        source_reference: '',
        verification_status: 'unverified',
        last_verified_date: '2026-12-01',
      })
    ).toBe(false);

    expect(
      isCapabilityClaimObject({
        capability_id: 'crm.pipeline',
        source_reference: 'doc-1',
        verification_status: 'verified',
        last_verified_date: '2026-12-01',
      })
    ).toBe(false);
  });
});