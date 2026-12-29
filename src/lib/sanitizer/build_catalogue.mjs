/**
 * Deterministic Build-Time Catalogue Data Pipeline & Field-Level Sanitizer
 * 
 * Enforces strict default-deny publication policies:
 * - Production manifest contains zero approvals -> generates valid, empty catalogue.
 * - Missing mandatory fields -> excludes product and dependent child records.
 * - Raw research records, evidence excerpts, candidate_id, and internal keys are strictly excluded.
 * - In-scope fields require explicit affirmative clearance with valid supporting evidence and Dimension 6 Allowed.
 */

import fs from 'node:fs';
import path from 'node:path';
import { loadSourceRegister } from '../governance/source_register.mjs';
import { loadAllResearchData } from '../normalization/research_normalizer.mjs';
import { validateGovernanceManifest, checkSourcePermissionForBasis } from '../governance/manifest.mjs';

export const RESTRICTED_INTERNAL_KEYS = Object.freeze([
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
  'company_type',
  'vendor_status',
  'product_status',
  'evidence_type',
  'verified_at',
]);

/**
 * Builds the sanitized public catalogue dataset.
 * 
 * @param {Object} [options]
 * @param {string} [options.baseDir]
 * @param {string} [options.sourceRegisterPath]
 * @param {Map} [options.customSourceRegister]
 * @param {string} [options.manifestPath]
 * @param {Object} [options.manifestContent]
 * @param {string} [options.outputDir]
 * @param {Object} [options.customCorpus]
 * @param {boolean} [options.skipFileWrite]
 * @returns {{ success: boolean, errors: string[], dataset: Object, outputFiles: string[] }}
 */
export function buildCatalogueDataset(options = {}) {
  const root = options.baseDir || process.cwd();
  const errors = [];

  // 1. Load Source Register
  let sourceRegister;
  try {
    sourceRegister = options.customSourceRegister || loadSourceRegister(options.sourceRegisterPath);
  } catch (err) {
    errors.push(`Failed to load Source Register: ${err.message}`);
    return {
      success: false,
      errors,
      dataset: getEmptyDataset(),
      outputFiles: [],
    };
  }

  // 2. Load Research Corpus (in memory)
  let corpus;
  try {
    corpus = options.customCorpus || loadAllResearchData(root);
  } catch (err) {
    errors.push(`Failed to load internal research corpus: ${err.message}`);
    return {
      success: false,
      errors,
      dataset: getEmptyDataset(),
      outputFiles: [],
    };
  }

  // 3. Load & Validate Manifest
  let rawManifest;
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
      errors.push(`Malformed JSON in governance manifest: ${err.message}`);
      return { success: false, errors, dataset: getEmptyDataset(), outputFiles: [] };
    }
  }

  const manifestValidation = validateGovernanceManifest(rawManifest, { corpus, sourceRegister });
  if (!manifestValidation.valid || !manifestValidation.manifest) {
    return {
      success: false,
      errors: manifestValidation.errors,
      dataset: getEmptyDataset(),
      outputFiles: [],
    };
  }

  const manifest = manifestValidation.manifest;

  // 4. Index Affirmative Clearances
  // Format: `${entity_type}:${entity_id}:${field_name}`
  const approvedClearances = new Map();
  for (const clearance of manifest.clearances) {
    if (clearance.publication_decision === 'approved_for_publication') {
      const key = `${clearance.entity_type}:${clearance.entity_id}:${clearance.field_name}`;
      approvedClearances.set(key, clearance);
    }
  }

  function isFieldApproved(entityType, entityId, altId, fieldName) {
    const key1 = `${entityType}:${entityId}:${fieldName}`;
    if (approvedClearances.has(key1)) return true;
    if (altId) {
      const key2 = `${entityType}:${altId}:${fieldName}`;
      if (approvedClearances.has(key2)) return true;
    }
    return false;
  }

  // 5. Filter and Sanitize Products
  // Mandatory fields: name, slug, category, description
  const sanitizedProducts = [];
  const publishedProductSlugs = new Set();
  const publishedVendorIds = new Set();

  for (const rawProd of corpus.products) {
    // Discontinued or archived products must never be promoted into active public catalogue output
    if (rawProd.product_status && rawProd.product_status !== 'Active') {
      continue;
    }

    const hasName = isFieldApproved('product', rawProd.product_id, rawProd.slug, 'name');
    const hasSlug = isFieldApproved('product', rawProd.product_id, rawProd.slug, 'slug');
    const hasCategory = isFieldApproved('product', rawProd.product_id, rawProd.slug, 'category');
    const hasDescription = isFieldApproved('product', rawProd.product_id, rawProd.slug, 'description');

    if (!hasName || !hasSlug || !hasCategory || !hasDescription) {
      continue;
    }

    const prod = {
      name: rawProd.product_name,
      slug: rawProd.slug,
      category: rawProd.primary_category,
      description: rawProd.product_description,
    };

    // vendor_slug: requires explicit clearance AND eligible linked vendor
    const hasVendorSlugClearance = isFieldApproved('product', rawProd.product_id, rawProd.slug, 'vendor_slug');
    const vendor = corpus.vendorById.get(rawProd.vendor_id);
    if (hasVendorSlugClearance && vendor && vendor.slug) {
      prod.vendor_slug = vendor.slug;
    }

    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'product_url') && rawProd.product_url) {
      prod.product_url = rawProd.product_url;
    }
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'primary_use_cases') && Array.isArray(rawProd.primary_use_cases) && rawProd.primary_use_cases.length) {
      prod.primary_use_cases = [...rawProd.primary_use_cases];
    }
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'target_customer_segments') && Array.isArray(rawProd.target_customer_segments) && rawProd.target_customer_segments.length) {
      prod.target_customer_segments = [...rawProd.target_customer_segments];
    }
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'deployment_type') && rawProd.deployment_type) {
      prod.deployment_type = rawProd.deployment_type;
    }
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'api_status') && rawProd.api_status) {
      prod.api_status = rawProd.api_status;
    }
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'api_available') && rawProd.api_available !== undefined) {
      prod.api_available = rawProd.api_available;
    }
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'trial_status') && rawProd.trial_status) {
      prod.trial_status = rawProd.trial_status;
    }
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'free_trial_available') && rawProd.free_trial_available !== undefined) {
      prod.free_trial_available = rawProd.free_trial_available;
    }
    if (isFieldApproved('product', rawProd.product_id, rawProd.slug, 'free_plan_available') && rawProd.free_plan_available !== undefined) {
      prod.free_plan_available = rawProd.free_plan_available;
    }

    sanitizedProducts.push(prod);
    publishedProductSlugs.add(rawProd.slug);
    publishedVendorIds.add(rawProd.vendor_id);
  }

  // 6. Filter and Sanitize Vendors (only for published products)
  // Mandatory fields: name, slug
  const sanitizedVendors = [];
  for (const rawVen of corpus.vendors) {
    if (!publishedVendorIds.has(rawVen.vendor_id)) {
      continue;
    }

    const hasName = isFieldApproved('vendor', rawVen.vendor_id, rawVen.slug, 'name');
    const hasSlug = isFieldApproved('vendor', rawVen.vendor_id, rawVen.slug, 'slug');

    if (!hasName || !hasSlug) {
      continue;
    }

    const ven = {
      name: rawVen.vendor_name,
      slug: rawVen.slug,
    };

    if (isFieldApproved('vendor', rawVen.vendor_id, rawVen.slug, 'website_url') && rawVen.website_url) {
      ven.website_url = rawVen.website_url;
    }
    if (isFieldApproved('vendor', rawVen.vendor_id, rawVen.slug, 'hq_country') && rawVen.hq_country) {
      ven.hq_country = rawVen.hq_country;
    }

    // company_type is deliberately removed and NEVER serialized

    sanitizedVendors.push(ven);
  }

  // 7. Filter and Sanitize Pricing Plans
  // Mandatory field: plan_name
  const sanitizedPricing = [];
  for (const rawPlan of corpus.pricingPlans) {
    const parentProd = corpus.productById.get(rawPlan.product_id);
    if (!parentProd || !publishedProductSlugs.has(parentProd.slug)) {
      continue;
    }

    const hasPlanName = isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'plan_name');
    if (!hasPlanName) {
      continue;
    }

    const plan = {
      product_slug: parentProd.slug,
      plan_name: rawPlan.plan_name,
    };

    // Unapproved pricing fields are omitted completely (no placeholder null)
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'listed_price')) {
      plan.listed_price = rawPlan.listed_price;
    }
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'currency')) {
      plan.currency = rawPlan.currency;
    }
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'billing_interval') && rawPlan.billing_interval) {
      plan.billing_interval = rawPlan.billing_interval;
    }
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'billing_basis') && rawPlan.billing_basis) {
      plan.billing_basis = rawPlan.billing_basis;
    }
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'minimum_seats') && rawPlan.minimum_seats !== null && rawPlan.minimum_seats !== undefined) {
      plan.minimum_seats = rawPlan.minimum_seats;
    }
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'max_users') && rawPlan.max_users !== null && rawPlan.max_users !== undefined) {
      plan.max_users = rawPlan.max_users;
    }
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'usage_limits') && rawPlan.usage_limits) {
      plan.usage_limits = rawPlan.usage_limits;
    }
    if (isFieldApproved('pricing_plan', rawPlan.pricing_id, rawPlan.plan_name, 'annual_commitment') && rawPlan.annual_commitment !== null && rawPlan.annual_commitment !== undefined) {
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

  // 8. Filter and Sanitize Integrations
  // Mandatory field: target_name
  const sanitizedIntegrations = [];
  for (const rawInt of corpus.integrations) {
    const parentProd = corpus.productById.get(rawInt.product_id);
    if (!parentProd || !publishedProductSlugs.has(parentProd.slug)) {
      continue;
    }

    const hasTargetName = isFieldApproved('integration', rawInt.integration_id, rawInt.target_name, 'target_name');
    if (!hasTargetName) {
      continue;
    }

    const intg = {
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
    const verClearance = approvedClearances.get(`integration:${rawInt.integration_id}:verification_status`) ||
      approvedClearances.get(`integration:${rawInt.target_name}:verification_status`);
    if (verClearance && verClearance.verification_metadata_authorized === true && rawInt.verification_status) {
      intg.verification_status = rawInt.verification_status;
    }

    sanitizedIntegrations.push(intg);
  }

  // 9. Filter and Sanitize India Suitability
  // Mandatory field: legal_contracting_entity
  const sanitizedIndia = [];
  for (const rawIndia of corpus.indiaSuitability) {
    const parentProd = corpus.productById.get(rawIndia.product_id);
    if (!parentProd || !publishedProductSlugs.has(parentProd.slug)) {
      continue;
    }

    const hasLegalEntity = isFieldApproved('india_suitability', rawIndia.product_id, parentProd.slug, 'legal_contracting_entity');
    if (!hasLegalEntity) {
      continue;
    }

    const ind = {
      product_slug: parentProd.slug,
      legal_contracting_entity: rawIndia.legal_contracting_entity,
    };

    if (isFieldApproved('india_suitability', rawIndia.product_id, parentProd.slug, 'inr_billing_status') && rawIndia.inr_billing_status) {
      ind.inr_billing_status = rawIndia.inr_billing_status;
    }
    if (isFieldApproved('india_suitability', rawIndia.product_id, parentProd.slug, 'inr_billing_supported') && rawIndia.inr_billing_supported !== undefined) {
      ind.inr_billing_supported = rawIndia.inr_billing_supported;
    }
    if (isFieldApproved('india_suitability', rawIndia.product_id, parentProd.slug, 'gst_invoice_status') && rawIndia.gst_invoice_status) {
      ind.gst_invoice_status = rawIndia.gst_invoice_status;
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

  // 9b. Process Lean Product-Level Publications (Independent Factual Reporting / Affirmative Consent)
  const productPublications = Array.isArray(manifest.product_publications)
    ? manifest.product_publications
    : [];

  // Pre-index fact evidence by entity_id for fast lookup
  const evidenceByEntityId = new Map();
  for (const ev of corpus.factEvidence) {
    let list = evidenceByEntityId.get(ev.entity_id);
    if (!list) {
      list = [];
      evidenceByEntityId.set(ev.entity_id, list);
    }
    list.push(ev);
  }

  function inspectEvidenceRecords(evidenceList, basis) {
    const urls = [];
    const dates = [];
    for (const ev of evidenceList) {
      const source = corpus.sourceById.get(ev.source_id);
      if (!source || !source.exact_source_url) {
        return { permitted: false, urls: [], dates: [] };
      }
      let parsedUrl;
      try {
        parsedUrl = new URL(source.exact_source_url);
      } catch {
        return { permitted: false, urls: [], dates: [] };
      }
      if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
        return { permitted: false, urls: [], dates: [] };
      }
      if (source.hostname.toLowerCase() !== parsedUrl.hostname.toLowerCase()) {
        return { permitted: false, urls: [], dates: [] };
      }
      const perm = checkSourcePermissionForBasis(sourceRegister, source.hostname, basis);
      if (!perm.basisAllowed) {
        return { permitted: false, urls: [], dates: [] };
      }
      urls.push(source.exact_source_url);
      if (typeof ev.verified_at === 'string' && /^\d{4}-\d{2}-\d{2}/.test(ev.verified_at)) {
        dates.push(ev.verified_at.slice(0, 10));
      }
    }
    return { permitted: true, urls, dates };
  }

  for (const pub of productPublications) {
    if (pub.publication_decision !== 'approved_for_publication') {
      continue;
    }
    const rawProd = corpus.productById.get(pub.product_id) || corpus.productBySlug.get(pub.product_id);
    if (!rawProd || (rawProd.product_status && rawProd.product_status !== 'Active')) {
      continue;
    }
    if (publishedProductSlugs.has(rawProd.slug)) {
      continue;
    }
    const rawVen = corpus.vendorById.get(rawProd.vendor_id);
    if (!rawVen) {
      continue;
    }

    const coreEv = [
      ...(evidenceByEntityId.get(rawProd.product_id) || []),
      ...(evidenceByEntityId.get(rawVen.vendor_id) || []),
    ];
    const coreCheck = inspectEvidenceRecords(coreEv, pub.publication_basis);
    if (!coreCheck.permitted || coreCheck.urls.length === 0) {
      continue;
    }

    const sourceUrlSet = new Set(coreCheck.urls);
    const verifiedDates = [...coreCheck.dates];
    const includeOptional = pub.include_optional_sections !== false;

    if (includeOptional) {
      // Optional Pricing Plans (omit individual plans if linked evidence fails source policy)
      for (const rawPlan of corpus.pricingPlans) {
        if (rawPlan.product_id !== rawProd.product_id) continue;
        const planEv = evidenceByEntityId.get(rawPlan.pricing_id) || [];
        if (planEv.length > 0) {
          const check = inspectEvidenceRecords(planEv, pub.publication_basis);
          if (!check.permitted) continue;
          check.urls.forEach((u) => sourceUrlSet.add(u));
          verifiedDates.push(...check.dates);
        }
        const plan = {
          product_slug: rawProd.slug,
          plan_name: rawPlan.plan_name,
        };
        if (rawPlan.listed_price !== undefined) plan.listed_price = rawPlan.listed_price;
        if (rawPlan.currency !== undefined) plan.currency = rawPlan.currency;
        if (rawPlan.billing_interval) plan.billing_interval = rawPlan.billing_interval;
        if (rawPlan.billing_basis) plan.billing_basis = rawPlan.billing_basis;
        if (rawPlan.minimum_seats !== null && rawPlan.minimum_seats !== undefined) {
          plan.minimum_seats = rawPlan.minimum_seats;
        }
        if (rawPlan.max_users !== null && rawPlan.max_users !== undefined) {
          plan.max_users = rawPlan.max_users;
        }
        if (rawPlan.usage_limits) plan.usage_limits = rawPlan.usage_limits;
        if (rawPlan.annual_commitment !== null && rawPlan.annual_commitment !== undefined) {
          plan.annual_commitment = rawPlan.annual_commitment;
        }
        if (rawPlan.tax_treatment) plan.tax_treatment = rawPlan.tax_treatment;
        if (rawPlan.pricing_status) plan.pricing_status = rawPlan.pricing_status;
        sanitizedPricing.push(plan);
      }

      // Optional Integrations (omit individual integrations if linked evidence fails source policy)
      for (const rawInt of corpus.integrations) {
        if (rawInt.product_id !== rawProd.product_id) continue;
        const intEvMap = new Map();
        for (const ev of evidenceByEntityId.get(rawInt.integration_id) || []) {
          intEvMap.set(ev.evidence_id, ev);
        }
        if (rawInt.evidence_reference) {
          const refEv = corpus.evidenceById.get(rawInt.evidence_reference);
          if (refEv) intEvMap.set(refEv.evidence_id, refEv);
        }
        const intEvList = [...intEvMap.values()];
        if (intEvList.length > 0) {
          const check = inspectEvidenceRecords(intEvList, pub.publication_basis);
          if (!check.permitted) continue;
          check.urls.forEach((u) => sourceUrlSet.add(u));
          verifiedDates.push(...check.dates);
        }
        const intg = {
          product_slug: rawProd.slug,
          target_name: rawInt.target_name,
        };
        if (rawInt.target_product_name) intg.target_product_name = rawInt.target_product_name;
        if (rawInt.integration_type) intg.integration_type = rawInt.integration_type;
        if (rawInt.data_flow_direction) intg.data_flow_direction = rawInt.data_flow_direction;
        if (rawInt.trigger_model) intg.trigger_model = rawInt.trigger_model;
        if (rawInt.plan_dependency) intg.plan_dependency = rawInt.plan_dependency;
        if (rawInt.api_documentation_url) intg.api_documentation_url = rawInt.api_documentation_url;
        if (rawInt.verification_status) intg.verification_status = rawInt.verification_status;
        sanitizedIntegrations.push(intg);
      }

      // Optional India Suitability (omit if linked evidence fails source policy)
      const rawIndia = corpus.indiaByProductId.get(rawProd.product_id);
      if (rawIndia) {
        const indEvList = (rawIndia.evidence_references || [])
          .map((id) => corpus.evidenceById.get(id))
          .filter(Boolean);
        let indiaAllowed = true;
        if (indEvList.length > 0) {
          const check = inspectEvidenceRecords(indEvList, pub.publication_basis);
          if (!check.permitted) {
            indiaAllowed = false;
          } else {
            check.urls.forEach((u) => sourceUrlSet.add(u));
            verifiedDates.push(...check.dates);
          }
        }
        if (indiaAllowed) {
          const ind = {
            product_slug: rawProd.slug,
            legal_contracting_entity: rawIndia.legal_contracting_entity,
          };
          if (rawIndia.inr_billing_status) ind.inr_billing_status = rawIndia.inr_billing_status;
          if (rawIndia.inr_billing_supported !== undefined) {
            ind.inr_billing_supported = rawIndia.inr_billing_supported;
          }
          if (rawIndia.gst_invoice_status) ind.gst_invoice_status = rawIndia.gst_invoice_status;
          if (rawIndia.gst_invoice_supported !== undefined) {
            ind.gst_invoice_supported = rawIndia.gst_invoice_supported;
          }
          if (rawIndia.support_region) ind.support_region = rawIndia.support_region;
          if (rawIndia.support_hours) ind.support_hours = rawIndia.support_hours;
          if (rawIndia.india_data_coverage) ind.india_data_coverage = rawIndia.india_data_coverage;
          if (rawIndia.data_residency_options) ind.data_residency_options = rawIndia.data_residency_options;
          if (rawIndia.local_availability) ind.local_availability = rawIndia.local_availability;
          sanitizedIndia.push(ind);
        }
      }
    }

    verifiedDates.sort();
    const lastVerifiedDate = verifiedDates.length > 0 ? verifiedDates[verifiedDates.length - 1] : undefined;

    const prod = {
      name: rawProd.product_name,
      slug: rawProd.slug,
      category: rawProd.primary_category,
      description: rawProd.product_description,
      vendor_slug: rawVen.slug,
      publication_basis: pub.publication_basis,
      source_urls: [...sourceUrlSet].sort(),
    };
    if (lastVerifiedDate) prod.last_verified_date = lastVerifiedDate;
    if (rawProd.product_url) prod.product_url = rawProd.product_url;
    if (Array.isArray(rawProd.primary_use_cases) && rawProd.primary_use_cases.length) {
      prod.primary_use_cases = [...rawProd.primary_use_cases];
    }
    if (Array.isArray(rawProd.target_customer_segments) && rawProd.target_customer_segments.length) {
      prod.target_customer_segments = [...rawProd.target_customer_segments];
    }
    if (rawProd.deployment_type) prod.deployment_type = rawProd.deployment_type;
    if (rawProd.api_status) prod.api_status = rawProd.api_status;
    if (rawProd.api_available !== undefined) prod.api_available = rawProd.api_available;
    if (rawProd.trial_status) prod.trial_status = rawProd.trial_status;
    if (rawProd.free_trial_available !== undefined) {
      prod.free_trial_available = rawProd.free_trial_available;
    }
    if (rawProd.free_plan_available !== undefined) {
      prod.free_plan_available = rawProd.free_plan_available;
    }

    sanitizedProducts.push(prod);
    publishedProductSlugs.add(rawProd.slug);

    if (!publishedVendorIds.has(rawVen.vendor_id)) {
      const ven = {
        name: rawVen.vendor_name,
        slug: rawVen.slug,
      };
      if (rawVen.website_url) ven.website_url = rawVen.website_url;
      if (rawVen.hq_country) ven.hq_country = rawVen.hq_country;
      sanitizedVendors.push(ven);
      publishedVendorIds.add(rawVen.vendor_id);
    }
  }

  // 10. Restricted Internal Keys and Hostile Properties Defense
  const allEntities = [
    ...sanitizedProducts,
    ...sanitizedVendors,
    ...sanitizedPricing,
    ...sanitizedIntegrations,
    ...sanitizedIndia,
  ];

  for (const item of allEntities) {
    for (const key of RESTRICTED_INTERNAL_KEYS) {
      if (key in item) {
        delete item[key];
      }
    }
    for (const prop of Object.keys(item)) {
      if (prop.startsWith('_') || prop.startsWith('$')) {
        delete item[prop];
      }
    }
  }

  const metadata = {
    generated_at: new Date().toISOString(),
    total_products: sanitizedProducts.length,
    total_vendors: sanitizedVendors.length,
    total_pricing_plans: sanitizedPricing.length,
    total_integrations: sanitizedIntegrations.length,
    total_india_suitability: sanitizedIndia.length,
  };

  const dataset = {
    metadata,
    products: sanitizedProducts,
    vendors: sanitizedVendors,
    pricing_plans: sanitizedPricing,
    integrations: sanitizedIntegrations,
    india_suitability: sanitizedIndia,
  };

  // 11. Atomic File Output
  const outDir = options.outputDir || path.resolve(root, 'src/data/catalogue');
  const outputFiles = [];

  if (!options.skipFileWrite) {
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

    for (const f of filesToWrite) {
      const targetPath = path.join(outDir, f.name);
      const tempPath = `${targetPath}.tmp`;
      fs.writeFileSync(tempPath, JSON.stringify(f.data, null, 2) + '\n', 'utf-8');
      fs.renameSync(tempPath, targetPath);
      outputFiles.push(targetPath);
    }
  }

  return {
    success: true,
    errors: [],
    dataset,
    outputFiles,
  };
}

function getEmptyDataset() {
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
