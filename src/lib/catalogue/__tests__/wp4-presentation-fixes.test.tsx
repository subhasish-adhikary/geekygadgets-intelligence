import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import {
  formatIntegrationMechanism,
  formatPricingStatusLabel,
  formatTriggerModel,
  getPrimaryCurrencyLabels,
  isExampleDemoUrl,
  isQuoteBasedPricingStatus,
} from '../labels';
import { ProductPricingMatrix } from '@/components/catalogue/product-profile/product-pricing-matrix';
import { ProductIntegrationsSection } from '@/components/catalogue/product-profile/product-integrations-section';
import { ProductProfileHero } from '@/components/catalogue/product-profile/product-profile-hero';
import { SiteHeader } from '@/components/layout/site-header';
import { getPrototypeDemoBundleBySlug } from '@/lib/prototype/demo-catalogue';
import { ProductCompareWorkspace } from '@/components/compare/product-compare-workspace';
import type { PublicPricingPlan } from '@/types/catalogue';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

describe('WP-4 Low-Risk UI & Presentation Fixes', () => {
  it('normalizes enum labels, quote statuses, primary paid currencies, and .example URLs', () => {
    expect(formatIntegrationMechanism('public_api')).toBe('Public REST / GraphQL API');
    expect(formatTriggerModel('real_time')).toBe('Real-time');
    expect(formatTriggerModel('event_driven')).toBe('Event-driven');
    expect(isQuoteBasedPricingStatus('quote_required')).toBe(true);
    expect(isQuoteBasedPricingStatus('contact_sales')).toBe(true);
    expect(isQuoteBasedPricingStatus('Requires verification')).toBe(false);
    expect(formatPricingStatusLabel('listed')).toBe('Publicly listed');
    expect(formatPricingStatusLabel('contact_sales')).toBe('Custom / quote-based');
    expect(isExampleDemoUrl('https://demo.geekygadgets.example/products/demo-pulse-crm')).toBe(true);
    expect(isExampleDemoUrl('https://www.freshworks.com')).toBe(false);

    const mixedPlans: PublicPricingPlan[] = [
      { product_slug: 'demo-route-bridge', plan_name: 'Free', listed_price: 0, currency: 'INR' },
      { product_slug: 'demo-route-bridge', plan_name: 'Ops Team', listed_price: 49, currency: 'USD' },
    ];
    expect(getPrimaryCurrencyLabels(mixedPlans)).toEqual(['USD']);
  });

  it('renders normalized quote status and triggers without dead .example links on demo-campaign-grid and demo-pulse-crm', () => {
    const campaignGrid = getPrototypeDemoBundleBySlug('demo-campaign-grid');
    expect(campaignGrid).not.toBeNull();

    render(<ProductPricingMatrix plans={campaignGrid!.pricingPlans} />);
    expect(screen.queryByText('contact_sales')).toBeNull();
    expect(screen.queryByText('Price not listed')).toBeNull();
    expect(screen.getByText('Custom / quote-based')).toBeDefined();
    expect(screen.getByText('1 quote-based tier')).toBeDefined();

    const pulseCrm = getPrototypeDemoBundleBySlug('demo-pulse-crm');
    expect(pulseCrm).not.toBeNull();

    render(
      <>
        <ProductProfileHero
          product={pulseCrm!.product}
          vendor={pulseCrm!.vendor}
          isDemoMode
        />
        <ProductIntegrationsSection
          integrations={pulseCrm!.integrations}
          productName={pulseCrm!.product.name}
        />
      </>
    );

    expect(screen.queryByText('Visit Official Website')).toBeNull();
    expect(screen.getByText('Illustrative Demo URL (Placeholder)')).toBeDefined();
    expect(screen.queryByText(/real_time/)).toBeNull();
    expect(screen.queryByText(/event_driven/)).toBeNull();
    expect(screen.getByText(/Trigger: Real-time/i)).toBeDefined();
  });

  it('normalizes compare currencies, Free Plan states, and integration triggers', () => {
    const routeBridge = getPrototypeDemoBundleBySlug('demo-route-bridge')!;
    const outreachFlow = getPrototypeDemoBundleBySlug('demo-outreach-flow')!;
    const bundles = [routeBridge, outreachFlow];

    render(
      <ProductCompareWorkspace
        products={bundles.map((b) => b.product)}
        vendors={bundles.map((b) => b.vendor!).filter(Boolean)}
        pricingPlans={bundles.flatMap((b) => b.pricingPlans)}
        integrations={bundles.flatMap((b) => b.integrations)}
        indiaSuitability={bundles.map((b) => b.indiaSuitability!).filter(Boolean)}
        initialSelectedSlugs={['demo-route-bridge', 'demo-outreach-flow']}
        publishedCheckedAt="2026-11-21"
        isDemoMode
      />
    );

    expect(screen.queryByText(/INR\/USD/)).toBeNull();
    expect(screen.getAllByText(/2 plan tier\(s\) · USD/).length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText(/event_driven/)).toBeNull();
    expect(screen.getAllByText(/Not documented/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Checked: 2026-11-21/i).length).toBeGreaterThanOrEqual(1);
  });

  it('exposes /corrections in SiteHeader at md+ and inside MobileNavigation drawer', () => {
    render(<SiteHeader />);

    const desktopCorrections = screen.getByRole('link', { name: 'Corrections & Claims' });
    expect(desktopCorrections.getAttribute('href')).toBe('/corrections');
    expect(desktopCorrections.className).toContain('md:inline-flex');

    fireEvent.click(screen.getByRole('button', { name: 'Open main menu' }));
    const links = screen.getAllByRole('link', { name: /Corrections & Claims/i });
    expect(links.length).toBe(2);
    expect(links.every((el) => el.getAttribute('href') === '/corrections')).toBe(true);
  });
});
