import {
  PublicProduct,
  PublicVendor,
  PublicPricingPlan,
  PublicIntegration,
  PublicIndiaSuitability,
  PublicCatalogueMetadata,
  GtmCategory,
} from '@/types/catalogue';
import { ProductCapabilityEvidenceSchema, type ProductCapabilityEvidence } from '../stack-builder/capability-evidence';

// Import only from generated, sanitized public catalogue JSON files
import productsData from '@/data/catalogue/products.json';
import vendorsData from '@/data/catalogue/vendors.json';
import pricingPlansData from '@/data/catalogue/pricing_plans.json';
import integrationsData from '@/data/catalogue/integrations.json';
import indiaSuitabilityData from '@/data/catalogue/india_suitability.json';
import metadataData from '@/data/catalogue/catalogue_metadata.json';
import capabilityEvidenceData from '@/data/catalogue/capability_evidence.json';

const products: readonly PublicProduct[] = productsData as PublicProduct[];
const vendors: readonly PublicVendor[] = vendorsData as PublicVendor[];
const pricingPlans: readonly PublicPricingPlan[] = pricingPlansData as PublicPricingPlan[];
const integrations: readonly PublicIntegration[] = integrationsData as PublicIntegration[];
const indiaSuitability: readonly PublicIndiaSuitability[] = indiaSuitabilityData as PublicIndiaSuitability[];
const metadata: PublicCatalogueMetadata = metadataData as PublicCatalogueMetadata;
const capabilityEvidence: readonly ProductCapabilityEvidence[] = capabilityEvidenceData.map((e) =>
  ProductCapabilityEvidenceSchema.parse(e)
);

/**
 * Returns all affirmatively cleared and published software products.
 * Returns an empty array when no products are cleared.
 */
export function getPublishedProducts(): PublicProduct[] {
  return [...products];
}

/**
 * Retrieves a single published product by its canonical URL slug.
 * Returns null if the product is not published.
 */
export function getPublishedProductBySlug(slug: string): PublicProduct | null {
  if (!slug) return null;
  const match = products.find((p) => p.slug.toLowerCase() === slug.toLowerCase());
  return match ? { ...match } : null;
}

/**
 * Returns all published products in a given canonical B2B GTM category.
 */
export function getPublishedProductsByCategory(category: GtmCategory): PublicProduct[] {
  if (!category) return [];
  return products.filter((p) => p.category === category).map((p) => ({ ...p }));
}

/**
 * Returns all published vendors.
 */
export function getPublishedVendors(): PublicVendor[] {
  return [...vendors];
}

/**
 * Retrieves a published vendor by its slug.
 */
export function getPublishedVendorBySlug(slug: string): PublicVendor | null {
  if (!slug) return null;
  const match = vendors.find((v) => v.slug.toLowerCase() === slug.toLowerCase());
  return match ? { ...match } : null;
}

/**
 * Retrieves published pricing plans for a product slug.
 */
export function getPublishedPricingPlans(productSlug: string): PublicPricingPlan[] {
  if (!productSlug) return [];
  return pricingPlans
    .filter((pr) => pr.product_slug.toLowerCase() === productSlug.toLowerCase())
    .map((pr) => ({ ...pr }));
}

/**
 * Retrieves published integrations for a product slug.
 */
export function getPublishedIntegrations(productSlug: string): PublicIntegration[] {
  if (!productSlug) return [];
  return integrations
    .filter((int) => int.product_slug.toLowerCase() === productSlug.toLowerCase())
    .map((int) => ({ ...int }));
}

/**
 * Retrieves published India suitability evaluation for a product slug.
 */
export function getPublishedIndiaSuitability(productSlug: string): PublicIndiaSuitability | null {
  if (!productSlug) return null;
  const match = indiaSuitability.find((ind) => ind.product_slug.toLowerCase() === productSlug.toLowerCase());
  return match ? { ...match } : null;
}

/**
 * Returns catalogue build metadata.
 */
export function getCatalogueMetadata(): PublicCatalogueMetadata {
  return { ...metadata };
}

/**
 * Returns all published product capability evidence records.
 * Each record contains per-capability claims with verification status and source references.
 */
export function getPublishedCapabilityEvidence(): readonly ProductCapabilityEvidence[] {
  return [...capabilityEvidence];
}

/**
 * Retrieves published capability evidence for a product by its canonical URL slug.
 * Returns null if no evidence is published for the product.
 */
export function getPublishedCapabilityEvidenceBySlug(slug: string): ProductCapabilityEvidence | null {
  if (!slug) return null;
  const match = capabilityEvidence.find((e) => e.product_slug.toLowerCase() === slug.toLowerCase());
  return match ? { ...match } : null;
}
