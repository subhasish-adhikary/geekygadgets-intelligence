import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageContainer } from '@/components/layout/page-container';
import { WorkflowDetailView } from '@/components/workflows/workflow-detail-view';
import { getPublishedProducts } from '@/lib/data/catalogue';
import {
  getSyntheticWorkflowBlueprints,
  getSyntheticWorkflowBySlug,
  resolveRelatedDemoProfiles,
} from '@/lib/workflows/prototype-workflows';

export const dynamicParams = false;

export function generateStaticParams() {
  return getSyntheticWorkflowBlueprints().map((workflow) => ({
    slug: workflow.slug,
  }));
}

interface WorkflowDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: WorkflowDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blueprint = getSyntheticWorkflowBySlug(slug);

  if (!blueprint) {
    return {
      title: 'Workflow Blueprint Not Found',
      description:
        'The requested workflow blueprint is not available or has not been implemented yet.',
    };
  }

  return {
    title: `${blueprint.title} (Synthetic Demo)`,
    description: blueprint.summary,
  };
}

export default async function WorkflowDetailPage({
  params,
}: WorkflowDetailPageProps) {
  const { slug } = await params;
  const blueprint = getSyntheticWorkflowBySlug(slug);

  if (!blueprint) {
    notFound();
  }

  const relatedDemoProfiles = resolveRelatedDemoProfiles(blueprint);
  const publishedSlugs = getPublishedProducts().map((p) => p.slug);

  return (
    <div className="py-8 md:py-12">
      <PageContainer>
        <WorkflowDetailView
          blueprint={blueprint}
          relatedDemoProfiles={relatedDemoProfiles}
          publishedSlugs={publishedSlugs}
        />
      </PageContainer>
    </div>
  );
}
