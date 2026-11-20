import fs from 'node:fs';
import path from 'node:path';

export interface SourceRegisterEntry {
  rowNumber: number;
  hostname: string;
  owner: string;
  category: string;
  manualResearch: string;
  publicApi: string;
  autoMonitoring: string;
  autoExtraction: string;
  factStorage: string;
  commercialRepublication: 'Allowed' | 'Restricted' | 'Permission required' | 'Prohibited' | 'Unknown';
  finalDecision: string;
  isSubdomain: boolean;
  parentHostname?: string;
}

export interface SourcePermissionResult {
  validUrl: boolean;
  parsedHostname: string | null;
  registered: boolean;
  entry: SourceRegisterEntry | null;
  commercialRepublicationStatus: string | null;
  isCommercialRepublicationAllowed: boolean;
  error?: string;
}

export const APPROVED_SUBDOMAIN_MAPPINGS: Readonly<Record<string, string>> = {
  'docs.apollo.io': 'www.apollo.io',
  'api.smartlead.ai': 'www.smartlead.ai',
};

/**
 * Parses Section 6 of docs/SOURCE_REGISTER.md
 * Fails closed if the table cannot be parsed or does not contain exactly 78 registered hostnames.
 */
export function parseSourceRegisterTable(markdownContent: string): Map<string, SourceRegisterEntry> {
  const lines = markdownContent.split(/\r?\n/);
  let inSec6 = false;
  const tableRows: string[] = [];

  for (const l of lines) {
    if (l.startsWith('## 6. Comprehensive Six-Dimension')) {
      inSec6 = true;
      continue;
    }
    if (inSec6 && l.startsWith('## ')) {
      inSec6 = false;
      break;
    }
    if (inSec6 && l.trim().startsWith('|')) {
      const parts = l.split('|');
      if (parts.length > 2 && /^\s*\d+\s*$/.test(parts[1] || '')) {
        tableRows.push(l);
      }
    }
  }

  if (tableRows.length !== 78) {
    throw new Error(
      `Source Register integrity check failed: Expected exactly 78 registered hostnames in Section 6, but found ${tableRows.length}. Fail-closed.`
    );
  }

  const registerMap = new Map<string, SourceRegisterEntry>();

  for (const row of tableRows) {
    const cells = row.split('|').slice(1, -1).map((c) => c.trim());
    if (cells.length < 11) {
      throw new Error(`Malformed row in Section 6 table: ${row}`);
    }

    const rowNum = parseInt(cells[0] || '0', 10);
    const rawHostname = cells[1] || '';
    const hostname = rawHostname.replace(/`/g, '').trim().toLowerCase();
    const owner = cells[2] || '';
    const category = cells[3] || '';
    const manualResearch = cells[4] || '';
    const publicApi = cells[5] || '';
    const autoMonitoring = cells[6] || '';
    const autoExtraction = cells[7] || '';
    const factStorage = cells[8] || '';
    const commercialRaw = cells[9] || '';
    const finalDecision = (cells[10] || '').replace(/`/g, '').trim();

    const commercialClean = commercialRaw.replace(/`/g, '').trim();
    let commercialRepublication: SourceRegisterEntry['commercialRepublication'] = 'Unknown';
    if (commercialClean === 'Allowed') {
      commercialRepublication = 'Allowed';
    } else if (commercialClean === 'Restricted') {
      commercialRepublication = 'Restricted';
    } else if (commercialClean === 'Permission required') {
      commercialRepublication = 'Permission required';
    } else if (commercialClean === 'Prohibited') {
      commercialRepublication = 'Prohibited';
    } else if (commercialClean === 'Unknown') {
      commercialRepublication = 'Unknown';
    } else {
      throw new Error(`Invalid Dimension 6 Commercial Republication value '${commercialRaw}' for hostname '${hostname}'`);
    }

    const isSubdomain = hostname in APPROVED_SUBDOMAIN_MAPPINGS;
    const parentHostname = APPROVED_SUBDOMAIN_MAPPINGS[hostname];

    registerMap.set(hostname, {
      rowNumber: rowNum,
      hostname,
      owner,
      category,
      manualResearch,
      publicApi,
      autoMonitoring,
      autoExtraction,
      factStorage,
      commercialRepublication,
      finalDecision,
      isSubdomain,
      parentHostname,
    });
  }

  return registerMap;
}

/**
 * Loads and parses docs/SOURCE_REGISTER.md from disk
 */
export function loadSourceRegister(filePath?: string): Map<string, SourceRegisterEntry> {
  const registerPath = filePath || path.resolve(process.cwd(), 'docs/SOURCE_REGISTER.md');
  if (!fs.existsSync(registerPath)) {
    throw new Error(`SOURCE_REGISTER.md not found at ${registerPath}`);
  }
  const content = fs.readFileSync(registerPath, 'utf-8');
  return parseSourceRegisterTable(content);
}

/**
 * Resolves commercial republication eligibility for an exact source URL.
 * Dimension 6 must be strictly 'Allowed' for publication eligibility.
 * approved_manual_only in Final Decision does NOT grant publication rights.
 */
export function resolveSourcePermission(
  exactSourceUrl: string,
  register: Map<string, SourceRegisterEntry>
): SourcePermissionResult {
  if (!exactSourceUrl || typeof exactSourceUrl !== 'string') {
    return {
      validUrl: false,
      parsedHostname: null,
      registered: false,
      entry: null,
      commercialRepublicationStatus: null,
      isCommercialRepublicationAllowed: false,
      error: 'Empty or invalid URL provided',
    };
  }

  let parsedHostname: string;
  try {
    const parsed = new URL(exactSourceUrl);
    parsedHostname = parsed.hostname.toLowerCase();
  } catch (err) {
    return {
      validUrl: false,
      parsedHostname: null,
      registered: false,
      entry: null,
      commercialRepublicationStatus: null,
      isCommercialRepublicationAllowed: false,
      error: `URL parse failure: ${(err as Error).message}`,
    };
  }

  const entry = register.get(parsedHostname);
  if (!entry) {
    return {
      validUrl: true,
      parsedHostname,
      registered: false,
      entry: null,
      commercialRepublicationStatus: null,
      isCommercialRepublicationAllowed: false,
      error: `Hostname '${parsedHostname}' is not registered in docs/SOURCE_REGISTER.md`,
    };
  }

  const isAllowed = entry.commercialRepublication === 'Allowed';

  return {
    validUrl: true,
    parsedHostname,
    registered: true,
    entry,
    commercialRepublicationStatus: entry.commercialRepublication,
    isCommercialRepublicationAllowed: isAllowed,
  };
}
