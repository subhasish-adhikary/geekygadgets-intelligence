import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageContainer } from '@/components/layout/page-container';
import { PageHeading } from '@/components/layout/page-heading';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { getPublishedProductBySlug } from '@/lib/data/catalogue';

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

  return (
    <div className="py-8 md:py-12">
      <PageContainer>
        <div className="mb-6">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="gap-1.5 text-muted-foreground hover:text-foreground"
          >
            <Link href="/software">
              <ArrowLeft className="h-4 w-4" />
              Back to Software Catalogue
            </Link>
          </Button>
        </div>

        <PageHeading
          eyebrow={product.category}
          title={product.name}
          description={product.description}
        />
      </PageContainer>
    </div>
  );
}
