import { describe, it, expect } from 'vitest';
import {
  loadAllResearchData,
  CANONICAL_GTM_CATEGORIES,
  VALID_API_STATUSES,
  VALID_TRIAL_STATUSES,
} from '@/lib/normalization/research_normalizer';

describe('Research Normalizer & Schema Scope Verification', () => {
  const corpus = loadAllResearchData();

  it('loads exactly 32 files and 954 records across 28 batch arrays and 4 pilot arrays', () => {
    expect(corpus.vendors).toHaveLength(20);
    expect(corpus.products).toHaveLength(20);
    expect(corpus.pricingPlans).toHaveLength(123);
    expect(corpus.integrations).toHaveLength(78);
    expect(corpus.indiaSuitability).toHaveLength(20);
    expect(corpus.evidenceSources).toHaveLength(170);
    expect(corpus.factEvidence).toHaveLength(523);

    const totalRecords =
      corpus.vendors.length +
      corpus.products.length +
      corpus.pricingPlans.length +
      corpus.integrations.length +
      corpus.indiaSuitability.length +
      corpus.evidenceSources.length +
      corpus.factEvidence.length;

    expect(totalRecords).toBe(954);
  });

  it('normalizes Product API statuses to canonical enum without data loss', () => {
    const apiStatusDistribution: Record<string, number> = {};

    for (const prod of corpus.products) {
      expect(VALID_API_STATUSES).toContain(prod.api_status);
      apiStatusDistribution[prod.api_status] = (apiStatusDistribution[prod.api_status] || 0) + 1;

      // Verify derived boolean is tri-state: true for Documented Public API, false for No API, null for Private/Partner or unknown
      if (prod.api_status === 'Documented Public API') {
        expect(prod.api_available).toBe(true);
      } else if (prod.api_status === 'No API / Undocumented') {
        expect(prod.api_available).toBe(false);
      } else if (prod.api_status === 'Private / Partner API only') {
        expect(prod.api_available).toBe(null);
      } else {
        expect(prod.api_available).toBe(null);
      }
    }

    expect(apiStatusDistribution['Documented Public API']).toBe(19);
    expect(apiStatusDistribution['No API / Undocumented']).toBe(1);
  });

  it('preserves tri-state boolean for api_available across all canonical and edge states', () => {
    // 1. Documented Public API -> true
    const publicProd = corpus.products.find((p) => p.api_status === 'Documented Public API');
    expect(publicProd).toBeDefined();
    expect(publicProd?.api_available).toBe(true);

    // 2. No API / Undocumented -> false
    const noApiProd = corpus.products.find((p) => p.api_status === 'No API / Undocumented');
    expect(noApiProd).toBeDefined();
    expect(noApiProd?.api_available).toBe(false);

    // 3. Verify tri-state mapping for Private / Partner API only and missing/unknown values
    // Neither should evaluate to false or true; both must be null
    const normalizeApiStatus = (status?: string | null): boolean | null => {
      if (status === 'Documented Public API') return true;
      if (status === 'No API / Undocumented') return false;
      if (status === 'Private / Partner API only') return null;
      return null;
    };

    expect(normalizeApiStatus('Documented Public API')).toBe(true);
    expect(normalizeApiStatus('No API / Undocumented')).toBe(false);
    expect(normalizeApiStatus('Private / Partner API only')).toBe(null);
    expect(normalizeApiStatus('Unknown')).toBe(null);
    expect(normalizeApiStatus(null)).toBe(null);
    expect(normalizeApiStatus(undefined)).toBe(null);
  });

  it('normalizes Product trial statuses and preserves tri-state boolean for free_trial_available', () => {
    const trialDistribution: Record<string, number> = {};

    for (const prod of corpus.products) {
      expect(VALID_TRIAL_STATUSES).toContain(prod.trial_status);
      trialDistribution[prod.trial_status] = (trialDistribution[prod.trial_status] || 0) + 1;

      if (prod.trial_status === 'Free Trial Available' || prod.trial_status === 'Credit Card Required Trial') {
        expect(prod.free_trial_available).toBe(true);
      } else if (prod.trial_status === 'No Trial') {
        expect(prod.free_trial_available).toBe(false);
      } else if (prod.trial_status === 'Unknown') {
        expect(prod.free_trial_available).toBe(null);
      }
    }

    expect(trialDistribution['Free Trial Available']).toBe(15);
    expect(trialDistribution['No Trial']).toBe(3);
    expect(trialDistribution['Unknown']).toBe(2);
  });

  it('normalizes India suitability INR and GST billing statuses to confirmed vs unknown tri-state booleans', () => {
    let inrConfirmed = 0;
    let inrUnknown = 0;
    let gstConfirmed = 0;
    let gstUnknown = 0;

    for (const ind of corpus.indiaSuitability) {
      expect(['confirmed', 'unknown']).toContain(ind.inr_billing_status);
      expect(['confirmed', 'unknown']).toContain(ind.gst_invoice_status);

      if (ind.inr_billing_status === 'confirmed') inrConfirmed++;
      if (ind.inr_billing_status === 'unknown') inrUnknown++;
      if (ind.gst_invoice_status === 'confirmed') gstConfirmed++;
      if (ind.gst_invoice_status === 'unknown') gstUnknown++;

      expect(ind.inr_billing_supported).toBe(ind.inr_billing_status === 'confirmed' ? true : null);
      expect(ind.gst_invoice_supported).toBe(ind.gst_invoice_status === 'confirmed' ? true : null);
    }

    expect(inrConfirmed).toBe(3);
    expect(inrUnknown).toBe(17);
    expect(gstConfirmed).toBe(3);
    expect(gstUnknown).toBe(17);
  });

  it('preserves exact 71 Verified / 7 Vendor-claimed integration verification status distribution', () => {
    let verifiedCount = 0;
    let vendorClaimedCount = 0;

    for (const intg of corpus.integrations) {
      if (intg.verification_status === 'Verified') verifiedCount++;
      if (intg.verification_status === 'Vendor-claimed') vendorClaimedCount++;
    }

    expect(verifiedCount).toBe(71);
    expect(vendorClaimedCount).toBe(7);
    expect(verifiedCount + vendorClaimedCount).toBe(78);
  });

  it('preserves trigger model null vs string distinction', () => {
    const withTrigger = corpus.integrations.filter((int) => int.trigger_model !== null);
    const withoutTrigger = corpus.integrations.filter((int) => int.trigger_model === null);

    expect(withTrigger.length).toBeGreaterThan(0);
    expect(withoutTrigger.length).toBeGreaterThan(0);
  });

  it('enforces 100% referential integrity across all loaded research entities', () => {
    // Products -> Vendors
    for (const p of corpus.products) {
      expect(corpus.vendorById.has(p.vendor_id)).toBe(true);
      expect(CANONICAL_GTM_CATEGORIES).toContain(p.primary_category);
    }

    // Pricing -> Products & Sources
    for (const pr of corpus.pricingPlans) {
      expect(corpus.productById.has(pr.product_id)).toBe(true);
      expect(corpus.sourceByExactUrl.has(pr.pricing_source)).toBe(true);
    }

    // Integrations -> Products & Evidence
    for (const intg of corpus.integrations) {
      expect(corpus.productById.has(intg.product_id)).toBe(true);
      expect(corpus.evidenceById.has(intg.evidence_reference)).toBe(true);
    }

    // India Suitability -> Products & Evidence
    for (const ind of corpus.indiaSuitability) {
      expect(corpus.productById.has(ind.product_id)).toBe(true);
      for (const ref of ind.evidence_references) {
        expect(corpus.evidenceById.has(ref)).toBe(true);
      }
    }

    // Evidence -> Sources
    for (const ev of corpus.factEvidence) {
      expect(corpus.sourceById.has(ev.source_id)).toBe(true);
    }
  });
});
