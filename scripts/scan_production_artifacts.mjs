#!/usr/bin/env node

/**
 * Phase 3B / Phase 4.5 WP1A Gate 6: Production Artifact Security Scanner
 *
 * Performs an exhaustive post-build scan over the entire .next/ production build directory,
 * including HTML documents, RSC payloads, JavaScript chunks, JSON manifests, text outputs,
 * stylesheets, and sourcemap files (.map) if present.
 *
 * Security policy:
 * 1. Always fails closed on all 16 unconditional restricted research keys
 *    (including `evidence_reference`), `confidence:`, forbidden sentinels,
 *    and internal research evidence IDs (`ev_*`, `evd_*`).
 * 2. Always blocks `notes:` and `evidence_references:` inside `.next/static/**`,
 *    HTML, RSC, JSON, TXT, CSS, and any file outside verified server JS/MJS/MAP paths.
 * 3. Inside `server/**` JS/MJS/MAP artifacts, fails closed if any research-corpus signal is
 *    present, and permits `notes` or `evidence_references` only per individual occurrence
 *    when strict co-located Stack Builder domain/runtime evidence establishes legitimacy.
 * 4. Fails closed on unreadable files or malformed sourcemaps.
 */

import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
let cachedTypeScriptCompiler;

function getTypeScriptCompiler() {
  if (cachedTypeScriptCompiler !== undefined) {
    return cachedTypeScriptCompiler;
  }
  try {
    cachedTypeScriptCompiler = require('typescript');
  } catch {
    cachedTypeScriptCompiler = null;
  }
  return cachedTypeScriptCompiler;
}

function transpileTypeScriptSourceContent(srcContent, srcPath, options = {}) {
  const compilerLoader = options.loadTypeScriptCompiler ?? getTypeScriptCompiler;
  const tsCompiler = compilerLoader();
  if (!tsCompiler) {
    return { ok: false };
  }
  try {
    const result = tsCompiler.transpileModule(srcContent, {
      reportDiagnostics: true,
      fileName: srcPath,
      compilerOptions: {
        module: tsCompiler.ModuleKind.ESNext,
        target: tsCompiler.ScriptTarget.ES2022,
        jsx: tsCompiler.JsxEmit.Preserve,
      },
    });
    const hasSyntaxError = Array.isArray(result.diagnostics)
      ? result.diagnostics.some(
        (diag) => diag.category === tsCompiler.DiagnosticCategory.Error
      )
      : false;
    if (hasSyntaxError) {
      return { ok: false };
    }
    return { ok: true, outputText: result.outputText };
  } catch {
    return { ok: false };
  }
}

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

// Unconditionally restricted internal research keys (16 total, including singular `evidence_reference`)
export const UNCONDITIONAL_RESTRICTED_KEY_NAMES = [
  'candidate_id',
  'evidence_excerpt',
  'pricing_source',
  'source_section',
  'reviewer_status',
  'associated_legal_entities',
  'evidence_reference',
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

// Preserved export including `evidence_references` for downstream assertions
export const RESTRICTED_KEY_NAMES = [
  ...UNCONDITIONAL_RESTRICTED_KEY_NAMES,
  'evidence_references',
];

// Contextual property patterns for words that might occur in normal English prose
export const CONTEXTUAL_PROPERTY_PATTERNS = [
  { name: 'notes', regex: /(?:"notes"|'notes'|\\"notes\\"|\bnotes)\s*:/ },
  { name: 'confidence', regex: /(?:"confidence"|'confidence'|\\"confidence\\"|\bconfidence)\s*:/ },
];

export const FORBIDDEN_TOKENS = [
  ...FORBIDDEN_SENTINELS,
  ...RESTRICTED_KEY_NAMES.map((k) => `"${k}"`),
];

// Quoted internal research evidence identifiers (`ev_*` / `evd_*`)
export const RESEARCH_EVIDENCE_ID_LITERAL_REGEX =
  /(?:"|'|\\"|\\')(?:ev|evd)_[a-zA-Z0-9][a-zA-Z0-9_-]*(?:"|'|\\"|\\')/;

const CONFIDENCE_KEY_REGEX = /(?:"confidence"|'confidence'|\\"confidence\\"|\bconfidence)\s*:/;
const NOTES_KEY_GLOBAL = /(?:"notes"|'notes'|\\"notes\\"|\bnotes)\s*:/g;
const EVIDENCE_REFS_KEY_GLOBAL =
  /(?:"evidence_references"|'evidence_references'|\\"evidence_references\\"|\bevidence_references)\s*:/g;
const EVIDENCE_REFS_QUOTED_GLOBAL = /(?:\\"evidence_references\\"|"evidence_references"|'evidence_references')/g;

export const APPROVED_STACK_BUILDER_EVIDENCE_PREFIXES = [
  'overlap:',
  'inventory:',
  'survivor:',
  'inventory_conflicts:',
  'integration_contradiction:',
  'integration_unverified:',
  'provenance:',
  'pricing:',
  'candidate:',
  'catalogue:published:',
  'catalogue:no_eligible_replacement',
  'plan_upgrade:',
  'requirements:unmapped',
  'gap:',
  'status:',
  'scoring:',
];

const APPROVED_STACK_BUILDER_NOTES_LITERAL_PREFIXES = [
  'Verified in catalogue',
  'Verified capability',
  'Coverage is unverified',
  'Verified catalogue evidence',
  'User-reported capabilities claim',
  'User-reported integration claim for ',
  'User claims integration with ',
  'Excluded one-time ',
  'Excluded separate ',
  'Invalid negative or non-finite pricing amount',
  'Pricing for ',
  'Pricing record status for ',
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

// =============================================================================
// Lightweight Lexer Helpers for Narrow Server-Side Occurrence Validation
// =============================================================================

function skipStringLiteral(content, startIdx) {
  const quote = content[startIdx];
  let i = startIdx + 1;
  while (i < content.length) {
    const ch = content[i];
    if (ch === '\\') {
      i += 2;
      continue;
    }
    if (quote === '`' && ch === '$' && content[i + 1] === '{') {
      i = skipBalancedBlock(content, i + 1, '{', '}');
      if (i === -1) return content.length;
      continue;
    }
    if (ch === quote) {
      return i + 1;
    }
    i++;
  }
  return content.length;
}

function skipBalancedBlock(content, openIdx, openChar, closeChar) {
  let depth = 0;
  let i = openIdx;
  while (i < content.length) {
    const ch = content[i];
    if (ch === '"' || ch === "'" || ch === '`') {
      i = skipStringLiteral(content, i);
      continue;
    }
    if (ch === '/' && content[i + 1] === '/') {
      const nl = content.indexOf('\n', i + 2);
      i = nl === -1 ? content.length : nl + 1;
      continue;
    }
    if (ch === '/' && content[i + 1] === '*') {
      const end = content.indexOf('*/', i + 2);
      i = end === -1 ? content.length : end + 2;
      continue;
    }
    if (ch === openChar) depth++;
    else if (ch === closeChar) {
      depth--;
      if (depth === 0) return i + 1;
    }
    i++;
  }
  return -1;
}

function skipRegexLiteralIfStarted(content, slashIdx) {
  let i = slashIdx + 1;
  let inCharClass = false;
  while (i < content.length) {
    const ch = content[i];
    if (ch === '\n' || ch === '\r') return -1;
    if (ch === '\\') {
      i += 2;
      continue;
    }
    if (ch === '[') {
      inCharClass = true;
    } else if (ch === ']') {
      inCharClass = false;
    } else if (ch === '/' && !inCharClass) {
      i++;
      while (i < content.length && /[a-z]/i.test(content[i])) i++;
      return i;
    }
    i++;
  }
  return -1;
}

function isRegexPrefixToken(prevNonWsChar, prevWord) {
  if (!prevNonWsChar) return true;
  if ('=([,:!&|;?{}~^+-*%<>'.includes(prevNonWsChar)) return true;
  return (
    prevWord === 'return' ||
    prevWord === 'case' ||
    prevWord === 'throw' ||
    prevWord === 'typeof' ||
    prevWord === 'void' ||
    prevWord === 'delete' ||
    prevWord === 'in' ||
    prevWord === 'instanceof' ||
    prevWord === 'of' ||
    prevWord === 'yield' ||
    prevWord === 'await'
  );
}

function isIdentCharCode(code) {
  return (
    (code >= 65 && code <= 90) ||
    (code >= 97 && code <= 122) ||
    (code >= 48 && code <= 57) ||
    code === 95 ||
    code === 36
  );
}

function isIdentStartCode(code) {
  return (
    (code >= 65 && code <= 90) ||
    (code >= 97 && code <= 122) ||
    code === 95 ||
    code === 36
  );
}

/**
 * Computes the immediate `{ ... }` object literal for each sorted `targetIndexes`
 * entry in a single linear O(N) pass over `content` without substring slicing overhead.
 */
function mapEnclosingBracesForTargets(content, targetIndexes) {
  const result = new Map();
  if (targetIndexes.length === 0) return result;

  const sortedTargets = [...targetIndexes].sort((a, b) => a - b);
  const stack = [];
  const openToTargets = new Map();
  let tPtr = 0;
  let i = 0;
  let prevNonWs = '';
  let prevWord = '';

  const len = content.length;
  while (i < len) {
    while (tPtr < sortedTargets.length && sortedTargets[tPtr] <= i) {
      const idx = sortedTargets[tPtr++];
      if (stack.length === 0) {
        result.set(idx, null);
      } else {
        const openIdx = stack[stack.length - 1];
        let arr = openToTargets.get(openIdx);
        if (!arr) {
          arr = [];
          openToTargets.set(openIdx, arr);
        }
        arr.push(idx);
      }
    }

    if (tPtr >= sortedTargets.length && openToTargets.size === 0) {
      break;
    }

    const ch = content[i];
    if (ch === '"' || ch === "'" || ch === '`') {
      i = skipStringLiteral(content, i);
      prevNonWs = ch;
      prevWord = '';
      continue;
    }
    if (ch === '/' && content[i + 1] === '/') {
      const nl = content.indexOf('\n', i + 2);
      i = nl === -1 ? len : nl + 1;
      continue;
    }
    if (ch === '/' && content[i + 1] === '*') {
      const end = content.indexOf('*/', i + 2);
      i = end === -1 ? len : end + 2;
      continue;
    }
    if (ch === '/' && isRegexPrefixToken(prevNonWs, prevWord)) {
      const regexEnd = skipRegexLiteralIfStarted(content, i);
      if (regexEnd !== -1) {
        i = regexEnd;
        prevNonWs = '/';
        prevWord = '';
        continue;
      }
    }
    if (ch === '{') {
      stack.push(i);
      prevNonWs = '{';
      prevWord = '';
      i++;
      continue;
    }
    if (ch === '}') {
      if (stack.length > 0) {
        const openIdx = stack.pop();
        const boundTargets = openToTargets.get(openIdx);
        if (boundTargets) {
          const objSpan = {
            start: openIdx,
            end: i + 1,
            text: content.slice(openIdx, i + 1),
          };
          for (const tIdx of boundTargets) {
            result.set(tIdx, objSpan);
          }
          openToTargets.delete(openIdx);
        }
      }
      prevNonWs = '}';
      prevWord = '';
      i++;
      continue;
    }

    const code = content.charCodeAt(i);
    if (isIdentStartCode(code)) {
      const startWord = i;
      i++;
      while (i < len && isIdentCharCode(content.charCodeAt(i))) i++;
      prevWord = i - startWord <= 12 ? content.slice(startWord, i) : '';
      prevNonWs = content[i - 1];
      continue;
    }

    if (!/\s/.test(ch)) {
      prevNonWs = ch;
      prevWord = '';
    }
    i++;
  }

  for (const unresolved of openToTargets.values()) {
    for (const tIdx of unresolved) {
      result.set(tIdx, null);
    }
  }
  while (tPtr < sortedTargets.length) {
    result.set(sortedTargets[tPtr++], null);
  }

  return result;
}

function findEnclosingBraces(content, targetIndex) {
  return mapEnclosingBracesForTargets(content, [targetIndex]).get(targetIndex) ?? null;
}

/**
 * Extracts top-level property names from a `{ ... }` block so sibling keys
 * are verified only within that object literal itself (not nested children).
 */
function extractTopLevelObjectKeys(objText) {
  const keys = new Set();
  if (!objText || objText[0] !== '{') return keys;

  let depth = 0;
  let expectingKey = false;
  let i = 0;

  while (i < objText.length) {
    const ch = objText[i];

    if (ch === '"' || ch === "'" || ch === '`') {
      if (depth === 1 && expectingKey && ch !== '`') {
        const end = skipStringLiteral(objText, i);
        const keyName = objText.slice(i + 1, end - 1);
        let j = end;
        while (j < objText.length && /\s/.test(objText[j])) j++;
        if (objText[j] === ':') {
          keys.add(keyName);
        }
        expectingKey = false;
        i = end;
        continue;
      }
      i = skipStringLiteral(objText, i);
      continue;
    }

    if (ch === '/' && objText[i + 1] === '/') {
      const nl = objText.indexOf('\n', i + 2);
      i = nl === -1 ? objText.length : nl + 1;
      continue;
    }
    if (ch === '/' && objText[i + 1] === '*') {
      const end = objText.indexOf('*/', i + 2);
      i = end === -1 ? objText.length : end + 2;
      continue;
    }

    if (ch === '{' || ch === '[' || ch === '(') {
      depth++;
      if (depth === 1 && ch === '{') expectingKey = true;
      else expectingKey = false;
      i++;
      continue;
    }
    if (ch === '}' || ch === ']' || ch === ')') {
      depth--;
      expectingKey = false;
      i++;
      continue;
    }

    if (depth === 1) {
      if (ch === ',') {
        expectingKey = true;
        i++;
        continue;
      }
      if (expectingKey) {
        if (/\s/.test(ch)) {
          i++;
          continue;
        }
        // Handle object spread `...other`
        if (ch === '.' && objText.slice(i, i + 3) === '...') {
          expectingKey = false;
          i += 3;
          continue;
        }
        const identMatch = objText.slice(i).match(/^([a-zA-Z_$][a-zA-Z0-9_$]*)/);
        if (identMatch) {
          const ident = identMatch[1];
          let j = i + ident.length;
          while (j < objText.length && /\s/.test(objText[j])) j++;
          if (objText[j] === ':') {
            keys.add(ident);
            expectingKey = false;
            i = j + 1;
            continue;
          }
          // Shorthand `{ items, notes }`
          if (objText[j] === ',' || objText[j] === '}') {
            keys.add(ident);
            expectingKey = false;
            i = j;
            continue;
          }
        }
        expectingKey = false;
      }
    }
    i++;
  }

  return keys;
}

function extractTopLevelArrayElements(arrayText) {
  const items = [];
  if (!arrayText || arrayText[0] !== '[') return items;

  let depth = 0;
  let start = 1;
  let i = 1;
  const endLimit = arrayText.length - 1;

  while (i < endLimit) {
    const ch = arrayText[i];
    if (ch === '"' || ch === "'" || ch === '`') {
      i = skipStringLiteral(arrayText, i);
      continue;
    }
    if (ch === '{' || ch === '[' || ch === '(') {
      depth++;
      i++;
      continue;
    }
    if (ch === '}' || ch === ']' || ch === ')') {
      depth--;
      i++;
      continue;
    }
    if (ch === ',' && depth === 0) {
      const piece = arrayText.slice(start, i).trim();
      if (piece) items.push(piece);
      start = i + 1;
    }
    i++;
  }

  const tail = arrayText.slice(start, endLimit).trim();
  if (tail) items.push(tail);
  return items;
}

function extractRhsExpression(content, afterColonIdx) {
  let start = afterColonIdx;
  while (start < content.length && /\s/.test(content[start])) start++;
  let depth = 0;
  let i = start;

  while (i < content.length) {
    const ch = content[i];
    if (ch === '"' || ch === "'" || ch === '`') {
      i = skipStringLiteral(content, i);
      continue;
    }
    if (ch === '{' || ch === '[' || ch === '(') {
      depth++;
      i++;
      continue;
    }
    if (ch === '}' || ch === ']' || ch === ')') {
      if (depth === 0) break;
      depth--;
      i++;
      continue;
    }
    if (ch === ',' && depth === 0) {
      break;
    }
    if (ch === ';' && depth === 0) {
      break;
    }
    i++;
  }
  return { start, rhs: content.slice(start, i).trim() };
}

function hasAnyKey(keySet, requiredKeys) {
  return requiredKeys.every((k) => keySet.has(k));
}

function hasResearchCorpusSignals(content) {
  for (const sentinel of FORBIDDEN_SENTINELS) {
    if (content.includes(sentinel)) return true;
  }
  for (const key of UNCONDITIONAL_RESTRICTED_KEY_NAMES) {
    const quoted = `"${key}"`;
    const escapedQuoted = `\\"${key}\\"`;
    const singleQuotedRegex = new RegExp(`'${key}'\\s*:`);
    const unquotedRegex = new RegExp(`\\b${key}\\s*:`);
    if (
      content.includes(quoted) ||
      content.includes(escapedQuoted) ||
      singleQuotedRegex.test(content) ||
      unquotedRegex.test(content)
    ) {
      return true;
    }
  }
  if (CONFIDENCE_KEY_REGEX.test(content)) return true;
  if (RESEARCH_EVIDENCE_ID_LITERAL_REGEX.test(content)) return true;
  return false;
}

// =============================================================================
// Narrow Occurrence Validators for Verified Server JS / MJS / MAP
// =============================================================================

function hasApprovedStackBuilderEvidencePrefix(staticStr) {
  return APPROVED_STACK_BUILDER_EVIDENCE_PREFIXES.some((prefix) =>
    staticStr.startsWith(prefix)
  );
}

function isApprovedEvidenceArrayElement(elementExpr) {
  const trimmed = elementExpr.trim();
  if (!trimmed) return false;

  // Handle conditional spread `...(cond ? [`catalogue:published:...`] : [])`
  if (trimmed.startsWith('...')) {
    const ternaryMatch = trimmed.match(/^\.\.\.\(?.*\?\s*(\[[\s\S]*\])\s*:\s*\[\s*\]\)?$/);
    if (!ternaryMatch) return false;
    const innerElements = extractTopLevelArrayElements(ternaryMatch[1]);
    return (
      innerElements.length > 0 &&
      innerElements.every((el) => isApprovedEvidenceArrayElement(el))
    );
  }

  // Must start with a string literal or template literal containing an approved prefix
  const firstChar = trimmed[0];
  if (firstChar === '"' || firstChar === "'" || firstChar === '`') {
    let literalBody = '';
    let i = 1;
    while (i < trimmed.length) {
      const ch = trimmed[i];
      if (ch === '\\') {
        i += 2;
        continue;
      }
      if (firstChar === '`' && ch === '$' && trimmed[i + 1] === '{') {
        break;
      }
      if (ch === firstChar) {
        break;
      }
      literalBody += ch;
      i++;
    }
    return hasApprovedStackBuilderEvidencePrefix(literalBody);
  }

  // Also support bundler helper like `"".concat(...)` if string starts with `"prefix:".concat(`
  const concatMatch = trimmed.match(/^["']([^"']+)["']\s*\.\s*concat\(/);
  if (concatMatch) {
    return hasApprovedStackBuilderEvidencePrefix(concatMatch[1]);
  }

  return false;
}

function isValidServerEvidenceReferencesOccurrence(
  content,
  matchIndex,
  afterColonIdx,
  enclosingOverride
) {
  const { start, rhs } = extractRhsExpression(content, afterColonIdx);
  if (!rhs) return false;

  // 1. Approved Stack Builder tagged array literal `evidence_references: [...]`
  if (content[start] === '[') {
    const endIdx = skipBalancedBlock(content, start, '[', ']');
    if (endIdx === -1) return false;
    const arrayText = content.slice(start, endIdx);
    const elements = extractTopLevelArrayElements(arrayText);
    return (
      elements.length > 0 &&
      elements.every((el) => isApprovedEvidenceArrayElement(el))
    );
  }

  const enclosing =
    enclosingOverride !== undefined
      ? enclosingOverride
      : findEnclosingBraces(content, matchIndex);
  if (!enclosing) return false;
  const keys = extractTopLevelObjectKeys(enclosing.text);

  // 2. RoadmapActionNode passthrough: `dedupeSorted(dec.evidence_references)`
  if (
    /^(?:\(\s*0\s*,\s*[a-zA-Z0-9_$.]+\s*\)|[a-zA-Z0-9_$.]+)\s*\(\s*[a-zA-Z0-9_$.]+\.evidence_references\s*\)/.test(
      rhs
    )
  ) {
    return hasAnyKey(keys, [
      'decision_rule_id',
      'verification_blockers',
      'pricing_summary',
      'integration_summary',
    ]);
  }

  // 3. RoadmapActionNodeSchema Zod definition: `z.array(z.string())`
  if (/^[a-zA-Z0-9_$.]+\.array\(\s*[a-zA-Z0-9_$.]+\.string\(\s*\)\s*\)/.test(rhs)) {
    return hasAnyKey(keys, [
      'decision_rule_id',
      'affected_tools',
      'verification_blockers',
      'pricing_summary',
      'integration_summary',
    ]);
  }

  // 3b. Webpack-minified RoadmapActionNodeSchema Zod definition.
  //     Webpack/Terser minify `z.array(z.string())` into
  //     `<ns>.<arrayMethod>(<ns>.<stringMethod>())` where the zod namespace
  //     identifier is shared by both property accesses and the method names
  //     are minified. Recognised structurally — a shared base identifier
  //     (backreference) wrapping an outer method call whose argument is an
  //     inner no-argument method call — which is the exact shape of a
  //     zod array-of-strings schema constructor and is distinct from data
  //     (array literals, variable references, arrow-function calls such as
  //     `data.map(x=>x)`, or the passthrough `dedupeSorted(dec.evidence_references)`
  //     handled by pattern 2). Still gated on the RoadmapActionNode schema
  //     keys so genuine restricted-data exposure is not accepted.
  if (
    /^([a-zA-Z0-9_$]+)\.([a-zA-Z0-9_$]+)\(\s*\1\.([a-zA-Z0-9_$]+)\(\s*\)\s*\)\s*$/.test(
      rhs
    )
  ) {
    return hasAnyKey(keys, [
      'decision_rule_id',
      'affected_tools',
      'verification_blockers',
      'pricing_summary',
      'integration_summary',
    ]);
  }

  return false;
}

function isAllowedNotesRhsExpression(rhs) {
  if (!rhs) return false;

  // Disallow bare unapproved string literals `{ ..., notes: "arbitrary or leaked text" }`
  if (rhs[0] === '"' || rhs[0] === "'" || rhs[0] === '`') {
    const unquoted = rhs.slice(1, -1);
    return APPROVED_STACK_BUILDER_NOTES_LITERAL_PREFIXES.some((p) =>
      unquoted.startsWith(p)
    );
  }

  // Disallow explicit object literals `{ ... }` on `notes:`
  if (rhs[0] === '{') return false;

  // Reject research-like words inside expression
  if (/reviewer|excerpt|candidate_id|ev_|evd_/i.test(rhs)) return false;

  return true;
}

function isValidServerNotesOccurrence(content, matchIndex, afterColonIdx, enclosingOverride) {
  const { rhs } = extractRhsExpression(content, afterColonIdx);
  if (!isAllowedNotesRhsExpression(rhs)) {
    return false;
  }

  const enclosing =
    enclosingOverride !== undefined
      ? enclosingOverride
      : findEnclosingBraces(content, matchIndex);
  if (!enclosing) return false;
  const keys = extractTopLevelObjectKeys(enclosing.text);

  // N1: GtmRequirementSchema / Orchestration requirement mapping / OrchestrationRequirementSchema
  if (
    hasAnyKey(keys, ['id', 'capability', 'priority', 'source', 'required_integration'])
  ) {
    return true;
  }

  // N2: CapabilityCoverageItem / CapabilityCoverageItemSchema
  if (
    hasAnyKey(keys, [
      'requirement_id',
      'capability',
      'priority',
      'status',
      'covering_inventory_ids',
    ])
  ) {
    return true;
  }

  // N3: IntegrationCompatibilityItem / IntegrationCompatibilityItemSchema
  if (
    hasAnyKey(keys, [
      'source_tool_name',
      'target_tool_name',
      'status',
      'mechanism',
      'plan_dependency',
      'directionality',
    ])
  ) {
    return true;
  }

  // N4: DimensionEvaluationSchema
  if (
    hasAnyKey(keys, [
      'score',
      'evidence_status',
      'total_signals',
      'verified_signals',
    ])
  ) {
    return true;
  }

  // N5: EvaluatedPricingItem (`baseResult` in pricing-engine.ts)
  if (
    hasAnyKey(keys, [
      'item_id',
      'pricing_state',
      'original_unit_price',
      'normalized_billing_interval',
      'excluded_non_recurring_fees',
    ])
  ) {
    return true;
  }

  // N6: extractExcludedNonRecurringFees helper return tuple `{ items: [], notes: [] }` or destructuring `{ items: ..., notes: feeNotes }`
  if (
    keys.size === 2 &&
    keys.has('items') &&
    keys.has('notes') &&
    (rhs === '[]' || /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(rhs))
  ) {
    const destructuringTarget = content.slice(enclosing.end).trimStart();
    if (/^=\s*(?:\(\s*0\s*,\s*[a-zA-Z0-9_$.]+\s*\)\s*)?extractExcludedNonRecurringFees\b/.test(destructuringTarget)) {
      return true;
    }
    const fnWindow = content.slice(Math.max(0, matchIndex - 1100), matchIndex + 1300);
    if (
      fnWindow.includes('implementation_fee') &&
      fnWindow.includes('migration_fee') &&
      fnWindow.includes('maintenance_fee') &&
      fnWindow.includes('Excluded one-time')
    ) {
      return true;
    }
  }

  return false;
}

function isApprovedStackBuilderSourcePath(rawSourcePath) {
  if (typeof rawSourcePath !== 'string') return false;
  const slashNorm = rawSourcePath.replace(/\\/g, '/');
  if (/\/src\/.*\/\.\.(?:\/|$)/.test(`/${slashNorm}`)) {
    return false;
  }
  const normalized = path.posix.normalize(slashNorm);
  return /^(\.\.\/)*src\/(?:lib\/stack-builder\/[^/]+|types\/stack-builder\.ts)$/.test(
    normalized
  );
}

function validateServerSourceMap(content, options = {}) {
  let parsed;
  try {
    parsed = JSON.parse(content);
  } catch {
    return { valid: false, reason: 'UNPARSEABLE_SOURCEMAP' };
  }

  if (
    !parsed ||
    parsed.version !== 3 ||
    !Array.isArray(parsed.sources)
  ) {
    return { valid: false, reason: 'UNPARSEABLE_SOURCEMAP' };
  }

  // Block any sourcemap referencing internal research, governance, normalization, or sanitizer paths
  for (const src of parsed.sources) {
    if (typeof src !== 'string') return { valid: false, reason: '"evidence_references"' };
    const normSrc = path.posix.normalize(src.replace(/\\/g, '/'));
    if (
      /(?:^|\/)(?:data\/research|lib\/governance|lib\/normalization|lib\/sanitizer)\//.test(
        normSrc
      )
    ) {
      return { valid: false, reason: 'UNAUTHORIZED_SOURCEMAP_SOURCE' };
    }
  }

  const namesList = Array.isArray(parsed.names) ? parsed.names : [];
  for (const name of namesList) {
    if (UNCONDITIONAL_RESTRICTED_KEY_NAMES.includes(name)) {
      return { valid: false, reason: `"${name}"` };
    }
    if (name === 'confidence') {
      return { valid: false, reason: '"confidence"' };
    }
  }

  const hasNameNotes = namesList.includes('notes');
  const hasNameEvRefs = namesList.includes('evidence_references');

  const hasStackBuilderSource = parsed.sources.some((s) =>
    isApprovedStackBuilderSourcePath(s)
  );

  if ((hasNameNotes || hasNameEvRefs) && !hasStackBuilderSource) {
    return {
      valid: false,
      reason: hasNameEvRefs ? '"evidence_references"' : '"notes"',
    };
  }

  // Validate inline sourcesContent per file if included in sourcemap
  if (Array.isArray(parsed.sourcesContent)) {
    for (let i = 0; i < parsed.sourcesContent.length; i++) {
      const srcContent = parsed.sourcesContent[i];
      if (typeof srcContent !== 'string') continue;
      const srcPath = String(parsed.sources[i] ?? '').replace(/\\/g, '/');

      if (hasResearchCorpusSignals(srcContent)) {
        return { valid: false, reason: '"evidence_references"' };
      }

      const hasNotes = /(?:"notes"|'notes'|\\"notes\\"|\bnotes)\s*:/.test(srcContent);
      const hasEvRefs = contentHasEvidenceRefs(srcContent);

      if (hasNotes || hasEvRefs) {
        if (!isApprovedStackBuilderSourcePath(srcPath)) {
          return {
            valid: false,
            reason: hasEvRefs ? '"evidence_references"' : '"notes"',
          };
        }

        // Turbopack embeds raw TypeScript source inside .map `sourcesContent`.
        // Strip only pure TypeScript type syntax cleanly before JS occurrence validation,
        // failing closed if compilation fails or syntax diagnostics appear.
        let validationContent = srcContent;
        if (/\.(?:ts|tsx|mts|cts)$/i.test(srcPath)) {
          const transpiled = transpileTypeScriptSourceContent(
            srcContent,
            srcPath,
            options
          );
          if (!transpiled.ok) {
            return {
              valid: false,
              reason: hasEvRefs ? '"evidence_references"' : '"notes"',
            };
          }
          validationContent = transpiled.outputText;
          if (hasResearchCorpusSignals(validationContent)) {
            return { valid: false, reason: '"evidence_references"' };
          }
        }

        const compiledHasNotes = /(?:"notes"|'notes'|\\"notes\\"|\bnotes)\s*:/.test(
          validationContent
        );
        const compiledHasEvRefs = contentHasEvidenceRefs(validationContent);

        if (compiledHasNotes && !validateAllNotesInServerJs(validationContent)) {
          return { valid: false, reason: '"notes"' };
        }
        if (compiledHasEvRefs && !validateAllEvidenceRefsInServerJs(validationContent)) {
          return { valid: false, reason: '"evidence_references"' };
        }
      }
    }
  }

  return { valid: true };
}

function contentHasEvidenceRefs(content) {
  return (
    content.includes('"evidence_references"') ||
    content.includes('\\"evidence_references\\"') ||
    /'evidence_references'\s*:/.test(content) ||
    /\bevidence_references\s*:/.test(content)
  );
}

function validateAllEvidenceRefsInServerJs(content) {
  // Reject quoted `"evidence_references"` not appearing as an explicit property key
  const matches = [];
  const matchedKeyIndexes = new Set();

  let m;
  EVIDENCE_REFS_KEY_GLOBAL.lastIndex = 0;
  while ((m = EVIDENCE_REFS_KEY_GLOBAL.exec(content)) !== null) {
    matchedKeyIndexes.add(m.index);
    matches.push({ index: m.index, afterColon: m.index + m[0].length });
  }

  // If quoted "evidence_references" appears outside an approved property key assignment, fail closed
  EVIDENCE_REFS_QUOTED_GLOBAL.lastIndex = 0;
  while ((m = EVIDENCE_REFS_QUOTED_GLOBAL.exec(content)) !== null) {
    if (!matchedKeyIndexes.has(m.index)) {
      return false;
    }
  }

  if (matches.length === 0) {
    return !contentHasEvidenceRefs(content);
  }

  const braceMap = mapEnclosingBracesForTargets(
    content,
    matches.map((item) => item.index)
  );
  for (const item of matches) {
    if (
      !isValidServerEvidenceReferencesOccurrence(
        content,
        item.index,
        item.afterColon,
        braceMap.get(item.index) ?? null
      )
    ) {
      return false;
    }
  }

  return true;
}

function validateAllNotesInServerJs(content) {
  const matches = [];
  let m;
  NOTES_KEY_GLOBAL.lastIndex = 0;
  while ((m = NOTES_KEY_GLOBAL.exec(content)) !== null) {
    matches.push({ index: m.index, afterColon: m.index + m[0].length });
  }
  if (matches.length === 0) return false;

  const braceMap = mapEnclosingBracesForTargets(
    content,
    matches.map((item) => item.index)
  );
  for (const item of matches) {
    if (
      !isValidServerNotesOccurrence(
        content,
        item.index,
        item.afterColon,
        braceMap.get(item.index) ?? null
      )
    ) {
      return false;
    }
  }
  return true;
}

// =============================================================================
// Recursive Artifact Scanner
// =============================================================================

/**
 * @typedef {{ loadTypeScriptCompiler?: (() => unknown) | undefined }} ScanArtifactOptions
 */

/**
 * Recursively scans directory for forbidden tokens, property keys, research IDs,
 * or unreadable files.
 *
 * @param {string} dir - Directory to scan
 * @param {Array<{ file: string, token: string, error?: string }>} [violations]
 * @param {string} [scanRoot] - Root directory for relative path zone classification
 * @param {ScanArtifactOptions} [options] - Optional scanner dependencies/hooks
 * @returns {Array<{ file: string, token: string, error?: string }>}
 */
export function scanDirectoryRecursively(
  dir,
  violations = [],
  scanRoot = dir,
  options = {}
) {
  if (!fs.existsSync(dir)) {
    return violations;
  }

  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (!IGNORED_DIRS.has(entry.name)) {
        scanDirectoryRecursively(fullPath, violations, scanRoot, options);
      }
      continue;
    }

    if (!entry.isFile()) continue;

    const ext = path.extname(entry.name).toLowerCase();
    if (
      !SCANNABLE_EXTENSIONS.has(ext) &&
      !entry.name.endsWith('.rsc') &&
      !entry.name.endsWith('.map')
    ) {
      continue;
    }

    const reportFile = path.relative(ROOT_DIR, fullPath);
    let content;
    try {
      content = fs.readFileSync(fullPath, 'utf-8');
    } catch (err) {
      // Fail-closed on unreadable in-scope files
      violations.push({
        file: reportFile,
        token: 'UNREADABLE_FILE',
        error: err.message,
      });
      continue;
    }

    // 1. Check Forbidden Sentinels (unconditional)
    for (const sentinel of FORBIDDEN_SENTINELS) {
      if (content.includes(sentinel)) {
        violations.push({ file: reportFile, token: sentinel });
      }
    }

    // 2. Check all 16 non-colliding restricted keys (unconditional)
    for (const key of UNCONDITIONAL_RESTRICTED_KEY_NAMES) {
      const quoted = `"${key}"`;
      const escapedQuoted = `\\"${key}\\"`;
      const singleQuotedRegex = new RegExp(`'${key}'\\s*:`);
      const unquotedRegex = new RegExp(`\\b${key}\\s*:`);

      if (
        content.includes(quoted) ||
        content.includes(escapedQuoted) ||
        singleQuotedRegex.test(content) ||
        unquotedRegex.test(content)
      ) {
        violations.push({ file: reportFile, token: quoted });
      }
    }

    // 3. Check `confidence:` (unconditional)
    if (CONFIDENCE_KEY_REGEX.test(content)) {
      violations.push({ file: reportFile, token: '"confidence"' });
    }

    // 4. Check internal research evidence IDs `ev_*` / `evd_*` (unconditional)
    if (RESEARCH_EVIDENCE_ID_LITERAL_REGEX.test(content)) {
      violations.push({ file: reportFile, token: 'RESEARCH_EVIDENCE_ID' });
    }

    // 5. Classify artifact zone for colliding keys (`evidence_references` and `notes`)
    const relPosix = path.relative(scanRoot, fullPath).split(path.sep).join('/');
    const isClientStaticAsset =
      relPosix.startsWith('static/') || relPosix.includes('/static/');
    const isVerifiedServerJsOrMap =
      !isClientStaticAsset &&
      relPosix.startsWith('server/') &&
      (ext === '.js' || ext === '.mjs' || ext === '.map');

    const hasEvidenceRefs = contentHasEvidenceRefs(content);
    const hasNotes = /(?:"notes"|'notes'|\\"notes\\"|\bnotes)\s*:/.test(content);
    const researchSignalPresent = hasResearchCorpusSignals(content);

    // Server-side sourcemaps must always validate structure and source provenance (fail closed on malformed maps)
    if (isVerifiedServerJsOrMap && ext === '.map') {
      const mapCheck = validateServerSourceMap(content, options);
      if (!mapCheck.valid || researchSignalPresent) {
        violations.push({
          file: reportFile,
          token: mapCheck.reason ?? (hasEvidenceRefs ? '"evidence_references"' : '"notes"'),
        });
      }
      continue;
    }

    if (!hasEvidenceRefs && !hasNotes) {
      continue;
    }

    // Fail closed if outside server JS/MJS scope or if any research-corpus signal exists in the artifact
    if (!isVerifiedServerJsOrMap || researchSignalPresent) {
      if (hasEvidenceRefs) {
        violations.push({ file: reportFile, token: '"evidence_references"' });
      }
      if (hasNotes) {
        violations.push({ file: reportFile, token: '"notes"' });
      }
      continue;
    }

    // Inside server JS/MJS with zero file-level research signals: validate narrowly per occurrence
    if (hasEvidenceRefs && !validateAllEvidenceRefsInServerJs(content)) {
      violations.push({ file: reportFile, token: '"evidence_references"' });
    }
    if (hasNotes && !validateAllNotesInServerJs(content)) {
      violations.push({ file: reportFile, token: '"notes"' });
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
  console.log(`=== Starting Phase 3B / Phase 4.5 Production Artifact Security Scan ===`);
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

  console.log(`✓ Zero unauthorized restricted tokens, unquoted keys, or sentinels found in production build artifacts.`);
  console.log(`=== Production Artifact Security Scan Passed ===\n`);
}

if (
  process.argv[1] &&
  path.resolve(fileURLToPath(import.meta.url)) === path.resolve(process.argv[1])
) {
  runArtifactScan();
}
