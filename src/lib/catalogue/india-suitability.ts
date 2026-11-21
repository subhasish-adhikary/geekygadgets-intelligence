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
  let inrStatus: 'confirmed' | 'not_supported' | 'unknown' = 'unknown';
  if (record?.inr_billing_status === 'confirmed' || record?.inr_billing_supported === true) {
    inrStatus = 'confirmed';
  } else if (
    record?.inr_billing_status === 'not_supported' ||
    record?.inr_billing_supported === false
  ) {
    inrStatus = 'not_supported';
  }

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
  let gstStatus: 'confirmed' | 'not_supported' | 'unknown' = 'unknown';
  if (record?.gst_invoice_status === 'confirmed' || record?.gst_invoice_supported === true) {
    gstStatus = 'confirmed';
  } else if (
    record?.gst_invoice_status === 'not_supported' ||
    record?.gst_invoice_supported === false
  ) {
    gstStatus = 'not_supported';
  }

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
