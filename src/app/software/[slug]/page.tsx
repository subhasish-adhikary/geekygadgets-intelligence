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
import { ProductProfileHero } from '@/components/catalogue/product-profile/product-profile-hero';
import { ProductOverviewSection } from '@/components/catalogue/product-profile/product-overview-section';
import { ProductPricingMatrix } from '@/components/catalogue/product-profile/product-pricing-matrix';
import { ProductIntegrationsSection } from '@/components/catalogue/product-profile/product-integrations-section';
import { ProductIndiaSuitabilitySection } from '@/components/catalogue/product-profile/product-india-suitability-section';
import { ProductVerificationSection } from '@/components/catalogue/product-profile/product-verification-section';
import { ProductProfileTracker } from '@/components/catalogue/product-profile/product-profile-tracker';
import { ShieldAlert } from 'lucide-react';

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
  const lastCheckedAt = demoBundle
    ? demoBundle.verification.last_checked_at
    : catalogueMeta?.generated_at ?? '2026-12-07';
  const availabilityBadge = demoBundle
    ? demoBundle.verification.availability_badge
    : 'Layer 4 Cleared Record';
  const sourceAttribution = demoBundle
    ? demoBundle.verification.source_attribution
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
          {isDemoMode && (
            <div
              role="note"
              className="rounded-lg border border-amber-500/40 bg-amber-50/60 dark:bg-amber-950/20 p-4 flex items-start gap-3 text-xs"
            >
              <ShieldAlert
                className="h-4 w-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="font-semibold text-foreground uppercase tracking-wide">
                  Synthetic Demonstration Profile
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  This profile displays an illustrative demonstration fixture because zero Layer 4
                  commercial republication clearances are currently active. Data shown is separate
                  from private internal research.
                </p>
              </div>
            </div>
          )}

          <ProductProfileHero product={product} vendor={vendor} isDemoMode={isDemoMode} />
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
            verificationMeta={demoBundle?.verification ?? null}
          />
        </article>
      </PageContainer>
    </div>
  );
}
