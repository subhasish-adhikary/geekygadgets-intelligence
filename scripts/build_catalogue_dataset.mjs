#!/usr/bin/env node

/**
 * Phase 3B Build-Time Catalogue Data Pipeline CLI
 * 
 * Thin CLI wrapper around the authoritative sanitizer pipeline in src/lib/sanitizer/build_catalogue.mjs.
 */

import { buildCatalogueDataset } from '../src/lib/sanitizer/build_catalogue.mjs';

console.log('=== Starting Phase 3B Catalogue Build & Sanitization Pipeline ===');

const result = buildCatalogueDataset();

if (!result.success) {
  console.error(`\nFATAL: Catalogue sanitization failed with ${result.errors.length} error(s):`);
  for (const err of result.errors) {
    console.error(`   - ${err}`);
  }
  process.exit(1);
}

console.log(`   ✓ Products published: ${result.dataset.products.length}`);
console.log(`   ✓ Vendors published: ${result.dataset.vendors.length}`);
console.log(`   ✓ Pricing plans published: ${result.dataset.pricing_plans.length}`);
console.log(`   ✓ Integrations published: ${result.dataset.integrations.length}`);
console.log(`   ✓ India suitability records published: ${result.dataset.india_suitability.length}`);
console.log('=== Catalogue Sanitization Pipeline Completed Successfully ===\n');
