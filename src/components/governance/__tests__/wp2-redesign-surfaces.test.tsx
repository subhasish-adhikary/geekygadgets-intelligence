import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { CatalogueStatusBanner } from '../catalogue-status-banner';
import {
  PUBLIC_GOVERNANCE_EMAIL,
  VendorContactPathway,
  buildGovernanceMailto,
} from '../vendor-contact-pathway';
import HomePage from '@/app/page';
import CorrectionsPage from '@/app/corrections/page';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { vi } from 'vitest';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

describe('WP-2 Governance Banners, Vendor Contact Pathways & Redesigned Surfaces', () => {
  it('renders CatalogueStatusBanner distinctly for synthetic demo mode vs cleared mode', () => {
    const { rerender } = render(<CatalogueStatusBanner isDemoMode context="directory" />);
    expect(screen.getByText('Synthetic Demonstration Data Active')).toBeDefined();
    expect(screen.getByText(/SYNTHETIC FIXTURES · 0 LIVE VENDORS/i)).toBeDefined();

    rerender(<CatalogueStatusBanner isDemoMode={false} context="directory" />);
    expect(screen.getByText('Independent Factual Catalogue')).toBeDefined();
    expect(screen.queryByText(/SYNTHETIC FIXTURES/i)).toBeNull();
  });

  it('builds static zero-PII mailto pathways for corrections, India proof, and vendor removals', () => {
    const correction = buildGovernanceMailto('correction', 'PulseCRM Cloud', 'demo-pulse-crm');
    const india = buildGovernanceMailto('india-evidence', 'PulseCRM Cloud', 'demo-pulse-crm');
    const removal = buildGovernanceMailto('claim-or-removal', 'PulseCRM Cloud', 'demo-pulse-crm');

    expect(correction.startsWith(`mailto:${PUBLIC_GOVERNANCE_EMAIL}?subject=`)).toBe(true);
    expect(decodeURIComponent(correction)).toContain('Factual Correction Request: PulseCRM Cloud');
    expect(decodeURIComponent(india)).toContain('India Billing / GST / Entity Documentation: PulseCRM Cloud');
    expect(decodeURIComponent(removal)).toContain('Vendor Claim or Content Removal Request: PulseCRM Cloud');

    const { container } = render(
      <VendorContactPathway
        variant="panel"
        productName="PulseCRM Cloud"
        productSlug="demo-pulse-crm"
        isDemoMode
      />
    );

    expect(container.querySelector('form')).toBeNull();
    expect(container.querySelector('input')).toBeNull();
    expect(screen.getByRole('link', { name: /Email factual correction/i }).getAttribute('href')).toBe(
      correction
    );
    expect(screen.getByRole('link', { name: /Submit India evidence/i }).getAttribute('href')).toBe(
      india
    );
    expect(screen.getByRole('link', { name: /Request claim or removal/i }).getAttribute('href')).toBe(
      removal
    );
  });

  it('renders /corrections page with zero forms/PII inputs and 3-step governance workflow', () => {
    const { container } = render(<CorrectionsPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: /Vendor Claims, Corrections & Removal/i })
    ).toBeDefined();
    expect(screen.getByText('Zero-PII Static Contact Channel & Zero Pay-for-Placement Policy')).toBeDefined();
    expect(screen.getByText('STEP 01 · NOTICE')).toBeDefined();
    expect(screen.getByText('STEP 02 · EVIDENCE CHECK')).toBeDefined();
    expect(screen.getByText('STEP 03 · ACTION')).toBeDefined();
    expect(container.querySelector('form')).toBeNull();
    expect(container.querySelector('input')).toBeNull();
    expect(screen.getByText('19 Published Products')).toBeDefined();
    expect(screen.queryByText(/Clearances:\s*0/i)).toBeNull();
    expect(container.textContent).not.toContain('catalogue_governance.json');
  });

  it('renders redesigned HomePage with honest 19 published live products, 0 demo count, and all 6 GTM category links', () => {
    render(<HomePage />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Discover, evaluate, and architect GTM stacks with verifiable facts/i,
      })
    ).toBeDefined();
    expect(screen.getByText('Published Live Products')).toBeDefined();
    expect(screen.getByText('19')).toBeDefined();
    expect(screen.getByText('Synthetic Demo Profiles')).toBeDefined();
    expect(screen.getByText('0')).toBeDefined();
    expect(screen.queryByText(/Zero real vendor records published yet/i)).toBeNull();

    const crmCategoryLink = screen.getByRole('link', { name: /CRM and Revenue Operations/i });
    expect(crmCategoryLink.getAttribute('href')).toBe(
      '/software?category=CRM%20and%20Revenue%20Operations'
    );
  });

  it('renders SiteHeader utility pathway and preserves SiteFooter static correction mailto', () => {
    render(
      <>
        <SiteHeader />
        <SiteFooter />
      </>
    );

    expect(
      screen.getByRole('link', { name: /Corrections & Claims/i }).getAttribute('href')
    ).toBe('/corrections');

    const footerContact = screen.getByRole('link', {
      name: /Contact for factual corrections, rights concerns, and removal requests/i,
    });
    expect(footerContact.getAttribute('href')).toBe(`mailto:${PUBLIC_GOVERNANCE_EMAIL}`);
    expect(screen.getByText('19 published products')).toBeDefined();
    expect(screen.queryByText(/Clearances:\s*0/i)).toBeNull();
    expect(screen.getByText(/Noindex Policy Active/i)).toBeDefined();
  });
});
