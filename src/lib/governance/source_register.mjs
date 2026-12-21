/**
 * Authoritative Source Register Parser and Dimension 6 Permission Resolver
 * 
 * Parses Section 6 of docs/SOURCE_REGISTER.md to establish legal and contractual
 * authorization boundaries for commercial republication.
 */

import fs from 'node:fs';
import path from 'node:path';

export const APPROVED_SUBDOMAIN_MAPPINGS = Object.freeze({
  'docs.apollo.io': 'www.apollo.io',
  'api.smartlead.ai': 'www.smartlead.ai',
});

export const VALID_DIMENSION_6_STATES = Object.freeze([
  'Allowed',
  'Conditional',
  'Restricted',
  'Permission required',
  'Prohibited',
  'Unknown',
  'Not applicable',
]);

/**
 * Parses Section 6 of docs/SOURCE_REGISTER.md line-by-line.
 * Enforces exactly 78 source rows, sequential row numbers 1..78,
 * 78 unique hostnames, and valid Dimension 6 permission states.
 * 
 * @param {string} [markdownPath] - Absolute or relative path to docs/SOURCE_REGISTER.md
 * @returns {Map<string, {
 *   rowNumber: number,
 *   hostname: string,
 *   owner: string,
 *   category: string,
 *   manualResearch: string,
 *   publicApi: string,
 *   autoMonitoring: string,
 *   autoExtraction: string,
 *   factStorage: string,
 *   dimension6: string,
 *   finalDecision: string
 * }>}
 */
export function loadSourceRegister(markdownPath) {
  const filePath = markdownPath || path.resolve(process.cwd(), 'docs/SOURCE_REGISTER.md');
  if (!fs.existsSync(filePath)) {
    throw new Error(`Source Register markdown not found at: ${filePath}`);
  }

  const content = fs.readFileSync(filePath, 'utf-8');
  return parseSourceRegisterTable(content);
}

/**
 * Parses markdown table content enforcing all integrity constraints.
 * 
 * @param {string} content - Markdown file content
 * @returns {Map<string, Object>}
 */
export function parseSourceRegisterTable(content) {
  const section6Index = content.indexOf('## 6. Comprehensive Six-Dimension Source Decision Register');
  if (section6Index === -1) {
    throw new Error('Section 6 table header not found in Source Register');
  }

  const lines = content.slice(section6Index).split(/\r?\n/);
  const register = new Map();
  let inTable = false;
  let expectedRowNumber = 1;

  for (const line of lines) {
    const trimmed = line.trim();

    // Stop if we leave Section 6 table and hit a new subsection (e.g. ### 6.1)
    if (inTable && trimmed.startsWith('### 6.1')) {
      break;
    }

    if (!trimmed.startsWith('|')) {
      continue;
    }

    // Skip table header and separator rows
    if (trimmed.includes('| Source Hostname |') || trimmed.includes('|---|')) {
      inTable = true;
      continue;
    }

    if (!inTable) {
      continue;
    }

    const cols = trimmed.split('|').map((c) => c.trim());
    if (cols.length < 12) {
      continue;
    }

    const rowNumStr = cols[1];
    const rawHostname = cols[2];
    const owner = cols[3];
    const category = cols[4];
    const manualResearch = cols[5];
    const publicApi = cols[6];
    const autoMonitoring = cols[7];
    const autoExtraction = cols[8];
    const factStorage = cols[9];
    const dimension6 = cols[10];
    const finalDecision = cols[11];

    const parsedRowNum = parseInt(rowNumStr, 10);
    if (isNaN(parsedRowNum)) {
      continue;
    }

    // Enforce sequential row numbering 1..78
    if (parsedRowNum !== expectedRowNumber) {
      throw new Error(
        `Source Register row number mismatch: expected row ${expectedRowNumber}, found ${parsedRowNum}`
      );
    }

    const cleanHostname = rawHostname.replace(/`/g, '').toLowerCase().trim();
    if (!cleanHostname) {
      throw new Error(`Empty hostname found in Source Register row ${parsedRowNum}`);
    }

    // Enforce valid Dimension 6 state
    const matchedDim6 = VALID_DIMENSION_6_STATES.find(
      (s) => s.toLowerCase() === dimension6.toLowerCase()
    );
    if (!matchedDim6) {
      throw new Error(
        `Invalid Dimension 6 state '${dimension6}' for hostname '${cleanHostname}' in row ${parsedRowNum}`
      );
    }

    // Enforce 78 unique hostnames (no duplicate overwrite)
    if (register.has(cleanHostname)) {
      throw new Error(
        `Duplicate hostname '${cleanHostname}' found in Source Register row ${parsedRowNum}`
      );
    }

    register.set(cleanHostname, {
      rowNumber: parsedRowNum,
      hostname: cleanHostname,
      owner,
      category,
      manualResearch,
      publicApi,
      autoMonitoring,
      autoExtraction,
      factStorage,
      dimension6: matchedDim6,
      commercialRepublication: matchedDim6,
      finalDecision: finalDecision.replace(/`/g, '').trim(),
      isSubdomain: cleanHostname in APPROVED_SUBDOMAIN_MAPPINGS,
      parentHostname: APPROVED_SUBDOMAIN_MAPPINGS[cleanHostname],
    });

    expectedRowNumber++;
    if (expectedRowNumber > 78) {
      break;
    }
  }

  if (register.size !== 78) {
    throw new Error(
      `Source Register integrity check failed: Expected exactly 78 unique registered hostnames in Section 6, found ${register.size}`
    );
  }

  return register;
}

/**
 * Resolves commercial republication permissions for a given hostname or URL.
 * Supports both (register, hostnameOrUrl) and (hostnameOrUrl, register) call conventions.
 * 
 * @param {Map<string, Object>|string} arg1 - Register map or URL/hostname
 * @param {Map<string, Object>|string} arg2 - URL/hostname or Register map
 * @returns {{
 *   allowed: boolean,
 *   isCommercialRepublicationAllowed: boolean,
 *   matchedHostname: string | null,
 *   parsedHostname: string | null,
 *   dimension6Status: string,
 *   commercialRepublicationStatus: string,
 *   entry?: Object,
 *   registered: boolean,
 *   validUrl: boolean,
 *   reason: string | null,
 *   error?: string | null
 * }}
 */
export function resolveSourcePermission(arg1, arg2) {
  let register;
  let hostnameOrUrl;

  if (arg1 instanceof Map) {
    register = arg1;
    hostnameOrUrl = arg2;
  } else if (arg2 instanceof Map) {
    hostnameOrUrl = arg1;
    register = arg2;
  } else {
    throw new Error('resolveSourcePermission requires a SourceRegister Map as one of its arguments');
  }

  if (!hostnameOrUrl || typeof hostnameOrUrl !== 'string' || hostnameOrUrl.trim() === '') {
    return {
      allowed: false,
      isCommercialRepublicationAllowed: false,
      isFactualReportingAllowed: false,
      manualResearchAllowed: false,
      factStorageAllowed: false,
      manualResearchStatus: 'unregistered',
      factStorageStatus: 'unregistered',
      factualReportingReason: 'Empty hostname or URL provided',
      matchedHostname: null,
      parsedHostname: null,
      dimension6Status: 'unregistered',
      commercialRepublicationStatus: 'unregistered',
      entry: null,
      registered: false,
      validUrl: false,
      reason: 'Empty hostname or URL provided',
      error: 'Empty hostname or URL provided',
    };
  }

  let hostname = hostnameOrUrl.trim().toLowerCase();
  let validUrl = true;

  if (hostname.includes('://')) {
    try {
      const parsed = new URL(hostname);
      hostname = parsed.hostname.toLowerCase();
    } catch {
      validUrl = false;
    }
  } else if (hostname.includes('/') || hostname.includes(' ')) {
    validUrl = false;
  }

  if (!validUrl) {
    return {
      allowed: false,
      isCommercialRepublicationAllowed: false,
      isFactualReportingAllowed: false,
      manualResearchAllowed: false,
      factStorageAllowed: false,
      manualResearchStatus: 'invalid_url',
      factStorageStatus: 'invalid_url',
      factualReportingReason: 'Invalid URL provided',
      matchedHostname: null,
      parsedHostname: null,
      dimension6Status: 'invalid_url',
      commercialRepublicationStatus: 'invalid_url',
      entry: null,
      registered: false,
      validUrl: false,
      reason: 'Invalid URL provided',
      error: 'Invalid URL provided',
    };
  }

  // Check approved subdomain mapping first
  if (APPROVED_SUBDOMAIN_MAPPINGS[hostname]) {
    hostname = APPROVED_SUBDOMAIN_MAPPINGS[hostname];
  }

  let entry = register.get(hostname);

  // Fallback: check stripped www if not found
  if (!entry && hostname.startsWith('www.')) {
    const stripped = hostname.replace(/^www\./, '');
    if (register.has(stripped)) {
      entry = register.get(stripped);
    }
  }

  // Fallback: check with www if not found
  if (!entry && !hostname.startsWith('www.')) {
    const withWww = `www.${hostname}`;
    if (register.has(withWww)) {
      entry = register.get(withWww);
    }
  }

  if (!entry) {
    const errMsg = `Hostname '${hostname}' is not registered in Source Register Section 6`;
    return {
      allowed: false,
      isCommercialRepublicationAllowed: false,
      isFactualReportingAllowed: false,
      manualResearchAllowed: false,
      factStorageAllowed: false,
      manualResearchStatus: 'unregistered',
      factStorageStatus: 'unregistered',
      factualReportingReason: errMsg,
      matchedHostname: hostname,
      parsedHostname: hostname,
      dimension6Status: 'unregistered',
      commercialRepublicationStatus: 'unregistered',
      entry: null,
      registered: false,
      validUrl: true,
      reason: errMsg,
      error: errMsg,
    };
  }

  const dim6 = entry.dimension6 || entry.commercialRepublication || 'Restricted';
  const isAllowed = dim6.toLowerCase() === 'allowed';
  const reason = isAllowed
    ? null
    : `Dimension 6 Commercial Republication is '${dim6}' (requires 'Allowed')`;

  const manualResearchStatus = entry.manualResearch || 'Unknown';
  const factStorageStatus = entry.factStorage || 'Unknown';
  const manualResearchAllowed = manualResearchStatus.trim().toLowerCase() === 'allowed';
  const factStorageAllowed = factStorageStatus.trim().toLowerCase() === 'allowed';
  const isFactualReportingAllowed = manualResearchAllowed && factStorageAllowed;
  const factualReportingReason = isFactualReportingAllowed
    ? null
    : `Independent factual reporting requires Manual Research 'Allowed' (got '${manualResearchStatus}') and Factual Storage 'Allowed' (got '${factStorageStatus}')`;

  return {
    allowed: isAllowed,
    isCommercialRepublicationAllowed: isAllowed,
    isFactualReportingAllowed,
    manualResearchAllowed,
    factStorageAllowed,
    manualResearchStatus,
    factStorageStatus,
    factualReportingReason,
    matchedHostname: entry.hostname,
    parsedHostname: entry.hostname,
    dimension6Status: dim6,
    commercialRepublicationStatus: dim6,
    entry,
    registered: true,
    validUrl: true,
    reason,
    error: reason,
  };
}
