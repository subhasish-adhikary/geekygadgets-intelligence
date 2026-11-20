import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { scanDirectoryRecursively } from '../../../scripts/scan_production_artifacts.mjs';

interface ScanViolation {
  file: string;
  token: string;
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
    // Create clean simulated artifacts
    fs.writeFileSync(path.join(tempScanDir, 'index.html'), '<html><body><h1>Clean Public Page</h1></body></html>');
    fs.writeFileSync(path.join(tempScanDir, 'main.js'), 'console.log("clean javascript bundle");');
    fs.writeFileSync(path.join(tempScanDir, 'data.json'), '{"products":[]}');

    const violations = scanDirectoryRecursively(tempScanDir);
    expect(violations).toHaveLength(0);
  });

  it('detects forbidden restricted keys in simulated HTML artifacts', () => {
    fs.writeFileSync(
      path.join(tempScanDir, 'page.html'),
      '<div>Product info with leaked "candidate_id": "cand_001"</div>'
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.length).toBeGreaterThan(0);
    expect(violations.some((v) => v.token === '"candidate_id"')).toBe(true);
  });

  it('detects forbidden restricted keys in simulated RSC payloads', () => {
    fs.writeFileSync(
      path.join(tempScanDir, 'page.rsc'),
      '1:{"data":{"pricing_source":"https://example.com/pricing"}}'
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.length).toBeGreaterThan(0);
    expect(violations.some((v) => v.token === '"pricing_source"')).toBe(true);
  });

  it('detects test sentinel strings in simulated JS chunks', () => {
    fs.writeFileSync(
      path.join(tempScanDir, 'chunk-123.js'),
      'const leak = "SENTINEL_INTERNAL_NOTE_XYZ";'
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.length).toBeGreaterThan(0);
    expect(violations.some((v) => v.token === 'SENTINEL_INTERNAL_NOTE_XYZ')).toBe(true);
  });

  it('skips .map sourcemap files and ignored cache directories', () => {
    const cacheDir = path.join(tempScanDir, 'cache');
    fs.mkdirSync(cacheDir, { recursive: true });
    fs.writeFileSync(path.join(cacheDir, 'cache.json'), '{"notes":"internal"}');
    fs.writeFileSync(path.join(tempScanDir, 'bundle.js.map'), '{"candidate_id":"in_sourcemap"}');

    const violations = scanDirectoryRecursively(tempScanDir);
    expect(violations).toHaveLength(0);
  });
});
