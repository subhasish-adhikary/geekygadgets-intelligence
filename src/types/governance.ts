/**
 * Publication Governance Manifest Types
 * 
 * Strict typing for internal publication clearances and governance manifest structure.
 * Used exclusively by build-time sanitization, manifest validation, and security test gates.
 */

export type PublicationDecision =
  | 'approved_for_publication'
  | 'internal_only'
  | 'permission_required'
  | 'restricted'
  | 'unknown';

export const VALID_PUBLICATION_DECISIONS: readonly PublicationDecision[] = [
  'approved_for_publication',
  'internal_only',
  'permission_required',
  'restricted',
  'unknown',
] as const;

export type GovernanceEntityType =
  | 'product'
  | 'vendor'
  | 'pricing_plan'
  | 'integration'
  | 'india_suitability';

export const VALID_GOVERNANCE_ENTITY_TYPES: readonly GovernanceEntityType[] = [
  'product',
  'vendor',
  'pricing_plan',
  'integration',
  'india_suitability',
] as const;

export type PublicationBasis =
  | 'independent_factual_reporting'
  | 'affirmative_republication_consent';

export const VALID_PUBLICATION_BASES: readonly PublicationBasis[] = [
  'independent_factual_reporting',
  'affirmative_republication_consent',
] as const;

export interface GovernanceClearance {
  entity_type: GovernanceEntityType;
  entity_id: string;
  field_name: string;
  publication_decision: PublicationDecision;
  publication_basis?: PublicationBasis;
  evidence_references: string[];
  authorization_reference: string;
  verification_metadata_authorized?: boolean;
}

export interface ProductPublicationEntry {
  product_id: string;
  publication_basis: PublicationBasis;
  publication_decision: PublicationDecision;
  authorization_reference: string;
  include_optional_sections?: boolean;
}

export interface CatalogueGovernanceManifest {
  version: string;
  clearances: GovernanceClearance[];
  product_publications?: ProductPublicationEntry[];
}
