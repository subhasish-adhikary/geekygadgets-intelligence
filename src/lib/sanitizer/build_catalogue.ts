import fs from 'node:fs';
import path from 'node:path';
import {
  PublicProduct,
  PublicVendor,
  PublicPricingPlan,
  PublicIntegration,
  PublicIndiaSuitability,
  PublicCatalogueDataset,
  PublicCatalogueMetadata,
  CatalogueGovernanceManifest,
  GovernanceClearance,
} from '@/types/catalogue';
import {
  loadSourceRegister,
  SourceRegisterEntry,
} from '@/lib/governance/source_register';
import {
  validateGovernanceManifest,
  ManifestValidationContext,
  VALID_ENTITY_FIELDS,
} from '@/lib/governance/manifest';
import {
  loadAllResearchData,
  NormalizedResearchCorpus,
} from '@/lib/normalization/research_normalizer';

export interface SanitizerOptions {
  baseDir?: string;
  manifestPath?: string;
  manifestContent?: CatalogueGovernanceManifest;
  sourceRegisterPath?: string;
  outputDir?: string;
  customCorpus?: NormalizedResearchCorpus;
}

export interface SanitizerResult {
  success: boolean;
  errors: string[];
  dataset: PublicCatalogueDataset;
  outputFiles: string[];
}

// RESTRICTED INTERNAL KEYS THAT MUST NEVER LEAK INTO PUBLIC DTOs
export const RESTRICTED_INTERNAL_KEYS = [
  'candidate_id',
  'evidence_excerpt',
  'notes',
  'source_section',
  'pricing_source',
  'evidence_reference',
  'evidence_references',
  'vendor_id',
  'product_id',
  'pricing_id',
  'integration_id',
  'source_id',
  'evidence_id',
  'reviewer_status',
  'publication_status',
  'confidence',
  'associated_legal_entities',
] as const;

/**
 * Executes the deterministic Phase 3B catalogue build & sanitization pipeline.
 */
export function buildCatalogueDataset(options: SanitizerOptions = {}): SanitizerResult {
  const root = options.baseDir || process.cwd();
  const errors: string[] = [];

  // 1. Load Source Register
  let sourceRegister: Map<string, SourceRegisterEntry>;
  try {
    sourceRegister = loadSourceRegister(options.sourceRegisterPath);
  } catch (err) {
    errors.push(`Failed to load Source Register: ${(err as Error).message}`);
    return {
      success: false,
      errors,
      dataset: getEmptyDataset(),
      outputFiles: [],
    };
  }

  // 2. Load Research Corpus (in memory)
  let corpus: NormalizedResearchCorpus;
  try {
    corpus = options.customCorpus || loadAllResearchData(root);
  } catch (err) {
    errors.push(`Failed to load internal research corpus: ${(err as Error).message}`);
    return {
      success: false,
      errors,
      dataset: getEmptyDataset(),
      outputFiles: [],
    };
  }

  // 3. Prepare Manifest Validation Context
  const knownEntityIds = {
    product: new Set(corpus.products.map((p) => p.product_id).concat(corpus.products.map((p) => p.slug))),
    vendor: new Set(corpus.vendors.map((v) => v.vendor_id).concat(corpus.vendors.map((v) => v.slug))),
    pricing_plan: new Set(corpus.pricingPlans.map((pr) => pr.pricing_id)),
    integration: new Set(corpus.integrations.map((int) => int.integration_id)),
    india_suitability: new Set(corpus.indiaSuitability.map((ind) => ind.product_id)),
  };

  const evidenceMap = new Map<string, { evidence_id: string; source_id: string; exact_source_url: string; hostname: string }>();
  for (const ev of corpus.factEvidence) {
    const src = corpus.sourceById.get(ev.source_id);
    if (src) {
      evidenceMap.set(ev.evidence_id, {
        evidence_id: ev.evidence_id,
        source_id: ev.source_id,
        exact_source_url: src.exact_source_url,
        hostname: src.hostname,
      });
    }
  }

  const context: ManifestValidationContext = {
    knownEntityIds,
    knownFieldsByEntity: VALID_ENTITY_FIELDS,
    evidenceMap,
    sourceRegister,
  };

  // 4. Load & Validate Manifest
  let rawManifest: unknown;
  if (options.manifestContent) {
    rawManifest = options.manifestContent;
  } else {
    const mPath = options.manifestPath || path.resolve(root, 'src/config/catalogue_governance.json');
    if (!fs.existsSync(mPath)) {
      errors.push(`Catalogue governance manifest not found at: ${mPath}`);
      return { success: false, errors, dataset: getEmptyDataset(), outputFiles: [] };
    }
    try {
      rawManifest = JSON.parse(fs.readFileSync(mPath, 'utf-8'));
    } catch (err) {
      errors.push(`Malformed JSON in governance manifest: ${(err as Error).message}`);
      return { success: false, errors, dataset: getEmptyDataset(), outputFiles: [] };
    }
  }

  const manifestValidation = validateGovernanceManifest(rawManifest, context);
  if (!manifestValidation.valid || !manifestValidation.manifest) {
    return {
      success: false,
      errors: manifestValidation.errors,
      dataset: getEmptyDataset(),
      outputFiles: [],
    };
  }

  const manifest = manifestValidation.manifest;

  // 5. Index Affirmative Clearances
  // Key format: `${entity_type}::${entity_id}::${field_name}`
  const approvedClearances = new Map<string, GovernanceClearance>();

  for (const clearance of manifest.clearances) {
    if (clearance.publication_decision === 'approved_for_publication') {
      const key = `${clearance.entity_type}::${clearance.entity_id}::${clearance.field_name}`;
      approvedClearances.set(key, clearance);
    }
  }

  function isFieldApproved(entityType: string, entityId: string, altId: string, fieldName: string): boolean {
    const key1 = `${entityType}::${entityId}::${fieldName}`;
    const key2 = `${entityType}::${altId}::${fieldName}`;
    return approvedClearances.has(key1) || approvedClearances.has(key2);
  }

  // 6. Filter and Sanitize Products
  // Mandatory fields: name, slug, category, description
  const sanitizedProducts: PublicProduct[] = [];
  const publishedProductSlugs = new Set<string>();
  const publishedVendorIds = new Set<string>();

  for (const rawProd of corpus.products) {
    const hasName = isFieldApproved('product', rawProd.product_id, rawProd.slug, 'name');
    const hasSlug = isFieldApproved('product', rawProd.product_id, rawProd.slug, 'slug');
    const hasCategory = isFieldApproved('product', rawProd.product_id, rawProd.slug, 'category');
    const hasDescription = isFieldApproved('product', rawProd.product_id, rawProd.slug, 'description');

    // All four mandatory fields MUST have affirmative clearance
    if (!hasName || !hasSlug || !hasCategory || !hasDescription) {
      continue;
    }

    const vendor = corpus.vendorById.get(rawProd.vendor_id);
    const vendor_slug = vendor ? vendor.slug : undefined;

    const prod: PublicProduct = {
      name: rawProd.product_name,
      slug: rawProd.slug,
      category: rawProd.primary_category,
      description: rawProd.product_description,
    };

    if (vendor_slug) prod.vendor_slug = vendor_slug;
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'product_url') && rawProd.product_url) {
      prod.product_url = rawProd.product_url;
    }
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'primary_use_cases') && rawProd.primary_use_cases?.length) {
      prod.primary_use_cases = [...rawProd.primary_use_cases];
    }
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'target_customer_segments') && rawProd.target_customer_segments?.length) {
      prod.target_customer_segments = [...rawProd.target_customer_segments];
    }
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'deployment_type') && rawProd.deployment_type) {
      prod.deployment_type = rawProd.deployment_type;
    }
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'api_available') && rawProd.api_available !== undefined) {
      prod.api_available = rawProd.api_available;
    }
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'free_plan_available') && rawProd.free_plan_available !== undefined) {
      prod.free_plan_available = rawProd.free_plan_available;
    }
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'free_trial_available') && rawProd.free_trial_available !== undefined) {
      prod.free_trial_available = rawProd.free_trial_available;
    }

    sanitizedProducts.push(prod);
    publishedProductSlugs.add(rawProd.slug);
    publishedVendorIds.add(rawProd.vendor_id);
  }

  // 7. Filter and Sanitize Vendors (only for vendors of published products)
  const sanitizedVendors: PublicVendor[] = [];
  for (const rawVen of corpus.vendors) {
    if (!publishedVendorIds.has(rawVen.vendor_id)) {
      continue;
    }

    const hasName = isFieldApproved('vendor', rawVen.vendor_id, rawVen.slug, 'name');
    const hasSlug = isFieldApproved('vendor', rawVen.vendor_id, rawVen.slug, 'slug');

    if (!hasName || !hasSlug) {
      continue;
    }

    const ven: PublicVendor = {
      name: rawVen.vendor_name,
      slug: rawVen.slug,
    };

    if (isFieldApproved('vendor', rawVen.vendor_id, rawVen.slug, 'website_url') && rawVen.website_url) {
      ven.website_url = rawVen.website_url;
    }
    if (isFieldApproved('vendor', rawVen.vendor_id, rawVen.slug, 'hq_country') && rawVen.hq_country) {
      ven.hq_country = rawVen.hq_country;
    }
    if (isFieldApproved('vendor', rawVen.vendor_id, rawVen.slug, 'company_type') && rawVen.company_type) {
      ven.company_type = rawVen.company_type;
    }

    sanitizedVendors.push(ven);
  }

  // 8. Filter and Sanitize Pricing Plans
  const sanitizedPricing: PublicPricingPlan[] = [];
  for (const rawPlan of corpus.pricingPlans) {
    const parentProd = corpus.productById.get(rawPlan.product_id);
    if (!parentProd || !publishedProductSlugs.has(parentProd.slug)) {
      continue;
    }

    const hasPlanName = isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'plan_name');
    if (!hasPlanName) {
      continue;
    }

    const plan: PublicPricingPlan = {
      product_slug: parentProd.slug,
      plan_name: rawPlan.plan_name,
      listed_price: isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'listed_price')
        ? rawPlan.listed_price
        : null,
      currency: isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'currency')
        ? rawPlan.currency
        : null,
    };

    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'billing_interval') && rawPlan.billing_interval) {
      plan.billing_interval = rawPlan.billing_interval;
    }
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'billing_basis') && rawPlan.billing_basis) {
      plan.billing_basis = rawPlan.billing_basis;
    }
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'minimum_seats') && rawPlan.minimum_seats !== null) {
      plan.minimum_seats = rawPlan.minimum_seats;
    }
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'usage_limits') && rawPlan.usage_limits) {
      plan.usage_limits = rawPlan.usage_limits;
    }
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'annual_commitment') && rawPlan.annual_commitment !== null) {
      plan.annual_commitment = rawPlan.annual_commitment;
    }
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'tax_treatment') && rawPlan.tax_treatment) {
      plan.tax_treatment = rawPlan.tax_treatment;
    }
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'pricing_status') && rawPlan.pricing_status) {
      plan.pricing_status = rawPlan.pricing_status;
    }

    sanitizedPricing.push(plan);
  }

  // 9. Filter and Sanitize Integrations
  const sanitizedIntegrations: PublicIntegration[] = [];
  for (const rawInt of corpus.integrations) {
    const parentProd = corpus.productById.get(rawInt.product_id);
    if (!parentProd || !publishedProductSlugs.has(parentProd.slug)) {
      continue;
    }

    const hasTargetName = isFieldApproved('integration', rawInt.integration_id, rawInt.target_name, 'target_name');
    if (!hasTargetName) {
      continue;
    }

    const intg: PublicIntegration = {
      product_slug: parentProd.slug,
      target_name: rawInt.target_name,
    };

    if (isFieldApproved('integration', rawInt.integration_id, rawInt.target_name, 'target_product_name') && rawInt.target_product_name) {
      intg.target_product_name = rawInt.target_product_name;
    }
    if (isFieldApproved('integration', rawInt.integration_id, rawInt.target_name, 'integration_type') && rawInt.integration_type) {
      intg.integration_type = rawInt.integration_type;
    }
    if (isFieldApproved('integration', rawInt.integration_id, rawInt.target_name, 'data_flow_direction') && rawInt.data_flow_direction) {
      intg.data_flow_direction = rawInt.data_flow_direction;
    }
    if (isFieldApproved('integration', rawInt.integration_id, rawInt.target_name, 'trigger_model') && rawInt.trigger_model) {
      intg.trigger_model = rawInt.trigger_model;
    }
    if (isFieldApproved('integration', rawInt.integration_id, rawInt.target_name, 'plan_dependency') && rawInt.plan_dependency) {
      intg.plan_dependency = rawInt.plan_dependency;
    }
    if (isFieldApproved('integration', rawInt.integration_id, rawInt.target_name, 'api_documentation_url') && rawInt.api_documentation_url) {
      intg.api_documentation_url = rawInt.api_documentation_url;
    }

    sanitizedIntegrations.push(intg);
  }

  // 10. Filter and Sanitize India Suitability
  const sanitizedIndia: PublicIndiaSuitability[] = [];
  for (const rawIndia of corpus.indiaSuitability) {
    const parentProd = corpus.productById.get(rawIndia.product_id);
    if (!parentProd || !publishedProductSlugs.has(parentProd.slug)) {
      continue;
    }

    const hasLegalEntity = isFieldApproved('india_suitability', rawIndia.product_id, parentProd.slug, 'legal_contracting_entity');
    if (!hasLegalEntity) {
      continue;
    }

    const ind: PublicIndiaSuitability = {
      product_slug: parentProd.slug,
      legal_contracting_entity: rawIndia.legal_contracting_entity,
    };

    if (isFieldApproved('india_suitability', rawIndia.product_id, parentProd.slug, 'inr_billing_supported') && rawIndia.inr_billing_supported !== undefined) {
      ind.inr_billing_supported = rawIndia.inr_billing_supported;
    }
    if (isFieldApproved('india_suitability', rawIndia.product_id, parentProd.slug, 'gst_invoice_supported') && rawIndia.gst_invoice_supported !== undefined) {
      ind.gst_invoice_supported = rawIndia.gst_invoice_supported;
    }
    if (isFieldApproved('india_suitability', rawIndia.product_id, parentProd.slug, 'support_region') && rawIndia.support_region) {
      ind.support_region = rawIndia.support_region;
    }
    if (isFieldApproved('india_suitability', rawIndia.product_id, parentProd.slug, 'support_hours') && rawIndia.support_hours) {
      ind.support_hours = rawIndia.support_hours;
    }
    if (isFieldApproved('india_suitability', rawIndia.product_id, parentProd.slug, 'india_data_coverage') && rawIndia.india_data_coverage) {
      ind.india_data_coverage = rawIndia.india_data_coverage;
    }
    if (isFieldApproved('india_suitability', rawIndia.product_id, parentProd.slug, 'data_residency_options') && rawIndia.data_residency_options) {
      ind.data_residency_options = rawIndia.data_residency_options;
    }
    if (isFieldApproved('india_suitability', rawIndia.product_id, parentProd.slug, 'local_availability') && rawIndia.local_availability) {
      ind.local_availability = rawIndia.local_availability;
    }

    sanitizedIndia.push(ind);
  }

  const metadata: PublicCatalogueMetadata = {
    generated_at: new Date().toISOString(),
    total_products: sanitizedProducts.length,
    total_vendors: sanitizedVendors.length,
    total_pricing_plans: sanitizedPricing.length,
    total_integrations: sanitizedIntegrations.length,
    total_india_suitability: sanitizedIndia.length,
  };

  const dataset: PublicCatalogueDataset = {
    metadata,
    products: sanitizedProducts,
    vendors: sanitizedVendors,
    pricing_plans: sanitizedPricing,
    integrations: sanitizedIntegrations,
    india_suitability: sanitizedIndia,
  };

  // 11. Atomic Serialization to Disk
  const outDir = options.outputDir || path.resolve(root, 'src/data/catalogue');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const filesToWrite = [
    { name: 'products.json', data: sanitizedProducts },
    { name: 'vendors.json', data: sanitizedVendors },
    { name: 'pricing_plans.json', data: sanitizedPricing },
    { name: 'integrations.json', data: sanitizedIntegrations },
    { name: 'india_suitability.json', data: sanitizedIndia },
    { name: 'catalogue_metadata.json', data: metadata },
  ];

  const outputFiles: string[] = [];

  for (const f of filesToWrite) {
    const filePath = path.join(outDir, f.name);
    const tempPath = `${filePath}.tmp`;
    const jsonStr = JSON.stringify(f.data, null, 2) + '\n';
    
    // Write to temporary file first, then atomic rename
    fs.writeFileSync(tempPath, jsonStr, 'utf-8');
    fs.renameSync(tempPath, filePath);
    outputFiles.push(filePath);
  }

  return {
    success: true,
    errors: [],
    dataset,
    outputFiles,
  };
}

function getEmptyDataset(): PublicCatalogueDataset {
  return {
    metadata: {
      generated_at: new Date().toISOString(),
      total_products: 0,
      total_vendors: 0,
      total_pricing_plans: 0,
      total_integrations: 0,
      total_india_suitability: 0,
    },
    products: [],
    vendors: [],
    pricing_plans: [],
    integrations: [],
    india_suitability: [],
  };
}
