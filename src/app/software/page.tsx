import type { Metadata } from 'next';
import { PageContainer } from '@/components/layout/page-container';
import { PageHeading } from '@/components/layout/page-heading';
import { SoftwareCatalogueIndex } from '@/components/catalogue/software-catalogue-index';

export const metadata: Metadata = {
  title: 'Software Intelligence Catalogue | GeekyGadgets Intelligence',
  description:
    'Structured GTM software intelligence evaluated for Indian B2B SaaS teams. Fact-based profiles, verified pricing, and India-market attributes across six canonical categories.',
};

export default function SoftwarePage() {
  return (
    <div className="py-8 md:py-12">
      <PageContainer>
        <PageHeading
          eyebrow="Module 01"
          title="Software Intelligence Catalogue"
          description="A curated repository of GTM technology evaluated specifically for Indian B2B SaaS companies and growth teams."
        />

        <SoftwareCatalogueIndex />
      </PageContainer>
    </div>
  );
}
