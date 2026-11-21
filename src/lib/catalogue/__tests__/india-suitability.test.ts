import { describe, it, expect } from 'vitest';
import { getIndiaSuitabilityIndicators } from '../india-suitability';
import type { PublicIndiaSuitability } from '@/types/catalogue';

describe('getIndiaSuitabilityIndicators', () => {
  it('correctly formats confirmed attributes for INR billing and GST invoicing', () => {
    const record: PublicIndiaSuitability = {
      product_slug: 'zoho-crm',
      inr_billing_status: 'confirmed',
      gst_invoice_status: 'confirmed',
    };

    const indicators = getIndiaSuitabilityIndicators(record);

    expect(indicators.inrBilling.status).toBe('confirmed');
    expect(indicators.inrBilling.label).toBe('INR Billing: Supported');
    expect(indicators.inrBilling.isSupported).toBe(true);
    expect(indicators.inrBilling.variant).toBe('secondary');

    expect(indicators.gstInvoices.status).toBe('confirmed');
    expect(indicators.gstInvoices.label).toBe('GST Invoices: Available');
    expect(indicators.gstInvoices.isAvailable).toBe(true);
    expect(indicators.gstInvoices.variant).toBe('secondary');
  });

  it('correctly formats unsupported attributes', () => {
    const record: PublicIndiaSuitability = {
      product_slug: 'foreign-tool',
      inr_billing_status: 'not_supported',
      gst_invoice_status: 'not_supported',
    };

    const indicators = getIndiaSuitabilityIndicators(record);

    expect(indicators.inrBilling.status).toBe('not_supported');
    expect(indicators.inrBilling.label).toBe('INR Billing: Not supported');
    expect(indicators.inrBilling.isSupported).toBe(false);

    expect(indicators.gstInvoices.status).toBe('not_supported');
    expect(indicators.gstInvoices.label).toBe('GST Invoices: Not available');
    expect(indicators.gstInvoices.isAvailable).toBe(false);
  });

  it('correctly formats unknown attributes', () => {
    const record: PublicIndiaSuitability = {
      product_slug: 'uncertain-tool',
      inr_billing_status: 'unknown',
      gst_invoice_status: 'unknown',
    };

    const indicators = getIndiaSuitabilityIndicators(record);

    expect(indicators.inrBilling.status).toBe('unknown');
    expect(indicators.inrBilling.label).toBe('INR Billing: Unknown');
    expect(indicators.inrBilling.isSupported).toBe(false);

    expect(indicators.gstInvoices.status).toBe('unknown');
    expect(indicators.gstInvoices.label).toBe('GST Invoices: Unknown');
    expect(indicators.gstInvoices.isAvailable).toBe(false);
  });

  it('gracefully handles null and undefined suitability records as unknown', () => {
    const nullIndicators = getIndiaSuitabilityIndicators(null);
    expect(nullIndicators.inrBilling.status).toBe('unknown');
    expect(nullIndicators.inrBilling.label).toBe('INR Billing: Unknown');
    expect(nullIndicators.gstInvoices.status).toBe('unknown');
    expect(nullIndicators.gstInvoices.label).toBe('GST Invoices: Unknown');

    const undefIndicators = getIndiaSuitabilityIndicators(undefined);
    expect(undefIndicators.inrBilling.status).toBe('unknown');
    expect(undefIndicators.gstInvoices.status).toBe('unknown');
  });

  it('supports boolean flag fallbacks without fabricating data', () => {
    const record: PublicIndiaSuitability = {
      product_slug: 'flagged-tool',
      inr_billing_supported: true,
      gst_invoice_supported: false,
    };

    const indicators = getIndiaSuitabilityIndicators(record);

    expect(indicators.inrBilling.status).toBe('confirmed');
    expect(indicators.inrBilling.label).toBe('INR Billing: Supported');
    expect(indicators.gstInvoices.status).toBe('not_supported');
    expect(indicators.gstInvoices.label).toBe('GST Invoices: Not available');
  });
});
