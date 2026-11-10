import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeading } from "@/components/layout/page-heading";
import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export const metadata: Metadata = {
  title: "Software Intelligence Catalogue",
  description:
    "Structured, verified product profiles for CRM, prospecting, enrichment, sales engagement, and marketing automation.",
};

export default function SoftwarePage() {
  return (
    <div className="py-8 md:py-12">
      <PageContainer>
        <PageHeading
          eyebrow="Module 01"
          title="Software Intelligence Database"
          description="A curated repository of GTM technology evaluated specifically for Indian B2B SaaS companies and growth teams."
        />

        <ModulePlaceholder
          moduleName="Software Catalogue"
          statusBadge="Curating 30 Initial Profiles"
          plannedPhase="Phase 2 (Data Foundation)"
          description="Verified product profiles across six core GTM categories are currently being researched, documented, and fact-checked against official vendor sources."
          plannedFeatures={[
            "Structured profiles covering CRM, Prospecting, Enrichment, Sales Engagement, Marketing Automation, and Analytics.",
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

