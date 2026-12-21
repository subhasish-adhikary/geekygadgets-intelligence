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
  dimension6?: string;
  commercialRepublication: string;
  finalDecision: string;
  isSubdomain: boolean;
  parentHostname?: string;
}

export const APPROVED_SUBDOMAIN_MAPPINGS: Readonly<Record<string, string>>;
export const VALID_DIMENSION_6_STATES: readonly string[];

export function loadSourceRegister(markdownPath?: string): Map<string, SourceRegisterEntry>;
export function parseSourceRegisterTable(content: string): Map<string, SourceRegisterEntry>;

export interface SourcePermissionResolution {
  allowed: boolean;
  isCommercialRepublicationAllowed: boolean;
  isFactualReportingAllowed: boolean;
  manualResearchAllowed: boolean;
  factStorageAllowed: boolean;
  manualResearchStatus: string;
  factStorageStatus: string;
  factualReportingReason: string | null;
  matchedHostname: string | null;
  parsedHostname: string | null;
  dimension6Status: string;
  commercialRepublicationStatus: string;
  entry?: SourceRegisterEntry | null;
  registered: boolean;
  validUrl: boolean;
  reason: string | null;
  error?: string | null;
}

export function resolveSourcePermission(
  register: Map<string, SourceRegisterEntry>,
  hostnameOrUrl: string
): SourcePermissionResolution;

export function resolveSourcePermission(
  hostnameOrUrl: string,
  register: Map<string, SourceRegisterEntry>
): SourcePermissionResolution;
