import * as React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Building2,
  ExternalLink,
  Layers,
  Code2,
  CheckCircle2,
  CreditCard,
  Ban,
  HelpCircle,
  GitCompare,
  Wrench,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ProductLogo } from '@/components/catalogue/product-logo';
import { isExampleDemoUrl } from '@/lib/catalogue/labels';
import type { PublicProduct, PublicVendor } from '@/types/catalogue';

export interface ProductProfileHeroProps {
  product: PublicProduct;
  vendor?: PublicVendor | null;
  isDemoMode?: boolean;
}

export function ProductProfileHero({ product, vendor, isDemoMode = false }: ProductProfileHeroProps) {
  // Determine API status presentation.
  // Rules:
  //   1. Only show "Public API Documented" when api_status is explicitly 'Documented Public API'.
  //      Never infer from api_available === true alone.
  //   2. 'Private / Partner API only' → "Partner API Only".
  //   3. 'No API / Undocumented' with api_available === false (vendor confirms no API) → "No Public API".
  //      'No API / Undocumented' otherwise (documentation absent but existence uncertain) → "API Documentation Unavailable".
  //   4. Missing/unknown api_status → render nothing; do not infer from api_available.
  const renderApiBadge = () => {
    if (product.api_status === 'Documented Public API') {
      return (
        <Badge
          variant="secondary"
          className="gap-1 font-normal border-emerald-500/20 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
        >
          <Code2 className="h-3 w-3" />
          <span>Public API Documented</span>
        </Badge>
      );
    }
    if (product.api_status === 'Private / Partner API only') {
      return (
        <Badge variant="outline" className="gap-1 font-normal text-muted-foreground">
          <Code2 className="h-3 w-3" />
          <span>Partner API Only</span>
        </Badge>
      );
    }
    if (product.api_status === 'No API / Undocumented') {
      if (product.api_available === false) {
        // Vendor explicitly confirms no API exists.
        return (
          <Badge variant="outline" className="gap-1 font-normal text-muted-foreground">
            <Ban className="h-3 w-3" />
            <span>No Public API</span>
          </Badge>
        );
      }
      // Documentation is unavailable but API existence is not confirmed absent.
      return (
        <Badge variant="outline" className="gap-1 font-normal text-muted-foreground">
          <HelpCircle className="h-3 w-3" />
          <span>API Documentation Unavailable</span>
        </Badge>
      );
    }
    // api_status absent or unrecognised: preserve as unknown — do not infer from api_available.
    return null;
  };

  // Determine Free Trial status presentation
  const renderTrialBadge = () => {
    if (product.trial_status === 'Credit Card Required Trial') {
      return (
        <Badge
          variant="outline"
          className="gap-1 font-normal border-amber-500/30 text-amber-800 dark:text-amber-300"
        >
          <CreditCard className="h-3 w-3" />
          <span>Trial (Credit Card Required)</span>
        </Badge>
      );
    }
    if (product.trial_status === 'No Trial' || product.free_trial_available === false) {
      return (
        <Badge variant="outline" className="gap-1 font-normal text-muted-foreground">
          <span>No Free Trial</span>
        </Badge>
      );
    }
    if (product.trial_status === 'Free Trial Available' || product.free_trial_available === true) {
      return (
        <Badge variant="secondary" className="gap-1 font-normal">
          <span>Free Trial Available</span>
        </Badge>
      );
    }
    if (product.trial_status === 'Unknown') {
      return (
        <Badge variant="outline" className="gap-1 font-normal text-muted-foreground">
          <HelpCircle className="h-3 w-3" />
          <span>Trial Status Unknown</span>
        </Badge>
      );
    }
    return null;
  };

  return (
    <header className="space-y-6">
      {/* Back to Catalogue Link */}
      <div>
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="gap-1.5 text-muted-foreground hover:text-foreground -ml-2.5"
        >
          <Link href="/software">
            <ArrowLeft className="h-4 w-4" />
            Back to Software Catalogue
          </Link>
        </Button>
      </div>

      {/* Main Editorial Hero Panel */}
      <div className="border border-border bg-surface p-6 sm:p-8 space-y-6 border-t-2 border-t-primary">
        {/* Top Meta Row: Category & Vendor */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-[13px] leading-[1.4]">
            <Badge variant="outline" className="font-medium text-foreground">
              {product.category}
            </Badge>
            {isDemoMode && (
              <Badge
                variant="outline"
                className="font-medium border-amber-500/40 bg-amber-50/70 text-amber-800"
              >
                Synthetic Demonstration Fixture
              </Badge>
            )}

            {vendor && (
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {vendor.website_url && !isExampleDemoUrl(vendor.website_url) ? (
                  <a
                    href={vendor.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground hover:underline inline-flex items-center gap-1"
                  >
                    {vendor.name}
                    <ExternalLink className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-medium text-foreground">{vendor.name}</span>
                )}
                {vendor.hq_country && (
                  <span className="text-muted-foreground">({vendor.hq_country})</span>
                )}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button asChild variant="outline" size="sm" className="gap-1.5">
              <Link href={`/compare?products=${encodeURIComponent(product.slug)}`}>
                <GitCompare className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Compare alternatives</span>
              </Link>
            </Button>
            <Button asChild size="sm" className="gap-1.5">
              <Link href={`/stack-builder?product=${encodeURIComponent(product.slug)}`}>
                <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Evaluate in Stack Builder</span>
              </Link>
            </Button>
            {/* External Product Website Link (suppressed for RFC 2606 .example demo placeholders) */}
            {product.product_url && (
              isExampleDemoUrl(product.product_url) ? (
                <Badge
                  variant="outline"
                  className="text-[13px] font-mono text-muted-foreground py-1"
                >
                  Illustrative Demo URL (Placeholder)
                </Badge>
              ) : (
                <Button asChild variant="outline" size="sm" className="gap-1.5">
                  <a
                    href={product.product_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit official website for ${product.name}`}
                  >
                    <span>Visit Official Website</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </Button>
              )
            )}
          </div>
        </div>

        {/* Product Identity with Mark & Title */}
        <div className="flex items-start gap-4">
          <ProductLogo slug={product.slug} name={product.name} size="lg" />
          <div className="space-y-2 min-w-0 flex-1">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] text-foreground">
              {product.name}
            </h1>
            <p className="text-[15px] sm:text-base text-muted-foreground leading-[1.6] max-w-3xl">
              {product.description}
            </p>
          </div>
        </div>

        {/* Operational Attributes & Status Badges */}
        <div className="pt-4 border-t border-border/70 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-[13px] leading-[1.4]">
            {/* Deployment Type */}
            {product.deployment_type && (
              <Badge variant="secondary" className="gap-1 font-normal">
                <Layers className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
                <span>{product.deployment_type}</span>
              </Badge>
            )}

            {/* API Status */}
            {renderApiBadge()}

            {/* Free Plan Availability */}
            {product.free_plan_available === true && (
              <Badge
                variant="secondary"
                className="gap-1 font-normal border-emerald-500/20 bg-emerald-500/10 text-emerald-800"
              >
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                <span>Free Plan Available</span>
              </Badge>
            )}

            {/* Trial Status */}
            {renderTrialBadge()}
          </div>

          <a
            href="#verification-heading"
            className="inline-flex min-h-7 items-center text-[13px] leading-[1.4] font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            Report correction or claim profile &rarr;
          </a>
        </div>
      </div>
    </header>
  );
}
