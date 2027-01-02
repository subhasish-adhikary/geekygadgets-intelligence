'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  Search,
  X,
  AlertCircle,
  Building2,
  Tag,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  HelpCircle,
  GitCompare,
  Code2,
  SlidersHorizontal,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CatalogueStatusBanner } from '@/components/governance/catalogue-status-banner';
import { VendorContactPathway } from '@/components/governance/vendor-contact-pathway';
import {
  PublicProduct,
  PublicVendor,
  PublicPricingPlan,
  PublicIndiaSuitability,
  CANONICAL_GTM_CATEGORIES,
} from '@/types/catalogue';
import {
  getPublishedProducts,
  getPublishedVendors,
  getPublishedPricingPlans,
  getPublishedIndiaSuitability,
} from '@/lib/data/catalogue';
import { formatStartingPrice } from '@/lib/catalogue/pricing';
import { getIndiaSuitabilityIndicators } from '@/lib/catalogue/india-suitability';
import type { PrototypeDemoVerificationMeta } from '@/lib/prototype/demo-catalogue';
import { trackProductEvent } from '@/lib/analytics/events';

export interface SoftwareCatalogueIndexProps {
  initialProducts?: PublicProduct[];
  initialVendors?: PublicVendor[];
  initialPricingPlans?: PublicPricingPlan[];
  initialIndiaSuitability?: PublicIndiaSuitability[];
  initialCategory?: string;
  isDemoMode?: boolean;
  verificationMetaBySlug?: Record<string, PrototypeDemoVerificationMeta>;
}

type SortOption = 'default' | 'name_asc' | 'free_first';

export function SoftwareCatalogueIndex({
  initialProducts,
  initialVendors,
  initialPricingPlans,
  initialIndiaSuitability,
  initialCategory = 'all',
  isDemoMode = false,
  verificationMetaBySlug,
}: SoftwareCatalogueIndexProps) {
  const products = React.useMemo(
    () => initialProducts ?? getPublishedProducts(),
    [initialProducts]
  );
  const vendors = React.useMemo(
    () => initialVendors ?? getPublishedVendors(),
    [initialVendors]
  );
  const pricingPlans = React.useMemo(
    () => initialPricingPlans ?? [],
    [initialPricingPlans]
  );
  const indiaSuitability = React.useMemo(
    () => initialIndiaSuitability ?? [],
    [initialIndiaSuitability]
  );

  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<string>(initialCategory);
  const [requireInrBilling, setRequireInrBilling] = React.useState(false);
  const [requireGstInvoice, setRequireGstInvoice] = React.useState(false);
  const [requireFreePlan, setRequireFreePlan] = React.useState(false);
  const [requirePublicApi, setRequirePublicApi] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<SortOption>('default');
  const [compareSlugs, setCompareSlugs] = React.useState<string[]>([]);
  const catalogMode = isDemoMode ? 'prototype_demo' : 'published';

  const vendorMap = React.useMemo(() => {
    const map = new Map<string, PublicVendor>();
    for (const v of vendors) {
      if (v.slug) map.set(v.slug.toLowerCase(), v);
    }
    return map;
  }, [vendors]);

  const getProductPlans = React.useCallback(
    (productSlug: string): PublicPricingPlan[] => {
      if (initialPricingPlans) {
        return pricingPlans.filter(
          (p) => p.product_slug.toLowerCase() === productSlug.toLowerCase()
        );
      }
      return getPublishedPricingPlans(productSlug);
    },
    [initialPricingPlans, pricingPlans]
  );

  const getProductIndiaSuitability = React.useCallback(
    (productSlug: string): PublicIndiaSuitability | null => {
      if (initialIndiaSuitability) {
        return (
          indiaSuitability.find(
            (i) => i.product_slug.toLowerCase() === productSlug.toLowerCase()
          ) ?? null
        );
      }
      return getPublishedIndiaSuitability(productSlug);
    },
    [initialIndiaSuitability, indiaSuitability]
  );

  const categoryCounts = React.useMemo(() => {
    const counts: Record<string, number> = {
      all: products.length,
    };
    for (const cat of CANONICAL_GTM_CATEGORIES) {
      counts[cat] = 0;
    }
    for (const p of products) {
      if (p.category && counts[p.category] !== undefined) {
        counts[p.category] = (counts[p.category] || 0) + 1;
      }
    }
    return counts;
  }, [products]);

  const matchesOperationalFilters = React.useCallback(
    (product: PublicProduct) => {
      if (requirePublicApi && product.api_status !== 'Documented Public API') {
        return false;
      }
      if (requireFreePlan) {
        const plans = getProductPlans(product.slug);
        const priceInfo = formatStartingPrice(plans, product);
        if (!priceInfo.hasFreePlan) return false;
      }
      if (requireInrBilling || requireGstInvoice) {
        const india = getProductIndiaSuitability(product.slug);
        const indiaInfo = getIndiaSuitabilityIndicators(india);
        if (requireInrBilling && indiaInfo.inrBilling.status !== 'confirmed') {
          return false;
        }
        if (requireGstInvoice && indiaInfo.gstInvoices.status !== 'confirmed') {
          return false;
        }
      }
      return true;
    },
    [
      getProductIndiaSuitability,
      getProductPlans,
      requireFreePlan,
      requireGstInvoice,
      requireInrBilling,
      requirePublicApi,
    ]
  );

  const filteredProducts = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!matchesOperationalFilters(product)) return false;

      if (!q) return true;

      const nameMatch = product.name.toLowerCase().includes(q);
      const descMatch = product.description.toLowerCase().includes(q);
      const useCasesMatch =
        product.primary_use_cases?.some((uc) => uc.toLowerCase().includes(q)) ?? false;
      const segmentsMatch =
        product.target_customer_segments?.some((seg) =>
          seg.toLowerCase().includes(q)
        ) ?? false;

      return nameMatch || descMatch || useCasesMatch || segmentsMatch;
    });

    if (sortBy === 'name_asc') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'free_first') {
      return [...list].sort((a, b) => {
        const aFree = formatStartingPrice(getProductPlans(a.slug), a).hasFreePlan ? 1 : 0;
        const bFree = formatStartingPrice(getProductPlans(b.slug), b).hasFreePlan ? 1 : 0;
        if (aFree !== bFree) return bFree - aFree;
        return a.name.localeCompare(b.name);
      });
    }
    return list;
  }, [
    products,
    searchQuery,
    selectedCategory,
    matchesOperationalFilters,
    sortBy,
    getProductPlans,
  ]);

  const countMatchingFilter = React.useCallback(
    (query: string, category: string) => {
      const q = query.trim().toLowerCase();
      return products.filter((product) => {
        if (category !== 'all' && product.category !== category) return false;
        if (!matchesOperationalFilters(product)) return false;
        if (!q) return true;
        return (
          product.name.toLowerCase().includes(q) ||
          product.description.toLowerCase().includes(q) ||
          (product.primary_use_cases?.some((uc) => uc.toLowerCase().includes(q)) ?? false) ||
          (product.target_customer_segments?.some((seg) => seg.toLowerCase().includes(q)) ?? false)
        );
      }).length;
    },
    [products, matchesOperationalFilters]
  );

  const hasActiveFilters = Boolean(
    searchQuery.trim() ||
      selectedCategory !== 'all' ||
      requireInrBilling ||
      requireGstInvoice ||
      requireFreePlan ||
      requirePublicApi
  );

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setRequireInrBilling(false);
    setRequireGstInvoice(false);
    setRequireFreePlan(false);
    setRequirePublicApi(false);
    setSortBy('default');
  };

  const handleSearchChange = (nextQuery: string) => {
    setSearchQuery(nextQuery);
    trackProductEvent('catalogue_search', {
      query_length: nextQuery.trim().length,
      active_category: selectedCategory,
      result_count: countMatchingFilter(nextQuery, selectedCategory),
      catalog_mode: catalogMode,
    });
  };

  const handleCategoryChange = (nextCategory: string) => {
    setSelectedCategory(nextCategory);
    trackProductEvent('category_filter_used', {
      category: nextCategory,
      result_count: countMatchingFilter(searchQuery, nextCategory),
      catalog_mode: catalogMode,
    });
  };

  const toggleCompareSlug = (slug: string) => {
    setCompareSlugs((prev) => {
      const exists = prev.includes(slug);
      let next: string[];
      if (exists) {
        next = prev.filter((item) => item !== slug);
      } else if (prev.length >= 4) {
        next = [...prev.slice(1), slug];
      } else {
        next = [...prev, slug];
      }
      trackProductEvent('compare_selection_changed', {
        selected_slugs: next,
        selection_count: next.length,
        catalog_mode: catalogMode,
      });
      return next;
    });
  };

  return (
    <div className="space-y-8">
      <h2 className="sr-only">Software Catalogue Directory &amp; Filters</h2>
      {(isDemoMode || products.length > 0) && (
        <CatalogueStatusBanner isDemoMode={isDemoMode} context="directory" />
      )}

      {compareSlugs.length > 0 && (
        <div
          role="region"
          aria-label="Comparison selection bar"
          className="rounded-lg border border-primary/35 bg-surface p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-sm"
        >
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <GitCompare className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
            <span className="font-semibold text-foreground">
              {compareSlugs.length} {compareSlugs.length === 1 ? 'product' : 'products'} selected
              for comparison (select 2–4):
            </span>
            <span className="text-muted-foreground font-mono">
              {compareSlugs
                .map((s) => products.find((p) => p.slug === s)?.name ?? s)
                .join(', ')}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 text-xs"
              onClick={() => setCompareSlugs([])}
            >
              Clear
            </Button>
            <Button asChild size="sm" className="h-8 text-xs">
              <Link href={`/compare?products=${encodeURIComponent(compareSlugs.join(','))}`}>
                Compare Selected
                <ArrowRight className="h-3.5 w-3.5 ml-1" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      )}

      {/* Search, Category Tabs, and Operational Filter Section */}
      <div className="space-y-5 rounded-xl border border-border bg-surface p-4 sm:p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          {/* Search Bar */}
          <div className="relative flex-1">
            <label htmlFor="catalogue-search" className="sr-only">
              Search software catalogue
            </label>
            <div className="relative">
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none"
                aria-hidden="true"
              />
              <Input
                id="catalogue-search"
                type="text"
                role="searchbox"
                placeholder="Search by product name, capability, or use case..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="pl-10 pr-10 h-10 text-sm bg-background border-border focus-visible:ring-2 focus-visible:ring-primary"
                aria-label="Search software catalogue"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1 rounded-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {products.length > 0 && (
            <div className="flex items-center gap-2 shrink-0">
              <SlidersHorizontal className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              <label htmlFor="catalogue-sort" className="text-xs font-medium text-muted-foreground">
                Sort
              </label>
              <select
                id="catalogue-sort"
                aria-label="Sort software directory"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 rounded-md border border-border bg-background px-3 text-xs font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="default">Directory order</option>
                <option value="name_asc">Name (A–Z)</option>
                <option value="free_first">Free tier first</option>
              </select>
            </div>
          )}
        </div>

        {/* Category Filter Pills / Tabs */}
        <div className="space-y-2">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground block">
            Filter by Category
          </span>
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Category filters"
          >
            <Button
              key="all"
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleCategoryChange('all')}
              className="h-8 text-xs font-medium"
              role="tab"
              aria-selected={selectedCategory === 'all'}
            >
              All Categories
              <span
                className={`ml-1.5 rounded-full px-1.5 py-0.2 text-[10px] ${
                  selectedCategory === 'all'
                    ? 'bg-accent text-accent-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {categoryCounts.all ?? 0}
              </span>
            </Button>

            {CANONICAL_GTM_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              const count = categoryCounts[cat] ?? 0;
              return (
                <Button
                  key={cat}
                  variant={isSelected ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleCategoryChange(cat)}
                  className="h-8 text-xs font-medium"
                  role="tab"
                  aria-selected={isSelected}
                >
                  {cat}
                  <span
                    className={`ml-1.5 rounded-full px-1.5 py-0.2 text-[10px] ${
                      isSelected
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {count}
                  </span>
                </Button>
              );
            })}
          </div>
        </div>

        {/* India Operational & Qualification Quick Filters */}
        {products.length > 0 && (
          <div className="pt-2 border-t border-border/60 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground mr-1">
              Confirmed Attributes:
            </span>
            <Button
              type="button"
              size="sm"
              variant={requireInrBilling ? 'default' : 'outline'}
              className="h-7 text-xs"
              aria-pressed={requireInrBilling}
              onClick={() => setRequireInrBilling((v) => !v)}
            >
              INR Billing Supported
            </Button>
            <Button
              type="button"
              size="sm"
              variant={requireGstInvoice ? 'default' : 'outline'}
              className="h-7 text-xs"
              aria-pressed={requireGstInvoice}
              onClick={() => setRequireGstInvoice((v) => !v)}
            >
              GST Invoice Available
            </Button>
            <Button
              type="button"
              size="sm"
              variant={requireFreePlan ? 'default' : 'outline'}
              className="h-7 text-xs"
              aria-pressed={requireFreePlan}
              onClick={() => setRequireFreePlan((v) => !v)}
            >
              Free Plan Available
            </Button>
            <Button
              type="button"
              size="sm"
              variant={requirePublicApi ? 'default' : 'outline'}
              className="h-7 text-xs"
              aria-pressed={requirePublicApi}
              onClick={() => setRequirePublicApi((v) => !v)}
            >
              Documented Public API
            </Button>
          </div>
        )}

        {/* Status indicator / result count */}
        <div
          className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground pt-1 border-t border-border/60"
          aria-live="polite"
        >
          {products.length > 0 ? (
            <span>
              Showing <span className="font-medium text-foreground">{filteredProducts.length}</span> of{' '}
              <span className="font-medium text-foreground">{products.length}</span>{' '}
              {isDemoMode ? 'synthetic demonstration products' : 'published products'}
              {selectedCategory !== 'all' && ` in "${selectedCategory}"`}
              {searchQuery.trim() && ` matching "${searchQuery.trim()}"`}
            </span>
          ) : (
            <span>
              {isDemoMode
                ? '0 synthetic demonstration products available'
                : '0 products published'}
            </span>
          )}

          {hasActiveFilters && products.length > 0 && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-primary hover:underline font-medium focus:outline-none focus:ring-2 focus:ring-primary rounded-sm"
            >
              Reset all filters
            </button>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      {products.length === 0 ? (
        <div className="space-y-6">
          <div className="rounded-xl border border-dashed border-border bg-surface/50 p-8 sm:p-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground mb-4">
              <AlertCircle className="h-7 w-7 text-muted-foreground" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              No software products are currently approved for publication.
            </h3>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed mb-6">
              Products will appear here once they receive affirmative field-level publication clearance
              under Dimension 6 (Commercial Republication) permissions and rigorous source verification.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-border/80 bg-background/80 px-4 py-2.5 text-xs text-muted-foreground max-w-md mx-auto text-left">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
              <span>
                <strong>Zero-Clearance Governance Baseline:</strong> All research records remain
                internal-only until explicit field-level publication clearances are verified.
              </span>
            </div>
          </div>

          <VendorContactPathway variant="inline" />
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="rounded-xl border border-border bg-surface p-8 sm:p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground mb-4">
            <Search className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No matching software products found
          </h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6">
            We could not find any products matching your search criteria and filters. Try adjusting
            your search terms or clearing the selected filters.
          </p>
          <Button variant="outline" size="sm" onClick={resetAllFilters}>
            Reset filters
          </Button>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Responsive Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const vendor = product.vendor_slug
                ? vendorMap.get(product.vendor_slug.toLowerCase())
                : undefined;
              const plans = getProductPlans(product.slug);
              const india = getProductIndiaSuitability(product.slug);
              const priceInfo = formatStartingPrice(plans, product);
              const indiaInfo = getIndiaSuitabilityIndicators(india);
              const missingCount = verificationMetaBySlug?.[product.slug]?.missing_fields.length ?? 0;

              return (
                <Card
                  key={product.slug}
                  className="flex flex-col justify-between border-border bg-surface hover:border-primary/40 transition-colors shadow-sm"
                >
                  <CardHeader className="space-y-3 pb-4">
                    {/* Category and Badges Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="secondary" className="text-xs font-medium">
                        {product.category}
                      </Badge>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {priceInfo.hasFreePlan && (
                          <Badge
                            variant="outline"
                            className="text-[11px] font-medium border-emerald-500/30 text-emerald-700 bg-emerald-50/60"
                          >
                            Free tier available
                          </Badge>
                        )}
                        {missingCount > 0 && (
                          <Badge
                            variant="outline"
                            className="text-[11px] font-medium border-amber-500/40 bg-amber-50/60 text-amber-800"
                          >
                            Incomplete info ({missingCount})
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Product Title and Vendor */}
                    <div>
                      <CardTitle className="text-xl font-bold">
                        <Link
                          href={`/software/${product.slug}`}
                          className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                        >
                          {product.name}
                        </Link>
                      </CardTitle>
                      {vendor && (
                        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5">
                          <Building2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>
                            {vendor.name}
                            {vendor.hq_country && ` · HQ: ${vendor.hq_country}`}
                          </span>
                        </p>
                      )}
                    </div>

                    {/* Description */}
                    <CardDescription className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                      {product.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4 pb-4">
                    {/* Decision Summary: Starting Price & API Access */}
                    <div className="rounded-md border border-border/80 bg-background/60 p-3 space-y-2">
                      <div>
                        <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground block">
                          Starting Price
                        </span>
                        <p className="text-sm font-semibold tabular-nums text-foreground mt-0.5">
                          {priceInfo.display}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-border/60 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1 text-muted-foreground">
                          <Code2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>API:</span>
                        </span>
                        <span className="font-medium text-foreground">
                          {product.api_status === 'Documented Public API'
                            ? 'Public API Documented'
                            : product.api_status ?? 'Not documented'}
                        </span>
                      </div>
                    </div>

                    {/* Primary Use Cases */}
                    {product.primary_use_cases && product.primary_use_cases.length > 0 && (
                      <div className="space-y-1.5">
                        <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground block">
                          Primary Capabilities
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {product.primary_use_cases.slice(0, 3).map((useCase, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center text-xs bg-muted/70 text-foreground px-2 py-0.5 rounded"
                            >
                              <Tag className="h-2.5 w-2.5 mr-1 text-muted-foreground shrink-0" aria-hidden="true" />
                              {useCase}
                            </span>
                          ))}
                          {product.primary_use_cases.length > 3 && (
                            <span className="inline-flex items-center text-xs text-muted-foreground px-1 py-0.5">
                              +{product.primary_use_cases.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Verified India-Market Indicators */}
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground block">
                        India Suitability
                      </span>
                      <div className="flex flex-col gap-1.5 text-xs">
                        {/* INR Billing Badge */}
                        <div
                          className={`flex items-center gap-1.5 rounded border px-2 py-1 ${
                            indiaInfo.inrBilling.status === 'confirmed'
                              ? 'border-emerald-500/30 bg-emerald-50/50 text-emerald-800'
                              : indiaInfo.inrBilling.status === 'not_supported'
                              ? 'border-amber-500/30 bg-amber-50/50 text-amber-800'
                              : 'border-border bg-muted/40 text-muted-foreground'
                          }`}
                        >
                          {indiaInfo.inrBilling.status === 'confirmed' ? (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                          ) : indiaInfo.inrBilling.status === 'not_supported' ? (
                            <XCircle className="h-3.5 w-3.5 text-amber-800 shrink-0" aria-hidden="true" />
                          ) : (
                            <HelpCircle className="h-3.5 w-3.5 text-muted-foreground shrink-0" aria-hidden="true" />
                          )}
                          <span className="leading-snug">{indiaInfo.inrBilling.label}</span>
                        </div>

                        {/* GST Invoicing Badge */}
                        <div
                          className={`flex items-center gap-1.5 rounded border px-2 py-1 ${
                            indiaInfo.gstInvoices.status === 'confirmed'
                              ? 'border-emerald-500/30 bg-emerald-50/50 text-emerald-800'
                              : indiaInfo.gstInvoices.status === 'not_supported'
                              ? 'border-amber-500/30 bg-amber-50/50 text-amber-800'
                              : 'border-border bg-muted/40 text-muted-foreground'
                          }`}
                        >
                          {indiaInfo.gstInvoices.status === 'confirmed' ? (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                          ) : indiaInfo.gstInvoices.status === 'not_supported' ? (
                            <XCircle className="h-3.5 w-3.5 text-amber-800 shrink-0" aria-hidden="true" />
                          ) : (
                            <HelpCircle className="h-3.5 w-3.5 text-muted-foreground shrink-0" aria-hidden="true" />
                          )}
                          <span className="leading-snug">{indiaInfo.gstInvoices.label}</span>
                        </div>
                      </div>
                      <p className="text-[11px] text-muted-foreground pt-0.5">
                        Entity: {india?.legal_contracting_entity?.trim() || 'Not documented'}
                      </p>
                    </div>
                  </CardContent>

                  <CardFooter className="pt-3 border-t border-border/60 flex items-center gap-2">
                    <Button asChild variant="outline" size="sm" className="flex-1 text-xs font-medium">
                      <Link href={`/software/${product.slug}`} className="flex items-center justify-center gap-1.5">
                        <span>View Profile</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button
                      type="button"
                      variant={compareSlugs.includes(product.slug) ? 'default' : 'ghost'}
                      size="sm"
                      className="text-xs font-medium shrink-0"
                      onClick={() => toggleCompareSlug(product.slug)}
                      aria-pressed={compareSlugs.includes(product.slug)}
                    >
                      <GitCompare className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
                      {compareSlugs.includes(product.slug) ? 'Selected' : 'Compare'}
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>

          <VendorContactPathway variant="inline" />
        </div>
      )}
    </div>
  );
}
