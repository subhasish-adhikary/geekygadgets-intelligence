/**
 * Publication Governance Manifest Validator & Field-Level Authorization Engine
 * 
 * Enforces strict, traceable, evidence-grounded publication clearances.
 * Binds every affirmative clearance to the exact entity, entity type, mapped research field,
 * supporting claim value, verified source URL, and Dimension 6 Commercial Republication permission.
 */

import { z } from 'zod';
import { resolveSourcePermission } from './source_register.mjs';

export const PublicationDecisionEnum = z.enum([
  'approved_for_publication',
  'internal_only',
  'permission_required',
  'restricted',
  'unknown',
]);

export const GovernanceEntityTypeEnum = z.enum([
  'product',
  'vendor',
  'pricing_plan',
  'integration',
  'india_suitability',
]);

export const PublicationBasisEnum = z.enum([
  'independent_factual_reporting',
  'affirmative_republication_consent',
]);

export const GovernanceClearanceSchema = z.object({
  entity_type: GovernanceEntityTypeEnum,
  entity_id: z.string().min(1, 'entity_id must not be empty'),
  field_name: z.string().min(1, 'field_name must not be empty'),
  publication_decision: PublicationDecisionEnum,
  publication_basis: PublicationBasisEnum.optional(),
  evidence_references: z.array(z.string().min(1)).min(1, 'evidence_references must contain at least one evidence ID'),
  authorization_reference: z.string().min(1, 'authorization_reference must be a non-empty string'),
  verification_metadata_authorized: z.boolean().optional(),
});

export const ProductPublicationSchema = z.object({
  product_id: z.string().min(1, 'product_id must not be empty'),
  publication_basis: PublicationBasisEnum,
  publication_decision: PublicationDecisionEnum,
  authorization_reference: z.string().min(1, 'authorization_reference must be a non-empty string'),
  include_optional_sections: z.boolean().optional(),
});

export const CatalogueGovernanceManifestSchema = z.object({
  version: z.string().regex(/^\d+\.\d+\.\d+$/, 'Manifest version must follow semantic versioning (e.g. 1.0.0)'),
  clearances: z.array(GovernanceClearanceSchema),
  product_publications: z.array(ProductPublicationSchema).optional(),
});

/**
 * Checks whether a resolved source permission satisfies the requested publication basis.
 * - `independent_factual_reporting`: requires Manual Research 'Allowed' AND Factual Storage 'Allowed'.
 * - `affirmative_republication_consent` (default): requires Dimension 6 Commercial Republication 'Allowed'.
 *
 * @param {Map<string, Object>} sourceRegister
 * @param {string} hostnameOrUrl
 * @param {'independent_factual_reporting' | 'affirmative_republication_consent'} [basis]
 */
export function checkSourcePermissionForBasis(
  sourceRegister,
  hostnameOrUrl,
  basis = 'affirmative_republication_consent'
) {
  const permission = resolveSourcePermission(sourceRegister, hostnameOrUrl);
  if (basis === 'independent_factual_reporting') {
    return {
      ...permission,
      basisAllowed: permission.isFactualReportingAllowed,
      basisReason: permission.factualReportingReason,
    };
  }
  return {
    ...permission,
    basisAllowed: permission.allowed,
    basisReason: permission.reason,
  };
}

/**
 * Explicit documented mapping between public catalogue fields and research evidence fields.
 */
export const FIELD_MAPPING = Object.freeze({
  product: Object.freeze({
    name: Object.freeze({
      researchFields: ['product_name'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
    }),
    category: Object.freeze({
      researchFields: ['primary_category'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
    }),
    description: Object.freeze({
      researchFields: ['product_description'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
    }),
    product_url: Object.freeze({
      researchFields: ['product_url'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
    }),
    primary_use_cases: Object.freeze({
      researchFields: ['primary_use_cases'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
    }),
    target_customer_segments: Object.freeze({
      researchFields: ['target_customer_segments'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
    }),
    deployment_type: Object.freeze({
      researchFields: ['deployment_type'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
    }),
    api_status: Object.freeze({
      researchFields: ['API_status'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
    }),
    api_available: Object.freeze({
      researchFields: ['API_status'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
      allowNull: true,
      derivationRule: (val) => {
        if (val === 'Documented Public API') return true;
        if (val === 'No API / Undocumented') return false;
        if (val === 'Private / Partner API only') return null;
        return null;
      },
    }),
    trial_status: Object.freeze({
      researchFields: ['trial_status'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
    }),
    free_trial_available: Object.freeze({
      researchFields: ['trial_status'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
      allowNull: true,
      derivationRule: (val) => {
        if (val === 'Free Trial Available' || val === 'Credit Card Required Trial') return true;
        if (val === 'No Trial') return false;
        if (val === 'Unknown') return null;
        return null;
      },
    }),
    free_plan_available: Object.freeze({
      researchFields: ['free_plan_status'],
      evidenceEntityType: 'Product',
      isSynthetic: false,
      derivationRule: (val) => val === 'Available',
    }),
    slug: Object.freeze({
      researchFields: null,
      evidenceEntityType: 'Product',
      isSynthetic: true,
      allowedSyntheticRule: 'derived_from_product_name_or_id',
    }),
    vendor_slug: Object.freeze({
      researchFields: null,
      evidenceEntityType: 'Product',
      isSynthetic: true,
      allowedSyntheticRule: 'linked_vendor_slug_authorization',
    }),
  }),
  vendor: Object.freeze({
    name: Object.freeze({
      researchFields: ['vendor_name'],
      evidenceEntityType: 'Vendor',
      isSynthetic: false,
    }),
    website_url: Object.freeze({
      researchFields: ['official_website', 'website_url'],
      evidenceEntityType: 'Vendor',
      isSynthetic: false,
    }),
    hq_country: Object.freeze({
      researchFields: ['headquarters_country', 'hq_country'],
      evidenceEntityType: 'Vendor',
      isSynthetic: false,
    }),
    slug: Object.freeze({
      researchFields: null,
      evidenceEntityType: 'Vendor',
      isSynthetic: true,
      allowedSyntheticRule: 'derived_from_vendor_name_or_id',
    }),
  }),
  pricing_plan: Object.freeze({
    plan_name: Object.freeze({
      researchFields: ['plan_name'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
    }),
    listed_price: Object.freeze({
      researchFields: ['listed_price'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
      allowNull: true,
    }),
    currency: Object.freeze({
      researchFields: ['currency'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
      allowNull: true,
    }),
    billing_interval: Object.freeze({
      researchFields: ['billing_interval'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
    }),
    billing_basis: Object.freeze({
      researchFields: ['billing_basis'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
    }),
    minimum_seats: Object.freeze({
      researchFields: ['minimum_seats'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
      allowNull: true,
    }),
    max_users: Object.freeze({
      researchFields: ['max_users'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
      allowNull: true,
    }),
    usage_limits: Object.freeze({
      researchFields: ['usage_limits', 'documented_limits'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
      allowNull: true,
    }),
    annual_commitment: Object.freeze({
      researchFields: ['annual_commitment'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
      allowNull: true,
    }),
    tax_treatment: Object.freeze({
      researchFields: ['tax_treatment'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
    }),
    pricing_status: Object.freeze({
      researchFields: ['pricing_status'],
      evidenceEntityType: 'Pricing',
      isSynthetic: false,
    }),
  }),
  integration: Object.freeze({
    target_name: Object.freeze({
      researchFields: ['target_product_or_service', 'target_system'],
      evidenceEntityType: 'Integration',
      isSynthetic: false,
    }),
    target_product_name: Object.freeze({
      researchFields: ['target_product_name'],
      evidenceEntityType: 'Integration',
      isSynthetic: false,
      allowNull: true,
    }),
    integration_type: Object.freeze({
      researchFields: ['integration_type'],
      evidenceEntityType: 'Integration',
      isSynthetic: false,
    }),
    data_flow_direction: Object.freeze({
      researchFields: ['data_flow_direction', 'directionality'],
      evidenceEntityType: 'Integration',
      isSynthetic: false,
    }),
    trigger_model: Object.freeze({
      researchFields: ['trigger_model'],
      evidenceEntityType: 'Integration',
      isSynthetic: false,
      allowNull: true,
    }),
    plan_dependency: Object.freeze({
      researchFields: ['plan_dependency'],
      evidenceEntityType: 'Integration',
      isSynthetic: false,
    }),
    api_documentation_url: Object.freeze({
      researchFields: ['API_documentation_url'],
      evidenceEntityType: 'Integration',
      isSynthetic: false,
      allowNull: true,
    }),
    verification_status: Object.freeze({
      researchFields: ['verification_status'],
      evidenceEntityType: 'Integration',
      isSynthetic: false,
    }),
  }),
  india_suitability: Object.freeze({
    legal_contracting_entity: Object.freeze({
      researchFields: ['legal_contracting_entity'],
      evidenceEntityType: 'IndiaSuitability',
      isSynthetic: false,
    }),
    inr_billing_status: Object.freeze({
      researchFields: ['INR_billing_status'],
      evidenceEntityType: 'IndiaSuitability',
      isSynthetic: false,
    }),
    inr_billing_supported: Object.freeze({
      researchFields: ['INR_billing_status'],
      evidenceEntityType: 'IndiaSuitability',
      isSynthetic: false,
      allowNull: true,
      derivationRule: (val) => {
        if (val === 'confirmed') return true;
        if (val === 'unsupported' || val === 'not_supported') return false;
        if (val === 'unknown') return null;
        return null;
      },
    }),
    gst_invoice_status: Object.freeze({
      researchFields: ['GST_invoice_status'],
      evidenceEntityType: 'IndiaSuitability',
      isSynthetic: false,
    }),
    gst_invoice_supported: Object.freeze({
      researchFields: ['GST_invoice_status'],
      evidenceEntityType: 'IndiaSuitability',
      isSynthetic: false,
      allowNull: true,
      derivationRule: (val) => {
        if (val === 'confirmed') return true;
        if (val === 'unsupported' || val === 'not_supported') return false;
        if (val === 'unknown') return null;
        return null;
      },
    }),
    support_region: Object.freeze({
      researchFields: ['support_region'],
      evidenceEntityType: 'IndiaSuitability',
      isSynthetic: false,
    }),
    support_hours: Object.freeze({
      researchFields: ['support_hours'],
      evidenceEntityType: 'IndiaSuitability',
      isSynthetic: false,
    }),
    india_data_coverage: Object.freeze({
      researchFields: ['India_data_coverage'],
      evidenceEntityType: 'IndiaSuitability',
      isSynthetic: false,
    }),
    data_residency_options: Object.freeze({
      researchFields: ['data_residency_options'],
      evidenceEntityType: 'IndiaSuitability',
      isSynthetic: false,
    }),
    local_availability: Object.freeze({
      researchFields: ['local_availability'],
      evidenceEntityType: 'IndiaSuitability',
      isSynthetic: false,
    }),
  }),
});

export const VALID_ENTITY_FIELDS = Object.freeze({
  product: new Set(Object.keys(FIELD_MAPPING.product)),
  vendor: new Set(Object.keys(FIELD_MAPPING.vendor)),
  pricing_plan: new Set(Object.keys(FIELD_MAPPING.pricing_plan)),
  integration: new Set(Object.keys(FIELD_MAPPING.integration)),
  india_suitability: new Set(Object.keys(FIELD_MAPPING.india_suitability)),
});

/**
 * Normalizes array elements from Array or comma-separated string for element-by-element comparison.
 * 
 * @param {unknown} val
 * @returns {string[] | null}
 */
export function normalizeArrayElements(val) {
  if (Array.isArray(val)) {
    return val.map((x) => String(x).trim().toLowerCase()).filter((x) => x.length > 0);
  }
  if (typeof val === 'string') {
    return val.split(',').map((x) => x.trim().toLowerCase()).filter((x) => x.length > 0);
  }
  return null;
}

/**
 * Validates that an evidence claim supports a target numerical value.
 * Prevents substring false positives (e.g. 5 in 50 or 15).
 * 
 * @param {unknown} claimVal
 * @param {number} targetNum
 * @returns {boolean}
 */
export function matchesNumericValue(claimVal, targetNum) {
  if (typeof targetNum !== 'number' || isNaN(targetNum)) return false;
  if (typeof claimVal === 'number') return claimVal === targetNum;
  if (typeof claimVal !== 'string') return false;

  const parsedDirect = Number(claimVal.trim());
  if (!isNaN(parsedDirect) && claimVal.trim() !== '') {
    return parsedDirect === targetNum;
  }

  // Regex to match currency/number tokens: e.g. $1,500, $37.60, EUR 667, 11.00, 0
  const matches = claimVal.match(/(?:[\$€]|EUR\s+|USD\s+|\b)([0-9]{1,3}(?:,[0-9]{3})*(?:\.[0-9]+)?|[0-9]+(?:\.[0-9]+)?)\b/g);
  if (!matches) return false;

  for (const m of matches) {
    const cleanNumStr = m.replace(/[\$€,]|(?:EUR|USD)/g, '').trim();
    const num = parseFloat(cleanNumStr);
    if (!isNaN(num) && Math.abs(num - targetNum) < 0.0001) {
      return true;
    }
  }
  return false;
}

/**
 * Helper to detect concrete price representations in a claim string.
 * Detects currency prefixes/symbols, currency codes, slash rates, per-unit intervals,
 * and pricing introduction patterns (e.g. "plans start at 50", "entry tier is CAD 50").
 * 
 * @param {string} claim
 * @returns {boolean}
 */
export function containsConcretePriceToken(claim) {
  // 1. Currency prefix/symbol before number: e.g. $50, ₹500, €49, £30, A$50, C$50
  if (/(?:[\$€£₹]|(?:A\$|C\$|NZ\$))\s*\d+/i.test(claim)) return true;

  // 2. Currency code before or after number: e.g. USD 50, CAD 50, AUD 50, 50 USD, 500 INR, 50 CAD
  if (/\b(?:usd|inr|eur|gbp|cad|aud)\s*\d+|\b\d+(?:\.\d{1,2})?\s*(?:usd|inr|eur|gbp|cad|aud)\b/i.test(claim)) return true;

  // 3. Number with slash rate: e.g. 50/mo, 50/month, 50/yr, 50/year, 50/user, 50/seat, 50/agent
  if (/\b\d+(?:\.\d{1,2})?\s*\/(?:mo|month|yr|year|user|seat|agent)\b/i.test(claim)) return true;

  // 4. "per user per month", "per month", "per user", "per seat", "per agent":
  // e.g. "50 per user per month", "50 per month", "50 per seat", "50 per user"
  if (/\b\d+(?:\.\d{1,2})?\s*per\s+(?:user|seat|agent|month|year|mo|yr)\b/i.test(claim)) return true;

  // 5. "plans start at 50", "starting at 50", "starts at 50", "entry tier is CAD 50", "tier is 50", "costs 50":
  if (/\b(?:starting\s+at|starts\s+at|start\s+at|plans?\s+start\s+at|entry\s+tier\s+is|tier\s+is|priced\s+at|costs?|fee\s+of|listed\s+at|base\s+plan\s+(?:listed\s+)?at)\s*(?:[a-z]{3}\s*)?(?:[\$€£₹]\s*)?\d+/i.test(claim)) return true;

  return false;
}

/**
 * Validates that an evidence claim explicitly supports a null value for a specific field.
 * Avoids broad substring acceptance (e.g. 'contact', 'custom', 'none', 'quote') and requires
 * field-specific semantic patterns while strictly rejecting contradictory concrete information.
 *
 * @param {string} fieldName
 * @param {unknown} claimValue
 * @returns {{ valid: boolean; reason?: string }}
 */
export function validateFieldSpecificNullClaim(fieldName, claimValue) {
  if (claimValue === undefined || claimValue === null) {
    return { valid: false, reason: 'Claim value is missing or null' };
  }
  const claim = String(claimValue).trim();
  if (claim === '') {
    return { valid: false, reason: 'Claim value is empty' };
  }

  switch (fieldName) {
    case 'listed_price': {
      // Must not contain a concrete listed price
      if (containsConcretePriceToken(claim)) {
        return { valid: false, reason: 'Claim documents a concrete numeric price instead of an unlisted/quote-based state' };
      }
      // Must explicitly confirm quote-based, contact-sales, or unlisted price
      const isLegitQuoteOnly = /\b(?:custom\s+(?:quote|pricing)|quote[- ]based|quote\s+only|contact\s+sales|contact\s+us\s+for\s+pricing|no\s+publicly\s+listed\s+price|pricing\s+(?:is\s+)?(?:custom|unlisted|not\s+listed|on\s+request)|requires?\s+(?:contacting\s+sales|a\s+custom\s+quote))\b/i.test(claim);
      if (!isLegitQuoteOnly) {
        return { valid: false, reason: 'Claim does not explicitly confirm a quote-based, contact-sales, or unlisted pricing state' };
      }
      return { valid: true };
    }

    case 'currency': {
      // Must not document an active currency code or symbol (even without a number)
      const containsCurrencySymbolOrCode = /(?:[\$€£₹]|(?:A\$|C\$|NZ\$))|\b(?:usd|inr|eur|gbp|cad|aud)\b/i.test(claim);
      if (containsCurrencySymbolOrCode) {
        return { valid: false, reason: 'Claim documents an explicit currency symbol or code rather than confirming currency is unspecified' };
      }
      // Require an explicit statement that currency itself is unspecified, unavailable, or not applicable.
      // Do NOT accept "quote-based" or "custom quote" alone as justification for currency: null.
      const isLegitCurrencyNull = /\b(?:currency\s+(?:is\s+)?(?:unspecified|unavailable|not\s+available|not\s+applicable|n\/a|not\s+set|unknown)|no\s+currency\s+(?:specified|applicable|stated|provided)|unspecified\s+currency)\b/i.test(claim);
      if (!isLegitCurrencyNull) {
        return { valid: false, reason: 'Claim does not explicitly confirm that currency is unspecified or not applicable' };
      }
      return { valid: true };
    }

    case 'minimum_seats': {
      // Detect concrete minimums expressed as seats, users, licences, accounts, or equivalent purchasing units
      const containsConcreteMinimumSeats = /\b(?:min(?:imum)?\s*(?:purchase\s+of\s*|of\s*)?\d+\s*(?:seats?|users?|licen[cs]es?|accounts?)|at\s+least\s+\d+\s*(?:seats?|users?|licen[cs]es?|accounts?)(?:\s+(?:are\s+)?required)?|\d+\s*(?:seats?|users?|licen[cs]es?|accounts?)\s*(?:min(?:imum)?|(?:are\s+)?required))\b/i.test(claim);
      if (containsConcreteMinimumSeats) {
        return { valid: false, reason: 'Claim documents a concrete minimum seat, user, licence, or account requirement' };
      }
      const isLegitSeatNull = /\b(?:no\s+(?:minimum\s+(?:seats?|users?|licen[cs]es?|accounts?)|(?:seat|user|licen[cs]e|account)\s+minimum)|(?:minimum\s+)?(?:seats?|users?|licen[cs]es?|accounts?)\s+(?:requirement\s+)?(?:is\s+)?(?:unspecified|none|not\s+applicable|n\/a|unknown|not\s+required)|single\s+seat\s+(?:allowed|tier)|1\s+seat\s+minimum)\b/i.test(claim);
      if (!isLegitSeatNull) {
        return { valid: false, reason: 'Claim does not explicitly confirm absence of minimum seat requirement' };
      }
      return { valid: true };
    }

    case 'usage_limits': {
      // Reject when claim specifies concrete quotas across API calls, contacts, emails, credits, records, messages, etc.
      const containsConcreteQuota = /\b(?:\d{1,3}(?:,\d{3})+|\d+)\s*(?:api\s+calls?|requests?|contacts?|emails?|credits?|records?|messages?|tasks?|events?|rows?|operations?|gb|tb|mb|units?)\b|\b(?:maximum|max|up\s+to|limit\s+of|quota\s+of|allowance\s+of|capped\s+at)\s*(?:\d{1,3}(?:,\d{3})+|\d+)\b/i.test(claim);
      if (containsConcreteQuota) {
        return { valid: false, reason: 'Claim documents concrete usage quotas or limits rather than confirming limits are undocumented' };
      }
      // An explicitly documented unlimited allowance is a known product attribute, not an undocumented state.
      // Reject claims documenting unlimited allowances for API calls, contacts, emails, credits, etc.
      const containsUnlimitedAllowance = /\bunlimited\s+(?:api\s+calls?|requests?|contacts?|emails?|credits?|records?|messages?|tasks?|events?|rows?|operations?|gb|tb|mb|units?|storage|bandwidth|users?|seats?|access|usage|allowance|queries|executions?)\b|\b(?:allowance|usage|quota)\s+(?:is\s+)?unlimited\b/i.test(claim);
      if (containsUnlimitedAllowance) {
        return { valid: false, reason: 'Claim documents an explicitly documented unlimited allowance rather than confirming limits are undocumented' };
      }
      // Require explicit statement that usage limits are undocumented or unspecified.
      const isLegitUsageNull = /\b(?:usage\s+limits?\s+(?:are\s+)?(?:undocumented|unspecified|unknown|none|not\s+documented|not\s+applicable|n\/a)|no\s+(?:documented|specified)\s+usage\s+limits?)\b/i.test(claim);
      if (!isLegitUsageNull) {
        return { valid: false, reason: 'Claim does not explicitly confirm that usage limits are undocumented or unspecified' };
      }
      return { valid: true };
    }

    case 'annual_commitment': {
      // Reject claims that state annual commitment is unknown while also documenting a mandatory annual contract, 12-month minimum, or mandatory annual billing.
      // Note: Payment frequency (e.g. voluntary annual billing at discount) is distinguished from mandatory contractual commitment.
      const containsConcreteCommitment = /\b(?:mandatory\s+annual\s+(?:contract|commitment|agreement|billing)|annual\s+(?:contract|commitment|agreement|billing)\s+(?:is\s+)?(?:required|mandatory)|requires?\s+(?:an?\s+)?annual\s+(?:contract|commitment|agreement|billing)|billed\s+annually\s+only|mandatory\s+12[- ]month\s+(?:contract|commitment|billing)|minimum\s+(?:term\s+is\s+|term\s+of\s+|contract\s+of\s+|period\s+of\s+|commitment\s+of\s+)?(?:12[- ]months?|1[- ]years?)(?:\s+(?:contract|term|commitment|applies))?|(?:12[- ]months?|1[- ]years?)\s+minimum(?:\s+(?:contract|term|commitment))?)\b/i.test(claim);
      if (containsConcreteCommitment) {
        return { valid: false, reason: 'Claim documents a mandatory annual contract, mandatory annual billing, or minimum commitment term rather than an unspecified commitment state' };
      }
      const isLegitCommitmentNull = /\b(?:annual\s+commitment\s+(?:is\s+)?(?:unspecified|unknown|not\s+documented|undocumented|none|n\/a|not\s+applicable)|commitment\s+terms?\s+(?:are\s+)?(?:unspecified|unknown|undocumented)|no\s+(?:documented\s+)?annual\s+commitment)\b/i.test(claim);
      if (!isLegitCommitmentNull) {
        return { valid: false, reason: 'Claim does not explicitly confirm that annual commitment is unspecified' };
      }
      return { valid: true };
    }

    case 'target_product_name': {
      // Reject claims that state no separate target product exists while identifying a concrete separate target product or destination.
      // Detects separately identified destinations expressed through ordinary integration language (e.g. connects to Salesforce, syncs with HubSpot CRM).
      const hasNegatedConnection = /\b(?:does\s+not|doesn't|cannot|no|without)\s+(?:connect|sync|integrate)/i.test(claim);
      const identifiesDestination = !hasNegatedConnection && /\b(?:(?:integration\s+)?connects?\s+(?:to|with)|syncs?\s+(?:with|to)|integrates?\s+with|exports?\s+to|sends\s+(?:data\s+)?to)\s*(?!(?:no\b|none\b|nothing\b|any\b|an?\s+external|separate\s+target\s+product|separate\s+product|external\s+product))\S+/i.test(claim);
      const containsConcreteSeparateTarget = /\b(?:separate\s+target\s+product\s+(?:is|named|called|identified\s+as)|targets\s+(?:the\s+)?separate\s+product|distinct\s+target\s+product|integrates\s+(?:specifically\s+)?with\s+separate\s+product)\b/i.test(claim);

      if (containsConcreteSeparateTarget || identifiesDestination) {
        return { valid: false, reason: 'Claim identifies a concrete target product or destination rather than confirming a standalone or unseparated integration' };
      }
      const isLegitTargetProdNull = /\b(?:no\s+separate\s+target\s+(?:product|application|system|platform)|target\s+product\s+(?:name\s+)?(?:is\s+)?(?:unspecified|not\s+applicable|n\/a|not\s+identified|none)|same\s+as\s+target\s+(?:system|platform|name)|standalone\s+(?:platform\s+|database\s+|tool\s+)?integration|direct\s+(?:system\s+|database\s+)?integration(?:\s+without\s+separate\s+(?:product|application|system))?|does\s+not\s+connect\s+to\s+an?\s+external\s+(?:target\s+)?(?:product|application|system))\b/i.test(claim);
      if (!isLegitTargetProdNull) {
        return { valid: false, reason: 'Claim does not explicitly confirm that target product name is unseparated or not applicable' };
      }
      return { valid: true };
    }

    case 'trigger_model': {
      // Reject claims documenting active trigger mechanisms: webhook, scheduled, event-based/event-driven, polling, manual, real-time
      // Covers different grammatical constructions (e.g. supports polling, the platform supports webhooks, scheduled workflows are available, event-driven execution is supported, runs on a schedule)
      const containsConcreteTrigger = /\b(?:webhooks?|scheduled(?:\s+workflows?)?|event[- ](?:based|driven)|polling|real[- ]?time|manual)\s+(?:triggers?|events?|mechanism|execution|sync|workflows?|are\s+supported|is\s+supported|are\s+available|is\s+available)\b|\b(?:supports?|provides?|uses?|runs?\s+(?:on|via|using))\s+(?:a\s+schedule|webhooks?|polling|scheduled(?:\s+workflows?)?|event[- ](?:based|driven)(?:\s+execution)?|manual(?:\s+execution)?|real[- ]?time)\b|\btriggers?\s+(?:are|include|supported\s+as|available\s+as)\s*(?:webhooks?|scheduled|event[- ](?:based|driven)|polling|manual|real[- ]?time)\b/i.test(claim);
      if (containsConcreteTrigger) {
        return { valid: false, reason: 'Claim documents an active trigger mechanism rather than confirming trigger model is undocumented or unknown' };
      }
      const isLegitTriggerNull = /\b(?:trigger\s+(?:model|mechanism|method|type)\s+(?:is\s+)?(?:unknown|unavailable|unspecified|not\s+documented|undocumented|not\s+applicable|n\/a)|no\s+(?:documented\s+)?trigger\s+(?:model|mechanism|method|type))\b/i.test(claim);
      if (!isLegitTriggerNull) {
        return { valid: false, reason: 'Claim does not explicitly confirm that trigger model is unknown or unavailable' };
      }
      return { valid: true };
    }

    case 'api_documentation_url': {
      // Reject active HTTP/HTTPS URLs, www URLs, and bare documentation domains
      const containsUrlPattern = /https?:\/\/[^\s]+|\bwww\.[a-z0-9-]+\.[a-z]{2,}(?:\/[^\s]*)?\b|\b(?:docs?|api|developer|developers|dev)\.[a-z0-9-]+\.[a-z]{2,}(?:\/[^\s]*)?\b/i.test(claim);
      if (containsUrlPattern) {
        return { valid: false, reason: 'Claim contains an active URL or documentation domain rather than confirming documentation URL is unavailable' };
      }
      const isLegitDocUrlNull = /\b(?:api\s+(?:documentation\s+)?url\s+(?:is\s+)?(?:unavailable|not\s+public|undocumented|unspecified|none|n\/a|not\s+available)|no\s+public\s+api\s+documentation(?:\s+url)?)\b/i.test(claim);
      if (!isLegitDocUrlNull) {
        return { valid: false, reason: 'Claim does not explicitly confirm that API documentation URL is unavailable' };
      }
      return { valid: true };
    }

    default:
      return { valid: false, reason: `No null validation rule defined for nullable field '${fieldName}'` };
  }
}

/**
 * Validates a publication governance manifest against schema rules, research evidence,
 * and Source Register Dimension 6 Commercial Republication permissions.
 * 
 * @param {unknown} rawJson - Parsed JSON object of the manifest
 * @param {Object} [context] - Validation context containing corpus and sourceRegister
 * @returns {{ valid: boolean, errors: string[], manifest: Object | null }}
 */
export function validateGovernanceManifest(rawJson, context) {
  const errors = [];

  // 1. Zod Schema Validation
  const parseResult = CatalogueGovernanceManifestSchema.safeParse(rawJson);
  if (!parseResult.success) {
    for (const issue of parseResult.error.issues) {
      errors.push(`Manifest Schema Error at '${issue.path.join('.')}': ${issue.message}`);
    }
    return { valid: false, errors, manifest: null };
  }

  const manifest = parseResult.data;
  const productPublications = Array.isArray(manifest.product_publications)
    ? manifest.product_publications
    : [];

  // Empty manifest is valid (default-deny baseline)
  if (manifest.clearances.length === 0 && productPublications.length === 0) {
    return { valid: true, errors: [], manifest };
  }

  // Non-empty manifest requires complete context (fail closed)
  if (!context || !context.corpus || !context.sourceRegister) {
    errors.push('Manifest validation requires complete context (context.corpus and context.sourceRegister) for non-empty clearance sets.');
    return {
      valid: false,
      errors,
      manifest: null,
    };
  }

  // 2. Duplicate Clearance Detection
  const seenClearances = new Set();
  const clearedVendors = new Set();

  for (let i = 0; i < manifest.clearances.length; i++) {
    const clearance = manifest.clearances[i];
    const key = `${clearance.entity_type}:${clearance.entity_id}:${clearance.field_name}`;
    if (seenClearances.has(key)) {
      errors.push(`Clearance #${i + 1}: Duplicate clearance detected for '${key}'.`);
    }
    seenClearances.add(key);

    if (
      clearance.entity_type === 'vendor' &&
      clearance.publication_decision === 'approved_for_publication'
    ) {
      clearedVendors.add(clearance.entity_id);
    }
  }

  const { corpus, sourceRegister } = context;

  // 3. Detailed Verification of Each Clearance
  for (let i = 0; i < manifest.clearances.length; i++) {
    const clearance = manifest.clearances[i];
    const {
      entity_type,
      entity_id,
      field_name,
      publication_decision,
      evidence_references,
      authorization_reference,
    } = clearance;

    // Check publication decision
    if (publication_decision !== 'approved_for_publication') {
      errors.push(
        `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Non-approved publication decision '${publication_decision}'. Only 'approved_for_publication' is permitted.`
      );
      continue;
    }

    // Check field is valid
    const allowedFields = VALID_ENTITY_FIELDS[entity_type];
    if (!allowedFields || !allowedFields.has(field_name)) {
      errors.push(
        `Clearance #${i + 1} (${entity_type}:${entity_id}): Unknown or prohibited field '${field_name}'.`
      );
      continue;
    }

    const mapping = FIELD_MAPPING[entity_type][field_name];
    if (!mapping) {
      errors.push(
        `Clearance #${i + 1} (${entity_type}:${entity_id}): No evidence mapping defined for '${field_name}'.`
      );
      continue;
    }

    // Resolve target entity
    let targetEntity = null;
    let targetEntityId = entity_id;

    if (entity_type === 'product') {
      targetEntity = corpus.productById.get(entity_id) || corpus.productBySlug.get(entity_id);
      if (targetEntity) targetEntityId = targetEntity.product_id;
    } else if (entity_type === 'vendor') {
      targetEntity = corpus.vendorById.get(entity_id);
    } else if (entity_type === 'pricing_plan') {
      targetEntity = corpus.pricingById.get(entity_id);
    } else if (entity_type === 'integration') {
      targetEntity = corpus.integrationById.get(entity_id);
    } else if (entity_type === 'india_suitability') {
      targetEntity = corpus.indiaByProductId.get(entity_id);
    }

    if (!targetEntity) {
      errors.push(
        `Clearance #${i + 1}: Target entity '${entity_id}' of type '${entity_type}' not found in research corpus.`
      );
      continue;
    }

    // Lifecycle gate: Discontinued or Archived products (and their child records) cannot be cleared as active public candidates
    const ownerProduct =
      entity_type === 'product'
        ? targetEntity
        : targetEntity.product_id
          ? corpus.productById.get(targetEntity.product_id)
          : null;
    if (ownerProduct && ownerProduct.product_status && ownerProduct.product_status !== 'Active') {
      errors.push(
        `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Product '${ownerProduct.product_id}' has lifecycle status '${ownerProduct.product_status}' and cannot be cleared for active public catalogue release.`
      );
      continue;
    }

    // Handle synthetic fields
    if (mapping.isSynthetic) {
      if (field_name === 'vendor_slug') {
        const linkedVendorId = targetEntity.vendor_id;
        const linkedVendor = corpus.vendorById.get(linkedVendorId);
        if (!linkedVendor) {
          errors.push(
            `Clearance #${i + 1} (${entity_type}:${entity_id}.vendor_slug): Product references unknown vendor '${linkedVendorId}'.`
          );
          continue;
        }
        if (!clearedVendors.has(linkedVendorId)) {
          errors.push(
            `Clearance #${i + 1} (${entity_type}:${entity_id}.vendor_slug): Linked vendor '${linkedVendorId}' is not independently cleared for publication in this manifest.`
          );
          continue;
        }
      }

      if (!authorization_reference || authorization_reference.trim() === '') {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Synthetic field requires an explicit authorization_reference governance decision.`
        );
      }
      continue;
    }

    // Integration verification_status requires explicit affirmative metadata authorization
    if (entity_type === 'integration' && field_name === 'verification_status') {
      if (clearance.verification_metadata_authorized !== true) {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Integration verification_status requires explicit verification_metadata_authorized === true.`
        );
        continue;
      }
    }

    // Handle non-synthetic evidence-backed fields
    if (!Array.isArray(evidence_references) || evidence_references.length === 0) {
      errors.push(
        `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Missing evidence references for evidence-backed field.`
      );
      continue;
    }

    for (const evId of evidence_references) {
      const evidence = corpus.evidenceById.get(evId);
      if (!evidence) {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence ID '${evId}' not found in research fact evidence.`
        );
        continue;
      }

      // Evidence claim value must be non-empty and meaningful
      if (
        evidence.claim_value === undefined ||
        evidence.claim_value === null ||
        (typeof evidence.claim_value === 'string' && evidence.claim_value.trim() === '')
      ) {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' has empty or missing claim value.`
        );
        continue;
      }

      // Check evidence belongs to same target entity
      if (evidence.entity_id !== targetEntityId) {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' belongs to entity '${evidence.entity_id}', not target entity '${targetEntityId}'.`
        );
        continue;
      }

      // Check evidence entity type matches governance entity type
      if (evidence.entity_type.toLowerCase() !== mapping.evidenceEntityType.toLowerCase()) {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' has entity_type '${evidence.entity_type}', expected '${mapping.evidenceEntityType}'.`
        );
        continue;
      }

      // Check evidence field maps to authorized field
      const mappedResearchFields = mapping.researchFields;
      if (!mappedResearchFields.includes(evidence.field_name)) {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' supports research field '${evidence.field_name}', which does not map to public field '${field_name}'.`
        );
        continue;
      }

      // Deterministic claim-to-value validation (fail closed)
      if (mapping.derivationRule) {
        const targetVal = targetEntity[field_name];
        if (targetVal === undefined) {
          errors.push(
            `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Target entity '${entity_id}' is missing required value for derived field '${field_name}'.`
          );
          continue;
        }
        if (targetVal === null && !mapping.allowNull) {
          errors.push(
            `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Target entity '${entity_id}' has null value for non-nullable field '${field_name}'.`
          );
          continue;
        }
        const derivedVal = mapping.derivationRule(evidence.claim_value);
        if (derivedVal !== targetVal) {
          errors.push(
            `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' claim value ('${evidence.claim_value}') evaluates to '${derivedVal}' under derivation rule, which contradicts target entity value '${targetVal}'.`
          );
          continue;
        }
      } else {
        const rawEntityValue = targetEntity[evidence.field_name] !== undefined
          ? targetEntity[evidence.field_name]
          : targetEntity[mapping.researchFields[0]] !== undefined
            ? targetEntity[mapping.researchFields[0]]
            : targetEntity[field_name];

        if (rawEntityValue === undefined) {
          errors.push(
            `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Target entity '${entity_id}' is missing required value for field '${field_name}'.`
          );
          continue;
        }

        if (rawEntityValue === null) {
          if (!mapping.allowNull) {
            errors.push(
              `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Target entity '${entity_id}' has null value for non-nullable field '${field_name}'.`
            );
            continue;
          }
          const nullCheck = validateFieldSpecificNullClaim(field_name, evidence.claim_value);
          if (!nullCheck.valid) {
            errors.push(
              `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' claim value ('${evidence.claim_value}') does not confirm null/unspecified state for field '${field_name}' (${nullCheck.reason}).`
            );
            continue;
          }
        } else if (Array.isArray(rawEntityValue)) {
          const targetElements = normalizeArrayElements(rawEntityValue);
          const claimElements = normalizeArrayElements(evidence.claim_value);
          if (!claimElements || targetElements.length !== claimElements.length) {
            errors.push(
              `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' claim value does not match target array elements.`
            );
            continue;
          }
          targetElements.sort();
          claimElements.sort();
          let arrayMismatch = false;
          for (let k = 0; k < targetElements.length; k++) {
            if (targetElements[k] !== claimElements[k]) {
              arrayMismatch = true;
              break;
            }
          }
          if (arrayMismatch) {
            errors.push(
              `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' claim value does not match target array elements.`
            );
            continue;
          }
        } else if (typeof rawEntityValue === 'number') {
          if (!matchesNumericValue(evidence.claim_value, rawEntityValue)) {
            errors.push(
              `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' claim value ('${evidence.claim_value}') does not support target numeric value '${rawEntityValue}'.`
            );
            continue;
          }
        } else if (typeof rawEntityValue === 'string') {
          const normEntity = rawEntityValue.trim().replace(/\/+$/, '').toLowerCase();
          const normClaim = String(evidence.claim_value).trim().replace(/\/+$/, '').toLowerCase();
          if (normEntity !== normClaim) {
            errors.push(
              `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' claim value ('${evidence.claim_value}') does not match target entity value '${rawEntityValue}'.`
            );
            continue;
          }
        } else if (typeof rawEntityValue === 'boolean') {
          const boolClaim = typeof evidence.claim_value === 'boolean'
            ? evidence.claim_value
            : String(evidence.claim_value).toLowerCase() === 'true';
          if (boolClaim !== rawEntityValue) {
            errors.push(
              `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' claim value ('${evidence.claim_value}') does not match target boolean value '${rawEntityValue}'.`
            );
            continue;
          }
        }
      }

      // Check source resolution
      const source = corpus.sourceById.get(evidence.source_id);
      if (!source) {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Evidence '${evId}' references unresolved source_id '${evidence.source_id}'.`
        );
        continue;
      }

      // Validate exact source URL hostname matches source.hostname
      let parsedHostname = null;
      try {
        parsedHostname = new URL(source.exact_source_url).hostname.toLowerCase();
      } catch {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Invalid exact_source_url '${source.exact_source_url}' for source '${source.source_id}'.`
        );
        continue;
      }

      if (source.hostname.toLowerCase() !== parsedHostname) {
        errors.push(
          `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Source '${source.source_id}' hostname mismatch: recorded '${source.hostname}' !== parsed URL hostname '${parsedHostname}'.`
        );
        continue;
      }

      // Validate source permissions according to requested publication basis
      const effectiveBasis = clearance.publication_basis || 'affirmative_republication_consent';
      const permission = checkSourcePermissionForBasis(sourceRegister, source.hostname, effectiveBasis);
      if (!permission.basisAllowed) {
        if (effectiveBasis === 'independent_factual_reporting') {
          errors.push(
            `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Source '${source.hostname}' is not permitted for independent factual reporting (${permission.basisReason}).`
          );
        } else {
          errors.push(
            `Clearance #${i + 1} (${entity_type}:${entity_id}.${field_name}): Source '${source.hostname}' does not have Dimension 6 Commercial Republication 'Allowed' (${permission.reason}).`
          );
        }
        continue;
      }
    }
  }

  // 4. Lean Product-Level Publications Validation (MVP Independent Factual Publishing)
  const seenProductPublications = new Set();
  for (let i = 0; i < productPublications.length; i++) {
    const pub = productPublications[i];
    const label = `ProductPublication #${i + 1} (${pub.product_id})`;

    if (seenProductPublications.has(pub.product_id)) {
      errors.push(`${label}: Duplicate product publication entry.`);
      continue;
    }
    seenProductPublications.add(pub.product_id);

    if (pub.publication_decision !== 'approved_for_publication') {
      errors.push(
        `${label}: Non-approved publication decision '${pub.publication_decision}'. Only 'approved_for_publication' is permitted.`
      );
      continue;
    }

    const product = corpus.productById.get(pub.product_id) || corpus.productBySlug.get(pub.product_id);
    if (!product) {
      errors.push(`${label}: Product '${pub.product_id}' not found in research corpus.`);
      continue;
    }

    if (product.product_status && product.product_status !== 'Active') {
      errors.push(
        `${label}: Product '${product.product_id}' has lifecycle status '${product.product_status}' and cannot be published in the active public catalogue.`
      );
      continue;
    }

    const vendor = corpus.vendorById.get(product.vendor_id);
    if (!vendor || !vendor.vendor_name || !vendor.vendor_name.trim()) {
      errors.push(`${label}: Missing vendor record or vendor_name for '${product.vendor_id}'.`);
      continue;
    }

    // Minimum viable profile checks (optional sections never block publication)
    if (!product.product_name || !product.product_name.trim()) {
      errors.push(`${label}: Missing required product_name.`);
    }
    if (!product.primary_category || !product.primary_category.trim()) {
      errors.push(`${label}: Missing required primary_category.`);
    }
    if (!product.product_description || !product.product_description.trim()) {
      errors.push(`${label}: Missing required original product_description.`);
    }
    if (!Array.isArray(product.primary_use_cases) || product.primary_use_cases.length === 0) {
      errors.push(`${label}: Missing required primary_use_cases.`);
    }
    if (!product.product_url) {
      errors.push(`${label}: Missing required official product_url.`);
    } else {
      try {
        const parsedProductUrl = new URL(product.product_url);
        if (parsedProductUrl.protocol !== 'http:' && parsedProductUrl.protocol !== 'https:') {
          errors.push(`${label}: Invalid product_url protocol '${parsedProductUrl.protocol}'.`);
        }
      } catch {
        errors.push(`${label}: Invalid product_url '${product.product_url}'.`);
      }
    }

    // Require traceable, permitted sources for core product/vendor claims
    const coreEvidence = corpus.factEvidence.filter(
      (ev) => ev.entity_id === product.product_id || ev.entity_id === vendor.vendor_id
    );
    if (coreEvidence.length === 0) {
      errors.push(`${label}: No traceable fact_evidence sources found for product or vendor.`);
      continue;
    }

    for (const ev of coreEvidence) {
      const source = corpus.sourceById.get(ev.source_id);
      if (!source) {
        errors.push(`${label}: Evidence '${ev.evidence_id}' references unresolved source_id '${ev.source_id}'.`);
        continue;
      }
      let parsedHostname = null;
      try {
        parsedHostname = new URL(source.exact_source_url).hostname.toLowerCase();
      } catch {
        errors.push(`${label}: Invalid exact_source_url '${source.exact_source_url}' for source '${source.source_id}'.`);
        continue;
      }
      if (source.hostname.toLowerCase() !== parsedHostname) {
        errors.push(
          `${label}: Source '${source.source_id}' hostname mismatch: recorded '${source.hostname}' !== parsed '${parsedHostname}'.`
        );
        continue;
      }
      const permission = checkSourcePermissionForBasis(
        sourceRegister,
        source.hostname,
        pub.publication_basis
      );
      if (!permission.basisAllowed) {
        errors.push(
          `${label}: Source '${source.hostname}' is not permitted under '${pub.publication_basis}' (${permission.basisReason}).`
        );
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    manifest: errors.length === 0 ? manifest : null,
  };
}
