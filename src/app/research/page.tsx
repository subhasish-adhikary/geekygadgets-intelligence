import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, HelpCircle, ShieldCheck, XCircle } from 'lucide-react';
import { PageContainer } from '@/components/layout/page-container';
import { PageHeading } from '@/components/layout/page-heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getPublishedProducts } from '@/lib/data/catalogue';
import { CANONICAL_GTM_CATEGORIES } from '@/types/catalogue';

export const metadata: Metadata = {
  title: 'Research Methodology & Evidence Standards',
  description:
    'How GeekyGadgets Intelligence selects sources, verifies pricing and India-specific billing facts, labels uncertainty, and handles corrections.',
};

const EVIDENCE_LABELS = [
  {
    label: 'Verified',
    tone: 'border-emerald-700/35 bg-emerald-50 text-emerald-900',
    icon: CheckCircle2,
    meaning:
      'Directly supported by an accessible official vendor documentation page or pricing page checked on the recorded date.',
  },
  {
    label: 'Vendor-claimed',
    tone: 'border-amber-700/35 bg-amber-50 text-amber-900',
    icon: HelpCircle,
    meaning:
      'Stated on a vendor marketing or overview page without independent technical documentation or plan-level confirmation.',
  },
  {
    label: 'Unverified / Unknown',
    tone: 'border-slate-300 bg-slate-100 text-slate-700',
    icon: HelpCircle,
    meaning:
      'Public documentation did not confirm the attribute, was unavailable during review, or could not be checked without guessing.',
  },
  {
    label: 'Not supported',
    tone: 'border-amber-700/35 bg-amber-50 text-amber-900',
    icon: XCircle,
    meaning:
      'Explicitly documented by the vendor as unavailable (for example, no INR billing or no public API).',
  },
];

const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Source selection',
    body: 'We rely on publicly accessible official vendor pages—pricing tables, product documentation, legal terms, and help-centre articles. Sources restricted by terms, paywalls, or access blocks are excluded rather than bypassed.',
  },
  {
    step: '02',
    title: 'Fact verification',
    body: 'Each product profile records its own source URLs and individual verification date. We write concise summaries in our own words instead of copying vendor marketing prose, logos, or promotional assets.',
  },
  {
    step: '03',
    title: 'Pricing verification',
    body: 'Plans are recorded in their original listed currency, billing basis (per user, account, or usage), billing interval, and contract commitment. Quote-only tiers stay labelled quote-based, and currencies are never silently converted.',
  },
  {
    step: '04',
    title: 'India-specific commercial checks',
    body: 'INR billing and GST invoicing are checked and reported separately—having one never implies the other. Legal contracting entity, support region, and data residency appear only when public documentation confirms them.',
  },
];

export default function ResearchPage() {
  const publishedProducts = getPublishedProducts();
  const activeCount = publishedProducts.length;

  return (
    <div className="py-8 md:py-12">
      <PageContainer>
        <div className="space-y-12">
          <PageHeading
            eyebrow="Module 05 · Methodology"
            title="How GeekyGadgets Researches Software"
            description="Independent factual evaluation for Indian B2B SaaS teams. We document what public vendor sources actually confirm—and leave unknowns visibly blank instead of guessing."
          />

          {/* Current Scope Summary Strip */}
          <section
            aria-labelledby="research-scope-heading"
            className="border border-border bg-surface border-t-2 border-t-primary"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border">
              <div className="lg:col-span-8 p-6 sm:p-8 space-y-3">
                <h2
                  id="research-scope-heading"
                  className="text-2xl font-bold tracking-tight leading-[1.2] text-foreground"
                >
                  What we research today
                </h2>
                <p className="text-[15px] sm:text-base text-muted-foreground leading-[1.6] max-w-2xl">
                  We evaluate B2B go-to-market software relevant to Indian SaaS companies,
                  growth teams, and RevOps agencies across six core categories. Every published
                  profile prioritizes pricing transparency, documented integrations, API access,
                  and India procurement readiness.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {CANONICAL_GTM_CATEGORIES.map((category) => (
                    <Link
                      key={category}
                      href={`/software?category=${encodeURIComponent(category)}`}
                      className="inline-flex min-h-8 items-center rounded-sm border border-border bg-muted/35 px-3 py-1 text-[13px] font-medium leading-[1.4] text-foreground hover:border-primary/40 hover:bg-accent/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {category}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 p-6 sm:p-8 bg-muted/15 flex flex-col justify-between gap-5">
                <dl className="space-y-4">
                  <div>
                    <dt className="text-[13px] font-mono uppercase tracking-wider leading-[1.4] text-muted-foreground">
                      Active published profiles
                    </dt>
                    <dd className="text-4xl font-bold tabular-nums tracking-tight leading-[1.15] text-foreground mt-1">
                      {activeCount}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] font-mono uppercase tracking-wider leading-[1.4] text-muted-foreground">
                      Empirical benchmarks &amp; surveys
                    </dt>
                    <dd className="text-[15px] font-medium text-foreground mt-1">
                      None published yet (planned)
                    </dd>
                  </div>
                </dl>

                <Button asChild variant="outline" size="sm" className="min-h-9 w-fit gap-1.5 bg-surface">
                  <Link href="/software">
                    <span>Browse Tool Directory</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </section>

          {/* Four-Step Research Methodology */}
          <section aria-labelledby="methodology-heading" className="space-y-5">
            <div className="space-y-1.5 max-w-2xl">
              <h2
                id="methodology-heading"
                className="text-2xl font-bold tracking-tight leading-[1.2] text-foreground"
              >
                Research &amp; verification workflow
              </h2>
              <p className="text-[15px] sm:text-base text-muted-foreground leading-[1.6]">
                Every profile follows the same repeatable review steps before publication.
              </p>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-border bg-surface">
              {METHODOLOGY_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="border-r border-b border-border p-6 sm:p-7 space-y-2.5"
                >
                  <span className="font-mono text-[13px] font-semibold leading-[1.4] text-primary">
                    STEP {item.step}
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight leading-[1.25] text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-[15px] text-muted-foreground leading-[1.6]">
                    {item.body}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* Evidence Labels & Uncertainty Legend */}
          <section aria-labelledby="evidence-labels-heading" className="space-y-5">
            <div className="space-y-1.5 max-w-2xl">
              <h2
                id="evidence-labels-heading"
                className="text-2xl font-bold tracking-tight leading-[1.2] text-foreground"
              >
                Evidence labels &amp; uncertainty
              </h2>
              <p className="text-[15px] sm:text-base text-muted-foreground leading-[1.6]">
                We distinguish verified facts from vendor claims and missing information so
                buyers know what needs manual confirmation before signing a contract.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-border bg-surface">
              {EVIDENCE_LABELS.map(({ label, tone, icon: Icon, meaning }) => (
                <div
                  key={label}
                  className="border-r border-b border-border p-6 space-y-2.5"
                >
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-[13px] leading-[1.4] font-semibold ${tone}`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {label}
                  </span>
                  <p className="text-[15px] text-muted-foreground leading-[1.6]">
                    {meaning}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Corrections & Updates + Planned Research Notice */}
          <div className="grid grid-cols-1 lg:grid-cols-2 border border-border bg-surface divide-y lg:divide-y-0 lg:divide-x divide-border">
            <section aria-labelledby="updates-corrections-heading" className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
                <h2
                  id="updates-corrections-heading"
                  className="text-2xl font-bold tracking-tight leading-[1.2] text-foreground"
                >
                  Updates &amp; correction process
                </h2>
              </div>
              <p className="text-[15px] sm:text-base text-muted-foreground leading-[1.6]">
                Pricing and billing terms change frequently. Verification dates reflect the
                last time a specific product was actually checked—we do not bulk-refresh
                timestamps. Vendors and users can report errors, submit official India
                billing evidence, or request removals with no account or tracking form.
              </p>
              <Button asChild variant="outline" size="sm" className="min-h-9 gap-1.5">
                <Link href="/corrections">
                  <span>View Corrections &amp; Removal Process</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </section>

            <section aria-labelledby="planned-studies-heading" className="p-6 sm:p-8 bg-muted/15 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2
                  id="planned-studies-heading"
                  className="text-2xl font-bold tracking-tight leading-[1.2] text-foreground"
                >
                  Empirical studies &amp; benchmarks
                </h2>
                <Badge
                  variant="outline"
                  className="rounded-sm border-slate-300 bg-slate-100 text-[13px] font-mono font-medium text-slate-700"
                >
                  Planned · Not yet published
                </Badge>
              </div>
              <p className="text-[15px] sm:text-base text-muted-foreground leading-[1.6]">
                Original pricing transparency studies, spend benchmarks, and adoption
                reports remain future work. No survey statistics, sample counts, or
                benchmark claims are published today.
              </p>
              <ul className="space-y-1.5 list-disc list-inside text-[15px] text-muted-foreground leading-[1.6]">
                <li>Indian B2B SaaS GTM stack &amp; expenditure study (planned)</li>
                <li>Vendor pricing transparency &amp; INR/GST readiness review (planned)</li>
                <li>Outbound &amp; CRM migration cost analysis (planned)</li>
              </ul>
            </section>
          </div>
        </div>
      </PageContainer>
    </div>
  );
}
