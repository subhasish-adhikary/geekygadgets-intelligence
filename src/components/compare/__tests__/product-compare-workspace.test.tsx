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
      screen.getAllByText(/No verified integrations listed/i).length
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
});
