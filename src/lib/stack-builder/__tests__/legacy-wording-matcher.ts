/**
 * Test double for suites that exercise costing, budgets and roadmap ordering with
 * synthetic fixtures. It matches fixture wording so those suites do not depend on
 * published claims. Real matching is covered by capability-claims.test.ts.
 */
import type { StackCatalogProvider } from '../catalog-provider';
import { resolveStackCatalogProvider } from '../catalog-provider';

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export function wordingMatches(label: string, uses: readonly string[]): boolean {
  const words = norm(label).split(' ').filter((w) => w.length > 2);
  return uses.some((u) => words.length > 0 && words.every((w) => norm(u).includes(w)));
}

export const fixtureUseCases = (slug: string, provider: StackCatalogProvider = resolveStackCatalogProvider('published')) =>
  provider.getPublishedProducts().find((p) => p.slug === slug)?.primary_use_cases ?? [];
