#!/usr/bin/env node

/**
 * Phase 3B Gate 6: Production Artifact Security Scanner
 * 
 * Performs an exhaustive post-build scan over the entire .next/ production build directory,
 * including HTML documents, RSC payloads, JavaScript chunks, JSON manifests, text outputs,
 * and sourcemap files (.map) if present.
 * 
 * Note: Next.js by default does not emit browser sourcemaps in production unless
 * productionBrowserSourceMaps: true is configured. If any .map sourcemaps are present in .next,
 * Gate 6 scans them to guarantee no internal keys or sentinels leak.
 * 
 * Fails CI (exit code 1) if:
 * 1. Any restricted internal research keys (quoted or unquoted property names) leak into production output.
 * 2. Any test sentinels leak into production output.
 * 3. Any in-scope production artifact file is unreadable (fail closed).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const NEXT_DIR = path.resolve(ROOT_DIR, '.next');

// Sentinels (exact string search)
export const FORBIDDEN_SENTINELS = [
  'SENTINEL_INTERNAL_NOTE_XYZ',
  'SENTINEL_EVIDENCE_EXCERPT_XYZ',
  'SENTINEL_CANDIDATE_ID_XYZ',
];

// Specific property patterns that must never appear as property keys
export const RESTRICTED_KEY_NAMES = [
  'candidate_id',
  'evidence_excerpt',
  'pricing_source',
  'source_section',
  'reviewer_status',
  'associated_legal_entities',
  'evidence_reference',
  'evidence_references',
  'source_id',
  'evidence_id',
  'vendor_id',
  'product_id',
  'pricing_id',
  'integration_id',
  'publication_status',
  'company_type',
  'vendor_status',
];

// Contextual property patterns for words that might occur in normal English prose
// We only flag property assignments: notes: or "notes": or confidence: or "confidence":
export const CONTEXTUAL_PROPERTY_PATTERNS = [
  { name: 'notes', regex: /(?:"notes"|'notes'|\\"notes\\"|\bnotes)\s*:/ },
  { name: 'confidence', regex: /(?:"confidence"|'confidence'|\\"confidence\\"|\bconfidence)\s*:/ },
];

export const FORBIDDEN_TOKENS = [
  ...FORBIDDEN_SENTINELS,
  ...RESTRICTED_KEY_NAMES.map((k) => `"${k}"`),
];

const SCANNABLE_EXTENSIONS = new Set([
  '.html',
  '.rsc',
  '.js',
  '.mjs',
  '.json',
  '.txt',
  '.css',
  '.map',
]);

const IGNORED_DIRS = new Set([
  'cache', // Next.js internal build cache
]);

/**
 * Recursively scans directory for forbidden tokens, property keys, or unreadable files.
 *
 * @param {string} dir - Directory to scan
 * @param {Array<{ file: string, token: string, error?: string }>} violations
 * @returns {Array<{ file: string, token: string, error?: string }>}
 */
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

      if (SCANNABLE_EXTENSIONS.has(ext) || entry.name.endsWith('.rsc') || entry.name.endsWith('.map')) {
        let content;
        try {
          content = fs.readFileSync(fullPath, 'utf-8');
        } catch (err) {
          // Fail-closed on unreadable in-scope files
          violations.push({
            file: path.relative(ROOT_DIR, fullPath),
            token: 'UNREADABLE_FILE',
            error: err.message,
          });
          continue;
        }

        // 1. Check Sentinels
        for (const sentinel of FORBIDDEN_SENTINELS) {
          if (content.includes(sentinel)) {
            violations.push({
              file: path.relative(ROOT_DIR, fullPath),
              token: sentinel,
            });
          }
        }

        // 2. Check Restricted Key Names (quoted, escaped quoted, or unquoted property name)
        for (const key of RESTRICTED_KEY_NAMES) {
          const quoted = `"${key}"`;
          const escapedQuoted = `\\"${key}\\"`;
          const unquotedRegex = new RegExp(`\\b${key}\\s*:`);

          if (content.includes(quoted) || content.includes(escapedQuoted) || unquotedRegex.test(content)) {
            violations.push({
              file: path.relative(ROOT_DIR, fullPath),
              token: quoted,
            });
          }
        }

        // 3. Check Contextual Properties (notes, confidence)
        for (const pattern of CONTEXTUAL_PROPERTY_PATTERNS) {
          if (pattern.regex.test(content)) {
            violations.push({
              file: path.relative(ROOT_DIR, fullPath),
              token: `"${pattern.name}"`,
            });
          }
        }
      }
    }
  }

  return violations;
}

/**
 * Runs the artifact scan against production directory and exits process if violations exist.
 *
 * @param {string} [targetDir]
 */
export function runArtifactScan(targetDir = NEXT_DIR) {
  console.log(`=== Starting Phase 3B Production Artifact Security Scan ===`);
  console.log(`Target directory: ${targetDir}`);

  if (!fs.existsSync(targetDir)) {
    console.error(`FATAL: Production build directory not found at ${targetDir}. Run 'next build' first.`);
    process.exit(1);
  }

  const violations = scanDirectoryRecursively(targetDir);

  if (violations.length > 0) {
    console.error(`\n❌ SECURITY GATE FAILURE: Detected ${violations.length} security violation(s) in production artifacts:`);
    for (const v of violations) {
      if (v.token === 'UNREADABLE_FILE') {
        console.error(`   - Unreadable File: ${v.file} (${v.error})`);
      } else {
        console.error(`   - File: ${v.file}`);
        console.error(`     Forbidden Token / Key: ${v.token}`);
      }
    }
    console.error('\nBuild aborted due to security policy violation.');
    process.exit(1);
  }

  console.log(`✓ Zero restricted tokens, unquoted keys, or sentinels found in production build artifacts.`);
  console.log(`=== Production Artifact Security Scan Passed ===\n`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  runArtifactScan();
}
