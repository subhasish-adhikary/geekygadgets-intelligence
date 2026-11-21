import { describe, it, expect } from 'vitest';
import {
  loadSourceRegister,
  resolveSourcePermission,
  APPROVED_SUBDOMAIN_MAPPINGS,
} from '@/lib/governance/source_register';

describe('Source Register Permission Resolver (docs/SOURCE_REGISTER.md)', () => {
  const register = loadSourceRegister();

  it('parses exactly 78 registered hostnames from Section 6', () => {
    expect(register.size).toBe(78);
  });

  it('enforces sequential row numbering 1..78 and unique hostnames', () => {
    let rowNum = 1;
    const seenHostnames = new Set<string>();

    for (const entry of register.values()) {
      expect(entry.rowNumber).toBe(rowNum);
      expect(seenHostnames.has(entry.hostname)).toBe(false);
      seenHostnames.add(entry.hostname);
      rowNum++;
    }
    expect(seenHostnames.size).toBe(78);
  });

  it('correctly maps the two approved subdomains to their registered parents', () => {
    expect(APPROVED_SUBDOMAIN_MAPPINGS['docs.apollo.io']).toBe('www.apollo.io');
    expect(APPROVED_SUBDOMAIN_MAPPINGS['api.smartlead.ai']).toBe('www.smartlead.ai');

    const apolloDocs = register.get('docs.apollo.io');
    expect(apolloDocs).toBeDefined();
    expect(apolloDocs?.isSubdomain).toBe(true);
    expect(apolloDocs?.parentHostname).toBe('www.apollo.io');
    expect(apolloDocs?.commercialRepublication).toBe('Restricted');

    const smartleadApi = register.get('api.smartlead.ai');
    expect(smartleadApi).toBeDefined();
    expect(smartleadApi?.isSubdomain).toBe(true);
    expect(smartleadApi?.parentHostname).toBe('www.smartlead.ai');
    expect(smartleadApi?.commercialRepublication).toBe('Restricted');
  });

  it('verifies Dimension 6 distribution across all 78 hostnames', () => {
    const dim6Counts: Record<string, number> = {};
    for (const entry of register.values()) {
      dim6Counts[entry.commercialRepublication] = (dim6Counts[entry.commercialRepublication] || 0) + 1;
    }

    expect(dim6Counts['Restricted']).toBe(59);
    expect(dim6Counts['Permission required']).toBe(12);
    expect(dim6Counts['Prohibited']).toBe(4);
    expect(dim6Counts['Unknown']).toBe(3);
    expect(dim6Counts['Allowed']).toBeUndefined(); // Zero hostnames are Allowed for commercial republication
  });

  it('resolves source URLs to registered hostnames accurately', () => {
    const res = resolveSourcePermission('https://www.zoho.com/crm/pricing.html', register);
    expect(res.validUrl).toBe(true);
    expect(res.registered).toBe(true);
    expect(res.parsedHostname).toBe('www.zoho.com');
    expect(res.commercialRepublicationStatus).toBe('Restricted');
    expect(res.isCommercialRepublicationAllowed).toBe(false);
  });

  it('resolves approved subdomains correctly via resolveSourcePermission', () => {
    const res = resolveSourcePermission('https://docs.apollo.io/v1/api', register);
    expect(res.validUrl).toBe(true);
    expect(res.registered).toBe(true);
    expect(res.matchedHostname).toBe('www.apollo.io');
    expect(res.isCommercialRepublicationAllowed).toBe(false);
  });

  it('fails closed on unregistered hostnames', () => {
    const res = resolveSourcePermission('https://unregistered-vendor-domain.xyz/pricing', register);
    expect(res.validUrl).toBe(true);
    expect(res.registered).toBe(false);
    expect(res.isCommercialRepublicationAllowed).toBe(false);
    expect(res.error).toContain('is not registered');
  });

  it('fails closed on invalid URLs', () => {
    const res = resolveSourcePermission('not a valid url/something', register);
    expect(res.validUrl).toBe(false);
    expect(res.isCommercialRepublicationAllowed).toBe(false);
  });

  it('does not allow approved_manual_only to grant commercial republication rights', () => {
    const res = resolveSourcePermission('https://www.hubspot.com/pricing', register);
    expect(res.entry?.finalDecision).toBe('approved_manual_only');
    expect(res.commercialRepublicationStatus).toBe('Restricted');
    expect(res.isCommercialRepublicationAllowed).toBe(false);
  });
});
