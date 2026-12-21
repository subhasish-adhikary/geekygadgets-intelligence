import { z } from 'zod';
import { SourceRegisterEntry } from './source_register';
import { NormalizedResearchCorpus } from '../normalization/research_normalizer';
import { CatalogueGovernanceManifest } from '@/types/governance';

export const PublicationDecisionEnum: z.ZodEnum<[
  'approved_for_publication',
  'internal_only',
  'permission_required',
  'restricted',
  'unknown'
]>;

export const GovernanceEntityTypeEnum: z.ZodEnum<[
  'product',
  'vendor',
  'pricing_plan',
  'integration',
  'india_suitability'
]>;

export const PublicationBasisEnum: z.ZodEnum<[
  'independent_factual_reporting',
  'affirmative_republication_consent'
]>;

export const GovernanceClearanceSchema: z.ZodTypeAny;
export const ProductPublicationSchema: z.ZodTypeAny;
export const CatalogueGovernanceManifestSchema: z.ZodTypeAny;

export function checkSourcePermissionForBasis(
  sourceRegister: Map<string, SourceRegisterEntry>,
  hostnameOrUrl: string,
  basis?: 'independent_factual_reporting' | 'affirmative_republication_consent'
): {
  allowed: boolean;
  isCommercialRepublicationAllowed: boolean;
  isFactualReportingAllowed: boolean;
  basisAllowed: boolean;
  basisReason: string | null;
  reason: string | null;
};

export const FIELD_MAPPING: Readonly<Record<string, Record<string, unknown>>>;
export const VALID_ENTITY_FIELDS: Readonly<Record<string, Set<string>>>;

export function normalizeArrayElements(val: unknown): string[] | null;
export function matchesNumericValue(claimVal: unknown, targetNum: number): boolean;
export function containsConcretePriceToken(claim: string): boolean;
export function validateFieldSpecificNullClaim(
  fieldName: string,
  claimValue: unknown
): { valid: boolean; reason?: string };

export interface ManifestValidationContext {
  knownEntityIds?: Record<string, Set<string>>;
  knownFieldsByEntity?: Record<string, Set<string>>;
  evidenceMap?: Map<string, unknown>;
  sourceRegister: Map<string, SourceRegisterEntry>;
  corpus?: NormalizedResearchCorpus;
}

export interface ManifestValidationResult {
  valid: boolean;
  errors: string[];
  manifest: CatalogueGovernanceManifest | null;
}

export function validateGovernanceManifest(
  rawJson: unknown,
  context?: ManifestValidationContext
): ManifestValidationResult;
