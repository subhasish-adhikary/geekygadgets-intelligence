import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeading } from "@/components/layout/page-heading";
import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export const metadata: Metadata = {
  title: "GTM Technology Research & Benchmarks",
  description:
    "Empirical technology adoption benchmarks, pricing studies, and software expenditure data for India-based B2B SaaS companies.",
};

export default function ResearchPage() {
  return (
    <div className="py-8 md:py-12">
      <PageContainer>
        <PageHeading
          eyebrow="Module 05"
          title="GTM Technology Research"
          description="Independent studies, expenditure benchmarks, and adoption patterns for B2B revenue operations teams in India."
        />

        <ModulePlaceholder
          moduleName="Research & Benchmarks"
          statusBadge="Planned for Phase 6"
          plannedPhase="Phase 6 (Distribution & Commercial Tests)"
          description="Original research reports and technology benchmarks are planned for Phase 6, based on verified empirical data, interview findings, and disclosed methodologies."
          plannedFeatures={[
            "Annual Indian B2B SaaS GTM Stack & Technology Expenditure Study.",
            "Domestic vs International Outbound Infrastructure Benchmark.",
            "CRM Architecture & Migration Cost Analysis across 10-200 employee SaaS teams.",
            "Vendor Pricing Transparency & Currency Invariance Index.",
            "All statistics will be published with disclosed sample sizes, survey methodologies, and confidence boundaries.",
          ]}
        />
      </PageContainer>
    </div>
  );
}

