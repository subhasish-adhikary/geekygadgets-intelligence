import type { Metadata } from 'next';
import { PageContainer } from '@/components/layout/page-container';
import { PageHeading } from '@/components/layout/page-heading';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description:
    'Terms of use for GeekyGadgets Intelligence: informational decision support, no guarantees, corrections process.',
};

export default function TermsPage() {
  return (
    <div className="py-8 md:py-12">
      <PageContainer>
        <PageHeading
          eyebrow="Legal & Terms"
          title="Terms of Use"
          description="Terms governing use of GeekyGadgets Intelligence. Last updated: 2026-12-26."
        />

        <div className="prose prose-sm max-w-3xl text-muted-foreground space-y-6">
          <section>
            <h2 className="text-foreground font-semibold">Informational purpose</h2>
            <p>
              GeekyGadgets Intelligence provides independent, source-attributed factual summaries and
              decision-support tools for B2B GTM software. Content is informational and is not
              professional, legal, tax, or procurement advice.
            </p>
          </section>

          <section>
            <h2 className="text-foreground font-semibold">Factual summaries and provenance</h2>
            <p>
              Product profiles, pricing, integrations, and India suitability attributes are compiled
              from permitted public sources and labelled by evidence status (Verified, Vendor-claimed,
              Unverified, Unknown). Attributes that cannot be verified are withheld or marked Unknown
              rather than estimated.
            </p>
          </section>

          <section>
            <h2 className="text-foreground font-semibold">Pricing and product changes</h2>
            <p>
              Vendor pricing, features, and terms change frequently. Published information may be out
              of date. Users should verify material claims, pricing, and commercial terms directly with
              vendors before purchasing.
            </p>
          </section>

          <section>
            <h2 className="text-foreground font-semibold">No guarantees</h2>
            <p>
              Suitability assessments and Stack Builder recommendations are decision support, not
              guarantees of fit, performance, compliance, or outcome. Hard constraints and scoring
              reflect documented facts only.
            </p>
          </section>

          <section>
            <h2 className="text-foreground font-semibold">Intellectual property and permitted use</h2>
            <p>
              Content is provided for evaluation and internal decision-making. Reproduction or
              redistribution of substantial portions requires prior written permission. Vendor names,
              trademarks, and logos remain the property of their owners.
            </p>
          </section>

          <section>
            <h2 className="text-foreground font-semibold">Corrections and reporting</h2>
            <p>
              Inaccuracies, vendor claims, or removal requests can be submitted through the corrections
              pathway. Submissions are reviewed against permitted sources before any change.
            </p>
          </section>

          <section>
            <h2 className="text-foreground font-semibold">Limitations</h2>
            <p>
              To the extent permitted by applicable law, GeekyGadgets Intelligence is not liable for
              decisions made on the basis of its content. Some provisions may require review under
              local law; flagged for qualified legal review before broader publication.
            </p>
          </section>

          <section>
            <h2 className="text-foreground font-semibold">Contact</h2>
            <p>
              Questions about these terms:
              <a className="text-primary underline" href="mailto:logicalnerds@aol.com">
                logicalnerds@aol.com
              </a>
            </p>
          </section>
        </div>
      </PageContainer>
    </div>
  );
}
