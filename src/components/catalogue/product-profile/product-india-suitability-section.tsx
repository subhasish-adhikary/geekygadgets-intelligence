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
        <h2
          id="india-suitability-heading"
          className="text-2xl font-bold tracking-tight leading-[1.2] text-foreground"
        >
          India Market Suitability
        </h2>
        <div className="border border-border bg-surface p-8 text-center text-[15px] leading-[1.6] text-muted-foreground">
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
          variant="outline"
          className="gap-1 rounded-sm border-emerald-700/35 bg-emerald-50 text-[13px] font-medium text-emerald-900"
        >
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{confirmedLabel}</span>
        </Badge>
      );
    }
    if (status === 'not_supported') {
      return (
        <Badge
          variant="outline"
          className="gap-1 rounded-sm border-amber-700/35 bg-amber-50 text-[13px] font-medium text-amber-900"
        >
          <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{unsupportedLabel}</span>
        </Badge>
      );
    }
    return (
      <Badge
        variant="outline"
        className="gap-1 rounded-sm border-slate-300 bg-slate-100 text-[13px] font-medium text-slate-700"
      >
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
    <section aria-labelledby="india-suitability-heading" className="space-y-5">
      <div className="space-y-1">
        <h2
          id="india-suitability-heading"
          className="text-2xl font-bold tracking-tight leading-[1.2] text-foreground"
        >
          India Market Suitability
        </h2>
        <p className="text-[15px] leading-[1.6] text-muted-foreground">
          Procurement and operational parameters for Indian businesses and cross-border buyers. INR billing and GST invoicing are tracked separately.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-border bg-surface">
        {/* Attribute 1: INR Billing */}
        <div className="border-r border-b border-border bg-surface p-5 space-y-2.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3 className="flex items-center gap-1.5 text-[13px] font-mono font-medium uppercase tracking-wide leading-[1.4] text-muted-foreground">
              <CreditCard className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              INR Billing Support
            </h3>
            {renderStatusBadge(inrStatus, 'Supported', 'Not supported', 'Unknown')}
          </div>
          <p className="text-[15px] leading-[1.6] text-muted-foreground">
            {inrStatus === 'confirmed'
              ? 'INR billing is documented as supported.'
              : inrStatus === 'not_supported'
              ? 'INR billing is documented as not supported.'
              : 'INR billing support is not documented or unverified.'}
          </p>
        </div>

        {/* Attribute 2: GST Invoices */}
        <div className="border-r border-b border-border bg-surface p-5 space-y-2.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3 className="flex items-center gap-1.5 text-[13px] font-mono font-medium uppercase tracking-wide leading-[1.4] text-muted-foreground">
              <FileText className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              GST Invoicing
            </h3>
            {renderStatusBadge(gstStatus, 'Available', 'Not available', 'Unknown')}
          </div>
          <p className="text-[15px] leading-[1.6] text-muted-foreground">
            {gstStatus === 'confirmed'
              ? 'GST invoice availability is documented as available.'
              : gstStatus === 'not_supported'
              ? 'GST invoices are documented as not available.'
              : 'GST invoice availability is not documented or unverified.'}
          </p>
        </div>

        {/* Attribute 3: Legal Contracting Entity */}
        <div className="border-r border-b border-border bg-surface p-5 space-y-2">
          <h3 className="flex items-center gap-1.5 text-[13px] font-mono font-medium uppercase tracking-wide leading-[1.4] text-muted-foreground">
            <Building2 className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            Legal Contracting Entity
          </h3>
          <p className="text-[15px] font-medium leading-[1.6] text-foreground">
            {suitability.legal_contracting_entity?.trim() || 'Not documented'}
          </p>
        </div>

        {/* Attribute 4: Support Region & Hours */}
        <div className="border-r border-b border-border bg-surface p-5 space-y-2">
          <h3 className="flex items-center gap-1.5 text-[13px] font-mono font-medium uppercase tracking-wide leading-[1.4] text-muted-foreground">
            <Clock className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            Support Region &amp; Hours
          </h3>
          <p className="text-[15px] font-medium leading-[1.6] text-foreground">
            {renderSupportHours()}
          </p>
        </div>

        {/* Attribute 5: India Data Coverage */}
        <div className="border-r border-b border-border bg-surface p-5 space-y-2">
          <h3 className="flex items-center gap-1.5 text-[13px] font-mono font-medium uppercase tracking-wide leading-[1.4] text-muted-foreground">
            <Database className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            India Data Coverage
          </h3>
          <p className="text-[15px] font-medium leading-[1.6] text-foreground">
            {suitability.india_data_coverage?.trim() || 'Not documented'}
          </p>
        </div>

        {/* Attribute 6: Data Residency Options */}
        <div className="border-r border-b border-border bg-surface p-5 space-y-2">
          <h3 className="flex items-center gap-1.5 text-[13px] font-mono font-medium uppercase tracking-wide leading-[1.4] text-muted-foreground">
            <Server className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            Data Residency Options
          </h3>
          <p className="text-[15px] font-medium leading-[1.6] text-foreground">
            {suitability.data_residency_options?.trim() || 'Not documented'}
          </p>
        </div>

        {/* Attribute 7: Local Availability */}
        <div className="border-r border-b border-border bg-surface p-5 space-y-2 sm:col-span-2 lg:col-span-3">
          <h3 className="flex items-center gap-1.5 text-[13px] font-mono font-medium uppercase tracking-wide leading-[1.4] text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            Local Availability
          </h3>
          <p className="text-[15px] font-medium leading-[1.6] text-foreground">
            {suitability.local_availability?.trim() || 'Not documented'}
          </p>
        </div>
      </div>
    </section>
  );
}
