'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  GitCompare,
  HelpCircle,
  SlidersHorizontal,
  Wrench,
  XCircle,
} from 'lucide-react';
import type {
  PublicIndiaSuitability,
  PublicIntegration,
  PublicPricingPlan,
  PublicProduct,
  PublicVendor,
} from '@/types/catalogue';
import { CANONICAL_GTM_CATEGORIES } from '@/types/catalogue';
import type { PrototypeDemoVerificationMeta } from '@/lib/prototype/demo-catalogue';
import { formatStartingPrice } from '@/lib/catalogue/pricing';
import {
  formatIntegrationMechanism,
  formatTriggerModel,
  getPrimaryCurrencyLabels,
} from '@/lib/catalogue/labels';
import { getIndiaSuitabilityIndicators } from '@/lib/catalogue/india-suitability';
import { trackProductEvent } from '@/lib/analytics/events';
import { CatalogueStatusBanner } from '@/components/governance/catalogue-status-banner';
import { VendorContactPathway } from '@/components/governance/vendor-contact-pathway';
import { ProductLogo } from '@/components/catalogue/product-logo';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export interface ProductCompareWorkspaceProps {
  products: PublicProduct[];
  vendors: PublicVendor[];
  pricingPlans: PublicPricingPlan[];
  integrations: PublicIntegration[];
  indiaSuitability: PublicIndiaSuitability[];
  verificationMetaBySlug?: Record<string, PrototypeDemoVerificationMeta>;
  initialSelectedSlugs?: string[];
  isDemoMode?: boolean;
  publishedCheckedAt?: string;
}

const MAX_COMPARE_PRODUCTS = 4;

function resolveInitialSelection(
  products: PublicProduct[],
  requestedSlugs?: string[]
): string[] {
  const validSlugs = new Set(products.map((p) => p.slug));
  const cleaned = (requestedSlugs ?? []).filter((slug, idx, arr) => {
    return validSlugs.has(slug) && arr.indexOf(slug) === idx;
  });

  if (cleaned.length >= 2) {
    return cleaned.slice(0, MAX_COMPARE_PRODUCTS);
  }

  if (cleaned.length === 1 && products.length >= 2) {
    const first = cleaned[0]!;
    const peer = products.find((p) => p.slug !== first);
    return peer ? [first, peer.slug] : [first];
  }

  return products.slice(0, Math.min(2, products.length)).map((p) => p.slug);
}

function formatIntegrationStatusLabel(status?: string): string {
  const normalized = status?.trim().toLowerCase();
  if (normalized === 'verified') return 'Verified';
  if (normalized === 'vendor-claimed') return 'Vendor-claimed';
  if (normalized === 'unverified') return 'Unverified';
  if (!status?.trim() || normalized === 'unknown') return 'Unknown';
  return status.trim();
}

function getIntegrationStatusBadgeClass(statusLabel: string): string {
  if (statusLabel === 'Verified') {
    return 'border-emerald-700/35 bg-emerald-50 text-emerald-900';
  }
  if (statusLabel === 'Vendor-claimed') {
    return 'border-amber-700/35 bg-amber-50 text-amber-900';
  }
  return 'border-slate-300 bg-slate-100 text-slate-700';
}

function getLiveUnknownFields(
  product: PublicProduct,
  plans: PublicPricingPlan[],
  productInts: PublicIntegration[],
  india: PublicIndiaSuitability | null,
  indiaInfo: ReturnType<typeof getIndiaSuitabilityIndicators>
): string[] {
  const unknown: string[] = [];
  if (plans.length === 0) unknown.push('Pricing plans');
  if (!product.target_customer_segments?.length) unknown.push('Target segments');
  if (!product.api_status) unknown.push('API status');
  if (!product.trial_status || product.trial_status === 'Unknown') unknown.push('Trial status');
  if (productInts.length === 0) unknown.push('Integrations');
  if (indiaInfo.inrBilling.status === 'unknown') unknown.push('INR billing');
  if (indiaInfo.gstInvoices.status === 'unknown') unknown.push('GST invoicing');
  if (!india?.legal_contracting_entity?.trim()) unknown.push('Legal contracting entity');
  if (!india?.data_residency_options?.trim()) unknown.push('Data residency');
  return unknown;
}

function IndiaStatusPill({
  status,
  label,
}: {
  status: 'confirmed' | 'not_supported' | 'unknown';
  label: string;
}) {
  if (status === 'confirmed') {
    return (
      <span className="inline-flex items-center gap-1 rounded-sm border border-emerald-700/35 bg-emerald-50 px-2 py-0.5 text-[13px] font-medium text-emerald-900">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  if (status === 'not_supported') {
    return (
      <span className="inline-flex items-center gap-1 rounded-sm border border-amber-700/35 bg-amber-50 px-2 py-0.5 text-[13px] font-medium text-amber-900">
        <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-sm border border-slate-300 bg-slate-100 px-2 py-0.5 text-[13px] font-medium text-slate-700">
      <HelpCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function ProductCompareWorkspace({
  products,
  vendors,
  pricingPlans,
  integrations,
  indiaSuitability,
  verificationMetaBySlug,
  initialSelectedSlugs,
  isDemoMode = false,
  publishedCheckedAt,
}: ProductCompareWorkspaceProps) {
  const catalogMode = isDemoMode ? 'prototype_demo' : 'published';
  const [categoryFilter, setCategoryFilter] = React.useState<string>('all');
  const [showDifferencesOnly, setShowDifferencesOnly] = React.useState(false);
  const [selectedSlugs, setSelectedSlugs] = React.useState<string[]>(() =>
    resolveInitialSelection(products, initialSelectedSlugs)
  );
  const lastCompletedSignatureRef = React.useRef<string>('');

  const vendorBySlug = React.useMemo(
    () => new Map(vendors.map((v) => [v.slug.toLowerCase(), v])),
    [vendors]
  );

  const selectedProducts = React.useMemo(() => {
    const productBySlug = new Map(products.map((p) => [p.slug, p]));
    return selectedSlugs
      .map((slug) => productBySlug.get(slug))
      .filter((p): p is PublicProduct => Boolean(p));
  }, [products, selectedSlugs]);

  const pickerProducts = React.useMemo(() => {
    if (categoryFilter === 'all') return products;
    return products.filter((p) => p.category === categoryFilter);
  }, [products, categoryFilter]);

  React.useEffect(() => {
    if (selectedProducts.length < 2) return;
    const signature = [...selectedProducts.map((p) => p.slug)].sort().join(',');
    if (lastCompletedSignatureRef.current === signature) return;
    lastCompletedSignatureRef.current = signature;
    trackProductEvent('comparison_completed', {
      product_slugs: selectedProducts.map((p) => p.slug),
      product_count: selectedProducts.length,
      catalog_mode: catalogMode,
    });
  }, [selectedProducts, catalogMode]);

  const syncUrlQuery = (nextSlugs: string[]) => {
    if (typeof window === 'undefined' || typeof window.history?.replaceState !== 'function') {
      return;
    }
    const url = new URL(window.location.href);
    if (nextSlugs.length > 0) {
      url.searchParams.set('products', nextSlugs.join(','));
    } else {
      url.searchParams.delete('products');
    }
    window.history.replaceState({}, '', `${url.pathname}${url.search}`);
  };

  const applySelection = (next: string[]) => {
    setSelectedSlugs(next);
    trackProductEvent('compare_selection_changed', {
      selected_slugs: next,
      selection_count: next.length,
      catalog_mode: catalogMode,
    });
    syncUrlQuery(next);
  };

  const handleToggleProduct = (slug: string) => {
    const exists = selectedSlugs.includes(slug);
    let next: string[];
    if (exists) {
      next = selectedSlugs.filter((item) => item !== slug);
    } else if (selectedSlugs.length >= MAX_COMPARE_PRODUCTS) {
      next = [...selectedSlugs.slice(1), slug];
    } else {
      next = [...selectedSlugs, slug];
    }
    applySelection(next);
  };

  const getProductDetails = React.useCallback(
    (product: PublicProduct) => {
      const slugLower = product.slug.toLowerCase();
      const vendor = product.vendor_slug
        ? vendorBySlug.get(product.vendor_slug.toLowerCase()) ?? null
        : null;
      const plans = pricingPlans.filter((p) => p.product_slug.toLowerCase() === slugLower);
      const productInts = integrations.filter((i) => i.product_slug.toLowerCase() === slugLower);
      const india = indiaSuitability.find((i) => i.product_slug.toLowerCase() === slugLower) ?? null;
      const priceInfo = formatStartingPrice(plans, product);
      const indiaInfo = getIndiaSuitabilityIndicators(india);
      const verification = verificationMetaBySlug?.[product.slug] ?? null;
      const unknownFields = verification
        ? verification.missing_fields
        : getLiveUnknownFields(product, plans, productInts, india, indiaInfo);
      const checkedAt =
        verification?.last_checked_at ?? product.last_verified_date ?? publishedCheckedAt;

      return {
        vendor,
        plans,
        productInts,
        india,
        priceInfo,
        indiaInfo,
        verification,
        unknownFields,
        checkedAt,
      };
    },
    [
      vendorBySlug,
      pricingPlans,
      integrations,
      indiaSuitability,
      verificationMetaBySlug,
      publishedCheckedAt,
    ]
  );

  // Determine which comparison rows differ across currently selected products
  const rowDiffs = React.useMemo(() => {
    if (selectedProducts.length < 2) {
      return {
        category: true,
        pricing: true,
        capabilities: true,
        access: true,
        integrations: true,
        india: true,
        verification: true,
      };
    }

    const details = selectedProducts.map((p) => ({ product: p, ...getProductDetails(p) }));
    const allSame = (values: string[]) => new Set(values).size <= 1;

    return {
      category: !allSame(
        details.map(
          (d) => `${d.product.category}|${(d.product.target_customer_segments ?? []).join(',')}`
        )
      ),
      pricing: !allSame(
        details.map((d) => `${d.priceInfo.display}|${d.plans.length}|${d.priceInfo.isQuoteOnly}`)
      ),
      capabilities: !allSame(
        details.map((d) => (d.product.primary_use_cases ?? []).join(','))
      ),
      access: !allSame(
        details.map(
          (d) =>
            `${d.product.api_status ?? ''}|${d.product.trial_status ?? ''}|${Boolean(
              d.product.free_plan_available
            )}`
        )
      ),
      integrations: !allSame(
        details.map((d) =>
          d.productInts
            .map(
              (i) =>
                `${i.target_name}:${i.integration_type ?? ''}:${i.trigger_model ?? ''}:${formatIntegrationStatusLabel(
                  i.verification_status
                )}`
            )
            .join(',')
        )
      ),
      india: !allSame(
        details.map(
          (d) =>
            `${d.indiaInfo.inrBilling.status}|${d.indiaInfo.gstInvoices.status}|${
              d.india?.data_residency_options ?? ''
            }|${d.india?.legal_contracting_entity ?? ''}`
        )
      ),
      verification: !allSame(
        details.map((d) => `${d.checkedAt ?? ''}|${d.unknownFields.join(',')}`)
      ),
    };
  }, [selectedProducts, getProductDetails]);

  const hiddenIdenticalCount = showDifferencesOnly
    ? Object.values(rowDiffs).filter((differs) => !differs).length
    : 0;

  if (products.length === 0) {
    return (
      <div className="space-y-6">
        <div className="rounded-xl border border-dashed border-border bg-surface/50 p-8 text-center space-y-2">
          <AlertCircle className="h-7 w-7 text-muted-foreground mx-auto" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-foreground">
            No software products are available for comparison
          </h2>
          <p className="text-sm text-muted-foreground max-w-lg mx-auto">
            Once cleared products or demonstration fixtures are loaded, side-by-side comparisons will
            appear here.
          </p>
        </div>
        <VendorContactPathway variant="inline" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <CatalogueStatusBanner isDemoMode={isDemoMode} context="comparison" />

      {/* Selection Bar */}
      <section aria-labelledby="compare-picker-heading" className="border border-border bg-surface border-t-2 border-t-primary">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/20 px-5 py-4">
          <h2
            id="compare-picker-heading"
            className="font-bold leading-[1.2] tracking-tight text-2xl flex items-center gap-2 text-foreground"
          >
            <GitCompare className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
            <span>Select 2 to 4 Products to Compare</span>
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-[13px]">
            <span className="font-mono font-medium text-muted-foreground">
              {selectedProducts.length} / {MAX_COMPARE_PRODUCTS} selected
            </span>
            {products.length >= 2 && (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="min-h-8 text-[13px] px-2.5 text-primary hover:bg-accent"
                onClick={() =>
                  applySelection(products.slice(0, Math.min(2, products.length)).map((p) => p.slug))
                }
              >
                Reset default pair
              </Button>
            )}
          </div>
        </div>

        <div className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Filter product picker by category"
            >
              <Button
                type="button"
                size="sm"
                variant={categoryFilter === 'all' ? 'default' : 'outline'}
                className="min-h-8 rounded-sm text-[13px]"
                onClick={() => setCategoryFilter('all')}
              >
                All ({products.length})
              </Button>
              {CANONICAL_GTM_CATEGORIES.map((cat) => {
                const count = products.filter((p) => p.category === cat).length;
                if (count === 0) return null;
                return (
                  <Button
                    key={cat}
                    type="button"
                    size="sm"
                    variant={categoryFilter === cat ? 'default' : 'outline'}
                    className="min-h-8 rounded-sm text-[13px]"
                    onClick={() => setCategoryFilter(cat)}
                  >
                    {cat} ({count})
                  </Button>
                );
              })}
            </div>

            {selectedProducts.length >= 2 && (
              <Button
                type="button"
                size="sm"
                variant={showDifferencesOnly ? 'default' : 'outline'}
                className="min-h-8 rounded-sm text-[13px] gap-1.5"
                aria-pressed={showDifferencesOnly}
                onClick={() => setShowDifferencesOnly((v) => !v)}
              >
                <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Differences &amp; gaps only</span>
              </Button>
            )}
          </div>

          {/* Selected Products Summary Strip */}
          {selectedProducts.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 border-y border-border/70 py-3">
              <span className="text-[13px] font-mono font-semibold uppercase tracking-wider text-muted-foreground mr-1">
                Comparing:
              </span>
              {selectedProducts.map((product) => (
                <button
                  key={`chip-${product.slug}`}
                  type="button"
                  onClick={() => handleToggleProduct(product.slug)}
                  className="inline-flex min-h-8 items-center gap-2 rounded-sm border border-primary/30 bg-accent/40 pl-1.5 pr-2.5 py-1 text-[13px] font-medium text-foreground hover:bg-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ProductLogo slug={product.slug} name={product.name} size="sm" />
                  <span>{product.name}</span>
                  <span className="sr-only"> — remove from comparison</span>
                  <XCircle className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-border bg-surface">
            {pickerProducts.map((product) => {
              const isSelected = selectedSlugs.includes(product.slug);
              return (
                <button
                  key={product.slug}
                  type="button"
                  onClick={() => handleToggleProduct(product.slug)}
                  aria-pressed={isSelected}
                  className={`flex min-h-16 items-center justify-between gap-3 border-r border-b border-border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring ${
                    isSelected
                      ? 'bg-accent/60 text-foreground'
                      : 'bg-surface hover:bg-muted/40 text-foreground'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <ProductLogo slug={product.slug} name={product.name} size="sm" />
                    <div className="space-y-0.5 min-w-0">
                      <div className="text-sm font-semibold truncate">{product.name}</div>
                      <div className="text-[13px] font-mono text-muted-foreground truncate">
                        {product.category}
                      </div>
                    </div>
                  </div>
                  <Badge
                    variant={isSelected ? 'default' : 'outline'}
                    className="shrink-0 rounded-sm text-[13px] font-medium"
                  >
                    {isSelected ? 'Selected' : 'Add'}
                  </Badge>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {selectedProducts.length < 2 ? (
        <div className="border border-dashed border-border bg-surface p-8 text-center text-sm text-muted-foreground">
          Select at least 2 products above to view a side-by-side comparison matrix.
        </div>
      ) : (
        <>
          {showDifferencesOnly && hiddenIdenticalCount > 0 && (
            <div
              role="status"
              className="border border-border bg-muted/40 px-4 py-2.5 text-[13px] text-muted-foreground flex items-center justify-between gap-2 flex-wrap"
            >
              <span>
                Showing dimensions with differences or caveats ({hiddenIdenticalCount} identical
                dimension{hiddenIdenticalCount === 1 ? '' : 's'} hidden).
              </span>
              <button
                type="button"
                onClick={() => setShowDifferencesOnly(false)}
                className="min-h-6 font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              >
                Show all dimensions
              </button>
            </div>
          )}

          {/* Desktop Side-by-Side Table */}
          <div
            tabIndex={0}
            role="region"
            aria-label="Product comparison matrix"
            className="hidden md:block overflow-x-auto border border-border bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <table className="w-full border-collapse text-[14px] sm:text-[15px] leading-[1.55]">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="w-52 p-4 text-left text-[13px] font-mono font-semibold uppercase tracking-wider leading-[1.4] text-muted-foreground align-top sticky left-0 bg-muted/95 z-10 border-r border-border">
                    Evaluation Dimension
                  </th>
                  {selectedProducts.map((product) => {
                    const { vendor, priceInfo } = getProductDetails(product);
                    return (
                      <th
                        key={product.slug}
                        className="p-4 text-left align-top min-w-[240px] border-r border-border/60 last:border-r-0"
                      >
                        <div className="flex items-start gap-3">
                          <ProductLogo slug={product.slug} name={product.name} size="md" />
                          <div className="space-y-1 min-w-0">
                            <Link
                              href={`/software/${product.slug}`}
                              className="inline-flex min-h-6 items-center text-base font-bold text-foreground hover:text-primary hover:underline"
                            >
                              {product.name}
                            </Link>
                            <div className="text-[13px] font-normal text-muted-foreground">
                              {vendor ? vendor.name : 'Vendor unlisted'}
                            </div>
                            <div className="text-[13px] font-semibold font-mono tabular-nums text-foreground pt-0.5">
                              {priceInfo.display}
                            </div>
                          </div>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {(!showDifferencesOnly || rowDiffs.category || rowDiffs.capabilities) && (
                  <tr className="bg-muted/50">
                    <td
                      colSpan={selectedProducts.length + 1}
                      className="px-4 py-2 text-left text-[13px] font-mono font-semibold uppercase tracking-wider text-primary"
                    >
                      01 · Overview &amp; Fit
                    </td>
                  </tr>
                )}
                {(!showDifferencesOnly || rowDiffs.category) && (
                  <tr>
                    <th
                      scope="row"
                      className="p-4 text-left text-[13px] font-semibold text-foreground align-top sticky left-0 bg-surface z-10 border-r border-border"
                    >
                      <span className="block">Category &amp; Segments</span>
                      {rowDiffs.category && (
                        <span className="mt-1 inline-block rounded-sm border border-primary/25 bg-accent/50 px-1.5 py-0.5 text-[13px] font-mono font-medium uppercase text-primary">
                          Differs
                        </span>
                      )}
                    </th>
                    {selectedProducts.map((product) => (
                      <td
                        key={product.slug}
                        className="p-4 align-top space-y-2 border-r border-border/60 last:border-r-0"
                      >
                        <Badge
                          variant="outline"
                          className="rounded-sm border-border bg-muted/40 text-[13px] font-medium text-foreground"
                        >
                          {product.category}
                        </Badge>
                        <div className="text-[14px] leading-[1.55] text-muted-foreground">
                          {product.target_customer_segments?.length
                            ? product.target_customer_segments.join(', ')
                            : 'Target segments unverified'}
                        </div>
                      </td>
                    ))}
                  </tr>
                )}

                {(!showDifferencesOnly || rowDiffs.pricing) && (
                  <tr className="bg-muted/50">
                    <td
                      colSpan={selectedProducts.length + 1}
                      className="px-4 py-2 text-left text-[13px] font-mono font-semibold uppercase tracking-wider text-primary"
                    >
                      02 · Pricing &amp; Billing
                    </td>
                  </tr>
                )}
                {(!showDifferencesOnly || rowDiffs.pricing) && (
                  <tr className="bg-muted/10">
                    <th
                      scope="row"
                      className="p-4 text-left text-[13px] font-semibold text-foreground align-top sticky left-0 bg-surface z-10 border-r border-border"
                    >
                      <span className="block">Pricing &amp; Billing Model</span>
                      {rowDiffs.pricing && (
                        <span className="mt-1 inline-block rounded-sm border border-primary/25 bg-accent/50 px-1.5 py-0.5 text-[13px] font-mono font-medium uppercase text-primary">
                          Differs
                        </span>
                      )}
                    </th>
                    {selectedProducts.map((product) => {
                      const { plans, priceInfo } = getProductDetails(product);
                      const currencies = getPrimaryCurrencyLabels(plans);
                      return (
                        <td
                          key={product.slug}
                          className="p-4 align-top space-y-1.5 border-r border-border/60 last:border-r-0"
                        >
                          <div className="font-mono font-semibold tabular-nums text-foreground">
                            {priceInfo.display}
                          </div>
                          <div className="text-[13px] text-muted-foreground">
                            {plans.length > 0
                              ? `${plans.length} plan tier(s)${
                                  currencies.length > 0 ? ` · ${currencies.join('/')}` : ''
                                }`
                              : 'No plan tiers documented'}
                          </div>
                          {priceInfo.isQuoteOnly && (
                            <Badge
                              variant="outline"
                              className="rounded-sm text-[13px] font-medium text-amber-900 border-amber-700/35 bg-amber-50"
                            >
                              Quote required / rate unpublished
                            </Badge>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                )}

                {(!showDifferencesOnly || rowDiffs.capabilities) && (
                  <tr>
                    <th
                      scope="row"
                      className="p-4 text-left text-[13px] font-mono font-semibold uppercase tracking-wide text-muted-foreground align-top sticky left-0 bg-surface z-10 border-r border-border"
                    >
                      Primary Capabilities
                    </th>
                    {selectedProducts.map((product) => (
                      <td
                        key={product.slug}
                        className="p-4 align-top border-r border-border/60 last:border-r-0"
                      >
                        {product.primary_use_cases?.length ? (
                          <ul className="list-disc list-inside space-y-1 text-[14px] leading-[1.55] text-foreground">
                            {product.primary_use_cases.map((cap) => (
                              <li key={cap}>{cap}</li>
                            ))}
                          </ul>
                        ) : (
                          <span className="text-[14px] text-muted-foreground">Capabilities unavailable</span>
                        )}
                      </td>
                    ))}
                  </tr>
                )}

                {(!showDifferencesOnly || rowDiffs.access || rowDiffs.integrations) && (
                  <tr className="bg-muted/50">
                    <td
                      colSpan={selectedProducts.length + 1}
                      className="px-4 py-2 text-left text-[13px] font-mono font-semibold uppercase tracking-wider text-primary"
                    >
                      03 · Technical &amp; Access
                    </td>
                  </tr>
                )}
                {(!showDifferencesOnly || rowDiffs.access) && (
                  <tr className="bg-muted/10">
                    <th
                      scope="row"
                      className="p-4 text-left text-[13px] font-semibold text-foreground align-top sticky left-0 bg-surface z-10 border-r border-border"
                    >
                      <span className="block">API &amp; Trial Access</span>
                      {rowDiffs.access && (
                        <span className="mt-1 inline-block rounded-sm border border-primary/25 bg-accent/50 px-1.5 py-0.5 text-[13px] font-mono font-medium uppercase text-primary">
                          Differs
                        </span>
                      )}
                    </th>
                    {selectedProducts.map((product) => (
                      <td
                        key={product.slug}
                        className="p-4 align-top space-y-1.5 text-[14px] leading-[1.5] border-r border-border/60 last:border-r-0"
                      >
                        <div>
                          <span className="text-muted-foreground">API: </span>
                          <span className="font-medium text-foreground">
                            {product.api_status ?? 'Unknown'}
                          </span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Trial: </span>
                          <span className="font-medium text-foreground">
                            {product.trial_status ?? 'Unknown'}
                          </span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Free Plan: </span>
                          <span className="font-medium text-foreground">
                            {product.free_plan_available === true
                              ? 'Yes'
                              : product.free_plan_available === false
                                ? 'No'
                                : 'Unverified'}
                          </span>
                        </div>
                      </td>
                    ))}
                  </tr>
                )}

                {(!showDifferencesOnly || rowDiffs.integrations) && (
                  <tr>
                    <th
                      scope="row"
                      className="p-4 text-left text-[13px] font-mono font-semibold uppercase tracking-wide text-muted-foreground align-top sticky left-0 bg-surface z-10 border-r border-border"
                    >
                      Documented Integrations
                    </th>
                    {selectedProducts.map((product) => {
                      const { productInts } = getProductDetails(product);
                      return (
                        <td
                          key={product.slug}
                          className="p-4 align-top border-r border-border/60 last:border-r-0"
                        >
                          {productInts.length === 0 ? (
                            <span className="text-[14px] text-amber-900">
                              No documented integrations listed (manual verification required)
                            </span>
                          ) : (
                            <ul className="space-y-2 text-[14px] leading-[1.5] text-foreground">
                              {productInts.map((item) => {
                                const statusLabel = formatIntegrationStatusLabel(
                                  item.verification_status
                                );
                                return (
                                  <li
                                    key={`${item.product_slug}-${item.target_name}`}
                                    className="space-y-0.5"
                                  >
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      <span className="font-medium">
                                        {item.target_product_name || item.target_name}
                                      </span>
                                      <Badge
                                        variant="outline"
                                        className={`rounded-sm text-[13px] font-medium py-0 px-1.5 ${getIntegrationStatusBadgeClass(
                                          statusLabel
                                        )}`}
                                      >
                                        {statusLabel}
                                      </Badge>
                                    </div>
                                    <div className="text-[13px] text-muted-foreground">
                                      {formatIntegrationMechanism(item.integration_type)}
                                      {item.trigger_model
                                        ? ` · ${formatTriggerModel(item.trigger_model)}`
                                        : ''}
                                    </div>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                )}

                {(!showDifferencesOnly || rowDiffs.india) && (
                  <tr className="bg-muted/50">
                    <td
                      colSpan={selectedProducts.length + 1}
                      className="px-4 py-2 text-left text-[13px] font-mono font-semibold uppercase tracking-wider text-primary"
                    >
                      04 · India Procurement
                    </td>
                  </tr>
                )}
                {(!showDifferencesOnly || rowDiffs.india) && (
                  <tr className="bg-muted/10">
                    <th
                      scope="row"
                      className="p-4 text-left text-[13px] font-semibold text-foreground align-top sticky left-0 bg-surface z-10 border-r border-border"
                    >
                      <span className="block">India Market Suitability</span>
                      {rowDiffs.india && (
                        <span className="mt-1 inline-block rounded-sm border border-primary/25 bg-accent/50 px-1.5 py-0.5 text-[13px] font-mono font-medium uppercase text-primary">
                          Differs
                        </span>
                      )}
                    </th>
                    {selectedProducts.map((product) => {
                      const { india, indiaInfo } = getProductDetails(product);
                      return (
                        <td
                          key={product.slug}
                          className="p-4 align-top space-y-2 border-r border-border/60 last:border-r-0"
                        >
                          <div>
                            <IndiaStatusPill
                              status={indiaInfo.inrBilling.status}
                              label={indiaInfo.inrBilling.label}
                            />
                          </div>
                          <div>
                            <IndiaStatusPill
                              status={indiaInfo.gstInvoices.status}
                              label={indiaInfo.gstInvoices.label}
                            />
                          </div>
                          <div className="text-[14px] leading-[1.5] text-muted-foreground pt-0.5">
                            Entity: {india?.legal_contracting_entity?.trim() || 'Not documented'}
                          </div>
                          <div className="text-[14px] leading-[1.5] text-muted-foreground">
                            Residency: {india?.data_residency_options?.trim() || 'Not documented'}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                )}

                {(!showDifferencesOnly || rowDiffs.verification) && (
                  <tr className="bg-muted/50">
                    <td
                      colSpan={selectedProducts.length + 1}
                      className="px-4 py-2 text-left text-[13px] font-mono font-semibold uppercase tracking-wider text-primary"
                    >
                      05 · Verification &amp; Evidence
                    </td>
                  </tr>
                )}
                {(!showDifferencesOnly || rowDiffs.verification) && (
                  <tr>
                    <th
                      scope="row"
                      className="p-4 text-left text-[13px] font-semibold text-foreground align-top sticky left-0 bg-surface z-10 border-r border-border"
                    >
                      Verification &amp; Gaps
                    </th>
                    {selectedProducts.map((product) => {
                      const { verification, unknownFields, checkedAt } =
                        getProductDetails(product);
                      const gapCount = unknownFields.length;
                      return (
                        <td
                          key={product.slug}
                          className="p-4 align-top space-y-1.5 text-[14px] leading-[1.5] border-r border-border/60 last:border-r-0"
                        >
                          <div className="font-medium text-foreground">
                            {verification?.availability_badge ?? 'Published Record'}
                          </div>
                          {checkedAt && (
                            <div className="text-muted-foreground font-mono">
                              Checked: {checkedAt}
                            </div>
                          )}
                          {gapCount > 0 ? (
                            <div className="leading-relaxed text-amber-900">
                              {verification
                                ? `Missing fields: ${unknownFields.join(', ')}`
                                : `Unknown / undocumented: ${unknownFields.join(', ')}`}
                            </div>
                          ) : (
                            <div className="text-emerald-900 font-medium">
                              {verification
                                ? 'All core fields populated'
                                : 'Core profile fields documented'}
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                )}

                <tr className="bg-muted/15">
                  <th
                    scope="row"
                    className="p-4 text-left text-[13px] font-mono font-semibold uppercase tracking-wide text-muted-foreground align-top sticky left-0 bg-muted/40 z-10 border-r border-border"
                  >
                    Next Actions
                  </th>
                  {selectedProducts.map((product) => (
                    <td
                      key={product.slug}
                      className="p-4 align-top border-r border-border/60 last:border-r-0"
                    >
                      <div className="flex flex-col gap-2">
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="min-h-9 justify-between text-[13px]"
                        >
                          <Link href={`/software/${product.slug}`}>
                            <span>Inspect profile</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </Button>
                        <Button asChild size="sm" className="min-h-9 justify-between text-[13px]">
                          <Link href={`/stack-builder?product=${encodeURIComponent(product.slug)}`}>
                            <span>Use in Stack Builder</span>
                            <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </Button>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards */}
          <div className="md:hidden space-y-5">
            {selectedProducts.map((product) => {
              const {
                vendor,
                plans,
                productInts,
                india,
                priceInfo,
                indiaInfo,
                verification,
                unknownFields,
                checkedAt,
              } = getProductDetails(product);
              return (
                <article
                  key={product.slug}
                  className="border border-border bg-surface border-t-2 border-t-primary"
                >
                  <div className="p-5 flex items-start gap-3 border-b border-border bg-muted/20">
                    <ProductLogo slug={product.slug} name={product.name} size="md" />
                    <div className="space-y-1 min-w-0">
                      <Badge
                        variant="outline"
                        className="w-fit rounded-sm border-border bg-surface text-[13px] font-mono font-medium text-foreground"
                      >
                        {product.category}
                      </Badge>
                      <h3 className="text-lg font-bold tracking-tight text-foreground">
                        <Link
                          href={`/software/${product.slug}`}
                          className="inline-flex min-h-6 items-center hover:text-primary hover:underline"
                        >
                          {product.name}
                        </Link>
                      </h3>
                      <div className="text-[13px] text-muted-foreground">
                        {vendor ? vendor.name : 'Vendor unlisted'}
                      </div>
                    </div>
                  </div>
                  <div className="divide-y divide-border/70 text-[13px]">
                    <div className="p-4 space-y-1">
                      <span className="font-mono text-[13px] font-semibold text-muted-foreground block uppercase">
                        Starting Price
                      </span>
                      <span className="text-sm font-mono font-semibold tabular-nums text-foreground">
                        {priceInfo.display}
                      </span>{' '}
                      <span className="text-muted-foreground">({plans.length} tier(s))</span>
                    </div>

                    <div className="p-4 space-y-1">
                      <span className="font-mono text-[13px] font-semibold text-muted-foreground block uppercase">
                        API &amp; Trial Access
                      </span>
                      <div className="text-foreground space-y-0.5">
                        <div>API: {product.api_status ?? 'Unknown'}</div>
                        <div>Trial: {product.trial_status ?? 'Unknown'}</div>
                        <div>
                          Free Plan:{' '}
                          {product.free_plan_available === true
                            ? 'Yes'
                            : product.free_plan_available === false
                              ? 'No'
                              : 'Unverified'}
                        </div>
                      </div>
                    </div>

                    <div className="p-4 space-y-1">
                      <span className="font-mono text-[13px] font-semibold text-muted-foreground block uppercase">
                        Capabilities
                      </span>
                      {product.primary_use_cases?.length ? (
                        <ul className="list-disc list-inside text-foreground space-y-0.5">
                          {product.primary_use_cases.map((cap) => (
                            <li key={cap}>{cap}</li>
                          ))}
                        </ul>
                      ) : (
                        <span className="text-muted-foreground">Unavailable</span>
                      )}
                    </div>

                    <div className="p-4 space-y-1.5">
                      <span className="font-mono text-[13px] font-semibold text-muted-foreground block uppercase">
                        Documented Integrations ({productInts.length})
                      </span>
                      {productInts.length === 0 ? (
                        <span className="text-amber-900">
                          No documented integrations listed (manual verification required)
                        </span>
                      ) : (
                        <ul className="space-y-1.5 text-foreground">
                          {productInts.map((i) => {
                            const statusLabel = formatIntegrationStatusLabel(i.verification_status);
                            return (
                              <li
                                key={`${i.product_slug}-${i.target_name}`}
                                className="flex flex-wrap items-center gap-1.5"
                              >
                                <span>
                                  {i.target_product_name || i.target_name} (
                                  {formatIntegrationMechanism(i.integration_type)}
                                  {i.trigger_model
                                    ? ` · ${formatTriggerModel(i.trigger_model)}`
                                    : ''}
                                  )
                                </span>
                                <Badge
                                  variant="outline"
                                  className={`rounded-sm text-[13px] font-medium py-0 px-1.5 ${getIntegrationStatusBadgeClass(
                                    statusLabel
                                  )}`}
                                >
                                  {statusLabel}
                                </Badge>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>

                    <div className="p-4 space-y-2">
                      <span className="font-mono text-[13px] font-semibold text-muted-foreground block uppercase">
                        India Suitability
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        <IndiaStatusPill
                          status={indiaInfo.inrBilling.status}
                          label={indiaInfo.inrBilling.label}
                        />
                        <IndiaStatusPill
                          status={indiaInfo.gstInvoices.status}
                          label={indiaInfo.gstInvoices.label}
                        />
                      </div>
                      <div className="text-muted-foreground">
                        Entity: {india?.legal_contracting_entity?.trim() || 'Not documented'}
                      </div>
                      <div className="text-muted-foreground">
                        Residency: {india?.data_residency_options?.trim() || 'Not documented'}
                      </div>
                    </div>

                    {(checkedAt || unknownFields.length > 0) && (
                      <div className="p-4 space-y-1">
                        {checkedAt && (
                          <div className="text-muted-foreground font-mono">
                            Checked: {checkedAt}
                          </div>
                        )}
                        {unknownFields.length > 0 && (
                          <div className="text-amber-900">
                            {verification
                              ? `Missing: ${unknownFields.join(', ')}`
                              : `Unknown / undocumented: ${unknownFields.join(', ')}`}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="p-4 flex flex-wrap gap-2 bg-muted/15">
                      <Button asChild variant="outline" size="sm" className="flex-1 min-h-9 text-[13px]">
                        <Link href={`/software/${product.slug}`}>Inspect Profile</Link>
                      </Button>
                      <Button asChild size="sm" className="flex-1 min-h-9 text-[13px]">
                        <Link href={`/stack-builder?product=${encodeURIComponent(product.slug)}`}>
                          Stack Builder
                        </Link>
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}

      <VendorContactPathway variant="inline" />
    </div>
  );
}
