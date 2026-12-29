import type { CapabilityId } from '@/types/capability';
import type {
  GtmRequirement,
  CapabilityCoverageItem,
  CapabilityCoverageStatus,
  RequirementPriority,
} from '@/types/stack-builder';
import type { NormalizedInventoryItem } from './inventory-normalization';
import type { ProductCapabilityClaim } from './capability-evidence';

export interface VerifiedProductEvidence {
  product_slug: string;
  claims: readonly ProductCapabilityClaim[];
  explicitly_absent: readonly CapabilityId[];
}

export interface CapabilityMappingOptions {
  verifiedEvidenceBySlug?: Map<string, VerifiedProductEvidence>;
}

export interface CapabilityCoverageEvaluationResult {
  coverage: CapabilityCoverageItem[];
  gaps: CapabilityCoverageItem[];
  total_requirements: number;
  covered_count: number;
  partially_covered_count: number;
  not_covered_count: number;
  unverified_count: number;
}

function getPrioritySortOrder(priority: RequirementPriority): number {
  switch (priority) {
    case 'mandatory':
      return 1;
    case 'important':
      return 2;
    case 'optional':
      return 3;
    default:
      return 4;
  }
}

function mapClaimToStatus(claim: ProductCapabilityClaim): CapabilityCoverageStatus {
  switch (claim.verification_status) {
    case 'independently_verified':
    case 'vendor_claimed':
      return 'covered';
    case 'unverified':
      return 'unverified';
    default:
      return 'unknown';
  }
}

/**
 * Evaluates a single GtmRequirement against the normalized inventory and available verified evidence.
 *
 * Strict boundary rules:
 * 1. Matching is by canonical capability_id equality only. No fuzzy text matching,
 *    no inference from primary_use_cases or descriptions.
 * 2. Missing or unavailable evidence must produce 'unknown'.
 * 3. 'not_covered' is permitted ONLY when reliable evidence explicitly establishes absence.
 * 4. Vendor-claimed capabilities produce 'covered' but are never independently_verified.
 * 5. User-reported claims produce no verified coverage; they remain outside catalogue evidence.
 */
export function evaluateRequirementCoverage(
  requirement: GtmRequirement,
  inventory: readonly NormalizedInventoryItem[],
  options?: CapabilityMappingOptions
): CapabilityCoverageItem {
  const reqCapabilityId = requirement.capability_id ?? null;
  const coveringInventoryIds: string[] = [];
  const evidenceNotes: string[] = [];

  let hasCovered = false;
  let hasNotCovered = false;
  let hasUnverified = false;

  for (const item of inventory) {
    if (item.source === 'published_catalogue' && item.product_slug && reqCapabilityId) {
      const evidence = options?.verifiedEvidenceBySlug?.get(item.product_slug.toLowerCase());
      if (!evidence) continue;

      const claim = evidence.claims.find((c) => c.capability_id === reqCapabilityId);
      const isExplicitlyAbsent = evidence.explicitly_absent.includes(reqCapabilityId);

      if (claim) {
        coveringInventoryIds.push(item.id);
        switch (claim.verification_status) {
          case 'independently_verified':
            hasCovered = true;
            evidenceNotes.push(
              `Independently verified capability ${reqCapabilityId} for ${item.product_name} (${item.product_slug}) [source: ${claim.source_reference}]`
            );
            break;
          case 'vendor_claimed':
            hasCovered = true;
            evidenceNotes.push(
              `Vendor-claimed capability ${reqCapabilityId} for ${item.product_name} (${item.product_slug}) [source: ${claim.source_reference}]`
            );
            break;
          case 'unverified':
            hasUnverified = true;
            evidenceNotes.push(
              `Unverified capability claim ${reqCapabilityId} for ${item.product_name} (${item.product_slug}) [source: ${claim.source_reference}]`
            );
            break;
        }
        continue;
      }

      if (isExplicitlyAbsent) {
        hasNotCovered = true;
        evidenceNotes.push(
          `Explicitly absent capability ${reqCapabilityId} for ${item.product_name} (${item.product_slug})`
        );
      }
    }
  }

  const uniqueCoveringIds = Array.from(new Set(coveringInventoryIds)).sort();

  let status: CapabilityCoverageStatus;
  let notes: string;

  if (hasCovered) {
    status = 'covered';
    notes = evidenceNotes.join('; ');
  } else if (hasNotCovered) {
    status = 'not_covered';
    notes = evidenceNotes.join('; ');
  } else if (hasUnverified) {
    status = 'unverified';
    notes = evidenceNotes.join('; ');
  } else {
    status = 'unknown';
    notes = 'No verified capability evidence is available in catalogue; coverage is unknown and absence is not confirmed.';
  }

  return {
    requirement_id: requirement.id,
    capability: requirement.capability,
    capability_id: requirement.capability_id ?? null,
    category: requirement.category ?? null,
    priority: requirement.priority,
    status,
    covering_inventory_ids: uniqueCoveringIds,
    notes,
  };
}

export function evaluateStackCapabilityCoverage(
  requirements: readonly GtmRequirement[],
  inventory: readonly NormalizedInventoryItem[],
  options?: CapabilityMappingOptions
): CapabilityCoverageEvaluationResult {
  if (!requirements || requirements.length === 0) {
    return {
      coverage: [],
      gaps: [],
      total_requirements: 0,
      covered_count: 0,
      partially_covered_count: 0,
      not_covered_count: 0,
      unverified_count: 0,
    };
  }

  const sortedReqs = [...requirements].sort((a, b) => {
    const pA = getPrioritySortOrder(a.priority);
    const pB = getPrioritySortOrder(b.priority);
    if (pA !== pB) return pA - pB;
    return a.id.localeCompare(b.id);
  });

  const coverage: CapabilityCoverageItem[] = [];
  const gaps: CapabilityCoverageItem[] = [];

  let covered_count = 0;
  let partially_covered_count = 0;
  let not_covered_count = 0;
  let unverified_count = 0;

  for (const req of sortedReqs) {
    const item = evaluateRequirementCoverage(req, inventory, options);
    coverage.push(item);

    switch (item.status) {
      case 'covered':
        covered_count++;
        break;
      case 'partially_covered':
        partially_covered_count++;
        gaps.push(item);
        break;
      case 'not_covered':
        not_covered_count++;
        gaps.push(item);
        break;
      case 'unverified':
        unverified_count++;
        break;
    }
  }

  return {
    coverage,
    gaps,
    total_requirements: requirements.length,
    covered_count,
    partially_covered_count,
    not_covered_count,
    unverified_count,
  };
}
