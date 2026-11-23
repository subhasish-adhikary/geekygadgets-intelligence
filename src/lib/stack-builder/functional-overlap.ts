import type {
  FunctionalOverlapItem,
  FunctionalOverlapType,
} from '@/types/stack-builder';
import type { NormalizedInventoryItem } from './inventory-normalization';

export interface OverlapDetectionOptions {
  /**
   * Known pairs of tools or capabilities that are intentionally complementary
   * (e.g., waterfall enrichment + contact search, or CRM + dedicated telephony).
   */
  complementaryPairs?: Array<{ toolA: string; toolB: string; rationale: string }>;
}

/**
 * Detects and classifies functional overlap between inventory tools.
 * 
 * Rules:
 * 1. Category membership alone NEVER constitutes functional overlap.
 * 2. Overlap requires explicit shared capabilities.
 * 3. Classifications:
 *    - direct: Genuine functional duplication (redundant software spend).
 *    - partial: Shared capabilities alongside distinct non-overlapping capabilities.
 *    - complementary: Distinct, synergistic specializations within related workflows.
 *    - unverified: Overlap suggested by claims, but capability evidence is unverified.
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

      // Extract capability sets
      const capsA = toolA.user_reported_capabilities_normalized;
      const capsB = toolB.user_reported_capabilities_normalized;

      // Find shared capabilities
      const setB = new Set(capsB);
      const sharedCaps = capsA.filter((cap) => setB.has(cap)).sort();

      // Check for explicit complementary configuration or patterns
      const isConfiguredComplementary = options?.complementaryPairs?.some(
        (pair) =>
          (toolA.product_name_normalized.includes(pair.toolA.toLowerCase()) &&
            toolB.product_name_normalized.includes(pair.toolB.toLowerCase())) ||
          (toolA.product_name_normalized.includes(pair.toolB.toLowerCase()) &&
            toolB.product_name_normalized.includes(pair.toolA.toLowerCase()))
      );

      // Invariant: Zero shared capabilities means NO functional overlap,
      // UNLESS tools are explicitly evaluated as a complementary workflow pair.
      if (sharedCaps.length === 0 && !isConfiguredComplementary) {
        continue;
      }

      const effectiveSharedCaps =
        sharedCaps.length > 0
          ? sharedCaps
          : toolA.category
          ? [toolA.category]
          : ['Workflow specialization'];

      // Determine overlap type
      let overlap_type: FunctionalOverlapType;
      let assessment: string;
      let retention_justification: string | null = null;

      const totalDistinctCaps = new Set([...capsA, ...capsB]).size;
      const jaccardRatio =
        totalDistinctCaps > 0 ? sharedCaps.length / totalDistinctCaps : 0;

      // Check if evidence is unverified (both are user_reported without catalogue references)
      const isUnverified =
        toolA.source === 'user_reported' && toolB.source === 'user_reported';

      if (isConfiguredComplementary) {
        overlap_type = 'complementary';
        assessment = `Complementary specializations: ${toolA.product_name} and ${toolB.product_name} share workflow touchpoints in ${effectiveSharedCaps.join(', ')} but fulfill distinct operational functions.`;
        retention_justification = `Retain both: tools provide synergistic functionality with distinct workflow roles.`;
      } else if (jaccardRatio >= 0.6) {
        // High overlap ratio (>= 60% shared capabilities) -> Direct functional duplication
        overlap_type = 'direct';
        assessment = `Direct functional duplication: ${toolA.product_name} and ${toolB.product_name} provide substantially duplicate capabilities (${effectiveSharedCaps.join(', ')}).`;
        retention_justification = null; // No justification for retaining redundant duplicate
      } else if (isUnverified) {
        overlap_type = 'unverified';
        assessment = `Unverified capability overlap: user reports shared capabilities (${effectiveSharedCaps.join(', ')}) between ${toolA.product_name} and ${toolB.product_name}, but verified catalogue evidence is unavailable.`;
        retention_justification = 'Requires operational verification of actual usage and workflows before consolidation.';
      } else {
        // Partial overlap with distinct secondary features
        overlap_type = 'partial';
        assessment = `Partial capability overlap: ${toolA.product_name} and ${toolB.product_name} share capabilities in ${effectiveSharedCaps.join(', ')}, but maintain distinct specialized features.`;
        retention_justification = `Retain or consolidate depending on whether secondary non-overlapping capabilities are required.`;
      }

      overlaps.push({
        id: `overlap-${toolA.id}-${toolB.id}`,
        inventory_ids: [toolA.id, toolB.id],
        overlap_type,
        shared_capabilities: effectiveSharedCaps,
        assessment,
        retention_justification,
      });
    }
  }

  // Deterministically sort overlaps by ID
  return overlaps.sort((a, b) => a.id.localeCompare(b.id));
}
