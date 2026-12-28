import type { PublicProduct } from '@/types/catalogue';
import type { StackAuditInput } from '@/types/stack-builder';
import {
  runDeterministicAudit,
  type DeterministicAuditOutput,
} from '../../deterministic-audit-engine';
import {
  evaluateStackCapabilityCoverage,
  type VerifiedProductEvidence,
} from '../../capability-mapping';
import { detectFunctionalOverlap } from '../../functional-overlap';

// TEST-ONLY FIXTURE. Downstream action/roadmap/explanation tests need a stable,
// explicit coverage baseline so they exercise those modules without relying on the
// production promotion of descriptive primary_use_cases, which governance forbids.
// This map is constructed only inside tests and is never used by production code.
export function buildControlledEvidenceMap(
  products: readonly PublicProduct[]
): Map<string, VerifiedProductEvidence> {
  const evidenceBySlug = new Map<string, VerifiedProductEvidence>();
  for (const product of products) {
    evidenceBySlug.set(product.slug.toLowerCase(), {
      product_slug: product.slug,
      verified_capabilities: [...(product.primary_use_cases ?? [])],
      explicitly_absent_capabilities: [],
      evidence_status: 'sufficient',
      evidence_source_references: ['test-fixture:controlled-primary-use-cases'],
    });
  }
  return evidenceBySlug;
}

export function runAuditWithControlledCoverage(
  input: StackAuditInput,
  products: readonly PublicProduct[]
): DeterministicAuditOutput {
  const audit = runDeterministicAudit(input);
  const verifiedEvidenceBySlug = buildControlledEvidenceMap(products);
  const coverage = evaluateStackCapabilityCoverage(input.requirements, audit.normalized_inventory, {
    verifiedEvidenceBySlug,
  });
  const overlaps = detectFunctionalOverlap(audit.normalized_inventory, { verifiedEvidenceBySlug });

  return {
    ...audit,
    capability_coverage: coverage.coverage,
    gaps: coverage.gaps,
    overlaps,
  };
}