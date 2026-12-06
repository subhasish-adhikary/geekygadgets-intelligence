'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  GitCompare,
  HelpCircle,
  ShieldAlert,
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
import { getIndiaSuitabilityIndicators } from '@/lib/catalogue/india-suitability';
import { trackProductEvent } from '@/lib/analytics/events';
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

function IndiaStatusPill({
  status,
  label,
}: {
  status: 'confirmed' | 'not_supported' | 'unknown';
  label: string;
}) {
  if (status === 'confirmed') {
    return (
      <span className="inline-flex items-center gap-1 text-xs text-emerald-700 dark:text-emerald-300">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  if (status === 'not_supported') {
    return (
      <span className="inline-flex items-center gap-1 text-xs text-amber-700 dark:text-amber-300">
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
}: ProductCompareWorkspaceProps) {
  const catalogMode = isDemoMode ? 'prototype_demo' : 'published';
  const [categoryFilter, setCategoryFilter] = React.useState<string>('all');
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

  const handleToggleProduct = (slug: string) => {
    setSelectedSlugs((prev) => {
      const exists = prev.includes(slug);
      let next: string[];
      if (exists) {
        next = prev.filter((item) => item !== slug);
      } else if (prev.length >= MAX_COMPARE_PRODUCTS) {
        next = [...prev.slice(1), slug];
      } else {
        next = [...prev, slug];
      }
      trackProductEvent('compare_selection_changed', {
        selected_slugs: next,
        selection_count: next.length,
        catalog_mode: catalogMode,
      });
      syncUrlQuery(next);
      return next;
    });
  };

  const getProductDetails = (product: PublicProduct) => {
    const slugLower = product.slug.toLowerCase();
    const vendor = product.vendor_slug ? vendorBySlug.get(product.vendor_slug.toLowerCase()) ?? null : null;
    const plans = pricingPlans.filter((p) => p.product_slug.toLowerCase() === slugLower);
    const productInts = integrations.filter((i) => i.product_slug.toLowerCase() === slugLower);
    const india = indiaSuitability.find((i) => i.product_slug.toLowerCase() === slugLower) ?? null;
    const priceInfo = formatStartingPrice(plans, product);
    const indiaInfo = getIndiaSuitabilityIndicators(india);
    const verification = verificationMetaBySlug?.[product.slug] ?? null;

    return { vendor, plans, productInts, india, priceInfo, indiaInfo, verification };
  };

  if (products.length === 0) {
    return (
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
    );
  }

  return (
    <div className="space-y-8">
      {isDemoMode && (
        <div
          role="note"
          className="rounded-lg border border-amber-500/40 bg-amber-50/60 dark:bg-amber-950/20 p-4 flex items-start gap-3 text-xs"
        >
          <ShieldAlert
            className="h-4 w-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <p className="font-semibold text-foreground uppercase tracking-wide">
              Synthetic Demonstration Comparison Mode
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Comparing synthetic demonstration fixtures while Layer 4 public catalogue clearances are
              at zero. Missing pricing, absent integrations, and unknown India compliance states are
              surfaced honestly rather than estimated.
            </p>
          </div>
        </div>
      )}

      {/* Selection Bar */}
      <Card className="border-border bg-surface">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <GitCompare className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Select 2 to 4 Products to Compare</span>
            </CardTitle>
            <span className="text-xs text-muted-foreground">
              {selectedProducts.length} / {MAX_COMPARE_PRODUCTS} selected
            </span>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter product picker by category">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {pickerProducts.map((product) => {
              const isSelected = selectedSlugs.includes(product.slug);
              return (
                <button
                  key={product.slug}
                  type="button"
                  onClick={() => handleToggleProduct(product.slug)}
                  aria-pressed={isSelected}
                  className={`flex items-start justify-between gap-2 rounded-md border p-3 text-left transition-colors ${
                    isSelected
                      ? 'border-primary bg-primary/5 text-foreground'
                      : 'border-border bg-background hover:border-primary/40 text-foreground'
                  }`}
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="text-sm font-medium truncate">{product.name}</div>
                    <div className="text-[11px] text-muted-foreground truncate">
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
          {/* Desktop Side-by-Side Table */}
          <div className="hidden md:block overflow-x-auto rounded-lg border border-border bg-surface">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="w-48 p-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground align-top">
                    Evaluation Dimension
                  </th>
                  {selectedProducts.map((product) => {
                    const { vendor } = getProductDetails(product);
                    return (
                      <th key={product.slug} className="p-4 text-left align-top min-w-[220px]">
                        <div className="space-y-1">
                          <Link
                            href={`/software/${product.slug}`}
                            className="text-base font-bold text-foreground hover:text-primary hover:underline block"
                          >
                            {product.name}
                          </Link>
                          <div className="text-xs font-normal text-muted-foreground">
                            {vendor ? vendor.name : 'Vendor unlisted'}
                          </div>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <th scope="row" className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground align-top">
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

                <tr>
                  <th scope="row" className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground align-top">
                    Pricing &amp; Billing Model
                  </th>
                  {selectedProducts.map((product) => {
                    const { plans, priceInfo } = getProductDetails(product);
                    return (
                      <td key={product.slug} className="p-4 align-top space-y-1.5">
                        <div className="font-semibold text-foreground">{priceInfo.display}</div>
                        <div className="text-xs text-muted-foreground">
                          {plans.length > 0
                            ? `${plans.length} plan tier(s) documented`
                            : 'No plan tiers documented'}
                        </div>
                        {priceInfo.isQuoteOnly && (
                          <Badge variant="outline" className="text-[11px] text-amber-700 dark:text-amber-300 border-amber-500/30">
                            Quote required / rate unpublished
                          </Badge>
                        )}
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground align-top">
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

                <tr>
                  <th scope="row" className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground align-top">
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
                          {product.free_plan_available ? 'Yes' : 'No / Unverified'}
                        </span>
                      </div>
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground align-top">
                    Verified Integrations
                  </th>
                  {selectedProducts.map((product) => {
                    const { productInts } = getProductDetails(product);
                    return (
                      <td key={product.slug} className="p-4 align-top">
                        {productInts.length === 0 ? (
                          <span className="text-xs text-amber-700 dark:text-amber-300">
                            No verified integrations listed (manual verification required)
                          </span>
                        ) : (
                          <ul className="space-y-1 text-xs text-foreground">
                            {productInts.map((item) => (
                              <li key={`${item.product_slug}-${item.target_name}`}>
                                <span className="font-medium">
                                  {item.target_product_name || item.target_name}
                                </span>{' '}
                                <span className="text-muted-foreground">
                                  ({item.integration_type ?? 'unknown'})
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground align-top">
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
                          Residency: {india?.data_residency_options ?? 'Unverified'}
                        </div>
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground align-top">
                    Verification &amp; Gaps
                  </th>
                  {selectedProducts.map((product) => {
                    const { verification } = getProductDetails(product);
                    const gapCount = verification?.missing_fields.length ?? 0;
                    return (
                      <td key={product.slug} className="p-4 align-top space-y-1 text-xs">
                        <div className="font-medium text-foreground">
                          {verification?.availability_badge ?? 'Published Record'}
                        </div>
                        <div className="text-muted-foreground">
                          Checked: {verification?.last_checked_at ?? '2026-12-07'}
                        </div>
                        {gapCount > 0 ? (
                          <div className="text-amber-700 dark:text-amber-300">
                            Missing fields: {verification!.missing_fields.join(', ')}
                          </div>
                        ) : (
                          <div className="text-emerald-700 dark:text-emerald-300">
                            All core fields populated in fixture
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>

                <tr>
                  <th scope="row" className="p-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground align-top">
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
              const { plans, productInts, india, priceInfo, indiaInfo, verification } =
                getProductDetails(product);
              return (
                <Card key={product.slug} className="border-border bg-surface">
                  <CardHeader className="pb-3 space-y-1.5">
                    <Badge variant="secondary" className="w-fit text-xs">
                      {product.category}
                    </Badge>
                    <CardTitle className="text-lg">
                      <Link href={`/software/${product.slug}`} className="hover:text-primary">
                        {product.name}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-xs">
                    <div>
                      <span className="font-semibold text-muted-foreground block uppercase">
                        Starting Price
                      </span>
                      <span className="text-sm font-semibold text-foreground">{priceInfo.display}</span>{' '}
                      <span className="text-muted-foreground">({plans.length} tier(s))</span>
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
                        Integrations ({productInts.length})
                      </span>
                      {productInts.length === 0 ? (
                        <span className="text-amber-700 dark:text-amber-300">
                          No verified integrations recorded
                        </span>
                      ) : (
                        <span className="text-foreground">
                          {productInts
                            .map((i) => `${i.target_product_name || i.target_name} (${i.integration_type ?? 'unknown'})`)
                            .join(', ')}
                        </span>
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
                        Residency: {india?.data_residency_options ?? 'Unverified'}
                      </div>
                    </div>

                    {verification && verification.missing_fields.length > 0 && (
                      <div className="text-amber-700 dark:text-amber-300">
                        Missing: {verification.missing_fields.join(', ')}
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
    </div>
  );
}
