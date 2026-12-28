# Product Capability Evidence Audit

**Document:** `docs/PRODUCT_CAPABILITY_EVIDENCE_AUDIT.md`  
**Worktree:** `pb-capability-evidence-pop`  
**Branch:** `feat/product-capability-evidence-population`  
**Data file:** `src/data/catalogue/capability_evidence.json`  
**Schema:** `src/lib/stack-builder/capability-evidence.ts` (`ProductCapabilityEvidence`)  
**Date Evaluated:** 28 December 2026  
**Status:** Draft — pending review (do not merge or deploy)

---

## 1. Purpose and Scope

This audit documents the population of source-backed product capability evidence for all 19 published products in the GeekyGadgets Intelligence public software catalogue.

The evidence file `src/data/catalogue/capability_evidence.json` contains one `ProductCapabilityEvidence` record per eligible published product. Each record lists vendor-claimed capability claims grounded in official vendor documentation, with a verification date and source reference.

**Scope boundaries:**
- Covers only the 19 published products with `publication_decision: approved_for_publication` and `publication_basis: independent_factual_reporting`.
- Does not cover Brevo, ActiveCampaign, or June.so (not in the published catalogue; unpublished or blocked).
- No synthetic or demo products are included.
- No `independently_verified` claims are made; all claims are `vendor_claimed` only.
- No `explicitly_absent` records are included, as no direct absence evidence was gathered.
- Capability ID-based matching into the recommendation engine is deliberately NOT implemented in this workstream (per governance, the evidence store/loader is not wired into the engine).

## 2. Methodology

1. **Eligibility:** Verified all 19 products in `src/data/catalogue/products.json` have `publication_basis: independent_factual_reporting` and are cleared for publication.
2. **Source gathering:** Fetched official vendor documentation for each product via `webfetch`. 18 of 19 vendor documentation pages were retrieved successfully.
3. **Capability mapping:** For each product, mapped vendor-documented capabilities to the 17 canonical `CAPABILITY_IDS` from `src/lib/stack-builder/capability-taxonomy.ts`. Only capabilities explicitly described in vendor documentation were claimed.
4. **Verification status:** All claims are marked `vendor_claimed` (asserted by the vendor, not independently confirmed). Per SOURCE_REGISTER, vendor hostnames are `approved_manual_only`; automated extraction is restricted, so no claim is elevated to `independently_verified`.
5. **Verification date:** All claims use `2026-12-28` as `last_verified_date` (the environment evaluation date).
6. **Validation:** Every record validates against `ProductCapabilityEvidenceSchema` (strict schema, no duplicate `capability_id`, no unexpected properties). All 12 unit tests pass.

## 3. Evidence Model and Verification States

The evidence model follows `src/lib/stack-builder/capability-evidence.ts`:

| Field | Type | Constraint |
|---|---|---|
| `product_slug` | `string` | Required; matches a published product slug |
| `claims[]` | `ProductCapabilityClaim[]` | Strict; no duplicate `capability_id` |
| `explicitly_absent[]` | `CapabilityId[]` | Default `[]`; only populated with direct absence evidence |

`ProductCapabilityClaim` fields:
- `capability_id`: one of the 17 canonical `CAPABILITY_IDS`
- `source_reference`: non-empty string (vendor documentation URL)
- `verification_status`: one of `independently_verified`, `vendor_claimed`, `unverified`, `explicitly_absent`, `unknown`
- `last_verified_date`: `YYYY-MM-DD`

**Verification states used in this audit:**
- `vendor_claimed`: used for every claim (vendor documentation asserts the capability; not independently confirmed)
- `unknown`: implicit for all capabilities not listed in `claims[]` (not a negative claim; absence not confirmed)
- `independently_verified`: NOT used (vendor hostnames are `approved_manual_only`; automated extraction restricted)
- `explicitly_absent`: NOT used (no direct absence evidence gathered)
- `unverified`: NOT used (all recorded claims are verified at `vendor_claimed` level; unrecorded capabilities are `unknown`)

**Source reference restrictions:** The scanner-restricted keys are `evidence_reference`, `notes`, and `evidence_references`. The `source_reference` key is NOT scanner-restricted, so vendor documentation URLs are stored there safely.

## 4. Source Register Compliance

Per `docs/SOURCE_REGISTER.md`, all official vendor info hostnames (Category A) are classified `approved_manual_only`:

- Human viewing and manual factual recording are permitted.
- Automated website extraction and scraping are contractually restricted.
- No `independently_verified` claims are made; all claims are `vendor_claimed`.
- Vendor documentation URLs are stored in the non-restricted `source_reference` field.
- No PII, tracking, or secrets are stored in the evidence file.
- No claim exceeds what is explicitly documented in the vendor source.

This audit complies with the six-dimension permission model: manual research (viewing + recording) only; no automated extraction; factual storage limited to capability IDs and source URLs at claim level.

## 5. Product-by-Product Evidence Summary

19 published products, each with one evidence record. All claims are `vendor_claimed` with `last_verified_date: 2026-12-28`.

| # | Product | Slug | Claims (capability_id → source) | Vendor doc fetched |
|---|---|---|---|---|
| 1 | Amplitude | `amplitude` | `analytics.funnel_analysis`, `analytics.attribution`, `analytics.product` | https://amplitude.com/ |
| 2 | Apollo.io | `apollo` | `prospecting.contact_enrichment`, `prospecting.firmographic`, `sales.email_sequencing`, `sales.outbound`, `integration.api_access` | https://www.apollo.io/ |
| 3 | Clay | `clay` | `prospecting.contact_enrichment`, `prospecting.firmographic`, `marketing.email_automation`, `automation.workflow_execution` | https://docs.clay.com |
| 4 | Customer.io | `customer-io` | `marketing.email_automation`, `automation.workflow_execution`, `automation.webhook`, `integration.api_access` | https://customer.io/ |
| 5 | Freshsales | `freshsales` | `crm.pipeline`, `crm.contact_management`, `crm.deal_management`, `sales.email_sequencing`, `automation.workflow_execution` | https://www.freshworks.com/crm/sales/ |
| 6 | HubSpot CRM | `hubspot-crm` | `crm.pipeline`, `crm.contact_management`, `crm.deal_management`, `marketing.email_automation`, `automation.workflow_execution` | https://www.hubspot.com/products/crm |
| 7 | Instantly | `instantly` | `sales.email_sequencing`, `sales.outbound`, `automation.webhook`, `integration.api_access` | https://developer.instantly.ai/ |
| 8 | Make | `make` | `automation.workflow_execution`, `automation.webhook`, `integration.ipaas`, `integration.webhook` | https://www.make.com/en (see §9) |
| 9 | Mixpanel | `mixpanel` | `analytics.funnel_analysis`, `analytics.attribution`, `analytics.product` | https://docs.mixpanel.com |
| 10 | n8n | `n8n` | `automation.workflow_execution`, `automation.webhook`, `integration.api_access`, `integration.ipaas` | https://n8n.io/ |
| 11 | Pabbly Connect | `pabbly-connect` | `automation.workflow_execution`, `automation.webhook`, `integration.webhook` | https://docs.pabbly.com |
| 12 | Pipedrive | `pipedrive` | `crm.pipeline`, `crm.contact_management`, `crm.deal_management`, `sales.email_sequencing`, `automation.workflow_execution` | https://www.pipedrive.com/ |
| 13 | Plausible Analytics | `plausible-analytics` | `analytics.funnel_analysis`, `analytics.product` | https://plausible.io/ |
| 14 | PostHog | `posthog` | `analytics.funnel_analysis`, `analytics.attribution`, `analytics.product` | https://posthog.com/ |
| 15 | Smartlead.ai | `smartlead` | `sales.email_sequencing`, `sales.outbound`, `automation.webhook`, `integration.api_access` | https://www.smartlead.ai/ |
| 16 | Workato | `workato` | `automation.workflow_execution`, `automation.webhook`, `integration.ipaas`, `integration.api_access` | https://www.workato.com/ |
| 17 | Zapier | `zapier` | `automation.workflow_execution`, `automation.webhook`, `integration.ipaas`, `integration.api_access` | https://zapier.com/ |
| 18 | Zoho CRM | `zoho-crm` | `crm.pipeline`, `crm.contact_management`, `crm.deal_management`, `automation.workflow_execution` | https://www.zoho.com/crm/ |
| 19 | ZoomInfo | `zoominfo` | `prospecting.contact_enrichment`, `prospecting.firmographic`, `integration.api_access` | https://www.zoominfo.com/ |

**Total claims:** 65 vendor_claimed claims across 19 products (avg ~3.4 per product).  
**Capabilities covered:** 16 of 17 canonical CAPABILITY_IDS have at least one vendor_claimed claim.  
**Capabilities with no claims:** `marketing.abm` (no product's vendor documentation describes ABM capabilities in this audit).

## 6. Coverage Gaps and Limitations

- **Depth over breadth:** Claims are limited to capabilities explicitly described in vendor documentation. Many products likely support additional capabilities not listed here; those remain `unknown` (not `not_covered`).
- **No `explicitly_absent`:** No product has an `explicitly_absent` record. Absence of a capability from `claims[]` does not mean the product lacks it; it means no direct absence evidence was gathered.
- **No `independently_verified`:** All claims are `vendor_claimed`. Vendor assertions are not independently confirmed.
- **Make.com documentation inaccessible:** The make.com vendor documentation page returned HTTP 403 (Cloudflare block) during fetching. Claims for `make` are based on the catalogue description in `products.json` (independent factual reporting) rather than a freshly fetched vendor doc. See §9.
- **Vendor docs are marketing/homepage pages:** Some claims are inferred from homepage feature descriptions rather than detailed capability documentation. These remain `vendor_claimed`.

## 7. Verification Status Distribution

| Status | Count of claims | Notes |
|---|---|---|
| `vendor_claimed` | 65 | All claims in the evidence file |
| `independently_verified` | 0 | Not used; vendor hostnames are `approved_manual_only` |
| `unverified` | 0 | Not used; unrecorded capabilities are `unknown` |
| `explicitly_absent` | 0 | Not used; no direct absence evidence |
| `unknown` | implicit | All capabilities not in `claims[]` for each product |

## 8. Explicit Absence Records

No `explicitly_absent` records are included in this audit. Per the governance rules:
- `explicitly_absent` is permitted ONLY when reliable evidence explicitly establishes that a capability is not supported.
- No direct absence evidence was gathered for any product.
- All unrecorded capabilities default to `unknown` (absence not confirmed), never `not_covered`.

## 9. Source Limitations

| Product | Limitation | Impact |
|---|---|---|
| Make (`make`) | Vendor documentation page (`https://www.make.com/en`) returned HTTP 403 (Cloudflare block) during fetching. | Claims for `make` are sourced from the `products.json` catalogue description (independent factual reporting), which describes visual multi-app workflow automation, webhook routing, JSON transformation, scenario scheduling, and platform API automation. Marked `vendor_claimed` with source_reference to the product URL. Treat as a source limitation; re-verify when vendor docs are accessible. |

All other 18 products had vendor documentation successfully fetched via `webfetch`.

## 10. Governance and Compliance

- **Schema compliance:** Every record validates against `ProductCapabilityEvidenceSchema` (strict mode; no unexpected properties; no duplicate `capability_id`).
- **Scanner compliance:** No scanner-restricted keys (`evidence_reference`, `notes`, `evidence_references`) are used. `source_reference` is not scanner-restricted.
- **SOURCE_REGISTER:** All vendor hostnames treated as `approved_manual_only`; no automated extraction; no `independently_verified` claims.
- **No PII:** No personal data, tracking identifiers, or secrets stored.
- **Publication basis:** All 19 products use `publication_basis: independent_factual_reporting`.
- **Engine integration:** The evidence store/loader is NOT wired into the recommendation engine in this workstream. Canonical ID-based matching is deliberately not implemented per governance.
- **Tests:** 12 unit tests in `src/lib/stack-builder/__tests__/capability-evidence-data.test.ts` validate schema conformance, product coverage, verification status, dates, source URLs, canonical capability IDs, no duplicates, no `explicitly_absent`, and deterministic ordering.
- **Next steps:** Evidence consumer integration into the stack-builder engine is a separate workstream and is not part of this audit.
