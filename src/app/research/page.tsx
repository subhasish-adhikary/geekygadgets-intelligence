import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  BadgeDollarSign,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  HelpCircle,
  MapPin,
  RotateCcw,
  Scale,
  Search,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { PageContainer } from '@/components/layout/page-container';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getCatalogueMetadata } from '@/lib/data/catalogue';

export const metadata: Metadata = {
  title: 'How we research and evaluate software',
  description:
    'How GeekyGadgets examines software capabilities, pricing, integrations and commercial terms using documented sources, and how we show what the evidence supports, what comes from vendors, and what remains unknown.',
};

const RESEARCH_AREAS = [
  {
    title: 'Product capabilities and use cases',
    body: 'What the product is designed to do, the workflows it supports, and the constraints buyers should understand before comparing it.',
    href: '/software',
    icon: BookOpen,
  },
  {
    title: 'Integrations and technical access',
    body: 'Documented integrations, APIs, webhooks and data access, including whether access is self-serve or requires a vendor arrangement.',
    href: '/software',
    icon: Scale,
  },
  {
    title: 'Pricing and billing commitments',
    body: 'Listed prices, billing intervals, annual commitments, usage limits, quote-based plans and the original currency of each published figure.',
    href: '/software',
    icon: BadgeDollarSign,
  },
  {
    title: 'India-specific commercial suitability',
    body: 'INR billing, GST invoicing, contracting entity, support region and data residency where public evidence actually supports each fact.',
    href: '/software',
    icon: MapPin,
  },
  {
    title: 'Evidence quality and verification dates',
    body: 'The source used, the verification date and the distinction between confirmed, vendor-stated, unconfirmed and unavailable information.',
    href: '/software',
    icon: Search,
  },
];

const RESEARCH_STEPS = [
  {
    step: '01',
    title: 'Select relevant software',
    body: 'We choose products that match a buyer need, category or comparison question. Selection is based on relevance to the market and use case, not on sponsorship or paid placement.',
  },
  {
    step: '02',
    title: 'Identify permitted, relevant sources',
    body: 'We look for official product, pricing, documentation, legal terms and help-centre pages that are publicly accessible and relevant to the specific fact.',
  },
  {
    step: '03',
    title: 'Review official pages',
    body: 'We read the source ourselves and record only what it states. Pages restricted by terms, paywalls or access blocks are excluded rather than bypassed.',
  },
  {
    step: '04',
    title: 'Record facts with sources and dates',
    body: 'Material facts are stored with a source reference and the date the page was checked. Summaries are written in our own words rather than copied from vendor marketing.',
  },
  {
    step: '05',
    title: 'Preserve commercial terms',
    body: 'We keep the original currency, billing interval, billing basis, usage limits and contract commitment. We do not silently convert currencies or present an annual figure as a monthly price.',
  },
  {
    step: '06',
    title: 'Check India-specific claims independently',
    body: 'INR billing and GST invoicing are checked as separate facts. Contracting entity, support region and data residency are included only when public evidence confirms them.',
  },
  {
    step: '07',
    title: 'Apply publication and source controls',
    body: 'Information is published only when it passes applicable publication and source controls. If a record does not pass, it is withheld or marked unknown rather than guessed.',
  },
];

const EVIDENCE_DEFINITIONS = [
  {
    label: 'Verified',
    tone: 'border-emerald-700/35 bg-emerald-50 text-emerald-900',
    icon: CheckCircle2,
    meaning:
      'Supported by the documented verification standard used in the repository: an official or primary source was checked on the recorded date and the fact matches it.',
  },
  {
    label: 'Vendor-claimed',
    tone: 'border-amber-700/35 bg-amber-50 text-amber-900',
    icon: HelpCircle,
    meaning:
      'Stated by the vendor without independent confirmation. It may be accurate, but we have not independently checked the underlying claim.',
  },
  {
    label: 'Unverified',
    tone: 'border-slate-300 bg-slate-100 text-slate-700',
    icon: HelpCircle,
    meaning:
      'A claim exists, but public documentation did not confirm it, was unavailable during review, or could not be checked without guessing.',
  },
  {
    label: 'Unknown',
    tone: 'border-slate-300 bg-slate-100 text-slate-700',
    icon: HelpCircle,
    meaning:
      'No reliable conclusion is available. Unknown is an absence of a reliable answer, not a negative finding.',
  },
  {
    label: 'Explicitly absent / Not supported',
    tone: 'border-amber-700/35 bg-amber-50 text-amber-900',
    icon: XCircle,
    meaning:
      'A source explicitly confirms that the feature, attribute or commercial term is not available. This is different from unknown and should not be merged with it.',
  },
];

const PRICING_EXAMPLES = [
  {
    label: 'Publicly listed',
    title: 'Pabbly Connect — Standard (India / INR Monthly)',
    detail:
      '₹1,799 per month, billed monthly, with annual commitment false. The record keeps INR as the original currency and records GST as documented and added at checkout.',
  },
  {
    label: 'Quote-based',
    title: 'Amplitude — Enterprise',
    detail:
      'Custom / quote-based pricing in USD with usage-based billing and an annual commitment. The published price is withheld rather than estimated or converted.',
  },
];

const INDIA_EXAMPLES = [
  {
    label: 'Confirmed',
    title: 'Freshsales — India commercial checks',
    detail:
      'INR billing and GST invoicing are confirmed, support covers India / APAC, and the contracting entity is documented. Data residency remains unknown, so it is not presented as confirmed.',
  },
  {
    label: 'Separate facts',
    title: 'INR billing is not the same as GST invoicing',
    detail:
      'A product can support one without the other. Each is recorded separately, and support region, contracting entity and data residency appear only where evidence exists.',
  },
];

const LIMITATIONS = [
  'Vendor documentation is not independent product testing. We do not claim hands-on testing or benchmarking that has not happened.',
  'Pricing may change after its recorded review date. A recorded date shows when the source was checked, not a guarantee of future price.',
  'Integrations are not necessarily hands-on tested. Documented access is reported as documented.',
  'Missing information remains unknown. We do not fill gaps with assumptions or vendor marketing.',
  'Directory publication is not an endorsement. Listing a product does not mean it is the best fit for any buyer.',
  'No guarantee is made that a vendor will maintain a published feature, price or commercial term.',
];

const ORIGINAL_RESEARCH = [
  'Indian B2B SaaS GTM stack and expenditure study (planned)',
  'Vendor pricing transparency and INR/GST readiness review (planned)',
  'Outbound and CRM migration cost analysis (planned)',
];

export default function ResearchPage() {
  const metadata = getCatalogueMetadata();

  return (
    <div className="py-8 md:py-12">
      <PageContainer>
        <article className="space-y-14 md:space-y-16">
          <header className="space-y-6 border-b border-border pb-10">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className="rounded-sm border-border bg-muted/20 px-3 py-1 text-[11px] font-mono font-medium uppercase tracking-wider text-muted-foreground"
              >
                Research methodology
              </Badge>
              <Badge
                variant="outline"
                className="rounded-sm border-border bg-muted/20 px-3 py-1 text-[11px] font-mono font-medium uppercase tracking-wider text-muted-foreground"
              >
                {metadata.total_products} published profiles
              </Badge>
            </div>

            <div className="max-w-4xl space-y-4">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                How we research and evaluate software
              </h1>
              <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                We examine software capabilities, pricing, integrations and commercial
                terms using documented sources. We show what the evidence supports, what
                comes from vendors, and what remains unknown.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/software">
                  <span>Browse the software directory</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/corrections">
                  <span>See corrections &amp; removal</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </header>

          <section aria-labelledby="what-we-research-heading" className="space-y-6">
            <div className="max-w-3xl space-y-2">
              <h2
                id="what-we-research-heading"
                className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                What we research
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                We cover B2B go-to-market software relevant to Indian SaaS companies,
                growth teams and RevOps agencies across six core categories.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {RESEARCH_AREAS.map(({ title, body, href, icon: Icon }) => (
                <Link
                  key={title}
                  href={href}
                  className="group bg-surface p-6 transition-colors hover:bg-muted/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Icon
                    className="mb-4 h-5 w-5 text-primary"
                    aria-hidden="true"
                  />
                  <h3 className="mb-2 text-lg font-semibold tracking-tight text-foreground group-hover:underline">
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
              <p className="text-sm text-muted-foreground">
                Explore the live directory for product profiles, pricing and India checks.
              </p>
              <Button asChild variant="outline" size="sm">
                <Link href="/software">
                  <span>Open the software directory</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </section>

          <section aria-labelledby="how-research-works-heading" className="space-y-6">
            <div className="max-w-3xl space-y-2">
              <h2
                id="how-research-works-heading"
                className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                How research works
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                Every profile follows the same repeatable review steps before publication.
              </p>
            </div>

            <ol className="grid grid-cols-1 gap-px overflow-hidden border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
              {RESEARCH_STEPS.map(({ step, title, body }) => (
                <li key={step} className="bg-surface p-6">
                  <span className="font-mono text-xs font-semibold text-primary">
                    STEP {step}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="understanding-evidence-heading" className="space-y-6">
            <div className="max-w-3xl space-y-2">
              <h2
                id="understanding-evidence-heading"
                className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Understanding evidence
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                We use explicit labels so buyers know whether a fact is confirmed,
                vendor-stated, unconfirmed or unavailable. Unknown is not treated as a
                negative finding, and explicit absence is only recorded when a source
                says so.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
              {EVIDENCE_DEFINITIONS.map(({ label, tone, icon: Icon, meaning }) => (
                <div key={label} className="bg-surface p-6">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-xs font-semibold ${tone}`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {label}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{meaning}</p>
                </div>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="pricing-india-heading"
            className="space-y-6 border-t border-border pt-14"
          >
            <div className="max-w-3xl space-y-2">
              <h2
                id="pricing-india-heading"
                className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Pricing and India-specific checks
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                Pricing is recorded as published, with the original currency and billing
                terms preserved. India checks are separate facts, not assumptions based
                on one another.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-px overflow-hidden border border-border bg-border lg:grid-cols-2">
              <div className="bg-surface p-6">
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  Pricing records
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  <li>Monthly versus annual billing, and whether an annual commitment applies.</li>
                  <li>Per-user, flat and usage-based billing, including minimum seats where stated.</li>
                  <li>Quote-based plans, where the price is withheld instead of estimated.</li>
                  <li>Original currency preservation; no silent conversion.</li>
                  <li>Tax treatment shown separately from the listed price.</li>
                </ul>
              </div>

              <div className="bg-surface p-6">
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  India checks
                </h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  <li>INR billing and GST invoicing as separate facts.</li>
                  <li>Support region, contracting entity and data residency only where evidence exists.</li>
                  <li>Local availability and direct legal entity status when documented.</li>
                  <li>Unknown remains visible rather than being inferred from a related fact.</li>
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-px overflow-hidden border border-border bg-border lg:grid-cols-2">
              {PRICING_EXAMPLES.map(({ label, title, detail }) => (
                <div key={title} className="bg-surface p-6">
                  <Badge
                    variant="outline"
                    className="mb-3 rounded-sm border-border bg-muted/20 px-2.5 py-1 text-[11px] font-mono font-medium text-muted-foreground"
                  >
                    {label}
                  </Badge>
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-px overflow-hidden border border-border bg-border lg:grid-cols-2">
              {INDIA_EXAMPLES.map(({ label, title, detail }) => (
              <div key={title} className="bg-surface p-6">
                <Badge
                  variant="outline"
                  className="mb-3 rounded-sm border-border bg-muted/20 px-2.5 py-1 text-[11px] font-mono font-medium text-muted-foreground"
                >
                  {label}
                </Badge>
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>
              </div>
            ))}
            </div>
          </section>

          <section aria-labelledby="limitations-heading" className="space-y-6">
            <div className="max-w-3xl space-y-2">
              <h2
                id="limitations-heading"
                className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Limitations
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                These limits apply to every published profile and to the examples on this page.
              </p>
            </div>

            <ul className="grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
              {LIMITATIONS.map((item) => (
                <li key={item} className="flex gap-3 bg-surface p-5 text-sm leading-relaxed text-muted-foreground">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="corrections-updates-heading"
            className="grid grid-cols-1 gap-px overflow-hidden border border-border bg-border lg:grid-cols-2"
          >
            <div className="bg-surface p-6 sm:p-8">
              <div className="flex items-center gap-2">
                <RotateCcw className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <h2
                  id="corrections-updates-heading"
                  className="text-2xl font-bold tracking-tight text-foreground"
                >
                  Corrections and updates
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Vendors and users can report errors, submit official India billing evidence,
                or request a removal through our correction process. We review reports and
                update the record or explain why it is not changed. Displayed verification
                dates reflect the actual recorded review date; we do not bulk-refresh
                timestamps.
              </p>
              <Button asChild variant="outline" size="sm" className="mt-4">
                <Link href="/corrections">
                  <span>View the correction &amp; removal process</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <div className="bg-muted/15 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-2xl font-bold tracking-tight text-foreground">
                  Original research
                </h2>
                <Badge
                  variant="outline"
                  className="rounded-sm border-slate-300 bg-slate-100 text-[11px] font-mono font-medium text-slate-700"
                >
                  Planned · Not yet published
                </Badge>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Empirical benchmarks and surveys are future work. No survey numbers,
                sample sizes or market statistics are published today.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {ORIGINAL_RESEARCH.map((item) => (
                  <li key={item} className="flex gap-2">
                    <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-start gap-2 border border-border bg-surface p-4">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  <strong className="font-semibold text-foreground">
                    Current directory:
                  </strong>{' '}
                  {metadata.total_products} products, {metadata.total_pricing_plans} pricing
                  plans, {metadata.total_integrations} integrations and{' '}
                  {metadata.total_india_suitability} India evaluations published from documented
                  sources. These are directory counts, not research findings.
                </p>
              </div>
            </div>
          </section>
        </article>
      </PageContainer>
    </div>
  );
}