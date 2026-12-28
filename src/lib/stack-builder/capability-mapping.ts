import { z } from 'zod';
import type {
  GtmRequirement,
  CapabilityCoverageItem,
  CapabilityCoverageStatus,
  RequirementPriority,
} from '@/types/stack-builder';
import type { NormalizedInventoryItem } from './inventory-normalization';
import { normalizeCapabilityToken } from './inventory-normalization';

export const VerifiedProductEvidenceSchema = z.object({
  product_slug: z.string().min(1, 'product_slug is required in verified evidence'),
  verified_capabilities: z.array(z.string()).default([]),
  explicitly_absent_capabilities: z.array(z.string()).default([]),
  evidence_status: z.enum(['sufficient', 'partial', 'insufficient']).default('sufficient'),
  evidence_source_references: z.array(z.string()).default([]),
});

export type VerifiedProductEvidence = z.infer<typeof VerifiedProductEvidenceSchema>;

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

  const reqWords = reqToken.split(' ').filter((w) => w.length > 2);
  if (reqWords.length === 0) return false;

  return reqWords.every((word) => candidateToken.includes(word));
}

/**
 * Evaluates a single GtmRequirement against the normalized inventory and available verified evidence.
 * 
 * Strict boundary rules:
 * 1. Missing or unavailable evidence must produce 'unverified'.
 * 2. 'not_covered' is permitted ONLY when reliable evidence explicitly establishes absence.
 * 3. User-reported claims produce 'unverified', never verified 'covered'.
 * 4. Product names or categories NEVER infer capability presence or absence.
 */
export function evaluateRequirementCoverage(
  requirement: GtmRequirement,
  inventory: readonly NormalizedInventoryItem[],
  options?: CapabilityMappingOptions
): CapabilityCoverageItem {
  const reqToken = normalizeCapabilityToken(requirement.capability);
  const coveringInventoryIds: string[] = [];
  const evidenceNotes: string[] = [];

  let hasSufficientVerifiedMatch = false;
  let hasPartialVerifiedMatch = false;
  let hasUserReportedMatch = false;
  let hasExplicitAbsence = false;

  for (const item of inventory) {
    // 1. Check verified catalogue evidence if item references a published catalogue product
    if (item.source === 'published_catalogue' && item.product_slug) {
      const verifiedEvidence = options?.verifiedEvidenceBySlug?.get(item.product_slug.toLowerCase());
      if (verifiedEvidence && verifiedEvidence.evidence_status !== 'insufficient') {
        const verifiedMatches = verifiedEvidence.verified_capabilities.filter((cap) =>
          isCapabilityMatch(reqToken, normalizeCapabilityToken(cap))
        );

        if (verifiedMatches.length > 0) {
          coveringInventoryIds.push(item.id);
          if (verifiedEvidence.evidence_status === 'sufficient') {
            hasSufficientVerifiedMatch = true;
            evidenceNotes.push(
              `Verified in catalogue (sufficient evidence) for ${item.product_name} (${item.product_slug}): ${verifiedMatches.join(', ')}`
            );
          } else if (verifiedEvidence.evidence_status === 'partial') {
            // Requirement 3: evidence_status: partial must NOT automatically establish fully covered status
            hasPartialVerifiedMatch = true;
            evidenceNotes.push(
              `Verified in catalogue (partial evidence only) for ${item.product_name} (${item.product_slug}): ${verifiedMatches.join(', ')}`
            );
          }
          continue;
        }

        // Check if verified evidence has a partial keyword match in verified capabilities
        const reqWords = reqToken.split(' ').filter((w) => w.length > 3);
        const partialVerifiedMatch = verifiedEvidence.verified_capabilities.some((cap) => {
          const capNorm = normalizeCapabilityToken(cap);
          return reqWords.some((word) => capNorm.includes(word));
        });

        if (partialVerifiedMatch) {
          hasPartialVerifiedMatch = true;
          coveringInventoryIds.push(item.id);
          evidenceNotes.push(
            `Verified in catalogue (partial capability match) for ${item.product_name} (${item.product_slug})`
          );
          continue;
        }

        // Check if verified evidence explicitly confirms absence
        const absentMatches = verifiedEvidence.explicitly_absent_capabilities.filter((cap) =>
          isCapabilityMatch(reqToken, normalizeCapabilityToken(cap))
        );
        if (absentMatches.length > 0) {
          hasExplicitAbsence = true;
          evidenceNotes.push(
            `Catalogue verified explicit absence for ${item.product_name} (${item.product_slug}): ${absentMatches.join(', ')} confirmed not supported`
          );
        }
      }
    }

    // 2. Check user-reported capabilities
    // Governance rule: User-reported assertions are unverified claims and must remain explicitly unverified.
    // Requirement 3: A partial keyword match based only on user-reported capabilities must NOT produce partially_covered.
    const userMatches = item.user_reported_capabilities_normalized.filter((cap) =>
      isCapabilityMatch(reqToken, cap)
    );

    const reqWords = reqToken.split(' ').filter((w) => w.length > 3);
    const partialUserMatch = item.user_reported_capabilities_normalized.some((cap) =>
      reqWords.some((word) => cap.includes(word))
    );

    if (userMatches.length > 0 || partialUserMatch) {
      hasUserReportedMatch = true;
      coveringInventoryIds.push(item.id);
      const matchedTokens = userMatches.length > 0 ? userMatches.join(', ') : 'partial keyword claim';
      evidenceNotes.push(
        `Claimed by user for ${item.product_name} (unverified user claim): ${matchedTokens}`
      );
      continue;
    }
  }

  // Deduplicate and deterministically sort covering IDs
  const uniqueCoveringIds = Array.from(new Set(coveringInventoryIds)).sort();

  // Determine coverage status according to strict evidence boundaries:
  let status: CapabilityCoverageStatus;
  let notes: string;

  if (hasSufficientVerifiedMatch) {
    status = 'covered';
    notes = evidenceNotes.join('; ');
  } else if (hasPartialVerifiedMatch) {
    status = 'partially_covered';
    notes = evidenceNotes.join('; ');
  } else if (hasExplicitAbsence) {
    // Only permitted when reliable evidence explicitly establishes absence
    status = 'not_covered';
    notes = evidenceNotes.join('; ');
  } else if (hasUserReportedMatch) {
    // User claims (exact or partial keyword) without verified catalogue backing remain unverified
    status = 'unverified';
    notes = evidenceNotes.join('; ');
  } else {
    // Invariant: Missing or unavailable verified evidence must produce 'unknown',
    // NEVER 'not_covered'. Absence is not inferred from missing records; a
    // distinct 'unknown' state keeps missing evidence separate from an explicit
    // absence record and from unverified user-reported claims.
    status = 'unknown';
    notes = 'No verified capability evidence is available in catalogue; coverage is unknown and absence is not confirmed.';
  }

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
