import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeading } from "@/components/layout/page-heading";
import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export const metadata: Metadata = {
  title: "Product Comparison Engine",
  description:
    "Evidence-backed side-by-side GTM product comparisons evaluating capabilities, pricing assumptions, and integration limits.",
};

export default function ComparePage() {
  return (
    <div className="py-8 md:py-12">
      <PageContainer>
        <PageHeading
          eyebrow="Module 02"
          title="Product Comparison Engine"
          description="Direct, side-by-side evaluations comparing software across verifiable technical capabilities, true plan costs, and integration requirements."
        />

        <ModulePlaceholder
          moduleName="Comparison Engine"
          statusBadge="Planned for Phase 3"
          plannedPhase="Phase 3 (Catalogue & Comparison MVP)"
          description="Side-by-side product comparisons are planned for Phase 3 once curated product records and verified pricing tiers are established in Phase 2."
          plannedFeatures={[
            "Category-specific comparison matrices across the six core GTM categories.",
            "Transparent pricing comparisons specifying billing currency, billing basis, and seat commitments.",
            "Detailed capability support tiers distinguishing native features from higher-plan add-ons.",
            "Integration compatibility matrices highlighting required connectors and data flow direction.",
            "Editorial independence: comparisons avoid unsupported composite scores or sponsored ranking biases.",
          ]}
        />
      </PageContainer>
    </div>
  );
}

