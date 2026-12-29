import type {
  FunctionalOverlapItem,
  FunctionalOverlapType,
} from '@/types/stack-builder';
import type { NormalizedInventoryItem } from './inventory-normalization';
import type { VerifiedProductEvidence } from './capability-mapping';
import { normalizeStringIdentifier } from './inventory-normalization';

export interface OverlapDetectionOptions {
  /**
   * Trusted catalogue verified capability evidence by product slug
   */
  verifiedEvidenceBySlug?: Map<string, VerifiedProductEvidence>;
  /**
   * Known pairs of tools or capabilities that are intentionally complementary
   * (e.g., waterfall enrichment + contact search, or CRM + dedicated telephony).
   */
  complementaryPairs?: Array<{ toolA: string; toolB: string; rationale: string }>;
}

interface ToolCapabilityWithProvenance {
  token: string;
  source: 'verified' | 'user_reported';
}

/**
 * Extracts all capability tokens for an inventory item with explicit provenance.
 */
function getToolCapabilities(
  item: NormalizedInventoryItem,
  options?: OverlapDetectionOptions
): ToolCapabilityWithProvenance[] {
  const capabilities: ToolCapabilityWithProvenance[] = [];
  const seenTokens = new Set<string>();

  // 1. Extract verified capabilities if published catalogue item
  if (item.source === 'published_catalogue' && item.product_slug) {
    const verified = options?.verifiedEvidenceBySlug?.get(item.product_slug.toLowerCase());
    if (verified) {
      const absentSet = new Set(verified.explicitly_absent);
      for (const claim of verified.claims) {
        if (claim.verification_status === 'unverified') continue;
        if (absentSet.has(claim.capability_id)) continue;
        const token = claim.capability_id;
        if (!seenTokens.has(token)) {
          seenTokens.add(token);
          capabilities.push({ token, source: 'verified' });
        }
      }
    }
  }

  // 2. Extract user-reported capabilities
  for (const cap of item.user_reported_capabilities_normalized) {
    if (!seenTokens.has(cap)) {
      seenTokens.add(cap);
      capabilities.push({ token: cap, source: 'user_reported' });
    }
  }

  return capabilities;
}

/**
 * Detects and classifies functional overlap between inventory tools.
 * 
 * Strict boundary rules:
 * 1. Category membership alone NEVER constitutes functional overlap and is never inserted as a shared capability.
 * 2. Overlap requires explicit shared capabilities.
 * 3. User-reported capabilities must NEVER produce verified 'direct' or 'partial' overlap classifications.
 * 4. Direct/partial classifications require verified catalogue evidence in both tools.
 * 5. If evidence relies on user assertions or unverified sources, classify as 'unverified'.
 * 6. Complementary tools without shared capabilities have empty shared_capabilities [].
 */
export function detectFunctionalOverlap(
  inventory: readonly NormalizedInventoryItem[],
  options?: OverlapDetectionOptions
): FunctionalOverlapItem[] {
  if (!inventory || inventory.length < 2) {
    return [];
  }

  // Sort inventory deterministically by ID ascending
  const sortedInventory = [...inventory].sort((a, b) => a.id.localeCompare(b.id));
  const overlaps: FunctionalOverlapItem[] = [];

  for (let i = 0; i < sortedInventory.length; i++) {
    for (let j = i + 1; j < sortedInventory.length; j++) {
      const toolA = sortedInventory[i];
      const toolB = sortedInventory[j];
      if (!toolA || !toolB) continue;

      const capsWithProvA = getToolCapabilities(toolA, options);
      const capsWithProvB = getToolCapabilities(toolB, options);

      const mapA = new Map(capsWithProvA.map((c) => [c.token, c.source]));
      const mapB = new Map(capsWithProvB.map((c) => [c.token, c.source]));

      // Identify shared capabilities with provenance
      const sharedCaps: string[] = [];
      let allSharedAreVerified = true;

      for (const [token, sourceA] of mapA.entries()) {
        const sourceB = mapB.get(token);
        if (sourceB) {
          sharedCaps.push(token);
          if (sourceA !== 'verified' || sourceB !== 'verified') {
            allSharedAreVerified = false;
          }
        }
      }
      sharedCaps.sort();

      // Check for explicit complementary configuration or patterns
      const isConfiguredComplementary = options?.complementaryPairs?.some(
        (pair) => {
          const normA = normalizeStringIdentifier(pair.toolA);
          const normB = normalizeStringIdentifier(pair.toolB);
          return (
            (toolA.product_name_normalized.includes(normA) &&
              toolB.product_name_normalized.includes(normB)) ||
            (toolA.product_name_normalized.includes(normB) &&
              toolB.product_name_normalized.includes(normA))
          );
        }
      );

      // Invariant: Zero shared capabilities means NO functional overlap,
      // UNLESS tools are explicitly evaluated as a complementary workflow pair.
      if (sharedCaps.length === 0 && !isConfiguredComplementary) {
        continue;
      }

      // Determine overlap type & assessment
      let overlap_type: FunctionalOverlapType;
      let assessment: string;
      let retention_justification: string | null = null;

      // Invariant: For complementary tools without shared capabilities,
      // shared_capabilities MUST be empty. Never insert category name!
      const finalSharedCaps = [...sharedCaps];

      if (isConfiguredComplementary) {
        overlap_type = 'complementary';
        if (finalSharedCaps.length > 0) {
          assessment = `Complementary specializations: ${toolA.product_name} and ${toolB.product_name} share workflow touchpoints in ${finalSharedCaps.join(', ')} but fulfill distinct operational functions.`;
        } else {
          assessment = `Complementary specializations: ${toolA.product_name} and ${toolB.product_name} fulfill distinct operational functions across adjacent GTM workflow roles without overlapping capabilities.`;
        }
        retention_justification = `Retain both: distinct specializations justify co-existence without redundant software spend.`;
      } else if (!allSharedAreVerified) {
        // Governance rule: If any shared capability relies on user-reported or unverified assertions,
        // it MUST NOT produce verified 'direct' or 'partial' overlap classifications.
        overlap_type = 'unverified';
        assessment = `Unverified capability overlap: tools share capabilities (${finalSharedCaps.join(', ')}), but evidence relies on user assertions or unverified catalogue records.`;
        retention_justification = 'Requires operational verification of actual usage and workflows before consolidation.';
      } else {
        // ONLY verified catalogue capabilities reach this point:
        const totalDistinctCaps = new Set([...mapA.keys(), ...mapB.keys()]).size;
        const jaccardRatio = totalDistinctCaps > 0 ? finalSharedCaps.length / totalDistinctCaps : 0;

        if (jaccardRatio >= 0.6) {
          overlap_type = 'direct';
          assessment = `Direct functional duplication: verified catalogue evidence confirms ${toolA.product_name} and ${toolB.product_name} provide substantially duplicate capabilities (${finalSharedCaps.join(', ')}).`;
          retention_justification = null; // No justification for retaining redundant duplicate
        } else {
          overlap_type = 'partial';
          assessment = `Partial capability overlap: verified catalogue evidence confirms ${toolA.product_name} and ${toolB.product_name} share capabilities in ${finalSharedCaps.join(', ')}, while maintaining distinct specialized features.`;
          retention_justification = `Retain or consolidate depending on whether secondary non-overlapping capabilities are required.`;
        }
      }

      overlaps.push({
        id: `overlap-${toolA.id}-${toolB.id}`,
        inventory_ids: [toolA.id, toolB.id],
        overlap_type,
        shared_capabilities: finalSharedCaps,
        assessment,
        retention_justification,
      });
    }
  }

  // Deterministically sort overlaps by ID
  return overlaps.sort((a, b) => a.id.localeCompare(b.id));
}
