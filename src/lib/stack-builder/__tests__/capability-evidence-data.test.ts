import { describe, it, expect } from 'vitest';
import {
  ProductCapabilityEvidenceSchema,
  ProductCapabilityClaimSchema,
  CapabilityVerificationStatusSchema,
} from '../capability-evidence';
import { CAPABILITY_ID_VALUES } from '../capability-taxonomy';
import type { CapabilityId } from '../capability-taxonomy';
import { getPublishedProducts } from '@/lib/data/catalogue';
import evidenceData from '@/data/catalogue/capability_evidence.json';

const evidence = evidenceData as Array<{
  product_slug: string;
  claims: Array<{
    capability_id: string;
    source_reference: string;
    verification_status: string;
    last_verified_date: string;
  }>;
  explicitly_absent: string[];
}>;

const VERIFICATION_DATE = '2026-12-28';
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

describe('Product capability evidence data (src/data/catalogue/capability_evidence.json)', () => {
  it('has one evidence record per published product (19 records)', () => {
    const products = getPublishedProducts();
    expect(products.length).toBe(19);

    const evidenceSlugs = new Set(evidence.map((r) => r.product_slug));
    const productSlugs = new Set(products.map((p) => p.slug));

    // Every published product has an evidence record
    for (const slug of productSlugs) {
      expect(evidenceSlugs.has(slug)).toBe(true);
    }

    // No evidence records for non-published products
    for (const slug of evidenceSlugs) {
      expect(productSlugs.has(slug)).toBe(true);
    }

    expect(evidence.length).toBe(19);
  });

  it('every record validates against ProductCapabilityEvidenceSchema', () => {
    for (const record of evidence) {
      const result = ProductCapabilityEvidenceSchema.safeParse(record);
      expect(result.success).toBe(true);
      if (!result.success) {
        console.error(JSON.stringify(result.error.format(), null, 2));
      }
    }
  });

  it('every claim validates against ProductCapabilityClaimSchema', () => {
    for (const record of evidence) {
      for (const claim of record.claims) {
        const result = ProductCapabilityClaimSchema.safeParse(claim);
        expect(result.success).toBe(true);
        if (!result.success) {
          console.error(JSON.stringify(result.error.format(), null, 2));
        }
      }
    }
  });

  it('no claim uses independently_verified verification status', () => {
    for (const record of evidence) {
      for (const claim of record.claims) {
        expect(claim.verification_status).not.toBe('independently_verified');
        expect(CapabilityVerificationStatusSchema.safeParse(claim.verification_status).success).toBe(true);
      }
    }
  });

  it('every claim uses vendor_claimed verification status', () => {
    for (const record of evidence) {
      for (const claim of record.claims) {
        expect(claim.verification_status).toBe('vendor_claimed');
      }
    }
  });

  it('every claim uses the 2026-12-28 verification date', () => {
    for (const record of evidence) {
      for (const claim of record.claims) {
        expect(claim.last_verified_date).toBe(VERIFICATION_DATE);
        expect(ISO_DATE.test(claim.last_verified_date)).toBe(true);
      }
    }
  });

  it('every claim has a non-empty vendor source_reference URL', () => {
    for (const record of evidence) {
      for (const claim of record.claims) {
        expect(typeof claim.source_reference).toBe('string');
        expect(claim.source_reference.trim().length).toBeGreaterThan(0);
        expect(claim.source_reference.startsWith('http')).toBe(true);
      }
    }
  });

  it('every capability_id is a canonical CAPABILITY_ID value', () => {
    const validIds = new Set(CAPABILITY_ID_VALUES);
    for (const record of evidence) {
      for (const claim of record.claims) {
        expect(validIds.has(claim.capability_id as CapabilityId)).toBe(true);
      }
    }
  });

  it('no duplicate capability_id within a single record', () => {
    for (const record of evidence) {
      const ids = record.claims.map((c) => c.capability_id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('no explicitly_absent records without direct absence evidence', () => {
    for (const record of evidence) {
      expect(Array.isArray(record.explicitly_absent)).toBe(true);
      expect(record.explicitly_absent.length).toBe(0);
    }
  });

  it('every record has at least one claim (coverage over empty records)', () => {
    for (const record of evidence) {
      expect(Array.isArray(record.claims)).toBe(true);
      expect(record.claims.length).toBeGreaterThan(0);
    }
  });

  it('evidence records are deterministically ordered by product_slug', () => {
    const slugs = evidence.map((r) => r.product_slug);
    const sorted = [...slugs].sort();
    expect(slugs).toEqual(sorted);
  });
});
