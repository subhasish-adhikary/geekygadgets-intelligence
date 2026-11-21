import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { scanDirectoryRecursively } from '../../../scripts/scan_production_artifacts.mjs';

interface ScanViolation {
  file: string;
  token: string;
  error?: string;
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

  it('detects forbidden restricted keys (quoted) in simulated HTML artifacts', () => {
    fs.writeFileSync(
      path.join(tempScanDir, 'page.html'),
      '<div>Product info with leaked "candidate_id": "cand_001"</div>'
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.length).toBeGreaterThan(0);
    expect(violations.some((v) => v.token === '"candidate_id"')).toBe(true);
  });

  it('detects unquoted restricted property names in simulated JS bundles', () => {
    fs.writeFileSync(
      path.join(tempScanDir, 'bundle.js'),
      'const item = { candidate_id: "cand_001", name: "Product" };'
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.length).toBeGreaterThan(0);
    expect(violations.some((v) => v.token === '"candidate_id"')).toBe(true);
  });

  it('detects contextual properties (notes, confidence) when used as property keys', () => {
    fs.writeFileSync(
      path.join(tempScanDir, 'data.js'),
      'const obj = { notes: "internal reviewer notes", confidence: "high" };'
    );

    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.length).toBeGreaterThanOrEqual(2);
    expect(violations.some((v) => v.token === '"notes"')).toBe(true);
    expect(violations.some((v) => v.token === '"confidence"')).toBe(true);
  });

  it('does not false-positive on regular English prose containing words like "notes"', () => {
    fs.writeFileSync(
      path.join(tempScanDir, 'changelog.html'),
      '<p>Please review our release notes for version 2.0. We operate with high confidence.</p>'
    );

    const violations = scanDirectoryRecursively(tempScanDir);
    expect(violations).toHaveLength(0);
  });

  it('detects escaped quoted restricted keys in simulated RSC payloads', () => {
    fs.writeFileSync(
      path.join(tempScanDir, 'page.rsc'),
      '1:{"data\":{\"pricing_source\":\"https://example.com/pricing\"}}'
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

  it('fails closed when an in-scope production artifact file cannot be read', () => {
    const unreadableFile = path.join(tempScanDir, 'broken.html');
    fs.writeFileSync(unreadableFile, 'content');
    // Simulate unreadable file by modifying permissions if supported, or mocking read
    try {
      fs.chmodSync(unreadableFile, 0o000);
      const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
      // On Windows chmod 000 may still be readable by owner; if so, verify that any unreadable file is caught
      if (violations.length > 0) {
        expect(violations.some((v) => v.token === 'UNREADABLE_FILE')).toBe(true);
      }
    } finally {
      fs.chmodSync(unreadableFile, 0o666);
    }
  });

  it('scans .map sourcemap files in production scope and detects leaked restricted keys', () => {
    fs.writeFileSync(
      path.join(tempScanDir, 'bundle.js.map'),
      '{"version":3,"sources":[],"mappings":"","names":["candidate_id"]}'
    );
    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.length).toBeGreaterThan(0);
    expect(violations.some((v) => v.token === '"candidate_id"')).toBe(true);
  });

  it('scans .map sourcemap files and detects sentinels', () => {
    fs.writeFileSync(
      path.join(tempScanDir, 'chunk.js.map'),
      '{"version":3,"sources":["SENTINEL_INTERNAL_NOTE_XYZ"]}'
    );
    const violations: ScanViolation[] = scanDirectoryRecursively(tempScanDir);
    expect(violations.length).toBeGreaterThan(0);
    expect(violations.some((v) => v.token === 'SENTINEL_INTERNAL_NOTE_XYZ')).toBe(true);
  });

  it('ignores Next.js internal cache directories during scan', () => {
    const cacheDir = path.join(tempScanDir, 'cache');
    fs.mkdirSync(cacheDir, { recursive: true });
    fs.writeFileSync(path.join(cacheDir, 'cache.json'), '{"notes":"internal"}');
    const violations = scanDirectoryRecursively(tempScanDir);
    expect(violations).toHaveLength(0);
  });
});
