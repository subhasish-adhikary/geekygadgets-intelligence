import type { Metadata } from 'next';
import { PageContainer } from '@/components/layout/page-container';
import { PageHeading } from '@/components/layout/page-heading';
import { SoftwareCatalogueIndex } from '@/components/catalogue/software-catalogue-index';
import { CANONICAL_GTM_CATEGORIES } from '@/types/catalogue';
import {
  getPublishedProducts,
  getPublishedVendors,
  getPublishedPricingPlans,
  getPublishedIndiaSuitability,
} from '@/lib/data/catalogue';
import {
  getPrototypeDemoProducts,
  getPrototypeDemoVendors,
  getPrototypeDemoPricingPlans,
  getPrototypeDemoIndiaSuitability,
  getPrototypeDemoVerificationMeta,
  type PrototypeDemoVerificationMeta,
} from '@/lib/prototype/demo-catalogue';

export const metadata: Metadata = {
  title: 'Software Intelligence Catalogue',
  description:
    'Structured GTM software intelligence evaluated for Indian B2B SaaS teams. Fact-based profiles, verified pricing, and India-market attributes across six canonical categories.',
};

interface SoftwarePageProps {
  searchParams?: Promise<{
    category?: string | string[];
  }>;
}

function resolveInitialCategory(raw?: string | string[]): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value) return 'all';
  const trimmed = value.trim();
  return (CANONICAL_GTM_CATEGORIES as readonly string[]).includes(trimmed) ? trimmed : 'all';
}

export default async function SoftwarePage({ searchParams }: SoftwarePageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const initialCategory = resolveInitialCategory(resolvedSearchParams?.category);

  const publishedProducts = getPublishedProducts();
  const isDemoMode = publishedProducts.length === 0;

  if (isDemoMode) {
    const demoProducts = getPrototypeDemoProducts();
    const demoVendors = getPrototypeDemoVendors();
    const demoPlans = demoProducts.flatMap((p) => getPrototypeDemoPricingPlans(p.slug));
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
            eyebrow="Module 01 · Software Directory"
            title="Software Intelligence Catalogue"
            description="Browse B2B GTM software with explicit pricing structure, API access status, INR billing, GST invoice clarity, and honest missing-data disclosure."
          />

          <SoftwareCatalogueIndex
            initialProducts={demoProducts}
            initialVendors={demoVendors}
            initialPricingPlans={demoPlans}
            initialIndiaSuitability={demoIndia}
            initialCategory={initialCategory}
            isDemoMode
            verificationMetaBySlug={verificationMetaBySlug}
          />
        </PageContainer>
      </div>
    );
  }

  const publishedPlans = publishedProducts.flatMap((p) => getPublishedPricingPlans(p.slug));
  const publishedIndia = publishedProducts
    .map((p) => getPublishedIndiaSuitability(p.slug))
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  return (
    <div className="py-8 md:py-12">
      <PageContainer>
        <PageHeading
          eyebrow="Module 01 · Software Directory"
          title="Software Intelligence Catalogue"
          description="Browse B2B GTM software with explicit pricing structure, API access status, INR billing, GST invoice clarity, and honest missing-data disclosure."
        />

        <SoftwareCatalogueIndex
          initialProducts={publishedProducts}
          initialVendors={getPublishedVendors()}
          initialPricingPlans={publishedPlans}
          initialIndiaSuitability={publishedIndia}
          initialCategory={initialCategory}
        />
      </PageContainer>
    </div>
  );
}
