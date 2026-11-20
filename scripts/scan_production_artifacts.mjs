#!/usr/bin/env node

/**
 * Phase 3B Gate 6: Production Artifact Security Scanner
 * 
 * Performs an exhaustive post-build scan over the entire .next/ production build directory,
 * including HTML documents, RSC payloads, JavaScript chunks, JSON manifests, and text outputs.
 * 
 * Fails CI (exit code 1) if any restricted internal research keys, evidence excerpts,
 * candidate tracking IDs, or test sentinels leak into production output.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const NEXT_DIR = path.resolve(ROOT_DIR, '.next');

export const FORBIDDEN_TOKENS = [
  // Sentinels (Gate 7)
  'SENTINEL_INTERNAL_NOTE_XYZ',
  'SENTINEL_EVIDENCE_EXCERPT_XYZ',
  'SENTINEL_CANDIDATE_ID_XYZ',

  // Restricted Internal Keys (Gate 5 & Gate 6)
  '"candidate_id"',
  '"evidence_excerpt"',
  '"pricing_source"',
  '"source_section"',
  '"reviewer_status"',
  '"associated_legal_entities"',
  '"evidence_reference"',
  '"evidence_references"',
];

const SCANNABLE_EXTENSIONS = new Set([
  '.html',
  '.rsc',
  '.js',
  '.mjs',
  '.json',
  '.txt',
  '.css',
]);

const IGNORED_DIRS = new Set([
  'cache', // Next.js internal build cache
]);

export function scanDirectoryRecursively(dir, violations = []) {
  if (!fs.existsSync(dir)) {
    return violations;
  }

  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (!IGNORED_DIRS.has(entry.name)) {
        scanDirectoryRecursively(fullPath, violations);
      }
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      // Skip sourcemap files
      if (entry.name.endsWith('.map')) continue;

      if (SCANNABLE_EXTENSIONS.has(ext) || entry.name.endsWith('.rsc')) {
        try {
          const content = fs.readFileSync(fullPath, 'utf-8');
          for (const token of FORBIDDEN_TOKENS) {
            if (content.includes(token)) {
              violations.push({
                file: path.relative(ROOT_DIR, fullPath),
                token,
              });
            }
          }
        } catch {
          // Skip unreadable/binary files
        }
      }
    }
  }

  return violations;
}

export function runArtifactScan(targetDir = NEXT_DIR) {
  console.log(`=== Starting Phase 3B Production Artifact Security Scan ===`);
  console.log(`Target directory: ${targetDir}`);

  if (!fs.existsSync(targetDir)) {
    console.error(`FATAL: Production build directory not found at ${targetDir}. Run 'next build' first.`);
    process.exit(1);
  }

  const violations = scanDirectoryRecursively(targetDir);

  if (violations.length > 0) {
    console.error(`\n❌ SECURITY GATE FAILURE: Detected ${violations.length} restricted token leakage(s) in production artifacts:`);
    for (const v of violations) {
      console.error(`   - File: ${v.file}`);
      console.error(`     Forbidden Token: ${v.token}`);
    }
    console.error('\nBuild aborted due to security policy violation.');
    process.exit(1);
  }

  console.log(`✓ Zero restricted tokens or sentinels found in production build artifacts.`);
  console.log(`=== Production Artifact Security Scan Passed ===\n`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  runArtifactScan();
}
