// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { CANONICAL_GTM_CATEGORIES } from '@/types/catalogue';
import { getPublishedProducts } from '@/lib/data/catalogue';
import {
  getPrototypeDemoBundleBySlug,
  getPrototypeDemoDataset,
  getPrototypeDemoProductBySlug,
  getPrototypeDemoProducts,
  isPrototypeDemoSlug,
} from '../demo-catalogue';
import {
  ANALYTICS_CUSTOM_EVENT_NAME,
  clearRecordedAnalyticsEvents,
  getRecordedAnalyticsEvents,
  trackProductEvent,
} from '@/lib/analytics/events';

describe('Synthetic Prototype Demo Catalogue & Zero-PII Analytics', () => {
  beforeEach(() => {
    clearRecordedAnalyticsEvents();
  });

  it('covers all six canonical GTM categories with non-colliding demo-* slugs', () => {
    const products = getPrototypeDemoProducts();
    expect(products).toHaveLength(6);

    const categories = new Set(products.map((p) => p.category));
    for (const canonical of CANONICAL_GTM_CATEGORIES) {
      expect(categories.has(canonical)).toBe(true);
    }

    for (const product of products) {
      expect(isPrototypeDemoSlug(product.slug)).toBe(true);
    }
  });

  it('keeps synthetic demo-* fixtures completely separate from published real products', () => {
    const publishedSlugs = new Set(getPublishedProducts().map((p) => p.slug));
    for (const demo of getPrototypeDemoProducts()) {
      expect(publishedSlugs.has(demo.slug)).toBe(false);
    }
  });

  it('strictly refuses to resolve non-demo or unpublished product slugs', () => {
    const blockedSlugs = [
      'hubspot',
      'freshsales',
      'zoho-crm',
      'apollo-io',
      'clay',
      'cand_123',
      'prod_123',
      'ven_123',
    ];
    for (const slug of blockedSlugs) {
      expect(getPrototypeDemoProductBySlug(slug)).toBeNull();
      expect(getPrototypeDemoBundleBySlug(slug)).toBeNull();
    }
  });

  it('exposes complete and deliberately incomplete fixtures with zero restricted Gate 6 keys', () => {
    const serialized = JSON.stringify(getPrototypeDemoDataset());
    const forbiddenKeyPatterns = [
      '"candidate_id":',
      '"evidence_excerpt":',
      '"evidence_reference":',
      '"evidence_references":',
      '"pricing_source":',
      '"source_section":',
      '"reviewer_status":',
      '"confidence":',
      '"notes":',
      '"source_id":',
      '"evidence_id":',
      '"vendor_id":',
      '"product_id":',
    ];
    for (const pattern of forbiddenKeyPatterns) {
      expect(serialized.includes(pattern)).toBe(false);
    }

    const completeBundle = getPrototypeDemoBundleBySlug('demo-pulse-crm');
    expect(completeBundle).not.toBeNull();
    expect(completeBundle?.integrations.length).toBeGreaterThan(0);
    expect(completeBundle?.indiaSuitability?.inr_billing_status).toBe('confirmed');

    const incompleteBundle = getPrototypeDemoBundleBySlug('demo-campaign-grid');
    expect(incompleteBundle).not.toBeNull();
    expect(incompleteBundle?.integrations).toEqual([]);
    expect(incompleteBundle?.indiaSuitability).toBeNull();
    expect(incompleteBundle?.verification.missing_fields.length).toBeGreaterThan(0);
  });

  it('tracks all 7 required zero-PII events cleanly and broadcasts CustomEvent', () => {
    const received: string[] = [];
    const listener = (ev: Event) => {
      const custom = ev as CustomEvent<{ event: string }>;
      received.push(custom.detail.event);
    };
    window.addEventListener(ANALYTICS_CUSTOM_EVENT_NAME, listener);

    trackProductEvent('catalogue_search', {
      query_length: 3,
      active_category: 'all',
      result_count: 2,
      catalog_mode: 'prototype_demo',
    });
    trackProductEvent('category_filter_used', {
      category: 'Workflow Automation',
      result_count: 1,
      catalog_mode: 'prototype_demo',
    });
    trackProductEvent('product_profile_viewed', {
      product_slug: 'demo-pulse-crm',
      category: 'CRM and Revenue Operations',
      catalog_mode: 'prototype_demo',
    });
    trackProductEvent('compare_selection_changed', {
      selected_slugs: ['demo-pulse-crm', 'demo-route-bridge'],
      selection_count: 2,
      catalog_mode: 'prototype_demo',
    });
    trackProductEvent('comparison_completed', {
      product_slugs: ['demo-pulse-crm', 'demo-route-bridge'],
      product_count: 2,
      catalog_mode: 'prototype_demo',
    });
    trackProductEvent('stack_builder_started', {
      catalog_mode: 'prototype_demo',
      entry_source: 'direct',
    });
    trackProductEvent('stack_recommendation_completed', {
      catalog_mode: 'prototype_demo',
      total_actions: 2,
      candidate_count: 6,
      gap_count: 1,
      outcome: 'success',
    });

    window.removeEventListener(ANALYTICS_CUSTOM_EVENT_NAME, listener);

    expect(getRecordedAnalyticsEvents()).toHaveLength(7);
    expect(received).toEqual([
      'catalogue_search',
      'category_filter_used',
      'product_profile_viewed',
      'compare_selection_changed',
      'comparison_completed',
      'stack_builder_started',
      'stack_recommendation_completed',
    ]);
  });
});
