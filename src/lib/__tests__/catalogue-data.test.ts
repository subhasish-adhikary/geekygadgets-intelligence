import { describe, it, expect } from 'vitest';
import {
  getPublishedProducts,
  getPublishedProductBySlug,
  getPublishedProductsByCategory,
  getPublishedVendors,
  getPublishedVendorBySlug,
  getPublishedPricingPlans,
  getPublishedIntegrations,
  getPublishedIndiaSuitability,
  getCatalogueMetadata,
} from '@/lib/data/catalogue';

describe('Public Catalogue Typed Data Access (src/lib/data/catalogue.ts)', () => {
  it('returns valid published collections under D-024 independent factual reporting (19 Active products)', () => {
    const products = getPublishedProducts();
    expect(Array.isArray(products)).toBe(true);
    expect(products.length).toBe(19);
    expect(products.some((p) => p.slug === 'june')).toBe(false);

    const vendors = getPublishedVendors();
    expect(Array.isArray(vendors)).toBe(true);
    expect(vendors.length).toBe(19);

    const pricing = getPublishedPricingPlans('freshsales');
    expect(Array.isArray(pricing)).toBe(true);
    expect(pricing.length).toBeGreaterThan(0);

    const integrations = getPublishedIntegrations('freshsales');
    expect(Array.isArray(integrations)).toBe(true);
    expect(integrations.length).toBeGreaterThan(0);

    const india = getPublishedIndiaSuitability('freshsales');
    expect(india).not.toBeNull();
  });

  it('returns null for nonexistent or discontinued product slugs without fabricating fallbacks', () => {
    expect(getPublishedProductBySlug('nonexistent')).toBeNull();
    expect(getPublishedProductBySlug('june')).toBeNull();
    expect(getPublishedProductBySlug('brevo')).toBeNull();
  });

  it('returns published products accurately when querying by canonical category', () => {
    const crm = getPublishedProductsByCategory('CRM and Revenue Operations');
    expect(crm.length).toBeGreaterThan(0);
    expect(crm.every((p) => p.category === 'CRM and Revenue Operations')).toBe(true);
    expect(getPublishedProductsByCategory('Prospecting and Enrichment').length).toBeGreaterThan(0);
    expect(getPublishedProductsByCategory('Sales Engagement and Outbound').length).toBeGreaterThan(0);
    expect(getPublishedProductsByCategory('Marketing Automation and ABM').length).toBeGreaterThan(0);
    expect(getPublishedProductsByCategory('Workflow Automation').length).toBeGreaterThan(0);
    expect(getPublishedProductsByCategory('Analytics and Attribution').length).toBeGreaterThan(0);
  });

  it('returns vendor records for published vendors and null for unknown vendors', () => {
    expect(getPublishedVendorBySlug('freshworks')?.name).toBe('Freshworks Inc.');
    expect(getPublishedVendorBySlug('nonexistent-vendor')).toBeNull();
  });

  it('returns metadata matching published entity counts', () => {
    const meta = getCatalogueMetadata();
    expect(meta).toBeDefined();
    expect(meta.total_products).toBe(19);
    expect(meta.total_vendors).toBe(19);
    expect(meta.total_pricing_plans).toBeGreaterThan(0);
    expect(meta.total_integrations).toBeGreaterThan(0);
    expect(meta.total_india_suitability).toBe(19);
  });
});
