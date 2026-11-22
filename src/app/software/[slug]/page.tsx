import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageContainer } from '@/components/layout/page-container';
import { getPublishedProductBySlug, getPublishedVendorBySlug } from '@/lib/data/catalogue';
import { ProductProfileHero } from '@/components/catalogue/product-profile/product-profile-hero';
import { ProductOverviewSection } from '@/components/catalogue/product-profile/product-overview-section';

interface ProductProfilePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: ProductProfilePageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getPublishedProductBySlug(slug);

  if (!product) {
    return {
      title: 'Product Not Found | GeekyGadgets Intelligence',
      description:
        'The requested software product profile is not available or has not been published.',
    };
  }

  return {
    title: `${product.name} | GeekyGadgets Intelligence`,
    description: product.description,
  };
}

export default async function ProductProfilePage({
  params,
}: ProductProfilePageProps) {
  const { slug } = await params;
  const product = getPublishedProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const vendor = product.vendor_slug
    ? getPublishedVendorBySlug(product.vendor_slug)
    : null;

  return (
    <div className="py-8 md:py-12">
      <PageContainer>
        <article className="space-y-10">
          <ProductProfileHero product={product} vendor={vendor} />
          <ProductOverviewSection product={product} />
        </article>
      </PageContainer>
    </div>
  );
}
