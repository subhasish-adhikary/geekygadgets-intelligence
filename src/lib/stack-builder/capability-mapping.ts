import type {
  GtmRequirement,
  CapabilityCoverageItem,
  CapabilityCoverageStatus,
  RequirementPriority,
} from '@/types/stack-builder';
import type { NormalizedInventoryItem } from './inventory-normalization';
import { normalizeCapabilityToken } from './inventory-normalization';

export interface VerifiedProductEvidence {
  product_slug: string;
  verified_capabilities: string[];
  evidence_source_references?: string[];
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

/**
 * Priority ordering for sorting: mandatory (1) > important (2) > optional (3)
 */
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

/**
 * Checks if a capability string matches or is semantically encompassed by a target capability token.
 * Deterministic token match: exact match, or word-boundary token containment.
 */
function isCapabilityMatch(reqToken: string, candidateToken: string): boolean {
  if (!reqToken || !candidateToken) return false;
  if (reqToken === candidateToken) return true;

  // Split into significant terms
  const reqWords = reqToken.split(' ').filter((w) => w.length > 2);
  if (reqWords.length === 0) return false;

  // All significant words in the requirement must appear in the candidate token
  return reqWords.every((word) => candidateToken.includes(word));
}

/**
 * Evaluates a single GtmRequirement against the normalized inventory and available verified evidence.
 * Governance invariant: Product names, categories, or user assumptions NEVER imply capability coverage.
 */
export function evaluateRequirementCoverage(
  requirement: GtmRequirement,
  inventory: readonly NormalizedInventoryItem[],
  options?: CapabilityMappingOptions
): CapabilityCoverageItem {
  const reqToken = normalizeCapabilityToken(requirement.capability);
  const coveringInventoryIds: string[] = [];
  const evidenceNotes: string[] = [];

  let hasVerifiedMatch = false;
  let hasUserReportedMatch = false;
  let hasPartialMatch = false;

  for (const item of inventory) {
    // 1. Check verified catalogue evidence if item references a published catalogue product
    if (item.source === 'published_catalogue' && item.product_slug) {
      const verifiedEvidence = options?.verifiedEvidenceBySlug?.get(item.product_slug.toLowerCase());
      if (verifiedEvidence && verifiedEvidence.verified_capabilities.length > 0) {
        const verifiedMatches = verifiedEvidence.verified_capabilities.filter((cap) =>
          isCapabilityMatch(reqToken, normalizeCapabilityToken(cap))
        );

        if (verifiedMatches.length > 0) {
          hasVerifiedMatch = true;
          coveringInventoryIds.push(item.id);
          evidenceNotes.push(
            `Verified in catalogue for ${item.product_name} (${item.product_slug}): ${verifiedMatches.join(', ')}`
          );
          continue;
        }
      }
    }

    // 2. Check user-reported capabilities
    // Governance rule: User-reported assertions are unverified claims and must remain explicitly unverified.
    const userMatches = item.user_reported_capabilities_normalized.filter((cap) =>
      isCapabilityMatch(reqToken, cap)
    );

    if (userMatches.length > 0) {
      hasUserReportedMatch = true;
      coveringInventoryIds.push(item.id);
      evidenceNotes.push(
        `Claimed by user for ${item.product_name} (unverified user claim): ${userMatches.join(', ')}`
      );
      continue;
    }

    // 3. Check for partial keyword overlap (at least 1 word matching, but not all)
    const reqWords = reqToken.split(' ').filter((w) => w.length > 3);
    const partialUserMatch = item.user_reported_capabilities_normalized.some((cap) =>
      reqWords.some((word) => cap.includes(word))
    );

    if (partialUserMatch) {
      hasPartialMatch = true;
    }
  }

  // Deduplicate and deterministically sort covering IDs
  const uniqueCoveringIds = Array.from(new Set(coveringInventoryIds)).sort();

  // Determine coverage status
  let status: CapabilityCoverageStatus;
  if (hasVerifiedMatch) {
    status = 'covered';
  } else if (hasUserReportedMatch) {
    // User claims without verified evidence constitute an unverified coverage state
    status = 'unverified';
  } else if (hasPartialMatch) {
    status = 'partially_covered';
  } else {
    // Confirmed absence: zero tools in inventory claim or verify this capability
    status = 'not_covered';
  }

  const notes = evidenceNotes.length > 0 ? evidenceNotes.join('; ') : 'No tool in inventory provides this capability.';

  return {
    requirement_id: requirement.id,
    capability: requirement.capability,
    category: requirement.category ?? null,
    priority: requirement.priority,
    status,
    covering_inventory_ids: uniqueCoveringIds,
    notes,
  };
}

/**
 * Evaluates capability coverage across all requirements in deterministic priority order.
 * Identifies explicit capability gaps (not_covered or partially_covered).
 */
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

  // Sort requirements deterministically: priority order, then requirement ID ascending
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
