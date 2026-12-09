import type { Metadata } from 'next';
import { PageContainer } from '@/components/layout/page-container';
import { PageHeading } from '@/components/layout/page-heading';
import { WorkflowIndexView } from '@/components/workflows/workflow-index-view';
import {
  getPlannedWorkflowSlots,
  getSyntheticWorkflowBlueprints,
} from '@/lib/workflows/prototype-workflows';

export const metadata: Metadata = {
  title: 'Workflow Intelligence',
  description:
    'Synthetic GTM workflow architecture prototype detailing end-to-end stage flows, zero-PII data contracts, setup guidance, and failure recovery.',
};

export default function WorkflowsPage() {
  const workflows = getSyntheticWorkflowBlueprints();
  const plannedSlots = getPlannedWorkflowSlots();

  return (
    <div className="py-8 md:py-12">
      <PageContainer>
        <PageHeading
          eyebrow="Module 04"
          title="GTM Workflow Intelligence"
          description="Actionable implementation blueprints bridging GTM software selection with operational, failure-resilient revenue processes."
        />

        <WorkflowIndexView workflows={workflows} plannedSlots={plannedSlots} />
      </PageContainer>
    </div>
  );
}
