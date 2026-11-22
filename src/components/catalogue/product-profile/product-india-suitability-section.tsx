import * as React from 'react';
import {
  CreditCard,
  FileText,
  Building2,
  Clock,
  Database,
  Server,
  MapPin,
  CheckCircle2,
  XCircle,
  HelpCircle,
} from 'lucide-react';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { PublicIndiaSuitability } from '@/types/catalogue';
import { resolveIndiaAttributeStatus } from '@/lib/catalogue/india-suitability';

export interface ProductIndiaSuitabilitySectionProps {
  suitability: PublicIndiaSuitability | null;
}

export function ProductIndiaSuitabilitySection({
  suitability,
}: ProductIndiaSuitabilitySectionProps) {
  if (!suitability) {
    return (
      <section aria-labelledby="india-suitability-heading" className="space-y-4">
        <h2 id="india-suitability-heading" className="text-xl font-bold tracking-tight text-foreground">
          India Market Suitability
        </h2>
        <div className="rounded-lg border border-border bg-card p-6 text-center text-sm text-muted-foreground">
          No verified India-market operational data has been published for this product.
        </div>
      </section>
    );
  }

  // 1. INR Billing Status
  const inrStatus = resolveIndiaAttributeStatus(
    suitability.inr_billing_status,
    suitability.inr_billing_supported
  );

  // 2. GST Invoicing Status
  const gstStatus = resolveIndiaAttributeStatus(
    suitability.gst_invoice_status,
    suitability.gst_invoice_supported
  );

  // Helper for rendering 3-state badge for billing/tax
  const renderStatusBadge = (
    status: 'confirmed' | 'not_supported' | 'unknown',
    confirmedLabel: string,
    unsupportedLabel: string,
    unknownLabel: string
  ) => {
    if (status === 'confirmed') {
      return (
        <Badge
          variant="secondary"
          className="gap-1 font-normal border-emerald-500/20 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
        >
          <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span>{confirmedLabel}</span>
        </Badge>
      );
    }
    if (status === 'not_supported') {
      return (
        <Badge
          variant="outline"
          className="gap-1 font-normal border-amber-500/30 bg-amber-50/50 dark:bg-amber-950/20 text-amber-800 dark:text-amber-300"
        >
          <XCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span>{unsupportedLabel}</span>
        </Badge>
      );
    }
    return (
      <Badge variant="outline" className="gap-1 font-normal text-muted-foreground">
        <HelpCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>{unknownLabel}</span>
      </Badge>
    );
  };

  // Support region & hours formatting
  const renderSupportHours = () => {
    const region = suitability.support_region?.trim();
    const hours = suitability.support_hours?.trim();
    if (region && hours) {
      return `${region} (${hours})`;
    }
    if (region) return region;
    if (hours) return hours;
    return 'Not documented';
  };

  return (
    <section aria-labelledby="india-suitability-heading" className="space-y-4">
      <div className="space-y-1">
        <h2 id="india-suitability-heading" className="text-xl font-bold tracking-tight text-foreground">
          India Market Suitability
        </h2>
        <p className="text-sm text-muted-foreground">
          Verified procurement and operational parameters for Indian businesses and cross-border buyers.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Attribute 1: INR Billing */}
        <Card className="border-border bg-card shadow-sm">
          <CardHeader className="p-4 pb-2">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <CreditCard className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                INR Billing Support
              </span>
              {renderStatusBadge(
                inrStatus,
                'Supported',
                'Not supported',
                'Unknown'
              )}
            </div>
          </CardHeader>
          <CardContent className="p-4 pt-1 text-xs text-muted-foreground">
            {inrStatus === 'confirmed'
              ? 'Native INR pricing and invoicing available for Indian accounts.'
              : inrStatus === 'not_supported'
              ? 'Billing processed in foreign currency without native INR support.'
              : 'INR billing capability is unverified or not documented.'}
          </CardContent>
        </Card>

        {/* Attribute 2: GST Invoices */}
        <Card className="border-border bg-card shadow-sm">
          <CardHeader className="p-4 pb-2">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <FileText className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                GST Invoicing
              </span>
              {renderStatusBadge(
                gstStatus,
                'Available',
                'Not available',
                'Unknown'
              )}
            </div>
          </CardHeader>
          <CardContent className="p-4 pt-1 text-xs text-muted-foreground">
            {gstStatus === 'confirmed'
              ? 'GST-compliant tax invoices provided with buyer GSTIN recognition.'
              : gstStatus === 'not_supported'
              ? 'GST tax invoices are not issued for subscriptions.'
              : 'GST invoice availability is unverified or not documented.'}
          </CardContent>
        </Card>

        {/* Attribute 3: Legal Contracting Entity */}
        <Card className="border-border bg-card shadow-sm">
          <CardHeader className="p-4 pb-2">
            <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Building2 className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              Legal Contracting Entity
            </span>
          </CardHeader>
          <CardContent className="p-4 pt-1">
            <p className="text-xs font-medium text-foreground">
              {suitability.legal_contracting_entity?.trim() || 'Not documented'}
            </p>
          </CardContent>
        </Card>

        {/* Attribute 4: Support Region & Hours */}
        <Card className="border-border bg-card shadow-sm">
          <CardHeader className="p-4 pb-2">
            <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Clock className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              Support Region & Hours
            </span>
          </CardHeader>
          <CardContent className="p-4 pt-1">
            <p className="text-xs font-medium text-foreground">
              {renderSupportHours()}
            </p>
          </CardContent>
        </Card>

        {/* Attribute 5: India Data Coverage */}
        <Card className="border-border bg-card shadow-sm">
          <CardHeader className="p-4 pb-2">
            <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Database className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              India Data Coverage
            </span>
          </CardHeader>
          <CardContent className="p-4 pt-1">
            <p className="text-xs font-medium text-foreground">
              {suitability.india_data_coverage?.trim() || 'Not documented'}
            </p>
          </CardContent>
        </Card>

        {/* Attribute 6: Data Residency Options */}
        <Card className="border-border bg-card shadow-sm">
          <CardHeader className="p-4 pb-2">
            <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Server className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              Data Residency Options
            </span>
          </CardHeader>
          <CardContent className="p-4 pt-1">
            <p className="text-xs font-medium text-foreground">
              {suitability.data_residency_options?.trim() || 'Not documented'}
            </p>
          </CardContent>
        </Card>

        {/* Attribute 7: Local Availability */}
        <Card className="border-border bg-card shadow-sm sm:col-span-2 lg:col-span-3">
          <CardHeader className="p-4 pb-2">
            <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              Local Availability
            </span>
          </CardHeader>
          <CardContent className="p-4 pt-1">
            <p className="text-xs font-medium text-foreground">
              {suitability.local_availability?.trim() || 'Not documented'}
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
