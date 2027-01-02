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
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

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
    return 'border-emerald-500/30 bg-emerald-50/50 text-emerald-800';
  }
  if (statusLabel === 'Vendor-claimed') {
    return 'border-amber-500/40 bg-amber-50/60 text-amber-800';
  }
  return 'border-border bg-muted/50 text-muted-foreground';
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
      <span className="inline-flex items-center gap-1 text-xs text-emerald-800">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  if (status === 'not_supported') {
    return (
      <span className="inline-flex items-center gap-1 text-xs text-amber-800">
        <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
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
      <Card className="border-border bg-surface shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-semibold leading-none tracking-tight text-base flex items-center gap-2 text-foreground">
              <GitCompare className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
              <span>Select 2 to 4 Products to Compare</span>
            </h2>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono text-muted-foreground">
                {selectedProducts.length} / {MAX_COMPARE_PRODUCTS} selected
              </span>
              {products.length >= 2 && (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="h-7 text-xs px-2 text-primary"
                  onClick={() =>
                    applySelection(products.slice(0, Math.min(2, products.length)).map((p) => p.slug))
                  }
                >
                  Reset default pair
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            className="flex flex-wrap items-center justify-between gap-3"
          >
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Filter product picker by category"
            >
              <Button
                type="button"
                size="sm"
                variant={categoryFilter === 'all' ? 'default' : 'outline'}
                className="h-7 text-xs"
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
                    className="h-7 text-xs"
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
                className="h-7 text-xs gap-1.5"
                aria-pressed={showDifferencesOnly}
                onClick={() => setShowDifferencesOnly((v) => !v)}
              >
                <SlidersHorizontal className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>Differences &amp; gaps only</span>
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {pickerProducts.map((product) => {
              const isSelected = selectedSlugs.includes(product.slug);
              return (
                <button
                  key={product.slug}
                  type="button"
                  onClick={() => handleToggleProduct(product.slug)}
                  aria-pressed={isSelected}
                  className={`flex items-start justify-between gap-2 rounded-md border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isSelected
                      ? 'border-primary bg-accent/60 text-foreground'
                      : 'border-border bg-background hover:border-primary/40 text-foreground'
                  }`}
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="text-sm font-medium">{product.name}</div>
                    <div className="text-[11px] text-muted-foreground">
                      {product.category}
                    </div>
                  </div>
                  <Badge variant={isSelected ? 'default' : 'outline'} className="shrink-0 text-[10px]">
                    {isSelected ? 'Selected' : 'Add'}
                  </Badge>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {selectedProducts.length < 2 ? (
        <div className="rounded-lg border border-dashed border-border bg-surface/50 p-6 text-center text-sm text-muted-foreground">
          Select at least 2 products above to view a side-by-side comparison matrix.
        </div>
      ) : (
        <>
          {showDifferencesOnly && hiddenIdenticalCount > 0 && (
            <div
              role="status"
              className="rounded-md border border-border bg-muted/50 px-3.5 py-2 text-xs text-muted-foreground flex items-center justify-between gap-2"
            >
              <span>
                Showing dimensions with differences or caveats ({hiddenIdenticalCount} identical
                dimension{hiddenIdenticalCount === 1 ? '' : 's'} hidden).
              </span>
              <button
                type="button"
                onClick={() => setShowDifferencesOnly(false)}
                className="font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              >
                Show all dimensions
              </button>
            </div>
          )}

          {/* Desktop Side-by-Side Table */}
          <div className="hidden md:block overflow-x-auto rounded-lg border border-border bg-surface shadow-sm">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="w-48 p-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground align-top sticky left-0 bg-muted/95 z-10 border-r border-border/60">
                    Evaluation Dimension
                  </th>
                  {selectedProducts.map((product) => {
                    const { vendor, priceInfo } = getProductDetails(product);
                    return (
                      <th key={product.slug} className="p-4 text-left align-top min-w-[220px]">
                        <div className="space-y-1.5">
                          <Link
                            href={`/software/${product.slug}`}
                            className="text-base font-bold text-foreground hover:text-primary hover:underline block"
                          >
                            {product.name}
                          </Link>
                          <div className="text-xs font-normal text-muted-foreground">
                            {vendor ? vendor.name : 'Vendor unlisted'}
                          </div>
                          <div className="text-xs font-semibold font-mono tabular-nums text-foreground pt-0.5">
                            {priceInfo.display}
                          </div>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {(!showDifferencesOnly || rowDiffs.category) && (
                  <tr>
                    <th
                      scope="row"
                      className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground align-top sticky left-0 bg-surface z-10 border-r border-border/60"
                    >
                      Category &amp; Segments
                    </th>
                    {selectedProducts.map((product) => (
                      <td key={product.slug} className="p-4 align-top space-y-2">
                        <Badge variant="secondary" className="text-xs">
                          {product.category}
                        </Badge>
                        <div className="text-xs text-muted-foreground">
                          {product.target_customer_segments?.length
                            ? product.target_customer_segments.join(', ')
                            : 'Target segments unverified'}
                        </div>
                      </td>
                    ))}
                  </tr>
                )}

                {(!showDifferencesOnly || rowDiffs.pricing) && (
                  <tr className="bg-background/40">
                    <th
                      scope="row"
                      className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground align-top sticky left-0 bg-background z-10 border-r border-border/60"
                    >
                      Pricing &amp; Billing Model
                    </th>
                    {selectedProducts.map((product) => {
                      const { plans, priceInfo } = getProductDetails(product);
                      const currencies = getPrimaryCurrencyLabels(plans);
                      return (
                        <td key={product.slug} className="p-4 align-top space-y-1.5">
                          <div className="font-semibold tabular-nums text-foreground">
                            {priceInfo.display}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {plans.length > 0
                              ? `${plans.length} plan tier(s)${
                                  currencies.length > 0 ? ` · ${currencies.join('/')}` : ''
                                }`
                              : 'No plan tiers documented'}
                          </div>
                          {priceInfo.isQuoteOnly && (
                            <Badge variant="outline" className="text-[11px] text-amber-800 border-amber-500/40 bg-amber-50/50">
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
                      className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground align-top sticky left-0 bg-surface z-10 border-r border-border/60"
                    >
                      Primary Capabilities
                    </th>
                    {selectedProducts.map((product) => (
                      <td key={product.slug} className="p-4 align-top">
                        {product.primary_use_cases?.length ? (
                          <ul className="list-disc list-inside space-y-1 text-xs text-foreground">
                            {product.primary_use_cases.map((cap) => (
                              <li key={cap}>{cap}</li>
                            ))}
                          </ul>
                        ) : (
                          <span className="text-xs text-muted-foreground">Capabilities unavailable</span>
                        )}
                      </td>
                    ))}
                  </tr>
                )}

                {(!showDifferencesOnly || rowDiffs.access) && (
                  <tr className="bg-background/40">
                    <th
                      scope="row"
                      className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground align-top sticky left-0 bg-background z-10 border-r border-border/60"
                    >
                      API &amp; Trial Access
                    </th>
                    {selectedProducts.map((product) => (
                      <td key={product.slug} className="p-4 align-top space-y-1 text-xs">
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
                      className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground align-top sticky left-0 bg-surface z-10 border-r border-border/60"
                    >
                      Documented Integrations
                    </th>
                    {selectedProducts.map((product) => {
                      const { productInts } = getProductDetails(product);
                      return (
                        <td key={product.slug} className="p-4 align-top">
                          {productInts.length === 0 ? (
                            <span className="text-xs text-amber-800">
                              No documented integrations listed (manual verification required)
                            </span>
                          ) : (
                            <ul className="space-y-1.5 text-xs text-foreground">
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
                                        className={`text-[10px] py-0 px-1.5 ${getIntegrationStatusBadgeClass(
                                          statusLabel
                                        )}`}
                                      >
                                        {statusLabel}
                                      </Badge>
                                    </div>
                                    <div className="text-[11px] text-muted-foreground">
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
                  <tr className="bg-background/40">
                    <th
                      scope="row"
                      className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground align-top sticky left-0 bg-background z-10 border-r border-border/60"
                    >
                      India Market Suitability
                    </th>
                    {selectedProducts.map((product) => {
                      const { india, indiaInfo } = getProductDetails(product);
                      return (
                        <td key={product.slug} className="p-4 align-top space-y-1.5">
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
                          <div className="text-[11px] text-muted-foreground">
                            Entity: {india?.legal_contracting_entity?.trim() || 'Not documented'}
                          </div>
                          <div className="text-[11px] text-muted-foreground">
                            Residency: {india?.data_residency_options?.trim() || 'Not documented'}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                )}

                {(!showDifferencesOnly || rowDiffs.verification) && (
                  <tr>
                    <th
                      scope="row"
                      className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground align-top sticky left-0 bg-surface z-10 border-r border-border/60"
                    >
                      Verification &amp; Gaps
                    </th>
                    {selectedProducts.map((product) => {
                      const { verification, unknownFields, checkedAt } =
                        getProductDetails(product);
                      const gapCount = unknownFields.length;
                      return (
                        <td key={product.slug} className="p-4 align-top space-y-1 text-xs">
                          <div className="font-medium text-foreground">
                            {verification?.availability_badge ?? 'Published Record'}
                          </div>
                          {checkedAt && (
                            <div className="text-muted-foreground font-mono">
                              Checked: {checkedAt}
                            </div>
                          )}
                          {gapCount > 0 ? (
                            <div className="text-amber-800">
                              {verification
                                ? `Missing fields: ${unknownFields.join(', ')}`
                                : `Unknown / undocumented: ${unknownFields.join(', ')}`}
                            </div>
                          ) : (
                            <div className="text-emerald-800">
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

                <tr className="bg-background/40">
                  <th
                    scope="row"
                    className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground align-top sticky left-0 bg-background z-10 border-r border-border/60"
                  >
                    Next Actions
                  </th>
                  {selectedProducts.map((product) => (
                    <td key={product.slug} className="p-4 align-top">
                      <div className="flex flex-col gap-2">
                        <Button asChild variant="outline" size="sm" className="justify-between text-xs">
                          <Link href={`/software/${product.slug}`}>
                            <span>Inspect profile</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </Button>
                        <Button asChild size="sm" className="justify-between text-xs">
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
          <div className="md:hidden space-y-4">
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
                <Card key={product.slug} className="border-border bg-surface shadow-sm">
                  <CardHeader className="pb-3 space-y-1.5 border-b border-border/60">
                    <Badge variant="secondary" className="w-fit text-xs">
                      {product.category}
                    </Badge>
                    <CardTitle className="text-lg">
                      <Link href={`/software/${product.slug}`} className="hover:text-primary">
                        {product.name}
                      </Link>
                    </CardTitle>
                    <div className="text-xs text-muted-foreground">
                      {vendor ? vendor.name : 'Vendor unlisted'}
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4 space-y-3.5 text-xs">
                    <div className="rounded-md border border-border/80 bg-background/60 p-2.5">
                      <span className="font-semibold text-muted-foreground block uppercase">
                        Starting Price
                      </span>
                      <span className="text-sm font-semibold tabular-nums text-foreground">
                        {priceInfo.display}
                      </span>{' '}
                      <span className="text-muted-foreground">({plans.length} tier(s))</span>
                    </div>

                    <div>
                      <span className="font-semibold text-muted-foreground block uppercase">
                        API &amp; Trial Access
                      </span>
                      <div className="text-foreground mt-1 space-y-0.5">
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

                    <div>
                      <span className="font-semibold text-muted-foreground block uppercase">
                        Capabilities
                      </span>
                      {product.primary_use_cases?.length ? (
                        <ul className="list-disc list-inside text-foreground mt-1 space-y-0.5">
                          {product.primary_use_cases.map((cap) => (
                            <li key={cap}>{cap}</li>
                          ))}
                        </ul>
                      ) : (
                        <span className="text-muted-foreground">Unavailable</span>
                      )}
                    </div>

                    <div>
                      <span className="font-semibold text-muted-foreground block uppercase">
                        Documented Integrations ({productInts.length})
                      </span>
                      {productInts.length === 0 ? (
                        <span className="text-amber-800">
                          No documented integrations listed (manual verification required)
                        </span>
                      ) : (
                        <ul className="space-y-1 mt-1 text-foreground">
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
                                  className={`text-[10px] py-0 px-1.5 ${getIntegrationStatusBadgeClass(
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

                    <div className="space-y-1">
                      <span className="font-semibold text-muted-foreground block uppercase">
                        India Suitability
                      </span>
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
                      <div className="text-muted-foreground">
                        Entity: {india?.legal_contracting_entity?.trim() || 'Not documented'}
                      </div>
                      <div className="text-muted-foreground">
                        Residency: {india?.data_residency_options?.trim() || 'Not documented'}
                      </div>
                    </div>

                    {(checkedAt || unknownFields.length > 0) && (
                      <div className="space-y-1">
                        {checkedAt && (
                          <div className="text-muted-foreground font-mono">
                            Checked: {checkedAt}
                          </div>
                        )}
                        {unknownFields.length > 0 && (
                          <div className="text-amber-800">
                            {verification
                              ? `Missing: ${unknownFields.join(', ')}`
                              : `Unknown / undocumented: ${unknownFields.join(', ')}`}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="pt-2 flex flex-wrap gap-2">
                      <Button asChild variant="outline" size="sm" className="flex-1 text-xs">
                        <Link href={`/software/${product.slug}`}>Inspect Profile</Link>
                      </Button>
                      <Button asChild size="sm" className="flex-1 text-xs">
                        <Link href={`/stack-builder?product=${encodeURIComponent(product.slug)}`}>
                          Stack Builder
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </>
      )}

      <VendorContactPathway variant="inline" />
    </div>
  );
}
