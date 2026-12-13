import type { Metadata } from 'next';
import { PageContainer } from '@/components/layout/page-container';
import { PageHeading } from '@/components/layout/page-heading';
import { ProductCompareWorkspace } from '@/components/compare/product-compare-workspace';
import {
  getCatalogueMetadata,
  getPublishedProducts,
  getPublishedVendors,
  getPublishedPricingPlans,
  getPublishedIntegrations,
  getPublishedIndiaSuitability,
} from '@/lib/data/catalogue';
import {
  getPrototypeDemoProducts,
  getPrototypeDemoVendors,
  getPrototypeDemoPricingPlans,
  getPrototypeDemoIntegrations,
  getPrototypeDemoIndiaSuitability,
  getPrototypeDemoVerificationMeta,
  type PrototypeDemoVerificationMeta,
} from '@/lib/prototype/demo-catalogue';

export const metadata: Metadata = {
  title: 'Product Comparison Engine',
  description:
    'Side-by-side GTM software evaluations comparing capabilities, pricing assumptions, integrations, and India-market suitability.',
};

interface ComparePageProps {
  searchParams?: Promise<{
    products?: string | string[];
  }>;
}

function parseSelectedSlugsParam(raw?: string | string[]): string[] {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value) return [];
  return value
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export default async function ComparePage({ searchParams }: ComparePageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const initialSelectedSlugs = parseSelectedSlugsParam(resolvedSearchParams?.products);

  const publishedProducts = getPublishedProducts();
  const isDemoMode = publishedProducts.length === 0;

  if (isDemoMode) {
    const demoProducts = getPrototypeDemoProducts();
    const demoVendors = getPrototypeDemoVendors();
    const demoPlans = demoProducts.flatMap((p) => getPrototypeDemoPricingPlans(p.slug));
    const demoIntegrations = demoProducts.flatMap((p) => getPrototypeDemoIntegrations(p.slug));
    const demoIndia = demoProducts
      .map((p) => getPrototypeDemoIndiaSuitability(p.slug))
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
    const verificationMetaBySlug: Record<string, PrototypeDemoVerificationMeta> = {};
    for (const p of demoProducts) {
      const meta = getPrototypeDemoVerificationMeta(p.slug);
      if (meta) verificationMetaBySlug[p.slug] = meta;
    }

    return (
      <div className="py-8 md:py-12">
        <PageContainer>
          <PageHeading
            eyebrow="Module 02 · Side-by-Side Comparison"
            title="Product Comparison Engine"
            description="Compare up to 4 GTM tools across listed pricing, API and trial access, documented integrations, India procurement readiness, and missing-data caveats."
          />

          <ProductCompareWorkspace
            products={demoProducts}
            vendors={demoVendors}
            pricingPlans={demoPlans}
            integrations={demoIntegrations}
            indiaSuitability={demoIndia}
            verificationMetaBySlug={verificationMetaBySlug}
            initialSelectedSlugs={initialSelectedSlugs}
            isDemoMode
          />
        </PageContainer>
      </div>
    );
  }

  const publishedPlans = publishedProducts.flatMap((p) => getPublishedPricingPlans(p.slug));
  const publishedIntegrations = publishedProducts.flatMap((p) => getPublishedIntegrations(p.slug));
  const publishedIndia = publishedProducts
    .map((p) => getPublishedIndiaSuitability(p.slug))
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  const catalogueMeta = getCatalogueMetadata();
  const publishedCheckedAt = catalogueMeta?.generated_at
    ? catalogueMeta.generated_at.slice(0, 10)
    : undefined;

  return (
    <div className="py-8 md:py-12">
      <PageContainer>
        <PageHeading
          eyebrow="Module 02 · Side-by-Side Comparison"
          title="Product Comparison Engine"
          description="Compare up to 4 GTM tools across listed pricing, API and trial access, documented integrations, India procurement readiness, and missing-data caveats."
        />

        <ProductCompareWorkspace
          products={publishedProducts}
          vendors={getPublishedVendors()}
          pricingPlans={publishedPlans}
          integrations={publishedIntegrations}
          indiaSuitability={publishedIndia}
          initialSelectedSlugs={initialSelectedSlugs}
          publishedCheckedAt={publishedCheckedAt}
        />
      </PageContainer>
    </div>
  );
}
