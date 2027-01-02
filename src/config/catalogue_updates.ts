import { z } from 'zod';

/**
 * Explicit, manually maintained catalogue publication update log.
 *
 * How to record a new publication batch:
 * 1. Prepend a new entry at index 0 of `CATALOGUE_UPDATE_HISTORY`.
 * 2. List only real, published product slugs in `addedProductSlugs`.
 * 3. Do NOT compute additions by diffing totals or include unpublished/demo slugs.
 *
 * At build time, `getLatestCatalogueUpdate()` cross-checks `addedProductSlugs`
 * against the live published catalogue so unverified, duplicate, or synthetic
 * slugs are never counted.
 */
export const CatalogueUpdateRecordSchema = z.object({
  id: z.string().min(1),
  updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use ISO YYYY-MM-DD date format'),
  reportingPeriod: z.string().min(1),
  headlineLabel: z.string().min(1),
  addedProductSlugs: z.array(z.string().min(1)),
  summary: z.string().min(1).optional(),
});

export type CatalogueUpdateRecord = z.infer<typeof CatalogueUpdateRecordSchema>;

const RAW_CATALOGUE_UPDATE_HISTORY: readonly CatalogueUpdateRecord[] = [
  {
    id: '2026-12-21-tool-directory-launch',
    updatedAt: '2026-12-21',
    reportingPeriod: 'Tool directory launch',
    headlineLabel: 'tools available',
    addedProductSlugs: [
      'freshsales',
      'clay',
      'instantly',
      'pabbly-connect',
      'mixpanel',
      'zoho-crm',
      'apollo',
      'smartlead',
      'customer-io',
      'make',
      'hubspot-crm',
      'pipedrive',
      'zoominfo',
      'amplitude',
      'n8n',
      'plausible-analytics',
      'posthog',
      'workato',
      'zapier',
    ],
    summary: 'Our first collection of reviewed software tools.',
  },
];

export const CATALOGUE_UPDATE_HISTORY: readonly CatalogueUpdateRecord[] =
  RAW_CATALOGUE_UPDATE_HISTORY.map((entry) => CatalogueUpdateRecordSchema.parse(entry));
