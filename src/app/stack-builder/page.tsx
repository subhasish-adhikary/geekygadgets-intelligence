import type { Metadata } from 'next';
import { PageContainer } from '@/components/layout/page-container';
import { PageHeading } from '@/components/layout/page-heading';
import { StackBuilderWorkspace } from '@/components/stack-builder/stack-builder-workspace';
import { getPublishedProducts } from '@/lib/data/catalogue';
import { getPrototypeDemoProducts } from '@/lib/prototype/demo-catalogue';

export const metadata: Metadata = {
  title: 'GTM Stack Builder',
  description:
    'Deterministic, rules-based GTM stack audit and optimization roadmap builder evaluated from your business context, budget constraints, and verified catalogue facts.',
};

interface StackBuilderPageProps {
  searchParams?: Promise<{
    product?: string | string[];
  }>;
}

export default async function StackBuilderPage({ searchParams }: StackBuilderPageProps) {
  const resolvedParams = searchParams ? await searchParams : undefined;
  const rawProduct = Array.isArray(resolvedParams?.product)
    ? resolvedParams?.product[0]
    : resolvedParams?.product;
  const initialProductSlug = rawProduct?.trim() ? rawProduct.trim() : null;

  const publishedProducts = getPublishedProducts();
  const demoProducts = publishedProducts.length === 0 ? getPrototypeDemoProducts() : [];

  return (
    <div className="py-8 md:py-12">
      <PageContainer>
        <PageHeading
          eyebrow="Module 03 . Flagship"
          title="GTM Stack Builder"
          badge="Deterministic Audit MVP"
          description="Collect your business context, budget envelope, existing GTM tools, and editable requirements to run a deterministic stack audit, action resolution, and phased optimization roadmap."
        />

        <StackBuilderWorkspace
          publishedProducts={publishedProducts}
          demoProducts={demoProducts}
          initialProductSlug={initialProductSlug}
        />
      </PageContainer>
    </div>
  );
}

