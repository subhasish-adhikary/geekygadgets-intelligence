import { z } from 'zod';
import type { CapabilityId } from '@/types/capability';

export type { CapabilityId };

/**
 * Canonical capability identifiers for Stack Builder.
 *
 * Derived from existing GTM categories and requirement presets. These IDs are
 * the only values permitted for canonical capability matching. Display labels
 * remain free-form strings and are NOT used for matching.
 *
 * Naming convention: `<domain>.<capability>` (lowercase, dotted, no spaces).
 */
export const CAPABILITY_IDS = {
  CRM_PIPELINE: 'crm.pipeline',
  CRM_CONTACT_MANAGEMENT: 'crm.contact_management',
  CRM_DEAL_MANAGEMENT: 'crm.deal_management',
  SALES_EMAIL_SEQUENCING: 'sales.email_sequencing',
  SALES_OUTBOUND: 'sales.outbound',
  PROSPECTING_CONTACT_ENRICHMENT: 'prospecting.contact_enrichment',
  PROSPECTING_FIRMOGRAPHIC: 'prospecting.firmographic',
  MARKETING_EMAIL_AUTOMATION: 'marketing.email_automation',
  MARKETING_AB: 'marketing.abm',
  AUTOMATION_WORKFLOW_EXECUTION: 'automation.workflow_execution',
  AUTOMATION_WEBHOOK: 'automation.webhook',
  ANALYTICS_FUNNEL: 'analytics.funnel_analysis',
  ANALYTICS_ATTRIBUTION: 'analytics.attribution',
  ANALYTICS_PRODUCT: 'analytics.product',
  INTEGRATION_API_ACCESS: 'integration.api_access',
  INTEGRATION_WEBHOOK: 'integration.webhook',
  INTEGRATION_IPAAS: 'integration.ipaas',
} as const;

export const CAPABILITY_ID_VALUES = Object.values(CAPABILITY_IDS) as readonly CapabilityId[];

export const CapabilityIdSchema = z.enum(
  CAPABILITY_ID_VALUES as [CapabilityId, ...CapabilityId[]]
);

export function isCapabilityId(value: unknown): value is CapabilityId {
  return typeof value === 'string' && (CAPABILITY_ID_VALUES as readonly string[]).includes(value);
}

/**
 * Maps a free-form display capability label to a canonical ID when an exact,
 * registered alias exists. Returns null otherwise. This is a lookup aid only;
 * it does NOT perform wording-based matching.
 */
const CAPABILITY_ALIASES: Record<string, CapabilityId> = {};

export function resolveCapabilityId(label: string | null | undefined): CapabilityId | null {
  if (!label) return null;
  const normalized = label.trim().toLowerCase();
  return CAPABILITY_ALIASES[normalized] ?? (isCapabilityId(normalized) ? (normalized as CapabilityId) : null);
}
