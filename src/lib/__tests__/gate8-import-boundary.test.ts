/**
 * @vitest-environment node
 */
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const CODE_EXTENSIONS = ['.ts', '.tsx', '.mts', '.cts', '.js', '.mjs', '.cjs'];

const GOVERNANCE_BOUNDED_ENTRY_DIRS = [
  'src/app',
  'src/components',
  'src/lib/data',
  'src/lib/stack-builder',
];

const FORBIDDEN_RESEARCH_GOVERNANCE_PREFIXES = [
  'data/research',
  'src/lib/normalization',
  'src/lib/governance',
  'src/lib/sanitizer',
];

const SERVER_ONLY_STACK_BUILDER_MODULES = new Set([
  'src/lib/stack-builder/orchestrator.ts',
  'src/lib/stack-builder/audit-response.ts',
  'src/lib/stack-builder/deterministic-audit-engine.ts',
  'src/lib/stack-builder/action-resolution.ts',
  'src/lib/stack-builder/roadmap-generator.ts',
  'src/lib/stack-builder/explanation-generator.ts',
  'src/lib/stack-builder/capability-mapping.ts',
  'src/lib/stack-builder/functional-overlap.ts',
  'src/lib/stack-builder/hard-constraints.ts',
  'src/lib/stack-builder/integration-compatibility.ts',
  'src/lib/stack-builder/integration-matching.ts',
  'src/lib/stack-builder/inventory-normalization.ts',
  'src/lib/stack-builder/pricing-engine.ts',
  'src/lib/stack-builder/suitability-scoring.ts',
  'src/lib/stack-builder/schemas.ts',
]);

interface ExtractedImportSpec {
  specifier: string;
  isTypeOnly: boolean;
}

export interface BoundaryViolation {
  boundary: 'research_governance' | 'client_server_engine';
  entryFile: string;
  chain: string[];
  target: string;
}

function toPosixRel(rootDir: string, absPath: string): string {
  return path.relative(rootDir, absPath).split(path.sep).join('/');
}

function stripCommentsAndStringsForImportScan(source: string): string {
  // Remove multi-line & single-line comments while preserving line strings
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:\\])\/\/.*$/gm, '$1');
}

function isClientModule(content: string): boolean {
  const trimmed = content.replace(/^\uFEFF/, '').trimStart();
  return /^(['"])use client\1\s*;?/.test(trimmed);
}

/**
 * Extracts static imports, `export ... from` re-exports, `require(...)`,
 * and dynamic `import(...)` specifiers, distinguishing type-only ES imports/exports.
 */
function extractModuleSpecifiers(rawContent: string): ExtractedImportSpec[] {
  const cleaned = stripCommentsAndStringsForImportScan(rawContent);
  const results: ExtractedImportSpec[] = [];

  // 1. ES import declarations (handles multi-line `{ ... }`, single-line multi-statement `; import`, and `import type`)
  const importStmtRegex =
    /(?:^|[;\n])\s*import\s+(type\b[^;]*?\s+from\s+|[^;]*?\s+from\s+)?(['"])([^'"]+)\2/g;
  let match: RegExpExecArray | null;
  while ((match = importStmtRegex.exec(cleaned)) !== null) {
    const clause = match[1] ?? '';
    const specifier = match[3];
    if (!specifier) continue;
    const isTypeOnly = /^\s*type\b/.test(clause);
    results.push({ specifier, isTypeOnly });
  }

  // 2. Re-exports: `export * from '...'`, `export { ... } from '...'`, `export type { ... } from '...'`
  const reexportRegex =
    /(?:^|[;\n])\s*export\s+(type\s+)?(?:\*(?:\s+as\s+[A-Za-z0-9_$]+)?|\{[^;]*?\})\s+from\s+(['"])([^'"]+)\2/g;
  while ((match = reexportRegex.exec(cleaned)) !== null) {
    const isTypeOnly = Boolean(match[1]);
    const specifier = match[3];
    if (specifier) {
      results.push({ specifier, isTypeOnly });
    }
  }

  // 3. CommonJS require('...') & dynamic import('...')
  const callRegex = /(?:^|[^\w$.])(?:require|import)\s*\(\s*(['"])([^'"]+)\1\s*\)/g;
  while ((match = callRegex.exec(cleaned)) !== null) {
    const specifier = match[2];
    if (specifier) {
      results.push({ specifier, isTypeOnly: false });
    }
  }

  return results;
}

function collectSourceFiles(rootDir: string, dirRel: string, acc: string[] = []): string[] {
  const absDir = path.join(rootDir, dirRel);
  if (!fs.existsSync(absDir)) return acc;

  const entries = fs.readdirSync(absDir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === '__tests__' || entry.name === 'node_modules' || entry.name === '.next') {
      continue;
    }
    const nextRel = dirRel ? `${dirRel}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      collectSourceFiles(rootDir, nextRel, acc);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (CODE_EXTENSIONS.includes(ext)) {
        acc.push(nextRel);
      }
    }
  }
  return acc;
}

function resolveImportTarget(
  rootDir: string,
  fromRel: string,
  specifier: string
): { resolvedRel: string | null; isForbiddenExternal: string | null } {
  let candidateBaseAbs: string | null = null;

  if (specifier.startsWith('@/')) {
    candidateBaseAbs = path.join(rootDir, 'src', specifier.slice(2));
  } else if (specifier.startsWith('./') || specifier.startsWith('../')) {
    candidateBaseAbs = path.resolve(path.dirname(path.join(rootDir, fromRel)), specifier);
  } else if (
    specifier.startsWith('src/') ||
    specifier.startsWith('data/research')
  ) {
    candidateBaseAbs = path.join(rootDir, specifier);
  } else {
    // External package or Node built-in
    return { resolvedRel: null, isForbiddenExternal: null };
  }

  const candidateRelNoExt = toPosixRel(rootDir, candidateBaseAbs);

  let resolvedRel: string | null = null;

  // Exact file match (including .json imports)
  if (fs.existsSync(candidateBaseAbs) && fs.statSync(candidateBaseAbs).isFile()) {
    resolvedRel = candidateRelNoExt;
  } else {
    // Extension resolution
    for (const ext of [...CODE_EXTENSIONS, '.json']) {
      const withExt = `${candidateBaseAbs}${ext}`;
      if (fs.existsSync(withExt) && fs.statSync(withExt).isFile()) {
        resolvedRel = toPosixRel(rootDir, withExt);
        break;
      }
    }
  }

  // Index barrel resolution
  if (!resolvedRel && fs.existsSync(candidateBaseAbs) && fs.statSync(candidateBaseAbs).isDirectory()) {
    for (const ext of CODE_EXTENSIONS) {
      const indexFile = path.join(candidateBaseAbs, `index${ext}`);
      if (fs.existsSync(indexFile) && fs.statSync(indexFile).isFile()) {
        resolvedRel = toPosixRel(rootDir, indexFile);
        break;
      }
    }
  }

  const normalizedCheck = resolvedRel ?? candidateRelNoExt;
  for (const prefix of FORBIDDEN_RESEARCH_GOVERNANCE_PREFIXES) {
    if (normalizedCheck === prefix || normalizedCheck.startsWith(`${prefix}/`)) {
      return {
        resolvedRel,
        isForbiddenExternal: resolvedRel ?? candidateRelNoExt,
      };
    }
  }

  return { resolvedRel, isForbiddenExternal: null };
}

function isForbiddenResearchPath(relPosix: string): boolean {
  return FORBIDDEN_RESEARCH_GOVERNANCE_PREFIXES.some(
    (prefix) => relPosix === prefix || relPosix.startsWith(`${prefix}/`)
  );
}

/**
 * Traverses direct and transitive dependency graphs across the repository to enforce:
 * 1. Application, component, public catalogue, and Stack Builder modules never import
 *    (directly or transitively) internal research, normalization, governance, or sanitizer modules.
 * 2. Client components (`'use client'`) never runtime-import (directly or transitively)
 *    server-side Stack Builder engine modules.
 */
export function scanImportBoundaries(rootDir: string): BoundaryViolation[] {
  const violations: BoundaryViolation[] = [];
  const fileCache = new Map<string, { content: string; imports: ExtractedImportSpec[] }>();
  const resolveCache = new Map<string, { resolvedRel: string | null; isForbiddenExternal: string | null }>();

  function resolveCached(fromRel: string, specifier: string) {
    const cacheKey = `${fromRel}\0${specifier}`;
    const cached = resolveCache.get(cacheKey);
    if (cached) return cached;
    const resolved = resolveImportTarget(rootDir, fromRel, specifier);
    resolveCache.set(cacheKey, resolved);
    return resolved;
  }

  function getFileMeta(relPosix: string) {
    const cached = fileCache.get(relPosix);
    if (cached) return cached;
    const absPath = path.join(rootDir, relPosix);
    if (!fs.existsSync(absPath) || !fs.statSync(absPath).isFile()) {
      return null;
    }
    const content = fs.readFileSync(absPath, 'utf-8');
    const imports = extractModuleSpecifiers(content);
    const meta = { content, imports };
    fileCache.set(relPosix, meta);
    return meta;
  }

  // 1. Collect all non-test source files inside bounded entry directories
  const boundedFiles = GOVERNANCE_BOUNDED_ENTRY_DIRS.flatMap((dir) =>
    collectSourceFiles(rootDir, dir)
  ).sort();

  for (const entryRel of boundedFiles) {
    // DFS transitive traversal for research/governance leakage
    const visited = new Set<string>([entryRel]);
    const queue: Array<{ current: string; chain: string[] }> = [
      { current: entryRel, chain: [entryRel] },
    ];

    while (queue.length > 0) {
      const node = queue.shift()!;
      const meta = getFileMeta(node.current);
      if (!meta) continue;

      for (const imp of meta.imports) {
        const { resolvedRel, isForbiddenExternal } = resolveCached(
          node.current,
          imp.specifier
        );

        if (isForbiddenExternal) {
          violations.push({
            boundary: 'research_governance',
            entryFile: entryRel,
            chain: [...node.chain, isForbiddenExternal],
            target: isForbiddenExternal,
          });
          continue;
        }

        if (!resolvedRel) continue;

        if (isForbiddenResearchPath(resolvedRel)) {
          violations.push({
            boundary: 'research_governance',
            entryFile: entryRel,
            chain: [...node.chain, resolvedRel],
            target: resolvedRel,
          });
          continue;
        }

        const ext = path.extname(resolvedRel).toLowerCase();
        if (CODE_EXTENSIONS.includes(ext) && !visited.has(resolvedRel)) {
          visited.add(resolvedRel);
          queue.push({ current: resolvedRel, chain: [...node.chain, resolvedRel] });
        }
      }
    }
  }

  // 2. Scan all client components (`'use client'`) across `src/` for runtime server-engine imports
  const allSrcFiles = collectSourceFiles(rootDir, 'src').sort();
  for (const srcRel of allSrcFiles) {
    const meta = getFileMeta(srcRel);
    if (!meta || !isClientModule(meta.content)) continue;

    const visited = new Set<string>([srcRel]);
    const queue: Array<{ current: string; chain: string[] }> = [
      { current: srcRel, chain: [srcRel] },
    ];

    while (queue.length > 0) {
      const node = queue.shift()!;
      const nodeMeta = getFileMeta(node.current);
      if (!nodeMeta) continue;

      for (const imp of nodeMeta.imports) {
        // Erase type-only imports/exports since TypeScript drops them from client bundles
        if (imp.isTypeOnly) continue;

        const { resolvedRel } = resolveCached(node.current, imp.specifier);
        if (!resolvedRel) continue;

        if (SERVER_ONLY_STACK_BUILDER_MODULES.has(resolvedRel)) {
          violations.push({
            boundary: 'client_server_engine',
            entryFile: srcRel,
            chain: [...node.chain, resolvedRel],
            target: resolvedRel,
          });
          continue;
        }

        const ext = path.extname(resolvedRel).toLowerCase();
        if (CODE_EXTENSIONS.includes(ext) && !visited.has(resolvedRel)) {
          visited.add(resolvedRel);
          queue.push({ current: resolvedRel, chain: [...node.chain, resolvedRel] });
        }
      }
    }
  }

  return violations;
}

describe('Security Acceptance Gate 8: Static & Transitive Import Boundary Tests', () => {
  const repoRoot = process.cwd();
  let cachedRepoScan: BoundaryViolation[] | null = null;

  function getRepoScanViolations(): BoundaryViolation[] {
    cachedRepoScan ??= scanImportBoundaries(repoRoot);
    return cachedRepoScan;
  }

  it('enforces zero direct or transitive research/governance imports from src/app, src/components, src/lib/data, and src/lib/stack-builder', () => {
    expect(typeof window).toBe('undefined');
    const violations = getRepoScanViolations().filter(
      (v) => v.boundary === 'research_governance'
    );
    expect(violations).toEqual([]);
  });

  it('enforces zero direct or transitive runtime imports from client components to server-side Stack Builder engines', () => {
    const violations = getRepoScanViolations().filter(
      (v) => v.boundary === 'client_server_engine'
    );
    expect(violations).toEqual([]);
  });

  it('verifies client-safe stack-builder modules do not import server-only engines or emit `notes` properties', () => {
    const clientSafeModules = [
      'src/lib/stack-builder/requirement-presets.ts',
      'src/lib/stack-builder/client-contract.ts',
    ];

    for (const relPath of clientSafeModules) {
      const absPath = path.join(repoRoot, relPath);
      const content = fs.readFileSync(absPath, 'utf-8');
      const imports = extractModuleSpecifiers(content).filter((i) => !i.isTypeOnly);

      for (const imp of imports) {
        const { resolvedRel } = resolveImportTarget(repoRoot, relPath, imp.specifier);
        if (resolvedRel) {
          expect(SERVER_ONLY_STACK_BUILDER_MODULES.has(resolvedRel)).toBe(false);
          expect(isForbiddenResearchPath(resolvedRel)).toBe(false);
        }
      }

      // Must never define object properties named `notes` or `evidence_references`
      expect(/(?:"notes"|'notes'|\bnotes)\s*:/.test(content)).toBe(false);
      expect(/(?:"evidence_references"|'evidence_references'|\bevidence_references)\s*:/.test(content)).toBe(false);
    }
  });

  describe('Synthetic multi-hop & indirect import detection proofs', () => {
    let tempWorkspace: string;

    function writeSynthetic(relPath: string, content: string): void {
      const abs = path.join(tempWorkspace, relPath);
      fs.mkdirSync(path.dirname(abs), { recursive: true });
      fs.writeFileSync(abs, content, 'utf-8');
    }

    beforeEach(() => {
      tempWorkspace = fs.mkdtempSync(path.join(os.tmpdir(), 'gate8-boundary-test-'));
    });

    afterEach(() => {
      if (fs.existsSync(tempWorkspace)) {
        fs.rmSync(tempWorkspace, { recursive: true, force: true });
      }
    });

    it('detects direct alias imports into data/research and src/lib/governance', () => {
      writeSynthetic('data/research/batch-1/vendors.json', '[]');
      writeSynthetic('src/lib/governance/manifest.mjs', 'export const x = 1;');
      writeSynthetic(
        'src/app/leaked/page.tsx',
        `import vendors from '@/../data/research/batch-1/vendors.json';\nexport default function P(){ return vendors.length; }`
      );
      writeSynthetic(
        'src/lib/stack-builder/bad.ts',
        `import { x } from '@/lib/governance/manifest.mjs';\nexport const y = x;`
      );

      const violations = scanImportBoundaries(tempWorkspace).filter(
        (v) => v.boundary === 'research_governance'
      );
      expect(violations.some((v) => v.entryFile === 'src/app/leaked/page.tsx')).toBe(true);
      expect(violations.some((v) => v.entryFile === 'src/lib/stack-builder/bad.ts')).toBe(true);
    });

    it('detects 3-hop transitive imports via re-exports, require(), and dynamic import()', () => {
      writeSynthetic('src/lib/sanitizer/internal-helper.mjs', 'export const secret = 42;');
      writeSynthetic('src/lib/normalization/normalizer.ts', 'export const norm = () => 1;');
      writeSynthetic('src/lib/mid/barrel.ts', `export { secret } from '../sanitizer/internal-helper.mjs';`);
      writeSynthetic(
        'src/lib/mid/dynamic-loader.ts',
        `export async function load() { return await import('@/lib/normalization/normalizer'); }`
      );
      writeSynthetic(
        'src/lib/mid/cjs-bridge.js',
        `const b = require('./barrel'); module.exports = b;`
      );
      writeSynthetic(
        'src/components/Widget.tsx',
        `import b from '@/lib/mid/cjs-bridge'; import { load } from '../lib/mid/dynamic-loader'; export { b, load };`
      );

      const violations = scanImportBoundaries(tempWorkspace).filter(
        (v) => v.boundary === 'research_governance' && v.entryFile === 'src/components/Widget.tsx'
      );

      expect(violations.some((v) => v.target === 'src/lib/sanitizer/internal-helper.mjs')).toBe(true);
      expect(violations.some((v) => v.target === 'src/lib/normalization/normalizer.ts')).toBe(true);
      // Prove chain includes intermediate hops, not only 1st hop
      expect(violations.every((v) => v.chain.length >= 3)).toBe(true);
    });

    it('detects transitive client-to-server engine imports while ignoring `import type`', () => {
      writeSynthetic('src/lib/stack-builder/orchestrator.ts', 'export function runStackAuditWorkflow() {}');
      writeSynthetic('src/lib/stack-builder/schemas.ts', 'export const S = {};');
      writeSynthetic('src/types/stack-builder.ts', 'export type BusinessContext = { industry: string };');
      writeSynthetic(
        'src/lib/client-bridge/index.ts',
        `export { runStackAuditWorkflow } from '@/lib/stack-builder/orchestrator';`
      );
      writeSynthetic(
        'src/lib/client-bridge/schema-user.ts',
        `export const f = async () => import('../stack-builder/schemas');`
      );
      writeSynthetic(
        'src/components/BadClientWidget.tsx',
        `'use client';\nimport { runStackAuditWorkflow } from '../lib/client-bridge';\nexport const W = () => runStackAuditWorkflow;`
      );
      writeSynthetic(
        'src/components/BadDynamicClient.tsx',
        `'use client';\nimport { f } from '@/lib/client-bridge/schema-user';\nexport const D = () => f;`
      );
      writeSynthetic(
        'src/components/GoodClientWidget.tsx',
        `'use client';\nimport type { BusinessContext } from '@/types/stack-builder';\nexport const G = (x: BusinessContext) => x.industry;`
      );

      const violations = scanImportBoundaries(tempWorkspace).filter(
        (v) => v.boundary === 'client_server_engine'
      );

      expect(
        violations.some(
          (v) =>
            v.entryFile === 'src/components/BadClientWidget.tsx' &&
            v.target === 'src/lib/stack-builder/orchestrator.ts'
        )
      ).toBe(true);
      expect(
        violations.some(
          (v) =>
            v.entryFile === 'src/components/BadDynamicClient.tsx' &&
            v.target === 'src/lib/stack-builder/schemas.ts'
        )
      ).toBe(true);
      expect(
        violations.some((v) => v.entryFile === 'src/components/GoodClientWidget.tsx')
      ).toBe(false);
    });
  });
});
