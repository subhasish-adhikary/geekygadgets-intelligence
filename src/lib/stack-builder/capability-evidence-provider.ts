import {
  getPublishedCapabilityEvidence,
  getPublishedCapabilityEvidenceBySlug,
} from '@/lib/data/catalogue';
import type { CapabilityId } from '@/types/capability';
import type { CapabilityVerificationStatus } from './capability-evidence';
import type { VerifiedProductEvidence } from './capability-mapping';

export type EvidenceThreshold = 'independently_verified' | 'vendor_claimed';

export interface ProductSupportOptions {
  /**
   * Minimum verification status required.
   * Defaults to 'independently_verified' so vendor claims never silently satisfy
   * rules requiring independent verification.
   */
  requireVerified?: boolean;
}

export interface CapabilitySupportEvaluation {
  matchesCapability: boolean;
  evidenceStatus: CapabilityVerificationStatus;
  isVerified: boolean;
  isPotentialMatch: boolean;
  sourceReferences: string[];
}

function meetsThreshold(
  status: CapabilityVerificationStatus,
  requireVerified: boolean
): boolean {
  if (requireVerified) {
    return status === 'independently_verified';
  }
  return status === 'independently_verified' || status === 'vendor_claimed';
}

export function getCapabilityEvidenceStatus(
  slug: string,
  capabilityId: CapabilityId | string
): CapabilityVerificationStatus {
  const evidence = getPublishedCapabilityEvidenceBySlug(slug);
  if (!evidence) return 'unknown';
  const claim = evidence.claims.find((c) => c.capability_id === capabilityId);
  if (claim) return claim.verification_status;
  if (evidence.explicitly_absent.includes(capabilityId as CapabilityId)) {
    return 'explicitly_absent';
  }
  return 'unknown';
}

export function hasVerifiedCapabilityClaim(
  slug: string,
  capabilityId: CapabilityId | string
): boolean {
  return getCapabilityEvidenceStatus(slug, capabilityId) === 'independently_verified';
}

export function hasPotentialCapabilityClaim(
  slug: string,
  capabilityId: CapabilityId | string
): boolean {
  const status = getCapabilityEvidenceStatus(slug, capabilityId);
  return status === 'independently_verified' || status === 'vendor_claimed';
}

export function claimedCapabilityIds(
  slug: string,
  options?: { minVerification?: EvidenceThreshold }
): string[] {
  const evidence = getPublishedCapabilityEvidenceBySlug(slug);
  if (!evidence) return [];
  const requireVerified = options?.minVerification === 'independently_verified';
  return evidence.claims
    .filter((c) => meetsThreshold(c.verification_status, requireVerified))
    .map((c) => c.capability_id);
}

export function evaluateProductCapabilitySupport(
  slug: string,
  label: string,
  requirements: readonly { capability: string; capability_id?: string | null }[],
  options?: ProductSupportOptions
): CapabilitySupportEvaluation {
  const requireVerified = options?.requireVerified ?? true;
  const rows = requirements.filter(
    (r) => r.capability === label || (!!r.capability_id && r.capability_id === label)
  );
  if (rows.length === 0 || rows.some((r) => !r.capability_id)) {
    return {
      matchesCapability: false,
      evidenceStatus: 'unknown',
      isVerified: false,
      isPotentialMatch: false,
      sourceReferences: [],
    };
  }

  const evidence = getPublishedCapabilityEvidenceBySlug(slug);
  if (!evidence) {
    return {
      matchesCapability: false,
      evidenceStatus: 'unknown',
      isVerified: false,
      isPotentialMatch: false,
      sourceReferences: [],
    };
  }

  const statuses: CapabilityVerificationStatus[] = [];
  const refs = new Set<string>();

  for (const row of rows) {
    const capId = row.capability_id as CapabilityId;
    const claim = evidence.claims.find((c) => c.capability_id === capId);
    if (claim) {
      statuses.push(claim.verification_status);
      refs.add(claim.source_reference);
    } else if (evidence.explicitly_absent.includes(capId)) {
      statuses.push('explicitly_absent');
    } else {
      statuses.push('unknown');
    }
  }

  const isVerified = statuses.every((s) => s === 'independently_verified');
  const isPotentialMatch = statuses.every(
    (s) => s === 'independently_verified' || s === 'vendor_claimed'
  );

  let evidenceStatus: CapabilityVerificationStatus = 'unknown';
  if (statuses.includes('explicitly_absent')) {
    evidenceStatus = 'explicitly_absent';
  } else if (statuses.includes('unknown')) {
    evidenceStatus = 'unknown';
  } else if (statuses.includes('unverified')) {
    evidenceStatus = 'unverified';
  } else if (isVerified) {
    evidenceStatus = 'independently_verified';
  } else if (isPotentialMatch) {
    evidenceStatus = 'vendor_claimed';
  }

  return {
    matchesCapability: meetsThreshold(evidenceStatus, requireVerified),
    evidenceStatus,
    isVerified,
    isPotentialMatch,
    sourceReferences: [...refs],
  };
}

/**
 * Separates capability matching from evidence sufficiency.
 * By default (`requireVerified: true`), only `independently_verified` claims pass;
 * vendor claims never satisfy verified-evidence rules unless `requireVerified: false`
 * is explicitly passed for potential-match discovery.
 */
export function productSupports(
  slug: string,
  label: string,
  requirements: readonly { capability: string; capability_id?: string | null }[],
  options?: ProductSupportOptions
): boolean {
  return evaluateProductCapabilitySupport(slug, label, requirements, options).matchesCapability;
}

/** Preserves exact sourced claim statuses without silently promoting vendor claims. */
export function catalogueEvidence(): Map<string, VerifiedProductEvidence> {
  return new Map(
    getPublishedCapabilityEvidence().map((evidence) => [
      evidence.product_slug.toLowerCase(),
      {
        product_slug: evidence.product_slug,
        claims: evidence.claims,
        explicitly_absent: evidence.explicitly_absent,
      },
    ])
  );
}
