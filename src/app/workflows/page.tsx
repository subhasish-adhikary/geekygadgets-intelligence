import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeading } from "@/components/layout/page-heading";
import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export const metadata: Metadata = {
  title: "Workflow Intelligence",
  description:
    "Practical implementation blueprints showing architecture, data flows, tool dependencies, setup effort, and failure modes.",
};

export default function WorkflowsPage() {
  return (
    <div className="py-8 md:py-12">
      <PageContainer>
        <PageHeading
          eyebrow="Module 04"
          title="GTM Workflow Intelligence"
          description="Actionable implementation blueprints bridging the gap between buying software and deploying operational, connected revenue systems."
        />

        <ModulePlaceholder
          moduleName="Workflow Blueprint Library"
          statusBadge="Drafting Initial Blueprints"
          plannedPhase="Phase 5 (Workflow Intelligence)"
          description="Five foundational GTM workflow blueprints are currently being tested and documented across realistic software combinations."
          plannedFeatures={[
            "Inbound Lead Routing & Instant Qualification Architecture.",
            "Account-Based Outbound & Automated Contact Enrichment Pipeline.",
            "Product-Led Growth (PLG) to Sales-Assisted Handoff Automation.",
            "Unified CRM Data Hygiene & Automated Deduplication Routine.",
            "Cross-Platform RevOps Performance & Attribution Reporting Setup.",
            "Detailed failure mode analysis, webhook retry policies, and setup complexity ratings.",
          ]}
        />
      </PageContainer>
    </div>
  );
}

