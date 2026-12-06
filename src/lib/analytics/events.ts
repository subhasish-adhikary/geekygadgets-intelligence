import { z } from 'zod';

/**
 * Lightweight, zero-PII client product analytics instrumentation.
 *
 * Security & privacy constraints:
 * - Zero third-party analytics SaaS calls or tracking cookies.
 * - Never collects emails, domains, user names, IP addresses, or free-text search strings.
 * - Records only categorical/structural event metadata needed to observe prototype funnel behavior.
 */

export const CatalogModeAnalyticsSchema = z.enum(['published', 'prototype_demo']);

export const ProductAnalyticsEventSchema = z.discriminatedUnion('event', [
  z.object({
    event: z.literal('catalogue_search'),
    timestamp: z.string(),
    query_length: z.number().int().min(0),
    active_category: z.string(),
    result_count: z.number().int().min(0),
    catalog_mode: CatalogModeAnalyticsSchema,
  }),
  z.object({
    event: z.literal('category_filter_used'),
    timestamp: z.string(),
    category: z.string(),
    result_count: z.number().int().min(0),
    catalog_mode: CatalogModeAnalyticsSchema,
  }),
  z.object({
    event: z.literal('product_profile_viewed'),
    timestamp: z.string(),
    product_slug: z.string().min(1),
    category: z.string().min(1),
    catalog_mode: CatalogModeAnalyticsSchema,
  }),
  z.object({
    event: z.literal('compare_selection_changed'),
    timestamp: z.string(),
    selected_slugs: z.array(z.string()),
    selection_count: z.number().int().min(0),
    catalog_mode: CatalogModeAnalyticsSchema,
  }),
  z.object({
    event: z.literal('comparison_completed'),
    timestamp: z.string(),
    product_slugs: z.array(z.string()).min(2),
    product_count: z.number().int().min(2),
    catalog_mode: CatalogModeAnalyticsSchema,
  }),
  z.object({
    event: z.literal('stack_builder_started'),
    timestamp: z.string(),
    catalog_mode: CatalogModeAnalyticsSchema,
    entry_source: z.enum(['direct', 'catalogue_handoff', 'profile_handoff', 'compare_handoff']),
  }),
  z.object({
    event: z.literal('stack_recommendation_completed'),
    timestamp: z.string(),
    catalog_mode: CatalogModeAnalyticsSchema,
    total_actions: z.number().int().min(0),
    candidate_count: z.number().int().min(0),
    gap_count: z.number().int().min(0),
    outcome: z.enum(['success', 'error']),
  }),
]);

export type ProductAnalyticsEvent = z.infer<typeof ProductAnalyticsEventSchema>;

type AnalyticsPayloadMap = {
  [E in ProductAnalyticsEvent as E['event']]: Omit<E, 'event' | 'timestamp'>;
};

export const ANALYTICS_CUSTOM_EVENT_NAME = 'gg:analytics';
const MAX_BUFFERED_EVENTS = 100;
const eventBuffer: ProductAnalyticsEvent[] = [];

export function trackProductEvent<K extends keyof AnalyticsPayloadMap>(
  event: K,
  payload: AnalyticsPayloadMap[K]
): ProductAnalyticsEvent | null {
  const candidate = {
    event,
    timestamp: new Date().toISOString(),
    ...payload,
  };

  const parsed = ProductAnalyticsEventSchema.safeParse(candidate);
  if (!parsed.success) {
    return null;
  }

  eventBuffer.push(parsed.data);
  if (eventBuffer.length > MAX_BUFFERED_EVENTS) {
    eventBuffer.splice(0, eventBuffer.length - MAX_BUFFERED_EVENTS);
  }

  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(
      new CustomEvent<ProductAnalyticsEvent>(ANALYTICS_CUSTOM_EVENT_NAME, {
        detail: parsed.data,
      })
    );
  }

  return parsed.data;
}

export function getRecordedAnalyticsEvents(): readonly ProductAnalyticsEvent[] {
  return [...eventBuffer];
}

export function clearRecordedAnalyticsEvents(): void {
  eventBuffer.length = 0;
}
