import { z } from 'zod';
import * as publishedCatalogue from '@/lib/data/catalogue';
import {
  getPrototypeDemoCatalogueMetadata,
  getPrototypeDemoIndiaSuitability,
  getPrototypeDemoIntegrations,
  getPrototypeDemoPricingPlans,
  getPrototypeDemoProducts,
} from '@/lib/prototype/demo-catalogue';
import type {
  PublicCatalogueMetadata,
  PublicIndiaSuitability,
  PublicIntegration,
  PublicPricingPlan,
  PublicProduct,
} from '@/types/catalogue';

export const StackCatalogModeSchema = z.enum(['published', 'prototype_demo']);
export type StackCatalogMode = z.infer<typeof StackCatalogModeSchema>;

export interface StackCatalogProvider {
  mode: StackCatalogMode;
  getCatalogueMetadata: () => PublicCatalogueMetadata;
  getPublishedProducts: () => PublicProduct[];
  getPublishedPricingPlans: (productSlug: string) => PublicPricingPlan[];
  getPublishedIntegrations: (productSlug: string) => PublicIntegration[];
  getPublishedIndiaSuitability: (productSlug: string) => PublicIndiaSuitability | null;
}

/**
 * Resolves the server-side catalogue source for Stack Builder engines.
 *
 * Security & test compatibility invariants:
 * - Default `'published'` mode calls methods on `@/lib/data/catalogue` directly so
 *   Layer 4 zero-clearance governance and Vitest `vi.spyOn(catalogue, ...)` hooks work unchanged.
 * - `'prototype_demo'` mode is strictly opt-in and reads only the separated synthetic
 *   demonstration fixtures (`src/lib/prototype/demo-catalogue.ts`), never touching
 *   `data/research/**` or `catalogue_governance.json`.
 */
export function resolveStackCatalogProvider(
  mode: StackCatalogMode = 'published'
): StackCatalogProvider {
  if (mode === 'prototype_demo') {
    return {
      mode: 'prototype_demo',
      getCatalogueMetadata: () => getPrototypeDemoCatalogueMetadata(),
      getPublishedProducts: () => getPrototypeDemoProducts(),
      getPublishedPricingPlans: (productSlug) => getPrototypeDemoPricingPlans(productSlug),
      getPublishedIntegrations: (productSlug) => getPrototypeDemoIntegrations(productSlug),
      getPublishedIndiaSuitability: (productSlug) => getPrototypeDemoIndiaSuitability(productSlug),
    };
  }

  return {
    mode: 'published',
    getCatalogueMetadata: () => publishedCatalogue.getCatalogueMetadata(),
    getPublishedProducts: () => publishedCatalogue.getPublishedProducts(),
    getPublishedPricingPlans: (productSlug) =>
      publishedCatalogue.getPublishedPricingPlans(productSlug),
    getPublishedIntegrations: (productSlug) =>
      publishedCatalogue.getPublishedIntegrations(productSlug),
    getPublishedIndiaSuitability: (productSlug) =>
      publishedCatalogue.getPublishedIndiaSuitability(productSlug),
  };
}
