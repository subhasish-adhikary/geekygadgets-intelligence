import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageContainer } from '@/components/layout/page-container';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  buildCatalogueUpdateSummary,
  buildCategorySummaries,
  buildComparisonSpecimen,
  buildFeaturedCatalogueExamples,
  buildIndiaProcurementSummary,
  getHomepageVerificationSummary,
  getHomepageWorkflowSummary,
} from '@/components/home/homepage-data';

function IndiaStatusText({ status }: { status: 'confirmed' | 'not_supported' | 'unknown' }) {
  if (status === 'confirmed') {
    return (
      <span className="inline-flex items-center rounded border border-emerald-700/35 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-900 whitespace-nowrap">
        Confirmed
      </span>
    );
  }
  if (status === 'not_supported') {
    return (
      <span className="inline-flex items-center rounded border border-amber-700/35 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900 whitespace-nowrap">
        Not supported
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded border border-slate-300 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 whitespace-nowrap">
      Unknown
    </span>
  );
}

export default function HomePage() {
  const catalogueUpdate = buildCatalogueUpdateSummary();
  const categories = buildCategorySummaries();
  const indiaSummary = buildIndiaProcurementSummary();
  const examples = buildFeaturedCatalogueExamples(6);
  const comparison = buildComparisonSpecimen();
  const workflow = getHomepageWorkflowSummary();
  const verification = getHomepageVerificationSummary();

  const hasPublished = indiaSummary.totalProducts > 0;

  return (
    <div className="bg-background">
      {/* 1. Hero — Single Primary CTA */}
      <section className="border-b border-border bg-background py-10 sm:py-14 lg:py-16">
        <PageContainer>
          <div className="max-w-3xl space-y-5 sm:space-y-6">
            <p className="text-xs font-mono font-medium uppercase tracking-wider text-primary">
              For Indian B2B SaaS founders, growth teams, RevOps &amp; agencies
            </p>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.08]">
              SaaS tools for Indian startups, evaluated on facts.
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Discover and evaluate software to run your startup. Check published pricing in its
              original currency, separate INR billing from GST invoice availability, and inspect
              linked sources before you buy.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
              <Button asChild size="lg" className="min-h-11 px-6 text-sm font-semibold">
                <Link href="#jobs">
                  Find tools by job
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Link
                href="/compare"
                className="inline-flex min-h-11 items-center text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm px-1"
              >
                Compare two tools
              </Link>
            </div>

            <p className="text-xs font-medium text-muted-foreground pt-1">
              No sign-up &middot; No paid rankings &middot; Unknowns shown as unknown
            </p>
          </div>
        </PageContainer>
      </section>

      {/* 1b. Latest Catalogue Update Counter — Editorial Hairline Band */}
      <section
        aria-labelledby="latest-catalogue-update-heading"
        className="border-b border-border bg-surface py-8 sm:py-10"
      >
        <PageContainer>
          <div className="border-l-2 border-primary pl-5 sm:pl-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2
                id="latest-catalogue-update-heading"
                className="text-xs font-mono font-semibold uppercase tracking-wider text-primary"
              >
                Latest catalogue update
              </h2>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="text-4xl sm:text-5xl font-bold tracking-tight tabular-nums text-foreground leading-none">
                  {catalogueUpdate.latestBatchAddedCount}
                </span>
                <span className="text-base sm:text-lg font-medium text-foreground">
                  {catalogueUpdate.headlineLabel}
                </span>
              </div>
              {catalogueUpdate.summary && (
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-xl">
                  {catalogueUpdate.summary}
                </p>
              )}
            </div>

            <dl className="flex flex-col sm:items-end gap-1.5 border-t border-border pt-4 sm:border-t-0 sm:pt-0 sm:pl-6 shrink-0 text-sm">
              <div className="flex flex-wrap sm:flex-col sm:items-end gap-x-2">
                <dt className="text-xs font-mono uppercase tracking-wide text-muted-foreground">
                  Total published tools
                </dt>
                <dd className="text-lg font-semibold tabular-nums text-foreground">
                  {catalogueUpdate.totalPublishedTools} total published{' '}
                  {catalogueUpdate.totalPublishedTools === 1 ? 'tool' : 'tools'}
                </dd>
              </div>
              {catalogueUpdate.updatedAt && (
                <div className="flex flex-wrap sm:flex-col sm:items-end gap-x-2 text-xs text-muted-foreground">
                  <dt className="sr-only">Catalogue updated date</dt>
                  <dd className="font-mono text-foreground/80">
                    Catalogue updated: {catalogueUpdate.updatedAt}
                  </dd>
                  {catalogueUpdate.reportingPeriod && (
                    <dd className="text-muted-foreground">{catalogueUpdate.reportingPeriod}</dd>
                  )}
                </div>
              )}
            </dl>
          </div>
        </PageContainer>
      </section>

      {/* 2. Six Software Categories — Ruled Directory List */}
      <section id="jobs" className="scroll-mt-20 border-b border-border py-11 sm:py-14">
        <PageContainer>
          <div className="max-w-2xl space-y-2 mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              What do you need to get done?
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Start with the job your team needs to run. Each category opens the filtered directory
              with live published profiles.
            </p>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-border bg-surface">
            {categories.map((item) => (
              <li key={item.category} className="border-r border-b border-border">
                <Link
                  href={item.href}
                  className="group flex h-full min-h-[132px] flex-col justify-between gap-4 p-6 transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                >
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {item.jobTitle}
                      </h3>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs font-mono uppercase tracking-wide text-muted-foreground">
                      {item.category}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.productNames.length > 0
                        ? item.productNames.join(', ')
                        : 'No published tools in this category yet.'}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-primary">{item.countLabel}</span>
                </Link>
              </li>
            ))}
          </ul>
        </PageContainer>
      </section>

      {/* 3. Real Catalogue Examples — Pricing & Separate INR/GST Facts */}
      <section id="india" className="scroll-mt-20 border-b border-border py-14 sm:py-16">
        <PageContainer>
          <div className="max-w-2xl space-y-2 mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Buying from India? Check real pricing and billing facts
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              INR billing and GST invoicing are tracked as separate catalogue-wide attributes—having
              one does not guarantee the other. Unconfirmed values stay labelled unknown until
              public vendor documentation confirms them.
            </p>
          </div>

          {!hasPublished ? (
            <div className="border border-border bg-surface p-6 text-sm text-muted-foreground">
              No live vendor profiles are currently published. Check the{' '}
              <Link href="/software" className="font-medium text-primary underline underline-offset-4">
                software directory
              </Link>{' '}
              for updates.
            </div>
          ) : (
            <>
              {/* Live Procurement Summary Strip (hairline rules, no box clutter) */}
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-border py-6 mb-8">
                <div className="space-y-1">
                  <dt className="text-xs font-mono uppercase tracking-wide text-muted-foreground">
                    Confirmed INR billing
                  </dt>
                  <dd className="space-y-1">
                    <span className="block text-2xl sm:text-3xl font-bold tabular-nums text-foreground">
                      {indiaSummary.inrConfirmed.length} of {indiaSummary.totalProducts}
                    </span>
                    <span className="block text-xs text-muted-foreground leading-relaxed">
                      {indiaSummary.inrConfirmed.length > 0
                        ? indiaSummary.inrConfirmed.map((p) => p.name).join(', ')
                        : 'None confirmed yet'}
                    </span>
                  </dd>
                </div>

                <div className="space-y-1 sm:border-l sm:border-border sm:pl-6">
                  <dt className="text-xs font-mono uppercase tracking-wide text-muted-foreground">
                    Confirmed GST invoices
                  </dt>
                  <dd className="space-y-1">
                    <span className="block text-2xl sm:text-3xl font-bold tabular-nums text-foreground">
                      {indiaSummary.gstConfirmed.length} of {indiaSummary.totalProducts}
                    </span>
                    <span className="block text-xs text-muted-foreground leading-relaxed">
                      {indiaSummary.gstConfirmed.length > 0
                        ? indiaSummary.gstConfirmed.map((p) => p.name).join(', ')
                        : 'None confirmed yet'}
                    </span>
                  </dd>
                </div>

                <div className="space-y-1 sm:border-l sm:border-border sm:pl-6">
                  <dt className="text-xs font-mono uppercase tracking-wide text-muted-foreground">
                    Unconfirmed records
                  </dt>
                  <dd className="space-y-1">
                    <span className="block text-2xl sm:text-3xl font-bold tabular-nums text-foreground">
                      {indiaSummary.inrUnconfirmedCount} INR / {indiaSummary.gstUnconfirmedCount} GST
                    </span>
                    <span className="block text-xs text-muted-foreground leading-relaxed">
                      Shown as unknown until public vendor documentation confirms them.
                    </span>
                  </dd>
                </div>
              </dl>

              {/* Desktop Real Product Table */}
              <div className="hidden md:block border border-border bg-surface overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/50 text-left text-xs font-mono uppercase tracking-wide text-foreground/80">
                      <th scope="col" className="py-3.5 px-5 font-semibold">
                        Product
                      </th>
                      <th scope="col" className="border-l border-border/70 py-3.5 px-5 font-semibold">
                        Listed paid entry plan
                      </th>
                      <th scope="col" className="border-l border-border/70 py-3.5 px-5 font-semibold">
                        INR billing
                      </th>
                      <th scope="col" className="border-l border-border/70 py-3.5 px-5 font-semibold">
                        GST invoices
                      </th>
                      <th scope="col" className="border-l border-border/70 py-3.5 px-5 font-semibold">
                        Last checked
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {examples.map((row, idx) => (
                      <tr key={row.slug} className={idx % 2 === 1 ? 'bg-muted/20 hover:bg-muted/35' : 'hover:bg-muted/25'}>
                        <td className="py-4 px-5 align-top">
                          <Link
                            href={`/software/${row.slug}`}
                            className="inline-flex min-h-6 items-center text-[15px] font-semibold text-foreground hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                          >
                            {row.name}
                          </Link>
                          <div className="text-[13px] text-muted-foreground mt-0.5">
                            {row.category}
                          </div>
                        </td>
                        <td className="border-l border-border/70 py-4 px-5 align-top">
                          <div className="font-mono text-[15px] font-semibold tabular-nums text-foreground">
                            {row.pricingDisplay}
                          </div>
                          <div className="text-[13px] text-muted-foreground mt-1">
                            {row.pricingMeta}
                          </div>
                          {row.pricingCurrency === 'USD' && row.inrBilling.status === 'confirmed' && (
                            <div className="text-xs text-muted-foreground mt-1">
                              Listed in USD; separate INR billing confirmed by vendor.
                            </div>
                          )}
                        </td>
                        <td className="border-l border-border/70 py-4 px-5 align-top">
                          <IndiaStatusText status={row.inrBilling.status} />
                        </td>
                        <td className="border-l border-border/70 py-4 px-5 align-top">
                          <IndiaStatusText status={row.gstInvoices.status} />
                        </td>
                        <td className="border-l border-border/70 py-4 px-5 align-top font-mono text-[13px] text-foreground/80 whitespace-nowrap">
                          {row.lastVerifiedDate ?? 'Unknown'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Stacked Records (compact ruled rows, zero overflow at 390px) */}
              <ul className="md:hidden divide-y divide-border border border-border bg-surface">
                {examples.map((row) => (
                  <li key={row.slug} className="px-4 py-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link
                          href={`/software/${row.slug}`}
                          className="inline-flex min-h-6 items-center text-base font-semibold text-foreground hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                        >
                          {row.name}
                        </Link>
                        <p className="text-[13px] text-muted-foreground">{row.category}</p>
                      </div>
                      <span className="font-mono text-xs text-foreground/80 shrink-0 pt-1">
                        {row.lastVerifiedDate ?? 'Unknown'}
                      </span>
                    </div>

                    <div className="space-y-0.5">
                      <p className="text-[15px] font-mono font-semibold tabular-nums text-foreground">
                        {row.pricingDisplay}
                      </p>
                      <p className="text-[13px] text-muted-foreground">{row.pricingMeta}</p>
                      {row.pricingCurrency === 'USD' && row.inrBilling.status === 'confirmed' && (
                        <p className="text-xs text-muted-foreground">
                          Listed in USD; separate INR billing confirmed by vendor.
                        </p>
                      )}
                    </div>

                    <dl className="grid grid-cols-2 gap-3 pt-1 text-[13px]">
                      <div className="space-y-1">
                        <dt className="text-muted-foreground">INR billing</dt>
                        <dd>
                          <IndiaStatusText status={row.inrBilling.status} />
                        </dd>
                      </div>
                      <div className="space-y-1 border-l border-border/70 pl-3">
                        <dt className="text-muted-foreground">GST invoices</dt>
                        <dd>
                          <IndiaStatusText status={row.gstInvoices.status} />
                        </dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
                <span>
                  Prices reflect original listed currency, billing basis, and interval without
                  assumed FX conversion.
                </span>
                <Link
                  href="/software"
                  className="inline-flex min-h-8 items-center gap-1 font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  Browse all {indiaSummary.totalProducts} published profiles
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </>
          )}
        </PageContainer>
      </section>

      {/* 4. Stack Builder Introduction — Editorial Split Band */}
      <section className="border-b border-border bg-surface py-14 sm:py-16">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Stack Builder
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Check fit, overlap, and budget before you subscribe
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Enter your team size, stage, existing tools, and monthly budget ceiling. The
                deterministic audit checks hard constraints, currency mix, and documented
                integrations—without AI guesswork or accounts.
              </p>
              <div className="pt-1">
                <Link
                  href="/stack-builder"
                  className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  Open Stack Builder
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <ol className="lg:col-span-6 divide-y divide-border border-t border-b border-border">
              <li className="py-4 flex gap-4">
                <span className="font-mono text-xs text-muted-foreground pt-0.5 shrink-0">01</span>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-foreground">
                    Set context and hard limits
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Capture company stage, geography, budget cap, and mandatory capabilities.
                  </p>
                </div>
              </li>
              <li className="py-4 flex gap-4">
                <span className="font-mono text-xs text-muted-foreground pt-0.5 shrink-0">02</span>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-foreground">
                    Flag overlaps and missing evidence
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Highlights duplicate tools, unverified requirements, and pricing that needs
                    manual vendor confirmation.
                  </p>
                </div>
              </li>
              <li className="py-4 flex gap-4">
                <span className="font-mono text-xs text-muted-foreground pt-0.5 shrink-0">03</span>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-foreground">
                    Review an explainable action list
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Produces repeatable keep, replace, or investigate steps with cost assumptions
                    and print-ready export.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </PageContainer>
      </section>

      {/* 5. Comparison Introduction — Inline Live Specimen */}
      <section className="border-b border-border py-14 sm:py-16">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Side-by-Side Comparison
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Compare two to four tools on the same criteria
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Line up shortlisted products across listed pricing, API and trial access,
                documented integrations (keeping verified, vendor-claimed, and unverified labels
                separate), and India billing status.
              </p>
              <div className="pt-1">
                <Link
                  href="/compare"
                  className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  Compare tools
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              {comparison ? (
                <div className="border border-border bg-surface">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/40 px-4 py-2.5 text-xs">
                    <span className="font-mono uppercase tracking-wide text-muted-foreground">
                      Live example from catalogue
                    </span>
                    <Link
                      href={comparison.href}
                      className="inline-flex min-h-6 items-center gap-1 font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                    >
                      Open full comparison
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                  <div
                    role="region"
                    aria-label={`Live comparison example: ${comparison.left.name} vs ${comparison.right.name}`}
                    tabIndex={0}
                    className="overflow-x-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                  >
                    <table className="w-full min-w-[440px] border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-border bg-muted/30 text-left">
                          <th
                            scope="col"
                            className="py-3.5 px-4 sm:px-5 text-xs font-mono uppercase tracking-wide text-foreground/80 font-semibold"
                          >
                            Attribute
                          </th>
                          <th
                            scope="col"
                            className="border-l border-border/70 py-3.5 px-4 sm:px-5 text-[15px] font-semibold text-foreground"
                          >
                            {comparison.left.name}
                          </th>
                          <th
                            scope="col"
                            className="border-l border-border/70 py-3.5 px-4 sm:px-5 text-[15px] font-semibold text-foreground"
                          >
                            {comparison.right.name}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border text-sm">
                        <tr>
                          <th scope="row" className="py-3.5 px-4 sm:px-5 text-left font-medium text-foreground/80">
                            Entry paid plan
                          </th>
                          <td className="border-l border-border/70 py-3.5 px-4 sm:px-5 font-mono text-[13px] font-medium text-foreground">
                            {comparison.left.pricingDisplay}
                          </td>
                          <td className="border-l border-border/70 py-3.5 px-4 sm:px-5 font-mono text-[13px] font-medium text-foreground">
                            {comparison.right.pricingDisplay}
                          </td>
                        </tr>
                        <tr className="bg-muted/20">
                          <th scope="row" className="py-3.5 px-4 sm:px-5 text-left font-medium text-foreground/80">
                            INR billing
                          </th>
                          <td className="border-l border-border/70 py-3.5 px-4 sm:px-5">
                            <IndiaStatusText status={comparison.left.inrBilling.status} />
                          </td>
                          <td className="border-l border-border/70 py-3.5 px-4 sm:px-5">
                            <IndiaStatusText status={comparison.right.inrBilling.status} />
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" className="py-3.5 px-4 sm:px-5 text-left font-medium text-foreground/80">
                            GST invoices
                          </th>
                          <td className="border-l border-border/70 py-3.5 px-4 sm:px-5">
                            <IndiaStatusText status={comparison.left.gstInvoices.status} />
                          </td>
                          <td className="border-l border-border/70 py-3.5 px-4 sm:px-5">
                            <IndiaStatusText status={comparison.right.gstInvoices.status} />
                          </td>
                        </tr>
                        <tr className="bg-muted/20">
                          <th scope="row" className="py-3.5 px-4 sm:px-5 text-left font-medium text-foreground/80">
                            API access
                          </th>
                          <td className="border-l border-border/70 py-3.5 px-4 sm:px-5 text-foreground">
                            {comparison.left.apiStatus}
                          </td>
                          <td className="border-l border-border/70 py-3.5 px-4 sm:px-5 text-foreground">
                            {comparison.right.apiStatus}
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" className="py-3.5 px-4 sm:px-5 text-left font-medium text-foreground/80">
                            Documented integrations
                          </th>
                          <td className="border-l border-border/70 py-3.5 px-4 sm:px-5 font-mono tabular-nums font-medium text-foreground">
                            {comparison.left.integrationCount}
                          </td>
                          <td className="border-l border-border/70 py-3.5 px-4 sm:px-5 font-mono tabular-nums font-medium text-foreground">
                            {comparison.right.integrationCount}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="border border-border bg-surface p-6 text-sm text-muted-foreground">
                  Publish at least two catalogue profiles to preview a live side-by-side comparison.
                </div>
              )}
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 6. Workflow Blueprints */}
      <section className="border-b border-border bg-surface py-14 sm:py-16">
        <PageContainer>
          <div className="max-w-2xl space-y-2 mb-8">
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              Workflow Blueprints
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              See how the pieces connect before you wire production tools
            </h2>
          </div>

          {workflow ? (
            <div className="border border-border bg-background p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge variant="outline" className="text-[11px] font-mono">
                      Reference blueprint · Synthetic example
                    </Badge>
                    <span className="text-[13px] text-muted-foreground">
                      Complexity: {workflow.indicativeComplexity}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    <Link
                      href={`/workflows/${workflow.slug}`}
                      className="inline-flex min-h-6 items-center hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                    >
                      {workflow.title}
                    </Link>
                  </h3>
                  <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                    {workflow.summary}
                  </p>
                </div>
                <Link
                  href={`/workflows/${workflow.slug}`}
                  className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-primary hover:underline shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                >
                  Read blueprint
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-5 gap-y-4 border-t border-border pt-6">
                {workflow.stages.map((stage) => (
                  <li key={stage.stageNumber} className="space-y-1">
                    <span className="block font-mono text-xs text-muted-foreground">
                      Step 0{stage.stageNumber}
                    </span>
                    <span className="block text-sm font-medium text-foreground leading-snug">
                      {stage.shortLabel}
                    </span>
                  </li>
                ))}
              </ol>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                <span>
                  Illustrative architecture only—does not claim verified vendor-specific connectors.
                  {workflow.plannedSlotCount > 0 &&
                    ` ${workflow.plannedSlotCount} additional workflow blueprints remain planned.`}
                </span>
                {workflow.plannedSlotCount > 0 && (
                  <Link
                    href="/workflows"
                    className="inline-flex min-h-6 items-center gap-1 font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    Browse workflows index
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Explore upcoming implementation blueprints on the{' '}
              <Link href="/workflows" className="font-medium text-primary hover:underline">
                workflows page
              </Link>
              .
            </p>
          )}
        </PageContainer>
      </section>

      {/* 7. Evidence, Verification & Corrections Methodology */}
      <section id="how" className="scroll-mt-20 py-14 sm:py-16">
        <PageContainer>
          <div className="max-w-2xl space-y-2 mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              How we check every fact
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Every published profile separates sourced public facts from vendor claims and
              unverified gaps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border-t border-border pt-5 space-y-2">
              <h3 className="text-lg font-semibold text-foreground">Sources and dates</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Product pages link back to the public documentation we checked and display each
                profile&apos;s own verification date
                {verification.oldestVerifiedDate && verification.newestVerifiedDate
                  ? ` (currently ${verification.oldestVerifiedDate} to ${verification.newestVerifiedDate} across ${verification.totalProducts} published profiles).`
                  : '.'}
              </p>
            </div>

            <div className="border-t border-border pt-5 space-y-2">
              <h3 className="text-lg font-semibold text-foreground">No pay-to-rank</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Vendors cannot buy higher placement, remove documented caveats, or turn an unknown
                INR billing or GST invoice attribute into a confirmed label.
              </p>
            </div>

            <div className="border-t border-border pt-5 space-y-2">
              <h3 className="text-lg font-semibold text-foreground">Corrections and removals</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Anyone can flag an outdated price, submit official India billing proof, or request a
                correction with no accounts or tracking forms.
              </p>
              <Link
                href="/corrections"
                className="inline-flex min-h-8 items-center gap-1 pt-1 text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              >
                Corrections &amp; removal process
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* 8. Final Repeated Primary CTA */}
      <section className="bg-foreground text-background py-14 sm:py-16">
        <PageContainer>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Start with the job, then verify the tool
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Browse published profiles by category, check pricing and billing facts, and build a
                grounded shortlist.
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="min-h-11 px-6 bg-white text-foreground hover:bg-slate-100 font-semibold shrink-0 self-start sm:self-center"
            >
              <Link href="#jobs">
                Find tools by job
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
