import type { PublicPricingPlan } from '@/types/catalogue';

const MECHANISM_LABELS: Record<string, string> = {
  native: 'Native Integration',
  'native integration': 'Native Integration',
  public_api: 'Public REST / GraphQL API',
  webhook: 'Webhook',
  third_party_connector: 'Third-party Connector',
  custom: 'Custom Build',
};

const TRIGGER_MODEL_LABELS: Record<string, string> = {
  real_time: 'Real-time',
  'real-time': 'Real-time',
  event_driven: 'Event-driven',
  'event-driven': 'Event-driven',
  event: 'Event-driven',
  scheduled: 'Scheduled',
  manual: 'Manual',
  polling: 'Polling',
  mixed: 'Mixed',
  unknown: 'Unknown',
};

const PRICING_STATUS_LABELS: Record<string, string> = {
  listed: 'Publicly listed',
  'publicly listed': 'Publicly listed',
  quote_required: 'Custom / quote-based',
  contact_sales: 'Custom / quote-based',
  'custom / quote-based': 'Custom / quote-based',
};

/**
 * Formats an integration mechanism identifier into a human-readable UI label.
 */
export function formatIntegrationMechanism(value?: string | null): string {
  if (!value || !value.trim()) return 'Mechanism unverified';
  const normalized = value.trim().toLowerCase();
  return MECHANISM_LABELS[normalized] ?? value.trim();
}

/**
 * Formats an integration trigger model identifier into a human-readable UI label.
 */
export function formatTriggerModel(value?: string | null): string {
  if (!value || !value.trim()) return 'Not specified';
  const normalized = value.trim().toLowerCase();
  return TRIGGER_MODEL_LABELS[normalized] ?? value.trim();
}

/**
 * Returns true when pricing status explicitly declares quote/contact-sales pricing.
 */
export function isQuoteBasedPricingStatus(status?: string | null): boolean {
  if (!status || !status.trim()) return false;
  const normalized = status.trim().toLowerCase();
  return (
    normalized === 'custom / quote-based' ||
    normalized === 'quote_required' ||
    normalized === 'contact_sales'
  );
}

/**
 * Formats raw pricing_status enums consistently while preserving verification caveats.
 */
export function formatPricingStatusLabel(status?: string | null): string {
  if (!status || !status.trim()) return '';
  const normalized = status.trim().toLowerCase();
  return PRICING_STATUS_LABELS[normalized] ?? status.trim();
}

/**
 * Returns true when a URL belongs to an illustrative RFC 2606 `.example` placeholder domain.
 */
export function isExampleDemoUrl(rawUrl?: string | null): boolean {
  if (!rawUrl || !rawUrl.trim()) return false;
  try {
    const parsed = new URL(rawUrl.trim());
    const host = parsed.hostname.toLowerCase();
    return host === 'example.com' || host === 'example.org' || host === 'example.net' || host.endsWith('.example');
  } catch {
    return false;
  }
}

/**
 * Computes distinct uppercase currency codes prioritizing paid numeric tiers so $0 free
 * plans do not imply multi-currency paid billing on mixed fixtures.
 */
export function getPrimaryCurrencyLabels(plans: readonly PublicPricingPlan[]): string[] {
  const paidPlans = plans.filter(
    (p) => typeof p.listed_price === 'number' && p.listed_price !== null && p.listed_price > 0
  );
  const sourcePlans = paidPlans.length > 0 ? paidPlans : plans;
  return Array.from(
    new Set(
      sourcePlans
        .map((p) => p.currency?.trim().toUpperCase())
        .filter((c): c is string => Boolean(c))
    )
  );
}
