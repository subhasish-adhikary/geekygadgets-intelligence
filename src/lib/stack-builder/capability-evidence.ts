import { z } from 'zod';
import { CapabilityIdSchema } from './capability-taxonomy';

/**
 * Verification status for a product capability claim.
 *
 * - independently_verified: verified against an independent source.
 * - vendor_claimed: asserted by the vendor, not independently confirmed.
 * - unverified: a claim exists but has not been checked.
 * - explicitly_absent: an intentional, evidence-backed record that the
 *   capability is not supported.
 * - unknown: no evidence record exists; this is NOT a negative claim.
 */
export const CapabilityVerificationStatusSchema = z.enum([
  'independently_verified',
  'vendor_claimed',
  'unverified',
  'explicitly_absent',
  'unknown',
]);

export type CapabilityVerificationStatus = z.infer<typeof CapabilityVerificationStatusSchema>;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export const ProductCapabilityClaimSchema = z
  .object({
    capability_id: CapabilityIdSchema,
    source_reference: z.string().min(1, 'source_reference is required'),
    verification_status: CapabilityVerificationStatusSchema,
    last_verified_date: z.string().regex(ISO_DATE, 'last_verified_date must be YYYY-MM-DD'),
  })
  .strict();

export type ProductCapabilityClaim = z.infer<typeof ProductCapabilityClaimSchema>;

export const ProductCapabilityEvidenceSchema = z.object({
  product_slug: z.string().min(1, 'product_slug is required in capability evidence'),
  claims: z.array(ProductCapabilityClaimSchema).default([]),
  explicitly_absent: z.array(CapabilityIdSchema).default([]),
})
  .strict()
  .superRefine((v, ctx) => {
    if (new Set(v.claims.map((c) => c.capability_id)).size !== v.claims.length) {
      ctx.addIssue({
        code: 'custom',
        message: 'duplicate capability_id in claims is not permitted',
        path: ['claims'],
      });
    }
  });

export type ProductCapabilityEvidence = z.infer<typeof ProductCapabilityEvidenceSchema>;

export function isCapabilityClaimObject(value: unknown): value is ProductCapabilityClaim {
  if (typeof value !== 'object' || value === null) return false;
  const obj = value as Record<string, unknown>;
  return (
    CapabilityIdSchema.safeParse(obj.capability_id).success &&
    typeof obj.source_reference === 'string' &&
    obj.source_reference.trim().length > 0 &&
    CapabilityVerificationStatusSchema.safeParse(obj.verification_status).success &&
    typeof obj.last_verified_date === 'string'
  );
}
