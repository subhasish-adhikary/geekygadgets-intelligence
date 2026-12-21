import * as React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { ProductCompareWorkspace } from '../product-compare-workspace';
import {
  getPrototypeDemoIndiaSuitability,
  getPrototypeDemoIntegrations,
  getPrototypeDemoPricingPlans,
  getPrototypeDemoProducts,
  getPrototypeDemoVendors,
  getPrototypeDemoVerificationMeta,
  type PrototypeDemoVerificationMeta,
} from '@/lib/prototype/demo-catalogue';
import {
  getPublishedIndiaSuitability,
  getPublishedIntegrations,
  getPublishedPricingPlans,
  getPublishedProducts,
  getPublishedVendors,
} from '@/lib/data/catalogue';
import { clearRecordedAnalyticsEvents, getRecordedAnalyticsEvents } from '@/lib/analytics/events';

describe('ProductCompareWorkspace', () => {
  const products = getPrototypeDemoProducts();
  const vendors = getPrototypeDemoVendors();
  const pricingPlans = products.flatMap((p) => getPrototypeDemoPricingPlans(p.slug));
  const integrations = products.flatMap((p) => getPrototypeDemoIntegrations(p.slug));
  const indiaSuitability = products
    .map((p) => getPrototypeDemoIndiaSuitability(p.slug))
    .filter((i): i is NonNullable<typeof i> => i !== null);
  const verificationMetaBySlug: Record<string, PrototypeDemoVerificationMeta> = {};
  for (const p of products) {
    const meta = getPrototypeDemoVerificationMeta(p.slug);
    if (meta) verificationMetaBySlug[p.slug] = meta;
  }

  beforeEach(() => {
    clearRecordedAnalyticsEvents();
  });

  it('renders comparison matrix from initialSelectedSlugs including missing-data states', () => {
    render(
      <ProductCompareWorkspace
        products={products}
        vendors={vendors}
        pricingPlans={pricingPlans}
        integrations={integrations}
        indiaSuitability={indiaSuitability}
        verificationMetaBySlug={verificationMetaBySlug}
        initialSelectedSlugs={['demo-pulse-crm', 'demo-campaign-grid']}
        isDemoMode
      />
    );

    expect(screen.getByText(/Synthetic Demonstration Comparison Mode/i)).toBeTruthy();
    expect(screen.getAllByText('PulseCRM Cloud').length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText('CampaignGrid Automation').length).toBeGreaterThanOrEqual(2);
    expect(
      screen.getAllByText(/No documented integrations listed/i).length
    ).toBeGreaterThanOrEqual(1);

    const events = getRecordedAnalyticsEvents();
    expect(events.some((e) => e.event === 'comparison_completed')).toBe(true);
  });

  it('allows toggling selections and emits compare_selection_changed', () => {
    render(
      <ProductCompareWorkspace
        products={products}
        vendors={vendors}
        pricingPlans={pricingPlans}
        integrations={integrations}
        indiaSuitability={indiaSuitability}
        verificationMetaBySlug={verificationMetaBySlug}
        initialSelectedSlugs={['demo-pulse-crm', 'demo-route-bridge']}
        isDemoMode
      />
    );

    const signalButton = screen.getByRole('button', { name: /SignalGraph Enrich/i });
    fireEvent.click(signalButton);

    const events = getRecordedAnalyticsEvents();
    const changeEvent = events.find((e) => e.event === 'compare_selection_changed');
    expect(changeEvent).toBeDefined();
    if (changeEvent && changeEvent.event === 'compare_selection_changed') {
      expect(changeEvent.selected_slugs).toContain('demo-signal-enrich');
    }
  });

  it('toggles Differences & gaps only filter cleanly and surfaces vendor correction link', () => {
    render(
      <ProductCompareWorkspace
        products={products}
        vendors={vendors}
        pricingPlans={pricingPlans}
        integrations={integrations}
        indiaSuitability={indiaSuitability}
        verificationMetaBySlug={verificationMetaBySlug}
        initialSelectedSlugs={['demo-pulse-crm', 'demo-route-bridge']}
        isDemoMode
      />
    );

    const diffButton = screen.getByRole('button', { name: /Differences & gaps only/i });
    expect(diffButton.getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(diffButton);
    expect(diffButton.getAttribute('aria-pressed')).toBe('true');

    expect(
      screen.getByRole('link', { name: /Process details/i }).getAttribute('href')
    ).toBe('/corrections');
  });

  it('renders live published comparison with accurate integration labels, source dates, and unknown status (no fixture wording)', () => {
    const liveProducts = getPublishedProducts();
    const liveVendors = getPublishedVendors();
    const livePlans = liveProducts.flatMap((p) => getPublishedPricingPlans(p.slug));
    const liveInts = liveProducts.flatMap((p) => getPublishedIntegrations(p.slug));
    const liveIndia = liveProducts
      .map((p) => getPublishedIndiaSuitability(p.slug))
      .filter((i): i is NonNullable<typeof i> => i !== null);

    render(
      <ProductCompareWorkspace
        products={liveProducts}
        vendors={liveVendors}
        pricingPlans={livePlans}
        integrations={liveInts}
        indiaSuitability={liveIndia}
        initialSelectedSlugs={['freshsales', 'clay', 'zoho-crm', 'zoominfo']}
        publishedCheckedAt="2099-01-01"
      />
    );

    // Finding A: Documented Integrations heading & preserved status badges
    expect(screen.getByRole('rowheader', { name: 'Documented Integrations' })).toBeDefined();
    expect(screen.queryByRole('rowheader', { name: 'Verified Integrations' })).toBeNull();
    expect(screen.getAllByText('Vendor-claimed').length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText('Unverified').length).toBeGreaterThanOrEqual(3);
    expect(screen.getAllByText('Verified').length).toBeGreaterThanOrEqual(1);

    // Finding B: Per-product source last_verified_date (never falls back to generated_at/publishedCheckedAt)
    expect(screen.getAllByText('Checked: 2026-12-14').length).toBeGreaterThanOrEqual(3);
    expect(screen.getAllByText('Checked: 2026-12-15').length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText('Checked: 2099-01-01')).toBeNull();

    // Finding C: No fixture wording; honest unknown/undocumented disclosure
    expect(screen.queryByText(/in fixture/i)).toBeNull();
    expect(screen.getAllByText(/Unknown \/ undocumented:/i).length).toBeGreaterThanOrEqual(1);
  });
});
