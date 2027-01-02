import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageContainer } from '@/components/layout/page-container';
import {
  getPublishedProducts,
  getPublishedProductBySlug,
  getPublishedVendorBySlug,
  getPublishedPricingPlans,
  getPublishedIntegrations,
  getPublishedIndiaSuitability,
  getCatalogueMetadata,
} from '@/lib/data/catalogue';
import {
  getPrototypeDemoBundleBySlug,
  getPrototypeDemoProducts,
} from '@/lib/prototype/demo-catalogue';
import { CatalogueStatusBanner } from '@/components/governance/catalogue-status-banner';
import { ProductProfileHero } from '@/components/catalogue/product-profile/product-profile-hero';
import { ProductOverviewSection } from '@/components/catalogue/product-profile/product-overview-section';
import { ProductPricingMatrix } from '@/components/catalogue/product-profile/product-pricing-matrix';
import { ProductIntegrationsSection } from '@/components/catalogue/product-profile/product-integrations-section';
import { ProductIndiaSuitabilitySection } from '@/components/catalogue/product-profile/product-india-suitability-section';
import { ProductVerificationSection } from '@/components/catalogue/product-profile/product-verification-section';
import { ProductProfileTracker } from '@/components/catalogue/product-profile/product-profile-tracker';

export const dynamicParams = false;

export function generateStaticParams() {
  const published = getPublishedProducts();
  const products = published.length > 0 ? published : getPrototypeDemoProducts();
  return products.map((product) => ({ slug: product.slug }));
}

interface ProductProfilePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: ProductProfilePageProps): Promise<Metadata> {
  const { slug } = await params;
  const published = getPublishedProductBySlug(slug);
  const demoBundle = published ? null : getPrototypeDemoBundleBySlug(slug);
  const product = published ?? demoBundle?.product ?? null;

  if (!product) {
    return {
      title: 'Product Not Found',
      description:
        'The requested software product profile is not available or has not been published.',
    };
  }

  return {
    title: demoBundle ? `${product.name} (Synthetic Demo)` : product.name,
    description: product.description,
  };
}

const PROFILE_SECTIONS = [
  { href: '#overview-heading', label: 'Capabilities & Fit' },
  { href: '#pricing-plans-heading', label: 'Pricing Plans' },
  { href: '#integrations-heading', label: 'Integrations' },
  { href: '#india-suitability-heading', label: 'India Suitability' },
  { href: '#verification-heading', label: 'Verification & Removal' },
] as const;

export default async function ProductProfilePage({
  params,
}: ProductProfilePageProps) {
  const { slug } = await params;
  const publishedProduct = getPublishedProductBySlug(slug);
  const demoBundle = publishedProduct ? null : getPrototypeDemoBundleBySlug(slug);
  const product = publishedProduct ?? demoBundle?.product ?? null;

  if (!product) {
    notFound();
  }

  const isDemoMode = Boolean(demoBundle);
  const vendor = demoBundle
    ? demoBundle.vendor
    : product.vendor_slug
    ? getPublishedVendorBySlug(product.vendor_slug)
    : null;

  const pricingPlans = demoBundle
    ? demoBundle.pricingPlans
    : getPublishedPricingPlans(product.slug);
  const integrations = demoBundle
    ? demoBundle.integrations
    : getPublishedIntegrations(product.slug);
  const indiaSuitability = demoBundle
    ? demoBundle.indiaSuitability
    : getPublishedIndiaSuitability(product.slug);

  const catalogueMeta = demoBundle ? null : getCatalogueMetadata();
  const isFactualProfile =
    !demoBundle && product.publication_basis === 'independent_factual_reporting';
  const lastCheckedAt = demoBundle
    ? demoBundle.verification.last_checked_at
    : product.last_verified_date ??
      (catalogueMeta?.generated_at ? catalogueMeta.generated_at.slice(0, 10) : 'Unknown');
  const availabilityBadge = demoBundle
    ? demoBundle.verification.availability_badge
    : isFactualProfile
    ? 'Independent Factual Profile'
    : 'Published Catalogue Record';
  const sourceAttribution = demoBundle
    ? demoBundle.verification.source_attribution
    : isFactualProfile
    ? 'Original summary backed by linked public sources'
    : 'Cleared Public Software Intelligence Catalogue';
  const officialReferenceUrl = demoBundle
    ? demoBundle.verification.official_reference_url
    : product.product_url ?? null;

  return (
    <div className="py-8 md:py-12">
      <PageContainer>
        <ProductProfileTracker
          productSlug={product.slug}
          category={product.category}
          catalogMode={isDemoMode ? 'prototype_demo' : 'published'}
        />
        <article className="space-y-10">
          <CatalogueStatusBanner isDemoMode={isDemoMode} context="profile" />

          <ProductProfileHero product={product} vendor={vendor} isDemoMode={isDemoMode} />

          {/* Section Jump Navigation */}
          <nav
            aria-label="Profile sections"
            className="border-y border-border bg-surface px-4 py-2.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] leading-[1.4]"
          >
            <span className="font-mono uppercase tracking-wider text-muted-foreground">
              Jump to:
            </span>
            {PROFILE_SECTIONS.map((sec) => (
              <a
                key={sec.href}
                href={sec.href}
                className="inline-flex min-h-7 items-center font-medium text-foreground hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              >
                {sec.label}
              </a>
            ))}
          </nav>

          <ProductOverviewSection product={product} />
          <ProductPricingMatrix plans={pricingPlans} />
          <ProductIntegrationsSection integrations={integrations} productName={product.name} />
          <ProductIndiaSuitabilitySection suitability={indiaSuitability} />
          <ProductVerificationSection
            isDemoMode={isDemoMode}
            lastCheckedAt={lastCheckedAt}
            availabilityBadge={availabilityBadge}
            sourceAttribution={sourceAttribution}
            officialReferenceUrl={officialReferenceUrl}
            sourceUrls={demoBundle ? undefined : product.source_urls}
            verificationMeta={demoBundle?.verification ?? null}
            productName={product.name}
            productSlug={product.slug}
          />
        </article>
      </PageContainer>
    </div>
  );
}
