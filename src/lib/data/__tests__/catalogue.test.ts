import { describe, it, expect } from 'vitest';
import {
  getPublishedProducts,
  getPublishedProductBySlug,
  getCatalogueMetadata,
  getPublishedPricingPlans,
} from '@/lib/data/catalogue';

describe('Catalogue data access (OP-10)', () => {
  it('returns 19 published products', () => {
    expect(getPublishedProducts().length).toBe(19);
  });

  it('returns metadata with matching totals', () => {
    const meta = getCatalogueMetadata();
    expect(meta.total_products).toBe(19);
    expect(meta.total_vendors).toBe(19);
    expect(meta.total_pricing_plans).toBe(131);
    expect(meta.total_integrations).toBe(76);
    expect(meta.total_india_suitability_records).toBe(19);
  });

  it('does not publish activecampaign or june', () => {
    expect(getPublishedProductBySlug('activecampaign')).toBeNull();
    expect(getPublishedProductBySlug('june')).toBeNull();
  });

  it('returns pricing plans for a published product', () => {
    const plans = getPublishedPricingPlans('freshsales');
    expect(plans.length).toBeGreaterThan(0);
  });
});
