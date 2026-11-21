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
      allowNull: true,
      derivationRule: (val) => {
        if (val === 'Documented Public API') return true;
        if (val === 'No API / Undocumented') return false;
        if (val === 'Private / Partner API only') return null;
        return null;
      },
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
      allowNull: true,
      derivationRule: (val) => {
        if (val === 'Free Trial Available' || val === 'Credit Card Required Trial') return true;
        if (val === 'No Trial') return false;
        if (val === 'Unknown') return null;
        return null;
      },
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
      allowNull: true,
    }),
    currency: Object.freeze({
      researchFields: ['currency'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
      allowNull: true,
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
      allowNull: true,
    }),
    usage_limits: Object.freeze({
      researchFields: ['usage_limits', 'documented_limits'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
      allowNull: true,
    }),
    annual_commitment: Object.freeze({
      researchFields: ['annual_commitment'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
      allowNull: true,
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
      allowNull: true,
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
      allowNull: true,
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
      allowNull: true,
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
      allowNull: true,
      derivationRule: (val) => {
        if (val === 'confirmed') return true;
        if (val === 'unsupported' || val === 'not_supported') return false;
        if (val === 'unknown') return null;
        return null;
      },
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
      allowNull: true,
      derivationRule: (val) => {
        if (val === 'confirmed') return true;
        if (val === 'unsupported' || val === 'not_supported') return false;
        if (val === 'unknown') return null;
        return null;
      },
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
 * Normalizes array elements from Array or comma-separated string for element-by-element comparison.
 * 
 * @param {unknown} val
 * @returns {string[] | null}
 */
export function normalizeArrayElements(val) {
  if (Array.isArray(val)) {
    return val.map((x) => String(x).trim().toLowerCase()).filter((x) => x.length > 0);
  }
  if (typeof val === 'string') {
    return val.split(',').map((x) => x.trim().toLowerCase()).filter((x) => x.length > 0);
  }
  return null;
}

/**
 * Validates that an evidence claim supports a target numerical value.
 * Prevents substring false positives (e.g. 5 in 50 or 15).
 * 
 * @param {unknown} claimVal
 * @param {number} targetNum
 * @returns {boolean}
 */
export function matchesNumericValue(claimVal, targetNum) {
  if (typeof targetNum !== 'number' || isNaN(targetNum)) return false;
  if (typeof claimVal === 'number') return claimVal === targetNum;
  if (typeof claimVal !== 'string') return false;

  const parsedDirect = Number(claimVal.trim());
  if (!isNaN(parsedDirect) && claimVal.trim() !== '') {
    return parsedDirect === targetNum;
  }

  // Regex to match currency/number tokens: e.g. $1,500, $37.60, EUR 667, 11.00, 0
  const matches = claimVal.match(/(?:[\$€]|EUR\s+|USD\s+|\b)([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]+)?|[0-9]+(?:\.[0-9]+)?)\b/g);
  if (!matches) return false;

  for (const m of matches) {
    const cleanNumStr = m.replace(/[\$€,]|(?:EUR|USD)/g, '').trim();
    const num = parseFloat(cleanNumStr);
    if (!isNaN(num) && Math.abs(num - targetNum) < 0.0001) {
      return true;
    }
  }
  return false;
}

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

  // Non-empty manifest requires complete context (fail closed)
  if (!context || !context.corpus || !context.sourceRegister) {
    errors.push('Manifest validation requires complete context (context.corpus and context.sourceRegister) for non-empty clearance sets.');
    return {
      valid: false,
      errors,
      manifest: null,
    };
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

    // Integration verification_status requires explicit affirmative metadata authorization
    if (entity_type === 'integration' && field_name === 'verification_status') {
      if (clearance.verification_metadata_authorized !== true) {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Integration verification_status requires explicit verification_metadata_authorized === true.`
        );
        continue;
      }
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

      // Evidence claim value must be non-empty and meaningful
      if (
        evidence.claim_value === undefined ||
        evidence.claim_value === null ||
        (typeof evidence.claim_value === 'string' && evidence.claim_value.trim() === '')
      ) {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' has empty or missing claim value.`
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

      // Deterministic claim-to-value validation (fail closed)
      if (mapping.derivationRule) {
        const targetVal = targetEntity[field_name];
        if (targetVal === undefined) {
          errors.push(
            `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Target entity '${entity_id}' is missing required value for derived field '${field_name}'.`
          );
          continue;
        }
        if (targetVal === null && !mapping.allowNull) {
          errors.push(
            `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Target entity '${entity_id}' has null value for non-nullable field '${field_name}'.`
          );
          continue;
        }
        const derivedVal = mapping.derivationRule(evidence.claim_value);
        if (derivedVal !== targetVal) {
          errors.push(
            `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' claim value ('${evidence.claim_value}') evaluates to '${derivedVal}' under derivation rule, which contradicts target entity value '${targetVal}'.`
          );
          continue;
        }
      } else {
        const rawEntityValue = targetEntity[evidence.field_name] !== undefined
          ? targetEntity[evidence.field_name]
          : targetEntity[mapping.researchFields[0]] !== undefined
          ? targetEntity[mapping.researchFields[0]]
          : targetEntity[field_name];

        if (rawEntityValue === undefined) {
          errors.push(
            `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Target entity '${entity_id}' is missing required value for field '${field_name}'.`
          );
          continue;
        }

        if (rawEntityValue === null) {
          if (!mapping.allowNull) {
            errors.push(
              `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Target entity '${entity_id}' has null value for non-nullable field '${field_name}'.`
            );
            continue;
          }
          const claimLower = String(evidence.claim_value).toLowerCase().trim();
          const legitimateNullTokens = [
            'null',
            'none',
            'n/a',
            'custom',
            'contact',
            'quote',
            'unspecified',
            'undocumented',
            'requires verification',
            'not applicable',
          ];
          const confirmsNull = legitimateNullTokens.some((tok) => claimLower.includes(tok));
          if (!confirmsNull) {
            errors.push(
              `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' claim value ('${evidence.claim_value}') does not confirm null/unspecified state for field '${field_name}'.`
            );
            continue;
          }
        } else if (Array.isArray(rawEntityValue)) {
          const targetElements = normalizeArrayElements(rawEntityValue);
          const claimElements = normalizeArrayElements(evidence.claim_value);
          if (!claimElements || targetElements.length !== claimElements.length) {
            errors.push(
              `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' claim value does not match target array elements.`
            );
            continue;
          }
          targetElements.sort();
          claimElements.sort();
          let arrayMismatch = false;
          for (let k = 0; k < targetElements.length; k++) {
            if (targetElements[k] !== claimElements[k]) {
              arrayMismatch = true;
              break;
            }
          }
          if (arrayMismatch) {
            errors.push(
              `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' claim value does not match target array elements.`
            );
            continue;
          }
        } else if (typeof rawEntityValue === 'number') {
          if (!matchesNumericValue(evidence.claim_value, rawEntityValue)) {
            errors.push(
              `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' claim value ('${evidence.claim_value}') does not support target numeric value '${rawEntityValue}'.`
            );
            continue;
          }
        } else if (typeof rawEntityValue === 'string') {
          const normEntity = rawEntityValue.trim().replace(/\/+$/, '').toLowerCase();
          const normClaim = String(evidence.claim_value).trim().replace(/\/+$/, '').toLowerCase();
          if (normEntity !== normClaim) {
            errors.push(
              `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' claim value ('${evidence.claim_value}') does not match target entity value '${rawEntityValue}'.`
            );
            continue;
          }
        } else if (typeof rawEntityValue === 'boolean') {
          const boolClaim = typeof evidence.claim_value === 'boolean'
            ? evidence.claim_value
            : String(evidence.claim_value).toLowerCase() === 'true';
          if (boolClaim !== rawEntityValue) {
            errors.push(
              `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' claim value ('${evidence.claim_value}') does not match target boolean value '${rawEntityValue}'.`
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
