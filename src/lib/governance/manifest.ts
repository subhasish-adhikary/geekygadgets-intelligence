import { z } from 'zod';
import {
  CatalogueGovernanceManifest,
} from '@/types/catalogue';
import { SourceRegisterEntry, resolveSourcePermission } from './source_register';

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

export interface ManifestValidationContext {
  knownEntityIds: {
    product: Set<string>;
    vendor: Set<string>;
    pricing_plan: Set<string>;
    integration: Set<string>;
    india_suitability: Set<string>;
  };
  knownFieldsByEntity: {
    product: Set<string>;
    vendor: Set<string>;
    pricing_plan: Set<string>;
    integration: Set<string>;
    india_suitability: Set<string>;
  };
  evidenceMap: Map<string, { evidence_id: string; source_id: string; exact_source_url: string; hostname: string }>;
  sourceRegister: Map<string, SourceRegisterEntry>;
}

export interface ManifestValidationResult {
  valid: boolean;
  errors: string[];
  manifest: CatalogueGovernanceManifest | null;
}

export const VALID_ENTITY_FIELDS = {
  product: new Set([
    'name',
    'slug',
    'category',
    'description',
    'vendor_slug',
    'product_url',
    'primary_use_cases',
    'target_customer_segments',
    'deployment_type',
    'api_available',
    'free_plan_available',
    'free_trial_available',
  ]),
  vendor: new Set([
    'name',
    'slug',
    'website_url',
    'hq_country',
    'company_type',
  ]),
  pricing_plan: new Set([
    'plan_name',
    'listed_price',
    'currency',
    'billing_interval',
    'billing_basis',
    'minimum_seats',
    'usage_limits',
    'annual_commitment',
    'tax_treatment',
    'pricing_status',
  ]),
  integration: new Set([
    'target_name',
    'target_product_name',
    'integration_type',
    'data_flow_direction',
    'trigger_model',
    'plan_dependency',
    'api_documentation_url',
  ]),
  india_suitability: new Set([
    'legal_contracting_entity',
    'inr_billing_supported',
    'gst_invoice_supported',
    'support_region',
    'support_hours',
    'india_data_coverage',
    'data_residency_options',
    'local_availability',
  ]),
};

/**
 * Validates a publication governance manifest against schema rules and research evidence.
 */
export function validateGovernanceManifest(
  rawJson: unknown,
  context?: ManifestValidationContext
): ManifestValidationResult {
  const errors: string[] = [];

  // 1. Zod Schema Validation
  const parseResult = CatalogueGovernanceManifestSchema.safeParse(rawJson);
  if (!parseResult.success) {
    for (const issue of parseResult.error.issues) {
      errors.push(`Schema Error at path '${issue.path.join('.')}': ${issue.message}`);
    }
    return { valid: false, errors, manifest: null };
  }

  const manifest = parseResult.data as CatalogueGovernanceManifest;

  // An empty clearance list is 100% valid (default-deny empty catalogue)
  if (manifest.clearances.length === 0) {
    return { valid: true, errors: [], manifest };
  }

  // 2. Semantic Checks
  const seenClearanceKeys = new Set<string>();

  for (let i = 0; i < manifest.clearances.length; i++) {
    const clearance = manifest.clearances[i];
    if (!clearance) continue;

    const clearanceKey = `${clearance.entity_type}::${clearance.entity_id}::${clearance.field_name}`;
    if (seenClearanceKeys.has(clearanceKey)) {
      errors.push(`Duplicate clearance detected at index ${i}: '${clearanceKey}' is defined more than once.`);
    }
    seenClearanceKeys.add(clearanceKey);

    // Validate field name existence for entity type
    const validFields = VALID_ENTITY_FIELDS[clearance.entity_type];
    if (!validFields.has(clearance.field_name)) {
      errors.push(
        `Invalid field_name '${clearance.field_name}' for entity_type '${clearance.entity_type}' at index ${i}.`
      );
    }

    if (context) {
      // Validate entity ID existence
      const knownIds = context.knownEntityIds[clearance.entity_type];
      if (!knownIds.has(clearance.entity_id)) {
        errors.push(
          `Unknown entity_id '${clearance.entity_id}' for entity_type '${clearance.entity_type}' at index ${i}.`
        );
      }

      // Validate evidence references and source permission
      for (const evId of clearance.evidence_references) {
        const evidence = context.evidenceMap.get(evId);
        if (!evidence) {
          errors.push(
            `Nonexistent evidence reference '${evId}' in clearance '${clearanceKey}' at index ${i}.`
          );
          continue;
        }

        // Validate source resolution
        const permResult = resolveSourcePermission(evidence.exact_source_url, context.sourceRegister);
        if (!permResult.registered) {
          errors.push(
            `Unregistered source hostname for evidence '${evId}' in clearance '${clearanceKey}': ${permResult.error}`
          );
        } else if (evidence.hostname.toLowerCase() !== permResult.parsedHostname) {
          errors.push(
            `Source hostname mismatch for evidence '${evId}': record says '${evidence.hostname}' but exact_source_url resolves to '${permResult.parsedHostname}'`
          );
        }

        // Affirmative clearance check: Dimension 6 must be strictly Allowed!
        if (clearance.publication_decision === 'approved_for_publication') {
          if (!permResult.isCommercialRepublicationAllowed) {
            errors.push(
              `Affirmative clearance rejected for '${clearanceKey}': supporting source '${evidence.hostname}' has Dimension 6 Commercial Republication '${permResult.commercialRepublicationStatus}'. Must be strictly 'Allowed'.`
            );
          }
        }
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    manifest: errors.length === 0 ? manifest : null,
  };
}
