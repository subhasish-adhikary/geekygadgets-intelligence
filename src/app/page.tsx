import Link from 'next/link';
import { PageContainer } from '@/components/layout/page-container';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { VendorContactPathway } from '@/components/governance/vendor-contact-pathway';
import { getPublishedProducts } from '@/lib/data/catalogue';
import { getPrototypeDemoProducts } from '@/lib/prototype/demo-catalogue';
import { CANONICAL_GTM_CATEGORIES, type GtmCategory } from '@/types/catalogue';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  GitCompare,
  Layers,
  Link2,
  ShieldAlert,
  ShieldCheck,
  Workflow,
} from 'lucide-react';

const CATEGORY_LENS: Record<GtmCategory, { focus: string; sampleQuestion: string }> = {
  'CRM and Revenue Operations': {
    focus: 'Pipeline governance & domestic contracting',
    sampleQuestion: 'Are INR billing, GST invoices, and Indian contracting entities supported?',
  },
  'Prospecting and Enrichment': {
    focus: 'Contact coverage & credit opacity',
    sampleQuestion: 'How reliable is domestic Indian company coverage vs. credit overages?',
  },
  'Sales Engagement and Outbound': {
    focus: 'Sender rotation & per-seat commitments',
    sampleQuestion: 'What do mailbox limits, warmup add-ons, and API access cost monthly?',
  },
  'Marketing Automation and ABM': {
    focus: 'Event triggers & cross-border residency',
    sampleQuestion: 'Are regional hosting options and tier contact overages disclosed clearly?',
  },
  'Workflow Automation': {
    focus: 'Task pricing & failure recovery',
    sampleQuestion: 'Are task/operation volumes, webhooks, and native vs. API connectors clear?',
  },
  'Analytics and Attribution': {
    focus: 'MTU/event pricing & self-hosting options',
    sampleQuestion: 'Can growth teams bound monthly event spend without opaque enterprise quotes?',
  },
};

export default function HomePage() {
  const publishedProducts = getPublishedProducts();
  const isDemoMode = publishedProducts.length === 0;
  const demoCount = isDemoMode ? getPrototypeDemoProducts().length : 0;

  return (
    <div className="py-10 md:py-14 space-y-14">
      {/* Split Editorial Hero */}
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-medium tracking-wider uppercase text-primary">
                India-First B2B GTM Software Intelligence
              </span>
              <Badge variant="prototype" className="text-[10px]">
                PROTOTYPE
              </Badge>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-foreground leading-[1.12]">
              Discover, evaluate, and architect GTM stacks with verifiable facts.
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
              GeekyGadgets Intelligence helps India-based B2B SaaS companies, growth teams, and
              agencies inspect software pricing in real currency terms, verify GST invoicing and
              INR billing, trace integration mechanics, and design practical connected workflows.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild size="default">
                <Link href="/software">
                  Explore Software Directory
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="default">
                <Link href="/stack-builder">Open Stack Builder</Link>
              </Button>
              <Button asChild variant="ghost" size="default" className="text-primary">
                <Link href="/compare">Compare Tools</Link>
              </Button>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>Zero pay-for-placement rankings</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>Withheld facts shown as unknown, never guessed</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>Zero PII &amp; zero tracking cookies</span>
              </span>
            </div>
          </div>

          {/* Live Platform & Governance Posture Card */}
          <div className="lg:col-span-5">
            <Card className="border-border bg-surface shadow-sm">
              <CardHeader className="pb-4 space-y-2 border-b border-border/70">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground">
                    Platform Governance State
                  </span>
                  <Badge variant="outline" className="text-[10px] font-mono">
                    {isDemoMode ? 'SYNTHETIC SANDBOX' : 'LIVE CATALOGUE'}
                  </Badge>
                </div>
                <h2 className="font-semibold leading-none tracking-tight text-base font-bold text-foreground">
                  Publication Controls &amp; Verification Standard
                </h2>
              </CardHeader>
              <CardContent className="pt-4 space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-md border border-border bg-background/60 p-3 space-y-1">
                    <span className="text-[11px] uppercase tracking-wider text-muted-foreground block">
                      Published Live Products
                    </span>
                    <span className="text-lg font-bold font-mono tabular-nums text-foreground">
                      {publishedProducts.length}
                    </span>
                    <span className="text-[11px] text-muted-foreground block">
                      Source-backed factual reporting
                    </span>
                  </div>
                  <div className="rounded-md border border-border bg-background/60 p-3 space-y-1">
                    <span className="text-[11px] uppercase tracking-wider text-muted-foreground block">
                      Synthetic Demo Profiles
                    </span>
                    <span className="text-lg font-bold font-mono tabular-nums text-foreground">
                      {isDemoMode ? demoCount : 0}
                    </span>
                    <span className="text-[11px] text-muted-foreground block">
                      Isolated UI test fixtures
                    </span>
                  </div>
                </div>

                {isDemoMode && (
                  <div className="rounded-md border border-amber-500/40 bg-amber-50/60 p-3 flex items-start gap-2.5">
                    <ShieldAlert className="h-4 w-4 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-muted-foreground leading-relaxed">
                      <strong className="text-foreground">Zero real vendor records published yet:</strong>{' '}
                      Explore the end-to-end UX using 6 clearly labelled synthetic demo products while
                      commercial republication clearances remain paused.
                    </p>
                  </div>
                )}

                <div className="pt-1 flex flex-wrap items-center justify-between gap-2 border-t border-border/60">
                  <span className="text-muted-foreground">Vendor or data steward?</span>
                  <Link
                    href="/corrections"
                    className="font-medium text-primary hover:underline inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    <span>Claim, correct, or remove</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </PageContainer>

      {/* Four Connected Decision Pillars */}
      <PageContainer>
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-border pb-4">
            <div className="space-y-1">
              <span className="text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground">
                Discover &middot; Evaluate &middot; Build &middot; Implement
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Four Connected Decision Modules
              </h2>
            </div>
            <p className="text-xs text-muted-foreground max-w-md">
              Built on one shared catalogue schema so missing pricing, API caveats, and India procurement attributes flow transparently everywhere.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <Card className="flex flex-col justify-between border-border bg-surface hover:border-primary/40 transition-colors">
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-md bg-accent text-accent-foreground">
                    <Database className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">01</span>
                </div>
                <CardTitle className="text-base font-semibold text-foreground">
                  Software Directory
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground leading-relaxed">
                  Filter by GTM category, starting price, INR billing, GST invoice status, and API access — with synthetic demo fixtures clearly marked.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <Link
                  href="/software"
                  className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  Browse directory <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>

            <Card className="flex flex-col justify-between border-border bg-surface hover:border-primary/40 transition-colors">
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-md bg-accent text-accent-foreground">
                    <GitCompare className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">02</span>
                </div>
                <CardTitle className="text-base font-semibold text-foreground">
                  Side-by-Side Compare
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground leading-relaxed">
                  Line up 2 to 4 tools across listed currency, contract minimums, documented integrations, and explicit missing-field gaps.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <Link
                  href="/compare"
                  className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  Compare options <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>

            <Card className="flex flex-col justify-between border-border bg-surface hover:border-primary/40 transition-colors">
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-md bg-accent text-accent-foreground">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">03</span>
                </div>
                <CardTitle className="text-base font-semibold text-foreground">
                  GTM Stack Builder
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground leading-relaxed">
                  Run deterministic budget, FX conversion, overlap, and compatibility checks grounded in company stage and hard requirements.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <Link
                  href="/stack-builder"
                  className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  Run stack audit <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>

            <Card className="flex flex-col justify-between border-border bg-surface hover:border-primary/40 transition-colors">
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-md bg-accent text-accent-foreground">
                    <Workflow className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">04</span>
                </div>
                <CardTitle className="text-base font-semibold text-foreground">
                  Workflow Blueprints
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground leading-relaxed">
                  Inspect zero-PII data flows, trigger assumptions, recovery paths, and rollout checklists before wiring production tools.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <Link
                  href="/workflows"
                  className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  View blueprints <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </PageContainer>

      {/* Canonical Six GTM Categories */}
      <PageContainer>
        <div className="space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground">
              Canonical Taxonomy
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Six GTM Categories Covered
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CANONICAL_GTM_CATEGORIES.map((category) => {
              const info = CATEGORY_LENS[category];
              return (
                <Link
                  key={category}
                  href={`/software?category=${encodeURIComponent(category)}`}
                  className="group rounded-lg border border-border bg-surface p-4 flex flex-col justify-between gap-3 hover:border-primary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                        {category}
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary shrink-0 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-[11px] font-mono uppercase tracking-wide text-muted-foreground">
                      {info.focus}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {info.sampleQuestion}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </PageContainer>

      {/* India-First Evaluation Methodology */}
      <PageContainer>
        <Card className="border-border bg-surface">
          <CardHeader className="space-y-2 border-b border-border/70">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono font-medium uppercase tracking-wider text-primary">
                India-First Evaluation Lens
              </span>
              <Badge variant="outline" className="text-[11px] font-normal">
                Evidence-Only · No Estimated Attributes
              </Badge>
            </div>
            <CardTitle className="text-xl font-bold text-foreground">
              What Global Software Directories Miss for Indian Buyers
            </CardTitle>
            <CardDescription className="text-sm text-muted-foreground leading-relaxed">
              Every profile template tracks these six operational realities separately from vendor
              marketing narratives. When an attribute lacks public source documentation, it stays
              labelled unknown or not documented.
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="rounded-md border border-border bg-background/50 p-4 space-y-1.5">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <FileSpreadsheet className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>INR Billing &amp; FX Exposure</span>
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Distinguishes domestic INR billing from USD or EUR card charges that trigger bank
                  forex markups and monthly cost drift.
                </p>
              </div>

              <div className="rounded-md border border-border bg-background/50 p-4 space-y-1.5">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>GST Invoicing &amp; Contracting Entity</span>
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Records Indian contracting subsidiaries and whether compliant GST invoices are
                  documented for input tax credit.
                </p>
              </div>

              <div className="rounded-md border border-border bg-background/50 p-4 space-y-1.5">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Pricing Structure &amp; Seat Floors</span>
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Surfaces annual commitments, seat minimums, and quote-only tiers verbatim without
                  converting or flattening pricing rules.
                </p>
              </div>

              <div className="rounded-md border border-border bg-background/50 p-4 space-y-1.5">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Link2 className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Documented Integration Mechanisms</span>
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Separates native bidirectional sync, public REST/webhook APIs, and third-party
                  iPaaS connectors — flagging unverified links honestly.
                </p>
              </div>

              <div className="rounded-md border border-border bg-background/50 p-4 space-y-1.5">
                <h3 className="text-sm font-semibold text-foreground">
                  IST Support &amp; Local Presence
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Flags documented India/APAC support coverage vs. US or EU timezone support so ops
                  teams understand response delays.
                </p>
              </div>

              <div className="rounded-md border border-border bg-background/50 p-4 space-y-1.5">
                <h3 className="text-sm font-semibold text-foreground">
                  Data Residency &amp; Registry Coverage
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Documents Mumbai/APAC hosting disclosures alongside Indian company enrichment
                  coverage limits where published.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </PageContainer>

      {/* Vendor Claim / Correction / Removal Pathway */}
      <PageContainer>
        <VendorContactPathway variant="inline" />
      </PageContainer>
    </div>
  );
}
