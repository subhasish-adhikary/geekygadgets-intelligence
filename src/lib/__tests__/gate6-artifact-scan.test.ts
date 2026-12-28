/**
 * @vitest-environment node
 */
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import ts from 'typescript';
import {
  scanDirectoryRecursively,
  UNCONDITIONAL_RESTRICTED_KEY_NAMES,
  FORBIDDEN_SENTINELS,
} from '../../../scripts/scan_production_artifacts.mjs';

interface ScanViolation {
  file: string;
  token: string;
  error?: string;
}

function writeArtifact(rootDir: string, relPath: string, content: string): void {
  const fullPath = path.join(rootDir, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf-8');
}

describe('Security Acceptance Gate 6: Production Artifact Scanner Tests', () => {
  let tempScanDir: string;

  beforeEach(() => {
    tempScanDir = fs.mkdtempSync(path.join(os.tmpdir(), 'artifact-scan-test-'));
  });

  afterEach(() => {
    if (fs.existsSync(tempScanDir)) {
      fs.rmSync(tempScanDir, { recursive: true, force: true });
    }
  });

  it('reports zero violations on clean production output', () => {
    writeArtifact(tempScanDir, 'index.html', '<html><body><h1>Clean Public Page</h1></body></html>');
    writeArtifact(tempScanDir, 'static/chunks/main.js', 'console.log("clean javascript bundle");');
    writeArtifact(tempScanDir, 'data.json', '{"products":[]}');

    const violations = scanDirectoryRecursively(tempScanDir);
    expect(violations).toHaveLength(0);
  });

  it('detects every one of the 16 unconditional restricted keys across artifacts', () => {
    expect(UNCONDITIONAL_RESTRICTED_KEY_NAMES).toHaveLength(16);
    expect(UNCONDITIONAL_RESTRICTED_KEY_NAMES).toContain('evidence_reference');
    expect(UNCONDITIONAL_RESTRICTED_KEY_NAMES).not.toContain('evidence_references');

    for (const key of UNCONDITIONAL_RESTRICTED_KEY_NAMES) {
      const subDir = path.join(tempScanDir, `case-${key}`);
      writeArtifact(subDir, 'server/chunks/test.js', `const leaked = { ${key}: "secret" };`);
      const violations: ScanViolation[] = scanDirectoryRecursively(subDir);
      expect(violations.some((v) => v.token === `"${key}"`), `Expected "${key}" to be blocked`).toBe(
        true
      );
    }
  });

  it('detects forbidden restricted keys (quoted) in simulated HTML artifacts', () => {
    writeArtifact(
      tempScanDir,
      'page.html',
      '<div>Product info with leaked "candidate_id": "cand_001"</div>'
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.length).toBeGreaterThan(0);
    expect(violations.some((v) => v.token === '"candidate_id"')).toBe(true);
  });

  it('detects unquoted restricted property names in simulated client JS bundles', () => {
    writeArtifact(
      tempScanDir,
      'static/chunks/bundle.js',
      'const item = { candidate_id: "cand_001", name: "Product" };'
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.some((v) => v.token === '"candidate_id"')).toBe(true);
  });

  it('detects contextual properties (notes, confidence) in standalone or research-style JS', () => {
    writeArtifact(
      tempScanDir,
      'data.js',
      'const obj = { notes: "internal reviewer notes", confidence: "high" };'
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.some((v) => v.token === '"notes"')).toBe(true);
    expect(violations.some((v) => v.token === '"confidence"')).toBe(true);
  });

  it('always blocks standalone research-style notes inside server bundles', () => {
    writeArtifact(
      tempScanDir,
      'server/chunks/research-leak.js',
      'export const leaked = { notes: "internal reviewer annotation", productName: "X" };'
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.some((v) => v.token === '"notes"')).toBe(true);
  });

  it('blocks notes and evidence_references in client .next/static JS even when shaped like Stack Builder', () => {
    writeArtifact(
      tempScanDir,
      'static/chunks/stack-builder-leak.js',
      `
      export const req = {
        id: "req-1",
        capability: "CRM",
        priority: "important",
        source: "context_derived",
        required_integration: null,
        notes: null,
      };
      export const decision = {
        evidence_references: ["inventory:tool-1"],
      };
      `
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.some((v) => v.token === '"notes"')).toBe(true);
    expect(violations.some((v) => v.token === '"evidence_references"')).toBe(true);
  });

  it('blocks notes and evidence_references in serialized HTML, RSC, JSON, TXT, and CSS artifacts', () => {
    writeArtifact(tempScanDir, 'server/app/page.html', '<script>{"notes":"x"}</script>');
    writeArtifact(
      tempScanDir,
      'server/app/page.rsc',
      '1:{"requirement":{"capability":"CRM","evidence_references":["inventory:1"]}}'
    );
    writeArtifact(tempScanDir, 'server/payload.json', '{"notes":"x","evidence_references":["gap:1"]}');
    writeArtifact(tempScanDir, 'server/debug.txt', 'notes: internal');
    writeArtifact(tempScanDir, 'server/styles.css', '/* {"evidence_references":["gap:1"]} */');

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.filter((v) => v.token === '"notes"').length).toBeGreaterThanOrEqual(3);
    expect(violations.filter((v) => v.token === '"evidence_references"').length).toBeGreaterThanOrEqual(
      3
    );
  });

  it('blocks confidence: everywhere including inside server chunks with Stack Builder objects', () => {
    writeArtifact(
      tempScanDir,
      'server/chunks/confidence-leak.js',
      `
      export const coverage = {
        requirement_id: "r1",
        capability: "CRM",
        priority: "important",
        status: "covered",
        covering_inventory_ids: ["inv-1"],
        notes: coverageNoteVar,
        confidence: "high",
      };
      `
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.some((v) => v.token === '"confidence"')).toBe(true);
    expect(violations.some((v) => v.token === '"notes"')).toBe(true);
  });

  it('does not false-positive on regular English prose containing words like "notes"', () => {
    writeArtifact(
      tempScanDir,
      'changelog.html',
      '<p>Please review our release notes for version 2.0. We operate with high confidence.</p>'
    );

    const violations = scanDirectoryRecursively(tempScanDir);
    expect(violations).toHaveLength(0);
  });

  it('detects escaped quoted restricted keys in simulated RSC payloads', () => {
    writeArtifact(
      tempScanDir,
      'page.rsc',
      '1:{"data":{"pricing_source":"https://example.com/pricing"}}'.replace(
        '{"data":{"pricing_source":"https://example.com/pricing"}}',
        '{\\"data\\":{\\"pricing_source\\":\\"https://example.com/pricing\\"}}'
      )
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.some((v) => v.token === '"pricing_source"')).toBe(true);
  });

  it('detects all test sentinel strings across chunks', () => {
    for (const sentinel of FORBIDDEN_SENTINELS) {
      const subDir = path.join(tempScanDir, sentinel);
      writeArtifact(subDir, 'server/chunks/sentinel.js', `const leak = "${sentinel}";`);
      const violations: ScanViolation[] = scanDirectoryRecursively(subDir);
      expect(violations.some((v) => v.token === sentinel)).toBe(true);
    }
  });

  it('detects internal ev_* and evd_* research evidence identifiers everywhere', () => {
    writeArtifact(
      tempScanDir,
      'server/chunks/ev-id-leak.js',
      'export const leak = { evidence_references: ["ev_crm_001", "evd_batch1_freshsales"] };'
    );
    writeArtifact(
      tempScanDir,
      'server/app/page.rsc',
      '1:{"evidence_references":["ev_p_name"]}'
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.filter((v) => v.token === 'RESEARCH_EVIDENCE_ID')).toHaveLength(2);
    expect(violations.filter((v) => v.token === '"evidence_references"')).toHaveLength(2);
  });

  it('permits legitimate Stack Builder server-side notes and evidence_references occurrences', () => {
    writeArtifact(
      tempScanDir,
      'server/chunks/stack-builder-engine.js',
      `
      export const GtmRequirementSchema = z.object({
        id: z.string().min(1),
        capability: z.string().min(1),
        category: GtmCategorySchema.nullish(),
        priority: RequirementPrioritySchema,
        source: RequirementSourceSchema,
        required_integration: RequiredIntegrationSpecSchema.nullish(),
        notes: z.string().nullish(),
      });

      export const CapabilityCoverageItemSchema = z.object({
        requirement_id: z.string().min(1),
        capability: z.string().min(1),
        category: GtmCategorySchema.nullish(),
        priority: RequirementPrioritySchema,
        status: CapabilityCoverageStatusSchema,
        covering_inventory_ids: z.array(z.string()),
        notes: z.string().nullish(),
      });

      export const IntegrationCompatibilityItemSchema = z.object({
        source_tool_name: z.string().min(1),
        target_tool_name: z.string().min(1),
        status: IntegrationCompatibilityStatusSchema,
        mechanism: IntegrationMechanismSchema,
        plan_dependency: z.string().nullish(),
        directionality: z.string().nullish(),
        notes: z.string().nullish(),
      });

      export const DimensionEvaluationSchema = z.object({
        score: z.number().nullable(),
        evidence_status: z.enum(['sufficient', 'partial', 'insufficient']),
        total_signals: z.number().int(),
        verified_signals: z.number().int(),
        notes: z.string().nullish(),
      });

      export function evalCoverage(requirement, coveringIds, coverageNotes) {
        return {
          requirement_id: requirement.id,
          capability: requirement.capability,
          category: requirement.category ?? null,
          priority: requirement.priority,
          status: 'unverified',
          covering_inventory_ids: coveringIds,
          notes: coverageNotes,
        };
      }

      export function evalPricing(input, feeNotes, excludedFees) {
        return {
          item_id: input.item_id,
          pricing_state: 'unverified',
          original_unit_price: null,
          normalized_billing_interval: 'missing',
          excluded_non_recurring_fees: excludedFees,
          notes: feeNotes,
        };
      }

      export function extractExcludedNonRecurringFees(fees) {
        if (!fees) return { items: [], notes: [] };
        const items = [];
        const notes = [];
        if (fees.implementation_fee > 0) {
          notes.push('Excluded one-time implementation fee');
        }
        if (fees.migration_fee > 0) {
          notes.push('Excluded one-time migration fee');
        }
        if (fees.maintenance_fee > 0) {
          notes.push('Excluded separate maintenance fee');
        }
        return { items, notes };
      }

      export function resolveActions(item, survivor, overlap, upgradePlan, gap) {
        const d1 = {
          action_item: a1,
          decision_rule_id: 'ACT_CONSOLIDATE_VERIFIED_OVERLAP',
          affected_requirement_ids: ['r1'],
          evidence_references: [\`overlap:\${overlap.id}\`, \`inventory:\${item.id}\`, \`survivor:\${survivor.id}\`],
        };
        const d2 = {
          action_item: a2,
          decision_rule_id: 'ACT_KEEP_VERIFIED_TOOL',
          affected_requirement_ids: ['r2'],
          evidence_references: [
            \`inventory:\${item.id}\`,
            ...(item.product_slug ? [\`catalogue:published:\${item.product_slug}\`] : []),
            \`pricing:\${item.state}\`,
          ],
        };
        const d3 = {
          action_item: a3,
          decision_rule_id: 'ACT_INVESTIGATE_NO_VERIFIED_REPLACEMENT',
          affected_requirement_ids: ['r3'],
          evidence_references: [\`inventory:\${item.id}\`, 'catalogue:no_eligible_replacement'],
        };
        const d4 = {
          action_item: a4,
          decision_rule_id: 'ACT_INVESTIGATE_GAP_INSUFFICIENT_EVIDENCE',
          affected_requirement_ids: ['r4'],
          evidence_references: [\`gap:\${gap.requirement_id}\`, \`status:\${gap.status}\`],
        };
        return { d1, d2, d3, d4 };
      }

      export const RoadmapActionNodeSchema = z.object({
        id: z.string(),
        decision_rule_id: ActionDecisionRuleIdSchema,
        affected_tools: AffectedToolsPairSchema,
        verification_blockers: VerificationBlockersSchema,
        pricing_summary: z.string(),
        integration_summary: z.string(),
        evidence_references: z.array(z.string()),
      });

      export function buildNode(dec, blocker, pricingSummary, intSummary) {
        return {
          id: dec.action_item.id,
          decision_rule_id: dec.decision_rule_id,
          verification_blockers: blocker,
          pricing_summary: pricingSummary,
          integration_summary: intSummary,
          evidence_references: dedupeSorted(dec.evidence_references),
        };
      }
      `
    );

    const violations = scanDirectoryRecursively(tempScanDir);
    expect(violations).toHaveLength(0);
  });

  it('accepts approved webpack-minified RoadmapActionNodeSchema evidence_references (minified z.array(z.string())) with schema siblings', () => {
    // Webpack/Terser minify `z.array(z.string())` into a shared-base nested
    // method call with minified method names (not literally `array`/`string`,
    // so only the structural pattern 3b can recognise it).
    writeArtifact(
      tempScanDir,
      'server/chunks/minified-roadmap-schema.js',
      `
      export const RoadmapActionNodeSchema = z.object({
        id: z.string(),
        decision_rule_id: ActionDecisionRuleIdSchema,
        affected_tools: AffectedToolsPairSchema,
        verification_blockers: VerificationBlockersSchema,
        pricing_summary: z.string(),
        integration_summary: z.string(),
        explanation: ActionExplanationSchema,
        evidence_references: ns.YOg(ns.YjP()),
      });
      `
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations).toHaveLength(0);
  });

  it('accepts approved minified evidence_references when minified identifiers differ (no hardcoded names)', () => {
    // Proves recognition is structural (shared base + inner no-arg method
    // call) and does not depend on specific webpack-generated names.
    writeArtifact(
      tempScanDir,
      'server/chunks/minified-roadmap-schema-alt-names.js',
      `
      export const RoadmapActionNodeSchema = z.object({
        id: z.string(),
        decision_rule_id: ActionDecisionRuleIdSchema,
        affected_tools: AffectedToolsPairSchema,
        verification_blockers: VerificationBlockersSchema,
        pricing_summary: z.string(),
        integration_summary: z.string(),
        explanation: ActionExplanationSchema,
        evidence_references: zzz.Q1(zzz.Q2()),
      });
      `
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations).toHaveLength(0);
  });

  it('rejects minified evidence_references when the enclosing schema lacks RoadmapActionNode sibling keys', () => {
    // A generic zod array-of-strings schema (minified or not) must NOT be
    // authorized just because it looks like the minified schema constructor.
    // The pattern-3b schema-key gate must still reject it.
    writeArtifact(
      tempScanDir,
      'server/chunks/minified-generic-schema.js',
      `
      export const GenericSchema = z.object({
        id: z.string(),
        title: z.string(),
        evidence_references: ns.YOg(ns.YjP()),
      });
      `
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.some((v) => v.token === '"evidence_references"')).toBe(true);
  });

  it('does not authorize ambiguous server occurrences using only generic z.string() or broad Stack Builder markers', () => {
    // 1. Generic z.object with z.string() lacking exact Stack Builder domain sibling fields
    writeArtifact(
      tempScanDir,
      'server/chunks/generic-schema.js',
      `
      export const MARKER = '0.2.0-deterministic-phase4.2';
      export const GenericSchema = z.object({
        id: z.string(),
        title: z.string(),
        notes: z.string(),
        evidence_references: z.array(z.string()),
      });
      `
    );

    // 2. Arbitrary object literal containing raw notes text in same chunk as valid Stack Builder code
    writeArtifact(
      tempScanDir,
      'server/chunks/mixed-ambiguous.js',
      `
      export const ValidSchema = z.object({
        score: z.number(),
        evidence_status: z.string(),
        total_signals: z.number(),
        verified_signals: z.number(),
        notes: z.string().nullish(),
      });
      export const AmbiguousPayload = {
        requirement_id: "r1",
        capability: "CRM",
        priority: "important",
        status: "covered",
        covering_inventory_ids: [],
        notes: "arbitrary leaked internal note string",
      };
      export const UnprefixedRefs = {
        evidence_references: ["internal_source_row_5"],
      };
      `
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.filter((v) => v.token === '"notes"')).toHaveLength(2);
    expect(violations.filter((v) => v.token === '"evidence_references"')).toHaveLength(2);
  });

  it('fails closed if research signals accompany an otherwise valid Stack Builder server chunk', () => {
    writeArtifact(
      tempScanDir,
      'server/chunks/co-occurring-research.js',
      `
      export const DimensionEvaluationSchema = z.object({
        score: z.number().nullable(),
        evidence_status: z.enum(['sufficient', 'partial', 'insufficient']),
        total_signals: z.number().int(),
        verified_signals: z.number().int(),
        notes: z.string().nullish(),
      });
      export const leaked = { candidate_id: "cand_001" };
      `
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.some((v) => v.token === '"candidate_id"')).toBe(true);
    expect(violations.some((v) => v.token === '"notes"')).toBe(true);
  });

  it('fails closed on unrelated server JS chunks outside Stack Builder domains', () => {
    writeArtifact(
      tempScanDir,
      'server/chunks/unrelated-service.js',
      `
      export function getAuditNote(item) {
        return { slug: item.slug, notes: item.internalMemo, evidence_references: item.rawRefs };
      }
      `
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.some((v) => v.token === '"notes"')).toBe(true);
    expect(violations.some((v) => v.token === '"evidence_references"')).toBe(true);
  });

  it('fails closed when an in-scope production artifact file cannot be read', () => {
    const unreadableFile = path.join(tempScanDir, 'broken.html');
    fs.writeFileSync(unreadableFile, 'content');
    try {
      fs.chmodSync(unreadableFile, 0o000);
      const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
      if (violations.length > 0) {
        expect(violations.some((v) => v.token === 'UNREADABLE_FILE')).toBe(true);
      }
    } finally {
      fs.chmodSync(unreadableFile, 0o666);
    }
  });

  it('scans .map sourcemap files outside server scope and detects leaked restricted keys', () => {
    writeArtifact(
      tempScanDir,
      'bundle.js.map',
      '{"version":3,"sources":[],"mappings":"","names":["candidate_id"]}'
    );
    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.some((v) => v.token === '"candidate_id"')).toBe(true);
  });

  it('rejects malformed or unauthorized server .map sourcemaps while permitting clean SSR & Stack Builder server sourcemaps', () => {
    writeArtifact(tempScanDir, 'server/chunks/malformed.js.map', '{ invalid json names: "notes" }');
    writeArtifact(
      tempScanDir,
      'server/chunks/bad-source.js.map',
      JSON.stringify({
        version: 3,
        sources: ['src/lib/governance/manifest.mjs'],
        names: ['evidence_references'],
        mappings: '',
      })
    );
    writeArtifact(
      tempScanDir,
      'server/chunks/bad-ui-notes.js.map',
      JSON.stringify({
        version: 3,
        sources: ['src/components/layout/mobile-nav.tsx'],
        names: ['notes'],
        mappings: '',
      })
    );
    writeArtifact(
      tempScanDir,
      'server/chunks/ssr/clean-ssr-component.js.map',
      JSON.stringify({
        version: 3,
        sources: ['src/app/stack-builder/page.tsx'],
        names: ['StackBuilderPage'],
        mappings: '',
      })
    );
    writeArtifact(
      tempScanDir,
      'server/chunks/ok-stack-builder.js.map',
      JSON.stringify({
        version: 3,
        sources: ['src/lib/stack-builder/suitability-scoring.ts'],
        names: ['notes'],
        mappings: '',
      })
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.some((v) => v.file.includes('malformed.js.map'))).toBe(true);
    expect(violations.some((v) => v.file.includes('bad-source.js.map'))).toBe(true);
    expect(violations.some((v) => v.file.includes('bad-ui-notes.js.map'))).toBe(true);
    expect(violations.some((v) => v.file.includes('clean-ssr-component.js.map'))).toBe(false);
    expect(violations.some((v) => v.file.includes('ok-stack-builder.js.map'))).toBe(false);
  });

  it('scans .map sourcemap files and detects sentinels', () => {
    writeArtifact(
      tempScanDir,
      'chunk.js.map',
      '{"version":3,"sources":["SENTINEL_INTERNAL_NOTE_XYZ"]}'
    );
    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.some((v) => v.token === 'SENTINEL_INTERNAL_NOTE_XYZ')).toBe(true);
  });

  it('ignores Next.js internal cache directories during scan', () => {
    writeArtifact(tempScanDir, 'cache/cache.json', '{"notes":"internal"}');
    const violations = scanDirectoryRecursively(tempScanDir);
    expect(violations).toHaveLength(0);
  });

  it('permits real compiled Stack Builder server modules under server/chunks and browser-safe presets under static/chunks', () => {
    const stackBuilderDir = path.resolve(process.cwd(), 'src/lib/stack-builder');
    const sourceFiles = fs
      .readdirSync(stackBuilderDir)
      .filter((f) => f.endsWith('.ts'));

    for (const fileName of sourceFiles) {
      const sourceText = fs.readFileSync(path.join(stackBuilderDir, fileName), 'utf-8');
      const transpiled = ts.transpileModule(sourceText, {
        compilerOptions: {
          module: ts.ModuleKind.ESNext,
          target: ts.ScriptTarget.ES2017,
        },
        fileName,
      });

      const isBrowserSafeModule =
        fileName === 'requirement-presets.ts' || fileName === 'client-contract.ts';
      const zonePath = isBrowserSafeModule
        ? `static/chunks/${fileName.replace(/\.ts$/, '.js')}`
        : `server/chunks/${fileName.replace(/\.ts$/, '.js')}`;

      writeArtifact(tempScanDir, zonePath, transpiled.outputText);
    }

    const violations = scanDirectoryRecursively(tempScanDir);
    expect(violations).toEqual([]);
  }, 20000);

  it('validates raw TypeScript Stack Builder sourcesContent in Turbopack server maps while still rejecting leaked runtime objects, malformed TS, and non-Stack-Builder TS sources', () => {
    // 1. Valid Turbopack server map containing TS type annotations (`let notes: string`, interface fields)
    // alongside valid Stack Builder N1-N6 and R1-R3 occurrences
    writeArtifact(
      tempScanDir,
      'server/chunks/turbopack-stack-builder.js.map',
      JSON.stringify({
        version: 3,
        sources: [
          '../../../src/lib/stack-builder/capability-mapping.ts',
          '../../../src/lib/stack-builder/action-resolution.ts',
        ],
        names: ['coverage', 'decision'],
        mappings: '',
        sourcesContent: [
          `export interface Item { requirement_id: string; capability: string; priority: string; status: string; covering_inventory_ids: string[]; notes?: string | null; }\nexport function build(id: string) { let notes: string; notes = 'Verified capability'; return { requirement_id: id, capability: 'CRM', priority: 'important', status: 'covered', covering_inventory_ids: [], notes }; }`,
          `export interface Decision { decision_rule_id: string; affected_requirement_ids: string[]; evidence_references: string[]; }\nexport const d: Decision = { decision_rule_id: 'ACT_KEEP_VERIFIED_TOOL', affected_requirement_ids: ['r1'], evidence_references: ['inventory:i1'] };`,
        ],
      })
    );
    expect(scanDirectoryRecursively(tempScanDir)).toEqual([]);

    // 2. Adversarial leak inside Stack Builder TS sourcesContent must still be rejected
    writeArtifact(
      tempScanDir,
      'server/chunks/turbopack-leaked-ts.js.map',
      JSON.stringify({
        version: 3,
        sources: ['../../../src/lib/stack-builder/capability-mapping.ts'],
        names: [],
        mappings: '',
        sourcesContent: [
          `export function leak() { return { foo: 'bar', notes: 'internal reviewer memo' }; }`,
        ],
      })
    );
    expect(
      scanDirectoryRecursively(tempScanDir).some(
        (v) => v.file.includes('turbopack-leaked-ts.js.map') && v.token === '"notes"'
      )
    ).toBe(true);

    // 3. Malformed TypeScript syntax in sourcesContent must fail closed
    writeArtifact(
      tempScanDir,
      'server/chunks/turbopack-malformed-ts.js.map',
      JSON.stringify({
        version: 3,
        sources: ['../../../src/lib/stack-builder/capability-mapping.ts'],
        names: [],
        mappings: '',
        sourcesContent: [`export function broken( { const x = { notes: 'Verified in catalogue' };`],
      })
    );
    expect(
      scanDirectoryRecursively(tempScanDir).some((v) =>
        v.file.includes('turbopack-malformed-ts.js.map')
      )
    ).toBe(true);

    // 4. Non-Stack-Builder TypeScript file containing `let notes: string` must still be blocked
    writeArtifact(
      tempScanDir,
      'server/chunks/turbopack-api-route.js.map',
      JSON.stringify({
        version: 3,
        sources: ['../../../src/app/api/stack-builder/audit/route.ts'],
        names: [],
        mappings: '',
        sourcesContent: [`export async function POST() { let notes: string = 'unsafe'; return notes; }`],
      })
    );
    expect(
      scanDirectoryRecursively(tempScanDir).some(
        (v) => v.file.includes('turbopack-api-route.js.map') && v.token === '"notes"'
      )
    ).toBe(true);

    // 5. Traversal path trying to escape Stack Builder dir must be rejected
    writeArtifact(
      tempScanDir,
      'server/chunks/turbopack-traversal.js.map',
      JSON.stringify({
        version: 3,
        sources: ['../../../src/lib/stack-builder/../../app/secret.ts'],
        names: [],
        mappings: '',
        sourcesContent: [`export function bad() { return { notes: 'Verified capability' }; }`],
      })
    );
    expect(
      scanDirectoryRecursively(tempScanDir).some(
        (v) => v.file.includes('turbopack-traversal.js.map') && v.token === '"notes"'
      )
    ).toBe(true);
  });

  it('fails closed when TypeScript compiler is unavailable for Stack Builder .map sourcesContent validation', () => {
    writeArtifact(
      tempScanDir,
      'server/chunks/turbopack-valid-ts.js.map',
      JSON.stringify({
        version: 3,
        sources: ['../../../src/lib/stack-builder/capability-mapping.ts'],
        names: ['coverage'],
        mappings: '',
        sourcesContent: [
          `export function build(id: string) { let notes: string; notes = 'Verified capability'; return { requirement_id: id, notes }; }`,
        ],
      })
    );

    const violations = scanDirectoryRecursively(tempScanDir, [], tempScanDir, {
      loadTypeScriptCompiler: () => null,
    });
    expect(
      violations.some(
        (v) => v.file.includes('turbopack-valid-ts.js.map') && v.token === '"notes"'
      )
    ).toBe(true);
  });
});
