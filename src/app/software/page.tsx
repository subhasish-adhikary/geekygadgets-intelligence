import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeading } from "@/components/layout/page-heading";
import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export const metadata: Metadata = {
  title: "Software Intelligence Catalogue",
  description:
    "Planned structured product profiles across six core GTM categories: CRM and Revenue Operations, Prospecting and Enrichment, Sales Engagement and Outbound, Marketing Automation and ABM, Workflow Automation, and Analytics and Attribution.",
};

export default function SoftwarePage() {
  return (
    <div className="py-8 md:py-12">
      <PageContainer>
        <PageHeading
          eyebrow="Module 01"
          title="Software Intelligence Database"
          description="A planned repository of GTM technology evaluated specifically for Indian B2B SaaS companies and growth teams."
        />

        <ModulePlaceholder
          moduleName="Software Catalogue"
          statusBadge="Planned for Phase 2"
          plannedPhase="Phase 2 (Data Foundation)"
          description="Structured product profiles across six core GTM categories are planned for Phase 2, researched and verified against official vendor sources and pricing pages."
          plannedFeatures={[
            "Structured profiles across six categories: CRM and Revenue Operations, Prospecting and Enrichment, Sales Engagement and Outbound, Marketing Automation and ABM, Workflow Automation, and Analytics and Attribution.",
            "Fact-level evidence sourcing with last-verified dates and confidence tiers.",
            "Verified India-market attributes: GST invoice availability, INR billing, and IST support coverage.",
            "Detailed plan breakdowns separating free tiers, entry plans, and mandatory enterprise add-ons.",
            "Explicit labeling of unknown, unverified, or vendor-claimed facts without fabrication.",
          ]}
        />
      </PageContainer>
    </div>
  );
}

