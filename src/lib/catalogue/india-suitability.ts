import type { PublicIndiaSuitability } from '@/types/catalogue';

export interface IndiaSuitabilityIndicator {
  status: 'confirmed' | 'not_supported' | 'unknown';
  label: string;
  variant: 'secondary' | 'outline' | 'default';
  isSupported: boolean;
  isAvailable?: boolean;
}

export interface IndiaSuitabilitySummary {
  inrBilling: IndiaSuitabilityIndicator;
  gstInvoices: IndiaSuitabilityIndicator;
}

/**
 * Resolves verified India attribute status from status enum and boolean flag.
 *
 * Rules:
 * - When both exist:
 *   - Consistent `confirmed` / `true` -> `confirmed`
 *   - Consistent `not_supported` / `false` -> `not_supported`
 *   - Unknown, null, or contradictory combinations (e.g. `confirmed` + `false`, `not_supported` + `true`, `unknown` + `true/false`) -> `unknown`
 * - When only one is supplied, retains expected behavior:
 *   - Enum: `confirmed` -> `confirmed`, `not_supported` -> `not_supported`, else `unknown`
 *   - Boolean: `true` -> `confirmed`, `false` -> `not_supported`
 * - When neither is supplied, returns `unknown`.
 */
export function resolveIndiaAttributeStatus(
  statusEnum?: 'confirmed' | 'not_supported' | 'unknown' | null,
  booleanFlag?: boolean | null
): 'confirmed' | 'not_supported' | 'unknown' {
  const hasEnum = statusEnum !== undefined && statusEnum !== null;
  const hasBool = booleanFlag !== undefined && booleanFlag !== null;

  if (hasEnum && hasBool) {
    if (statusEnum === 'confirmed' && booleanFlag === true) {
      return 'confirmed';
    }
    if (statusEnum === 'not_supported' && booleanFlag === false) {
      return 'not_supported';
    }
    return 'unknown';
  }

  if (hasEnum) {
    if (statusEnum === 'confirmed') return 'confirmed';
    if (statusEnum === 'not_supported') return 'not_supported';
    return 'unknown';
  }

  if (hasBool) {
    if (booleanFlag === true) return 'confirmed';
    if (booleanFlag === false) return 'not_supported';
    return 'unknown';
  }

  return 'unknown';
}

/**
 * Evaluates verified India suitability indicators for a software product.
 * 
 * Rules:
 * 1. Displays individual verified attributes for INR billing and GST invoices.
 * 2. Distinguishes confirmed, unsupported, and unknown states.
 * 3. Never infers overall suitability from one attribute.
 * 4. Never creates badges from internal research data without affirmative clearance.
 */
export function getIndiaSuitabilityIndicators(
  record?: PublicIndiaSuitability | null
): IndiaSuitabilitySummary {
  // INR Billing Evaluation
  const inrStatus = resolveIndiaAttributeStatus(
    record?.inr_billing_status,
    record?.inr_billing_supported
  );

  const inrBilling: IndiaSuitabilityIndicator = {
    status: inrStatus,
    label:
      inrStatus === 'confirmed'
        ? 'INR Billing: Supported'
        : inrStatus === 'not_supported'
        ? 'INR Billing: Not supported'
        : 'INR Billing: Unknown',
    variant: inrStatus === 'confirmed' ? 'secondary' : 'outline',
    isSupported: inrStatus === 'confirmed',
  };

  // GST Invoices Evaluation
  const gstStatus = resolveIndiaAttributeStatus(
    record?.gst_invoice_status,
    record?.gst_invoice_supported
  );

  const gstInvoices: IndiaSuitabilityIndicator = {
    status: gstStatus,
    label:
      gstStatus === 'confirmed'
        ? 'GST Invoices: Available'
        : gstStatus === 'not_supported'
        ? 'GST Invoices: Not available'
        : 'GST Invoices: Unknown',
    variant: gstStatus === 'confirmed' ? 'secondary' : 'outline',
    isSupported: gstStatus === 'confirmed',
    isAvailable: gstStatus === 'confirmed',
  };

  return {
    inrBilling,
    gstInvoices,
  };
}
