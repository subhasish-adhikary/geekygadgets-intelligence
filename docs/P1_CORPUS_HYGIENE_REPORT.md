# P1 Corpus Hygiene & Provenance Sprint Report

**Document:** `docs/P1_CORPUS_HYGIENE_REPORT.md`  
**Sprint Branch:** `chore/p1-corpus-hygiene-provenance`  
**Verified Base Commit (`main`):** `5ba33386398159babaac79fb37d04ecf1e43ac6e` (Merged PR #79: WP-4 Phase 1 Post-Release Data Validation & Iteration)  
**Sprint Date:** 14 December 2026  
**Status:** Complete (Internal Research Corpus Hygiene — Public Catalogue Clearances Remain Empty)  
**Freshness Cutoff (`<= 21` days on `2026-12-14`):** `>= 2026-11-23`

---

## 1. Objective & Scope Summary

This sprint resolved accuracy, freshness, provenance, lifecycle, billing, and integration-metadata defects identified across the 20-product internal research corpus (`data/research/batch-{1,2,3,5}/`) during WP-1 and WP-4, ahead of any future publication-clearance review.

Strictly preserved governance invariants:
- `src/config/catalogue_governance.json` retains `clearances: []`.
- All five public catalogue datasets in `src/data/catalogue/` remain empty JSON arrays (`[]`).
- All `data/research/**` assets remain strictly isolated from client bundles and public routes.
- No Source Register Dimension 6 commercial republication permissions or Dimension 5 hostname rules were altered.
- Zero UI components, public routes, custom-domain/DNS settings, WordPress assets, or `noindex` directives were modified.

---

## 2. Workstreams A–F Findings & Changes

### Workstream A: June.so Lifecycle Correction (`prod_june` / `ven_june`)
- **Finding:** Primary announcements and official documentation confirm that June announced its standalone product shutdown on **8 July 2025** and discontinued service on **8 August 2025** following acquisition/team transition to Amplitude (`www.june.so`, `help.june.so`).
- **Changes:**
  - Updated `prod_june` in Batch 5 (`scripts/generate_batch_5_research.js`, `data/research/batch-5/products.json`) to `product_status: "Discontinued"` and `trial_status: "No Trial"`, and `ven_june` (`vendors.json`) to `vendor_status: "Acquired"`.
  - Retained historical pricing (`Free`, `All-in-One`, `Enterprise`), integration, and fact evidence records untouched for archival audit provenance, while adding `evd_batch5_june_prod_status` and `evd_batch5_june_vendor_status` (`verified_at: "2026-12-14"`).
  - Updated runtime schema & gates (`docs/RESEARCH_DATA_DICTIONARY.md` v1.5.5, `src/lib/normalization/research_normalizer.mjs`, `src/lib/sanitizer/build_catalogue.mjs`, `src/lib/governance/manifest.mjs`) so non-`Active` products (and child entities) are excluded from active public catalogue builds and rejected by governance clearance validation, without automatically substituting Amplitude.

### Workstream B: Clay Pricing Evidence Rebuild (`prod_clay`)
- **Finding:** Batch 1 previously contained legacy `Starter` / `Explorer` / `Pro` entries with `pricing_status: "Requires verification"` (`listed_price: null`) and a single `Credit Pack` model. Clay's public pricing (`clay.com/pricing`, `docs.clay.com`) uses a dual-meter consumption model (**Actions** [monthly reset, zero rollover] + **Data Credits** [rollover capped at 2x monthly limit on paid tiers], unlimited users).
- **Changes:**
  - Replaced legacy `Requires verification` plans in Batch 1 (`scripts/generate_batch_1_research.js`) with verified tiers: `Free` (`$0/mo`), `Launch (Monthly)` (`$185/mo`) / `Launch (Annual)` (`$167/mo`, `$2,000/yr`), `Growth (Monthly)` (`$495/mo`) / `Growth (Annual)` (`$446/mo`, `$5,350/yr`), and `Enterprise` (`Custom / quote-based`, `listed_price: null`).
  - Eliminated all `Requires verification` rows in Batch 1 (`6 -> 0`), added canonical `docs.clay.com` (`src_batch1_clay_docs`), and rebuilt matching `Pricing` evidence claims (`verified_at: "2026-12-14"`).

### Workstream C: India Pricing, Billing, GST & TDS Reconciliation
- **Zoho CRM (`prod_zoho_crm`, Batch 2):** Added 9 verified India INR pricing plans from `https://www.zoho.com/in/crm/zohocrm-pricing.html` (`Free INR ₹0`, `Standard ₹1,300/₹800`, `Professional ₹2,100/₹1,400`, `Enterprise ₹3,000/₹2,400`, `Ultimate ₹3,200/₹2,600` per user/mo excluding 18% GST added at checkout), plus matching INR/GST evidence claims (`verified_at: "2026-12-14"`). Preserved global USD editions separately.
- **Freshsales (`prod_freshsales`, Batch 1):** Reconciled India checkout documentation confirming domestic `Freshworks Technologies India Pvt. Ltd.` contracting, GSTIN invoices, `INR` billing exclusion for **American Express and Discover cards**, and coexistence of a time-limited free trial (14–21 days) alongside the 3-user Free tier (`verified_at: "2026-12-14"`).
- **Pabbly Connect (`prod_pabbly_connect`, Batch 1):** Added `prc_pabbly_standard_inr_monthly` (`₹1,799/mo` excl. GST), documented USD-base pricing engine with dynamic INR localization, checkout GST handling, and Section 194J Form 16A TDS refund support on `www.pabbly.com` / `docs.pabbly.com` (`verified_at: "2026-12-14"`).
- **HubSpot CRM (`prod_hubspot_crm`, Batch 3):** Updated `GST_invoice_status` from `unknown` to `confirmed` backed by `https://legal.hubspot.com/jst-india` (`HubSpot India Private Limited`, CIN `U62099KA2024FTC187995`, PAN `AAHCH3278H`, OIDAR GST registration, B2B GSTIN reverse charge, IRN e-invoicing, Section 194J Form 16A TDS), and documented mandatory one-time onboarding fees on Pro/Enterprise plans. Kept `INR_billing_status: "unknown"` because localized INR tiers and RBI `>₹15,000` e-mandate nuances appear on unregistered `hubspot.in` (excluded from `evidence_sources.json` to preserve Section 6 hostname compliance).

### Workstream D: Pabbly Connect API vs. Outbound HTTP Module & Webhooks
- **Finding:** Pabbly Connect intentionally exposes no general workflow-control REST API (`API_status: "No API / Undocumented"`, `api_available: false`), which previously caused confusion with workflow HTTP step modules and companion services.
- **Clarification & Changes:**
  - Retained `API_status: "No API / Undocumented"` on `prod_pabbly_connect` while clarifying its architecture: incoming/outgoing webhooks trigger flows, `"API by Pabbly"` executes outbound `GET/POST/PUT/PATCH/DELETE` HTTP calls from workflow steps, and webhook management APIs reside separately on companion `Pabbly Hook` (`hook.pabbly.com/api/v1`, HTTP Basic Auth; hostname noted in provenance prose and omitted from `evidence_sources.json` as unregistered in Section 6).
  - Added verified integration `int_pabbly_api_module` citing `https://docs.pabbly.com/docs/apps/api-by-pabbly/` and resolved all 5 Pabbly Connect integrations cleanly.

### Workstream E: Tier 1 Freshness & Cross-Corpus Provenance Backfill
- **Freshness Refresh (`2026-12-14`):** Selectively re-verified and updated timestamps (`verified_at` / `accessed_on` / `verification_date`) ONLY for records genuinely verified on `2026-12-14`:
  - Priority Tier 1 targets: **Plausible Analytics**, **n8n**, **Zapier**, **PostHog**, **HubSpot CRM**, **Pipedrive**, **Zoho CRM**, **Smartlead.ai** (including updated Smartlead Pro `90,000 emails/mo`, `Unlimited Smart` `$174/$144` [`150k emails`], and `Unlimited Prime` `$379/$315` [`500k emails`]).
  - Additional Sprint targets verified in Workstreams A–D: **Freshsales**, **Clay**, **Pabbly Connect**, **Mixpanel** (`Free` + `Growth $0` + Data Pipelines clarity), and **June.so** lifecycle claims.
  - Strictly avoided bulk-bumping unverified November records (`ZoomInfo` stays `2026-11-15`; `Amplitude` `2026-11-15`/`16`; `Apollo.io`, `Customer.io`, `Make`, and `Instantly` retain original Nov 2026 verification dates).
- **Zapier Canonical Host Migration (`D-017`):** Migrated `evd_batch5_zapier_prod_api` in Batch 5 from redirect host `platform.zapier.com` to canonical `docs.zapier.com` (`src_batch5_zapier_docs`).
- **Orthogonal Provenance Backfill (Batches 1 & 2):** Added explicit non-null `reviewer_status` and `evidence_type` to 100% of Batch 1 (`150` claims) and Batch 2 (`136` claims, reconciled 1-to-1 with `docs/BATCH_2_EVIDENCE_AUDIT_MANIFEST.md`). Now 100% (`500 / 500`) of batch `fact_evidence` records across Batches 1, 2, 3, and 5 include both fields.

### Workstream F: Integration Documentation URLs, Trigger Models & Stats API Gating
- **Batch 1 Integrations (`20 / 20`):** Populated canonical `API_documentation_url` and concrete non-`Unknown` `trigger_model` values across every Batch 1 integration.
- **Batch 2 & 3 Zapier Connectors:** Upgraded `int_zohocrm_zapier`, `int_smartlead_zapier`, `int_batch3_hubspot_zapier`, and `int_batch3_pipedrive_zapier` with verified `https://zapier.com/apps/*/integrations` directory URLs (`zapier.com` Row 66 in Section 6). Preserved unverified or Cloudflare-blocked connectors (`int_apollo_zapier`, `int_customerio_zapier`, `int_smartlead_make`) honestly as `Vendor-claimed` with `API_documentation_url: null`.
- **Batch 5 `n8n` & `Workato` Trigger Models (`5 -> 0 Unknown`):** Resolved `n8n` Postgres (`n8n-nodes-base.postgrestrigger`) and Slack (`n8n-nodes-base.slacktrigger`) to `Mixed` (adding official `docs.n8n.io` sources), and Workato NetSuite (`Polling`), Salesforce (`Mixed`), and Snowflake (`Polling`). Zero `Unknown` or `null` trigger models remain across all 79 integrations.
- **Plausible Analytics Stats API v2 Gating:** Annotated `Starter` (`$9`) and `Growth` (`$14`) as excluding raw Stats API v2 (`300 req/hr` AI/MCP calls only), whereas `Business` (`$19`) and `Enterprise` unlock Stats API v2 (`600 req/hr` shared pool).

---

## 3. Before vs. After Quantified Metrics

Measured across `data/research/batch-{1,2,3,5}/` comparing base commit `5ba33386398159babaac79fb37d04ecf1e43ac6e` against Sprint HEAD:

| Metric | Before (`5ba3338`) | After (Sprint HEAD) | Delta |
|---|---|---|---|
| **Active vs Discontinued Products** | `20` (no `product_status`; June `Unknown` trial) | `19 Active`, `1 Discontinued` (`June.so`, `No Trial`, `ven_june: Acquired`) | June lifecycle isolated |
| **Evidence Sources Accessed** | `133` | `141` | `+8` verified sources |
| **Evidence Sources `<= 21` Days (`>= 2026-11-23`)** | `0 / 133` (`0.0%`) | `60 / 141` (`42.6%`) | `+60` fresh sources |
| **Pricing Plans Total** | `123` | `133` | `+10` (net) |
| **Pricing Plans `Requires verification`** | `6` (`Clay`) | `0` | `-6` (`100%` resolved) |
| **Integrations Mapped** | `78` (`71` Verified, `7` Vendor-claimed) | `79` (`76` Verified, `3` Vendor-claimed) | `+5` Verified / `-4` VC |
| **Integrations with `null` `trigger_model`** | `19` (`Batch 1`) | `0` | `-19` (`100%` resolved) |
| **Integrations with `Unknown` `trigger_model`** | `5` (`Batch 5`) | `0` | `-5` (`100%` resolved) |
| **Integrations with `null` `API_documentation_url`** | `26` | `3` (`Apollo->Zapier`, `Customer.io->Zapier`, `Smartlead->Make`) | `-23` resolved |
| **Batch Fact Evidence Claims** | `485` | `500` | `+15` claims |
| **Batch Fact Claims `<= 21` Days (`>= 2026-11-23`)** | `0 / 485` (`0.0%`) | `179 / 500` (`35.8%`) | `+179` re-verified claims |
| **Batch Claims with `reviewer_status` & `evidence_type`** | `210 / 485` (`43.3%`, Batches 3 & 5 only) | `500 / 500` (`100.0%`, Batches 1, 2, 3 & 5) | `+290` backfilled |
| **Total Normalized Corpus (`32` files)** | `954` records | `988` records | `+34` records |

---

## 4. Remaining Known Gaps, WAF Blocks & External Gates

1. **Make (`apps.make.com` Cloudflare 403 WAF):** Automated/headless checks against `apps.make.com` returned HTTP 403 challenge responses; `int_smartlead_make` remains `Vendor-claimed` with `API_documentation_url: null` and Make records preserve `2026-11-14` timestamps.
2. **Unregistered Hostnames (`hubspot.in`, `hook.pabbly.com`):** Observed factual behaviors (`hubspot.in` INR pricing/onboarding tiers; `hook.pabbly.com/api/v1` Pabbly Hook API) are documented in prose/notes while omitted from `evidence_sources.json` because those subdomains are outside Section 6 rows `1..78` of `docs/SOURCE_REGISTER.md`.
3. **Unrefreshed Cross-Border & Conditional Profiles:** Non-priority profiles (`ZoomInfo`, `Apollo.io`, `Customer.io`, `Amplitude`, `Instantly`, `Make`) retain November 2026 verification timestamps and open INR/GST unknowns. Customer.io (`ULQ-03` / `PENDING`) and Zapier (`docs.zapier.com`) commercial republication clearances remain `Restricted`.
4. **Publication Governance Remains Fail-Closed:** `0 / 20` products hold publication clearance (`clearances: []`, `5` empty public catalogue JSON files `[]`). Releasing real vendor records still requires Source Register Dimension 6 / rights-clearance authorization beyond this sprint.

---

## 5. Files Modified / Added

- **Research Generators, Validators & Tests:**
  - `scripts/generate_batch_1_research.js`, `scripts/validate_batch_1_research.js`, `scripts/test_research_validation.js`
  - `scripts/generate_batch_2_research.js`, `scripts/validate_batch_2_research.js`, `scripts/test_batch_2_validation.js`
  - `scripts/generate_batch_3_research.js`, `scripts/validate_batch_3_research.js`
  - `scripts/generate_batch_5_research.js`
- **Regenerated Research JSON Datasets:**
  - `data/research/batch-1/*.json`, `data/research/batch-2/*.json`, `data/research/batch-3/*.json`, `data/research/batch-5/*.json`
- **Runtime Lifecycle, Normalizer & Sanitizer Pipeline:**
  - `src/lib/normalization/research_normalizer.mjs`
  - `src/lib/sanitizer/build_catalogue.mjs`
  - `src/lib/governance/manifest.mjs`
- **Vitest Suites:**
  - `src/lib/__tests__/normalization.test.ts`
  - `src/lib/__tests__/research-validation.test.ts`
  - `src/lib/__tests__/batch-2-validation.test.ts`
  - `src/lib/__tests__/p1-corpus-hygiene.test.ts`
- **Documentation & Manifests:**
  - `docs/RESEARCH_DATA_DICTIONARY.md` (v1.5.5)
  - `docs/BATCH_2_EVIDENCE_AUDIT_MANIFEST.md`, `docs/PHASE_1_2_3_BATCH_2_MANUAL_PRODUCT_PROFILES.md`
  - `docs/BATCH_3_EVIDENCE_AUDIT_MANIFEST.md`, `docs/PHASE_2_BATCH_3_MANUAL_PRODUCT_PROFILES.md`
  - `docs/BATCH_5_EVIDENCE_AUDIT_MANIFEST.md`, `docs/PHASE_2_BATCH_5_MANUAL_PRODUCT_PROFILES.md`
  - `docs/P1_CORPUS_HYGIENE_REPORT.md`, `docs/PROJECT_STATUS.md`, `docs/ROADMAP.md`

---

## 6. Recommended Next Steps

1. Review and merge this hygiene sprint PR into `main` so CI and the canonical corpus reflect all corrected lifecycle, pricing, INR/GST, API, and provenance states.
2. Address Customer.io (`ULQ-03`), `hubspot.in` / `hook.pabbly.com` optional Source Register additions, and Section 6 rights clearances before authoring any non-empty entries in `src/config/catalogue_governance.json`.
3. Refresh the remaining non-priority November 2026 profiles (`ZoomInfo`, `Apollo.io`, `Amplitude`, `Instantly`, `Make`) prior to any Batch-wide publication promotion.
