import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  getPublishedProducts,
  getPublishedVendors,
  getPublishedPricingPlans,
  getPublishedIntegrations,
  getPublishedIndiaSuitability,
} from '@/lib/data/catalogue';
import { RESTRICTED_INTERNAL_KEYS } from '@/lib/sanitizer/build_catalogue';

describe('Security Acceptance Gate 5: Leakage Prevention Tests', () => {
  const catalogueDir = path.resolve(process.cwd(), 'src/data/catalogue');

  it('verifies that all generated catalogue JSON files on disk contain zero restricted keys', () => {
    expect(fs.existsSync(catalogueDir)).toBe(true);

    const files = fs.readdirSync(catalogueDir).filter((f) => f.endsWith('.json'));
    expect(files.length).toBeGreaterThanOrEqual(5);

    for (const file of files) {
      const content = fs.readFileSync(path.join(catalogueDir, file), 'utf-8');
      for (const restrictedKey of RESTRICTED_INTERNAL_KEYS) {
        expect(content, `File ${file} must not contain restricted key "${restrictedKey}"`).not.toContain(
          `"${restrictedKey}"`
        );
      }
    }
  });

  it('verifies that public data access functions never return restricted internal properties', () => {
    const products = getPublishedProducts();
    const vendors = getPublishedVendors();
    const pricing = getPublishedPricingPlans('any-slug');
    const integrations = getPublishedIntegrations('any-slug');
    const india = getPublishedIndiaSuitability('any-slug');

    const combined = [products, vendors, pricing, integrations, india];
    const serialized = JSON.stringify(combined);

    for (const key of RESTRICTED_INTERNAL_KEYS) {
      expect(serialized).not.toContain(`"${key}"`);
    }
  });
});
