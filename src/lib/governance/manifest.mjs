/**
 * Publication Governance Manifest Validator & Field-Level Authorization Engine
 * 
 * Enforces strict, traceable, evidence-grounded publication clearances.
 * Binds every affirmative clearance to the exact entity, entity type, mapped research field,
 * supporting claim value, verified source URL, and Dimension 6 Commercial Republication permission.
 */

import { z } from 'zod';
import { resolveSourcePermission } from './source_register.mjs';

export const PublicationDecisionEnum = z.enum([
  'approved_for_publication',
  'internal_only',
  'permission_required',
  'restricted',
  'unknown',
]);

export const GovernanceEntityTypeEnum = z.enum([
  'product',
  'vendor',
  'pricing_plan',
  'integration',
  'india_suitability',
]);

export const GovernanceClearanceSchema = z.object({
  entity_type: GovernanceEntityTypeEnum,
  entity_id: z.string().min(1, 'entity_id must not be empty'),
  field_name: z.string().min(1, 'field_name must not be empty'),
  publication_decision: PublicationDecisionEnum,
  evidence_references: z.array(z.string().min(1)).min(1, 'evidence_references must contain at least one evidence ID'),
  authorization_reference: z.string().min(1, 'authorization_reference must be a non-empty string'),
  verification_metadata_authorized: z.boolean().optional(),
});

export const CatalogueGovernanceManifestSchema = z.object({
  version: z.string().regex(/^\d+\.\d+\.\d+$/, 'Manifest version must follow semantic versioning (e.g. 1.0.0)'),
  clearances: z.array(GovernanceClearanceSchema),
});

/**
 * Explicit documented mapping between public catalogue fields and research evidence fields.
 */
export const FIELD_MAPPING = Object.freeze({
  product: Object.freeze({
    name: Object.freeze({
      researchFields: ['product_name'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
    }),
    category: Object.freeze({
      researchFields: ['primary_category'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
    }),
    description: Object.freeze({
      researchFields: ['product_description'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
    }),
    product_url: Object.freeze({
      researchFields: ['product_url'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
    }),
    primary_use_cases: Object.freeze({
      researchFields: ['primary_use_cases'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
    }),
    target_customer_segments: Object.freeze({
      researchFields: ['target_customer_segments'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
    }),
    deployment_type: Object.freeze({
      researchFields: ['deployment_type'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
    }),
    api_status: Object.freeze({
      researchFields: ['API_status'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
    }),
    api_available: Object.freeze({
      researchFields: ['API_status'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
      derivationRule: (val) => val === 'Documented Public API',
    }),
    trial_status: Object.freeze({
      researchFields: ['trial_status'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
    }),
    free_trial_available: Object.freeze({
      researchFields: ['trial_status'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
      derivationRule: (val) => val === 'Free Trial Available',
    }),
    free_plan_available: Object.freeze({
      researchFields: ['free_plan_status'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
      derivationRule: (val) => val === 'Available',
    }),
    slug: Object.freeze({
      researchFields: null,
      evidenceEntityType: 'Product',
      isSynthetic: true,
      allowedSyntheticRule: 'derived_from_product_name_or_id',
    }),
    vendor_slug: Object.freeze({
      researchFields: null,
      evidenceEntityType: 'Product',
      isSynthetic: true,
      allowedSyntheticRule: 'linked_vendor_slug_authorization',
    }),
  }),
  vendor: Object.freeze({
    name: Object.freeze({
      researchFields: ['vendor_name'],
      evidenceEntityType: 'Vendor',
      isSynthetic: false,
    }),
    website_url: Object.freeze({
      researchFields: ['official_website', 'website_url'],
      evidenceEntityType: 'Vendor',
      isSynthetic: false,
    }),
    hq_country: Object.freeze({
      researchFields: ['headquarters_country', 'hq_country'],
      evidenceEntityType: 'Vendor',
      isSynthetic: false,
    }),
    slug: Object.freeze({
      researchFields: null,
      evidenceEntityType: 'Vendor',
      isSynthetic: true,
      allowedSyntheticRule: 'derived_from_vendor_name_or_id',
    }),
  }),
  pricing_plan: Object.freeze({
    plan_name: Object.freeze({
      researchFields: ['plan_name'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
    }),
    listed_price: Object.freeze({
      researchFields: ['listed_price'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
    }),
    currency: Object.freeze({
      researchFields: ['currency'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
    }),
    billing_interval: Object.freeze({
      researchFields: ['billing_interval'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
    }),
    billing_basis: Object.freeze({
      researchFields: ['billing_basis'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
    }),
    minimum_seats: Object.freeze({
      researchFields: ['minimum_seats'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
    }),
    usage_limits: Object.freeze({
      researchFields: ['usage_limits', 'documented_limits'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
    }),
    annual_commitment: Object.freeze({
      researchFields: ['annual_commitment'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
    }),
    tax_treatment: Object.freeze({
      researchFields: ['tax_treatment'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
    }),
    pricing_status: Object.freeze({
      researchFields: ['pricing_status'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
    }),
  }),
  integration: Object.freeze({
    target_name: Object.freeze({
      researchFields: ['target_product_or_service', 'target_system'],
      evidenceEntityType: 'Integration',
      isSynthetic: false,
    }),
    target_product_name: Object.freeze({
      researchFields: ['target_product_name'],
      evidenceEntityType: 'Integration',
      isSynthetic: false,
    }),
    integration_type: Object.freeze({
      researchFields: ['integration_type'],
      evidenceEntityType: 'Integration',
      isSynthetic: false,
    }),
    data_flow_direction: Object.freeze({
      researchFields: ['data_flow_direction', 'directionality'],
      evidenceEntityType: 'Integration',
      isSynthetic: false,
    }),
    trigger_model: Object.freeze({
      researchFields: ['trigger_model'],
      evidenceEntityType: 'Integration',
      isSynthetic: false,
    }),
    plan_dependency: Object.freeze({
      researchFields: ['plan_dependency'],
      evidenceEntityType: 'Integration',
      isSynthetic: false,
    }),
    api_documentation_url: Object.freeze({
      researchFields: ['API_documentation_url'],
      evidenceEntityType: 'Integration',
      isSynthetic: false,
    }),
    verification_status: Object.freeze({
      researchFields: ['verification_status'],
      evidenceEntityType: 'Integration',
      isSynthetic: false,
    }),
  }),
  india_suitability: Object.freeze({
    legal_contracting_entity: Object.freeze({
      researchFields: ['legal_contracting_entity'],
      evidenceEntityType: 'IndiaSuitability',
      isSynthetic: false,
    }),
    inr_billing_status: Object.freeze({
      researchFields: ['INR_billing_status'],
      evidenceEntityType: 'IndiaSuitability',
      isSynthetic: false,
    }),
    inr_billing_supported: Object.freeze({
      researchFields: ['INR_billing_status'],
      evidenceEntityType: 'IndiaSuitability',
      isSynthetic: false,
      derivationRule: (val) => val === 'confirmed',
    }),
    gst_invoice_status: Object.freeze({
      researchFields: ['GST_invoice_status'],
      evidenceEntityType: 'IndiaSuitability',
      isSynthetic: false,
    }),
    gst_invoice_supported: Object.freeze({
      researchFields: ['GST_invoice_status'],
      evidenceEntityType: 'IndiaSuitability',
      isSynthetic: false,
      derivationRule: (val) => val === 'confirmed',
    }),
    support_region: Object.freeze({
      researchFields: ['support_region'],
      evidenceEntityType: 'IndiaSuitability',
      isSynthetic: false,
    }),
    support_hours: Object.freeze({
      researchFields: ['support_hours'],
      evidenceEntityType: 'IndiaSuitability',
      isSynthetic: false,
    }),
    india_data_coverage: Object.freeze({
      researchFields: ['India_data_coverage'],
      evidenceEntityType: 'IndiaSuitability',
      isSynthetic: false,
    }),
    data_residency_options: Object.freeze({
      researchFields: ['data_residency_options'],
      evidenceEntityType: 'IndiaSuitability',
      isSynthetic: false,
    }),
    local_availability: Object.freeze({
      researchFields: ['local_availability'],
      evidenceEntityType: 'IndiaSuitability',
      isSynthetic: false,
    }),
  }),
});

export const VALID_ENTITY_FIELDS = Object.freeze({
  product: new Set(Object.keys(FIELD_MAPPING.product)),
  vendor: new Set(Object.keys(FIELD_MAPPING.vendor)),
  pricing_plan: new Set(Object.keys(FIELD_MAPPING.pricing_plan)),
  integration: new Set(Object.keys(FIELD_MAPPING.integration)),
  india_suitability: new Set(Object.keys(FIELD_MAPPING.india_suitability)),
});

/**
 * Validates a publication governance manifest against schema rules, research evidence,
 * and Source Register Dimension 6 Commercial Republication permissions.
 * 
 * @param {unknown} rawJson - Parsed JSON object of the manifest
 * @param {Object} [context] - Validation context containing corpus and sourceRegister
 * @returns {{ valid: boolean, errors: string[], manifest: Object | null }}
 */
export function validateGovernanceManifest(rawJson, context) {
  const errors = [];

  // 1. Zod Schema Validation
  const parseResult = CatalogueGovernanceManifestSchema.safeParse(rawJson);
  if (!parseResult.success) {
    for (const issue of parseResult.error.issues) {
      errors.push(`Manifest Schema Error at '${issue.path.join('.')}': ${issue.message}`);
    }
    return { valid: false, errors, manifest: null };
  }

  const manifest = parseResult.data;

  // Empty manifest is valid (production default-deny baseline)
  if (manifest.clearances.length === 0) {
    return { valid: true, errors: [], manifest };
  }

  // 2. Duplicate Clearance Detection
  const seenClearances = new Set();
  const clearedVendors = new Set();

  for (let i = 0; i < manifest.clearances.length; i++) {
    const clearance = manifest.clearances[i];
    const key = `${clearance.entity_type}:${clearance.entity_id}:${clearance.field_name}`;
    if (seenClearances.has(key)) {
      errors.push(`Clearance #${i + 1}: Duplicate clearance detected for '${key}'.`);
    }
    seenClearances.add(key);

    if (
      clearance.entity_type === 'vendor' &&
      clearance.publication_decision === 'approved_for_publication'
    ) {
      clearedVendors.add(clearance.entity_id);
    }
  }

  if (!context || !context.corpus || !context.sourceRegister) {
    return {
      valid: errors.length === 0,
      errors,
      manifest: errors.length === 0 ? manifest : null,
    };
  }

  const { corpus, sourceRegister } = context;

  // 3. Detailed Verification of Each Clearance
  for (let i = 0; i < manifest.clearances.length; i++) {
    const clearance = manifest.clearances[i];
    const {
      entity_type,
      entity_id,
      field_name,
      publication_decision,
      evidence_references,
      authorization_reference,
    } = clearance;

    // Check publication decision
    if (publication_decision !== 'approved_for_publication') {
      errors.push(
        `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Non-approved publication decision '${publication_decision}'. Only 'approved_for_publication' is permitted.`
      );
      continue;
    }

    // Check field is valid
    const allowedFields = VALID_ENTITY_FIELDS[entity_type];
    if (!allowedFields || !allowedFields.has(field_name)) {
      errors.push(
        `Clearance #${i + 1} (${entity_type}:${entity_id}): Unknown or prohibited field '${field_name}'.`
      );
      continue;
    }

    const mapping = FIELD_MAPPING[entity_type][field_name];
    if (!mapping) {
      errors.push(
        `Clearance #${i + 1} (${entity_type}:${entity_id}): No evidence mapping defined for '${field_name}'.`
      );
      continue;
    }

    // Resolve target entity
    let targetEntity = null;
    let targetEntityId = entity_id;

    if (entity_type === 'product') {
      targetEntity = corpus.productById.get(entity_id) || corpus.productBySlug.get(entity_id);
      if (targetEntity) targetEntityId = targetEntity.product_id;
    } else if (entity_type === 'vendor') {
      targetEntity = corpus.vendorById.get(entity_id);
    } else if (entity_type === 'pricing_plan') {
      targetEntity = corpus.pricingById.get(entity_id);
    } else if (entity_type === 'integration') {
      targetEntity = corpus.integrationById.get(entity_id);
    } else if (entity_type === 'india_suitability') {
      targetEntity = corpus.indiaByProductId.get(entity_id);
    }

    if (!targetEntity) {
      errors.push(
        `Clearance #${i + 1}: Target entity '${entity_id}' of type '${entity_type}' not found in research corpus.`
      );
      continue;
    }

    // Handle synthetic fields
    if (mapping.isSynthetic) {
      if (field_name === 'vendor_slug') {
        const linkedVendorId = targetEntity.vendor_id;
        const linkedVendor = corpus.vendorById.get(linkedVendorId);
        if (!linkedVendor) {
          errors.push(
            `Clearance #${i + 1} (${entity_type}:${entity_id}.vendor_slug): Product references unknown vendor '${linkedVendorId}'.`
          );
          continue;
        }
        if (!clearedVendors.has(linkedVendorId)) {
          errors.push(
            `Clearance #${i + 1} (${entity_type}:${entity_id}.vendor_slug): Linked vendor '${linkedVendorId}' is not independently cleared for publication in this manifest.`
          );
          continue;
        }
      }

      if (!authorization_reference || authorization_reference.trim() === '') {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Synthetic field requires an explicit authorization_reference governance decision.`
        );
      }
      continue;
    }

    // Handle non-synthetic evidence-backed fields
    if (!Array.isArray(evidence_references) || evidence_references.length === 0) {
      errors.push(
        `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Missing evidence references for evidence-backed field.`
      );
      continue;
    }

    for (const evId of evidence_references) {
      const evidence = corpus.evidenceById.get(evId);
      if (!evidence) {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence ID '${evId}' not found in research fact evidence.`
        );
        continue;
      }

      // Check evidence belongs to same target entity
      if (evidence.entity_id !== targetEntityId) {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' belongs to entity '${evidence.entity_id}', not target entity '${targetEntityId}'.`
        );
        continue;
      }

      // Check evidence entity type matches governance entity type
      if (evidence.entity_type.toLowerCase() !== mapping.evidenceEntityType.toLowerCase()) {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' has entity_type '${evidence.entity_type}', expected '${mapping.evidenceEntityType}'.`
        );
        continue;
      }

      // Check evidence field maps to authorized field
      const mappedResearchFields = mapping.researchFields;
      if (!mappedResearchFields.includes(evidence.field_name)) {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' supports research field '${evidence.field_name}', which does not map to public field '${field_name}'.`
        );
        continue;
      }

      // Check claim value supports target entity value
      const rawEntityValue = targetEntity[mapping.researchFields[0]] !== undefined
        ? targetEntity[mapping.researchFields[0]]
        : targetEntity[field_name];

      if (rawEntityValue !== undefined && rawEntityValue !== null && evidence.claim_value) {
        const claimStr = String(evidence.claim_value).toLowerCase();
        const entityStr = String(rawEntityValue).toLowerCase();

        // If numerical or simple string, assert value representation exists in claim
        if (typeof rawEntityValue === 'number') {
          if (!claimStr.includes(String(rawEntityValue))) {
            errors.push(
              `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' claim value ('${evidence.claim_value}') does not support target entity value '${rawEntityValue}'.`
            );
            continue;
          }
        } else if (typeof rawEntityValue === 'string' && rawEntityValue.length > 0 && !mapping.derivationRule) {
          // If claim value differs completely from entity value
          if (!claimStr.includes(entityStr) && !entityStr.includes(claimStr)) {
            errors.push(
              `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' claim value ('${evidence.claim_value}') does not support target entity value '${rawEntityValue}'.`
            );
            continue;
          }
        }
      }

      // Check source resolution
      const source = corpus.sourceById.get(evidence.source_id);
      if (!source) {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' references unresolved source_id '${evidence.source_id}'.`
        );
        continue;
      }

      // Validate exact source URL hostname matches source.hostname
      let parsedHostname = null;
      try {
        parsedHostname = new URL(source.exact_source_url).hostname.toLowerCase();
      } catch {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Invalid exact_source_url '${source.exact_source_url}' for source '${source.source_id}'.`
        );
        continue;
      }

      if (source.hostname.toLowerCase() !== parsedHostname) {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Source '${source.source_id}' hostname mismatch: recorded '${source.hostname}' !== parsed URL hostname '${parsedHostname}'.`
        );
        continue;
      }

      // Validate against Source Register Dimension 6
      const permission = resolveSourcePermission(sourceRegister, source.hostname);
      if (!permission.allowed) {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Source '${source.hostname}' does not have Dimension 6 Commercial Republication 'Allowed' (${permission.reason}).`
        );
        continue;
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    manifest: errors.length === 0 ? manifest : null,
  };
}
