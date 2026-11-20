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
  it('returns valid empty collections when no products are cleared', () => {
    const products = getPublishedProducts();
    expect(Array.isArray(products)).toBe(true);
    expect(products.length).toBe(0);

    const vendors = getPublishedVendors();
    expect(Array.isArray(vendors)).toBe(true);
    expect(vendors.length).toBe(0);

    const pricing = getPublishedPricingPlans('freshsales');
    expect(Array.isArray(pricing)).toBe(true);
    expect(pricing.length).toBe(0);

    const integrations = getPublishedIntegrations('freshsales');
    expect(Array.isArray(integrations)).toBe(true);
    expect(integrations.length).toBe(0);

    const india = getPublishedIndiaSuitability('freshsales');
    expect(india).toBeNull();
  });

  it('returns null for nonexistent or unapproved product slug without fabricating fallbacks', () => {
    expect(getPublishedProductBySlug('freshsales')).toBeNull();
    expect(getPublishedProductBySlug('zoho-crm')).toBeNull();
    expect(getPublishedProductBySlug('nonexistent')).toBeNull();
  });

  it('returns empty array when querying products by category', () => {
    expect(getPublishedProductsByCategory('CRM and Revenue Operations')).toEqual([]);
    expect(getPublishedProductsByCategory('Prospecting and Enrichment')).toEqual([]);
    expect(getPublishedProductsByCategory('Sales Engagement and Outbound')).toEqual([]);
    expect(getPublishedProductsByCategory('Marketing Automation and ABM')).toEqual([]);
    expect(getPublishedProductsByCategory('Workflow Automation')).toEqual([]);
    expect(getPublishedProductsByCategory('Analytics and Attribution')).toEqual([]);
  });

  it('returns null for vendor query when no vendors are cleared', () => {
    expect(getPublishedVendorBySlug('freshworks')).toBeNull();
    expect(getPublishedVendorBySlug('zoho')).toBeNull();
  });

  it('returns metadata showing zero published entities', () => {
    const meta = getCatalogueMetadata();
    expect(meta).toBeDefined();
    expect(meta.total_products).toBe(0);
    expect(meta.total_vendors).toBe(0);
    expect(meta.total_pricing_plans).toBe(0);
    expect(meta.total_integrations).toBe(0);
    expect(meta.total_india_suitability).toBe(0);
  });
});
