import type {
  StackInventoryItem,
  StackItemSource,
  StackItemStatus,
  GtmCategory,
} from '@/types/stack-builder';
import { StackInventoryItemSchema } from './schemas';

export interface NormalizedInventoryItem {
  id: string;
  source: StackItemSource;
  product_slug: string | null;
  product_name: string;
  product_name_normalized: string;
  category: GtmCategory | null;
  current_plan: string | null;
  seat_count: number | null;
  recurring_cost: number | null;
  currency: string | null;
  billing_interval: StackInventoryItem['billing_interval'];
  billing_basis: StackInventoryItem['billing_basis'];
  primary_usage: string | null;
  user_reported_capabilities: string[];
  user_reported_capabilities_normalized: string[];
  user_reported_integrations: string[];
  user_reported_integrations_normalized: string[];
  status: StackItemStatus;
  raw_input: StackInventoryItem;
  merged_duplicate_ids?: string[];
}

export interface InventoryDuplicateRecord {
  primary_id: string;
  duplicate_ids: string[];
  match_reason: 'same_product_slug' | 'same_normalized_name_and_category' | 'identical_id';
  provenance_preserved: boolean;
}

export interface NormalizedInventoryResult {
  items: NormalizedInventoryItem[];
  duplicates: InventoryDuplicateRecord[];
  raw_count: number;
  normalized_count: number;
}

/**
 * Normalizes string identifiers (slugs, product names) deterministically.
 * Lowercases, trims whitespace, and collapses multiple non-alphanumeric chars into single hyphens.
 */
export function normalizeStringIdentifier(input: string): string {
  if (!input) return '';
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Normalizes capability and integration strings deterministically.
 * Lowercases, trims whitespace, and collapses internal spaces.
 */
export function normalizeCapabilityToken(token: string): string {
  if (!token) return '';
  return token.trim().toLowerCase().replace(/\s+/g, ' ');
}

/**
 * Normalizes an individual StackInventoryItem.
 * Preserves user-reported provenance and original input verbatim.
 */
export function normalizeInventoryItem(rawItem: StackInventoryItem): NormalizedInventoryItem {
  // Validate syntactic shape
  const parsed = StackInventoryItemSchema.parse(rawItem);

  const product_slug =
    parsed.source === 'published_catalogue' && typeof parsed.product_slug === 'string'
      ? parsed.product_slug.trim()
      : null;

  const product_name = parsed.product_name.trim();
  const product_name_normalized = normalizeStringIdentifier(product_name);

  // Normalize capabilities and integrations deduplicated deterministically
  const user_reported_capabilities = [...parsed.user_reported_capabilities];
  const user_reported_capabilities_normalized = Array.from(
    new Set(user_reported_capabilities.map(normalizeCapabilityToken).filter(Boolean))
  ).sort();

  const user_reported_integrations = [...parsed.user_reported_integrations];
  const user_reported_integrations_normalized = Array.from(
    new Set(user_reported_integrations.map(normalizeCapabilityToken).filter(Boolean))
  ).sort();

  return {
    id: parsed.id,
    source: parsed.source,
    product_slug,
    product_name,
    product_name_normalized,
    category: parsed.category ?? null,
    current_plan: parsed.current_plan ?? null,
    seat_count: parsed.seat_count ?? null,
    recurring_cost: parsed.recurring_cost ?? null,
    currency: parsed.currency ?? null,
    billing_interval: parsed.billing_interval ?? null,
    billing_basis: parsed.billing_basis ?? null,
    primary_usage: parsed.primary_usage ?? null,
    user_reported_capabilities,
    user_reported_capabilities_normalized,
    user_reported_integrations,
    user_reported_integrations_normalized,
    status: parsed.status,
    raw_input: { ...rawItem },
  };
}

/**
 * Helper to determine priority of StackItemStatus.
 * essential (3) > under_evaluation (2) > optional (1)
 */
function getStatusPriority(status: StackItemStatus): number {
  switch (status) {
    case 'essential':
      return 3;
    case 'under_evaluation':
      return 2;
    case 'optional':
      return 1;
    default:
      return 0;
  }
}

/**
 * Normalizes an entire stack inventory array.
 * Identifies and consolidates duplicates deterministically without losing provenance.
 * Preserves the distinction between 'published_catalogue' and 'user_reported'.
 */
export function normalizeStackInventory(rawItems: readonly StackInventoryItem[]): NormalizedInventoryResult {
  if (!rawItems || rawItems.length === 0) {
    return {
      items: [],
      duplicates: [],
      raw_count: 0,
      normalized_count: 0,
    };
  }

  const normalizedList = rawItems.map(normalizeInventoryItem);
  const duplicates: InventoryDuplicateRecord[] = [];
  const mergedItems: NormalizedInventoryItem[] = [];
  const consumedIndices = new Set<number>();

  for (let i = 0; i < normalizedList.length; i++) {
    if (consumedIndices.has(i)) continue;

    const baseItem = normalizedList[i];
    if (!baseItem) continue;
    const base = { ...baseItem };
    const duplicateIds: string[] = [];
    let matchReason: InventoryDuplicateRecord['match_reason'] | null = null;

    for (let j = i + 1; j < normalizedList.length; j++) {
      if (consumedIndices.has(j)) continue;
      const candidate = normalizedList[j];
      if (!candidate) continue;

      let isDuplicate = false;
      let reason: InventoryDuplicateRecord['match_reason'] | null = null;

      // Duplicate Check 1: identical ID
      if (base.id === candidate.id) {
        isDuplicate = true;
        reason = 'identical_id';
      }
      // Duplicate Check 2: same product_slug for published catalogue items
      else if (
        base.source === 'published_catalogue' &&
        candidate.source === 'published_catalogue' &&
        base.product_slug &&
        candidate.product_slug &&
        normalizeStringIdentifier(base.product_slug) === normalizeStringIdentifier(candidate.product_slug)
      ) {
        isDuplicate = true;
        reason = 'same_product_slug';
      }
      // Duplicate Check 3: same normalized product name and category
      else if (
        base.product_name_normalized === candidate.product_name_normalized &&
        base.category &&
        candidate.category &&
        base.category === candidate.category
      ) {
        isDuplicate = true;
        reason = 'same_normalized_name_and_category';
      }

      if (isDuplicate && reason) {
        consumedIndices.add(j);
        duplicateIds.push(candidate.id);
        matchReason = reason;

        // Merge logic preserving provenance:
        // 1. Status: promote to higher priority status
        if (getStatusPriority(candidate.status) > getStatusPriority(base.status)) {
          base.status = candidate.status;
        }

        // 2. Capabilities: union of user-reported capabilities
        const combinedCaps = Array.from(
          new Set([...base.user_reported_capabilities, ...candidate.user_reported_capabilities])
        );
        base.user_reported_capabilities = combinedCaps;
        base.user_reported_capabilities_normalized = Array.from(
          new Set([...base.user_reported_capabilities_normalized, ...candidate.user_reported_capabilities_normalized])
        ).sort();

        // 3. Integrations: union of user-reported integrations
        const combinedInts = Array.from(
          new Set([...base.user_reported_integrations, ...candidate.user_reported_integrations])
        );
        base.user_reported_integrations = combinedInts;
        base.user_reported_integrations_normalized = Array.from(
          new Set([...base.user_reported_integrations_normalized, ...candidate.user_reported_integrations_normalized])
        ).sort();

        // 4. If base was user_reported but duplicate had published_catalogue with slug, retain published reference
        if (base.source === 'user_reported' && candidate.source === 'published_catalogue') {
          base.source = 'published_catalogue';
          base.product_slug = candidate.product_slug;
        }
      }
    }

    if (duplicateIds.length > 0 && matchReason) {
      base.merged_duplicate_ids = duplicateIds;
      duplicates.push({
        primary_id: base.id,
        duplicate_ids: duplicateIds,
        match_reason: matchReason,
        provenance_preserved: true,
      });
    }

    mergedItems.push(base);
  }

  // Sort normalized items deterministically by ID ascending
  mergedItems.sort((a, b) => a.id.localeCompare(b.id));

  return {
    items: mergedItems,
    duplicates,
    raw_count: rawItems.length,
    normalized_count: mergedItems.length,
  };
}
