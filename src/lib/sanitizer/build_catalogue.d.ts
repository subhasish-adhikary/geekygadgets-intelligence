import { PublicCatalogueDataset } from '@/types/catalogue';
import { CatalogueGovernanceManifest } from '@/types/governance';
import { SourceRegisterEntry } from '../governance/source_register';
import { NormalizedResearchCorpus } from '../normalization/research_normalizer';

export const RESTRICTED_INTERNAL_KEYS: readonly string[];

export interface SanitizerOptions {
  baseDir?: string;
  manifestPath?: string;
  manifestContent?: CatalogueGovernanceManifest;
  sourceRegisterPath?: string;
  customSourceRegister?: Map<string, SourceRegisterEntry>;
  outputDir?: string;
  customCorpus?: NormalizedResearchCorpus;
  skipFileWrite?: boolean;
}

export interface SanitizerResult {
  success: boolean;
  errors: string[];
  dataset: PublicCatalogueDataset;
  outputFiles: string[];
}

export function buildCatalogueDataset(options?: SanitizerOptions): SanitizerResult;
