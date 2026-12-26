#!/usr/bin/env node

/**
 * OP-2: Catalogue build reproducibility / drift guard.
 * Regenerates the catalogue to a temp directory from the manifest + corpus
 * and compares it byte-for-byte with the committed JSONs. Exits non-zero on drift.
 */

import { buildCatalogueDataset } from '../src/lib/sanitizer/build_catalogue.mjs';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const root = process.cwd();
const committedDir = path.resolve(root, 'src/data/catalogue');
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'catalogue-drift-'));

const result = buildCatalogueDataset({ baseDir: root, outputDir: tempDir });

if (!result.success) {
  console.error('Catalogue build failed:');
  for (const e of result.errors) console.error(' - ' + e);
  process.exit(1);
}

const files = ['products.json','vendors.json','pricing_plans.json','integrations.json','india_suitability.json','catalogue_metadata.json'];
let drift = false;
for (const f of files) {
  const committedRaw = fs.readFileSync(path.join(committedDir, f), 'utf-8');
  const regeneratedRaw = fs.readFileSync(path.join(tempDir, f), 'utf-8');
  if (f === 'catalogue_metadata.json') {
    const a = JSON.parse(committedRaw);
    const b = JSON.parse(regeneratedRaw);
    delete a.generated_at;
    delete b.generated_at;
    if (JSON.stringify(a) !== JSON.stringify(b)) {
      drift = true;
      console.error(`DRIFT: ${f} differs between committed and regenerated output (excluding generated_at).`);
    } else {
      console.log(`OK: ${f} matches regenerated output (generated_at ignored).`);
    }
  } else if (committedRaw !== regeneratedRaw) {
    drift = true;
    console.error(`DRIFT: ${f} differs between committed and regenerated output.`);
  } else {
    console.log(`OK: ${f} matches regenerated output.`);
  }
}

// cleanup
fs.rmSync(tempDir, { recursive: true, force: true });

if (drift) {
  console.error('\nCatalogue drift detected. Committed JSONs do not match manifest+corpus output.');
  process.exit(1);
}
console.log('\nCatalogue build is reproducible: no drift detected.');
process.exit(0);
