# Phase 5B WP1: Public Beta Product Shortlist and Verification Feasibility

- **Assessment Date:** 29 November 2026
- **Public Beta Target:** 28 December 2026 (RC Freeze Target: 24 December 2026)
- **Verified Repository Baseline:** `origin/main` at `c17a17523c7b33e662a3399959088c3949464212` (`Merge pull request #39 from subhasish-adhikary/docs/phase-5a-data-publication-readiness-audit`)
- **Workstream Branch & Worktree:** `research/phase-5b-beta-product-shortlist` in `geekygadgets-intelligence-phase-5b-wp1`
- **Authorization Boundary:** **Assessment and planning only.** Introduces zero edits to `data/research/`, `src/data/catalogue/`, `src/config/catalogue_governance.json`, `docs/SOURCE_REGISTER.md`, or application runtime code. `clearances` remain `[]` and public catalogue datasets remain empty (`0` published records).

---

## 1. Executive Recommendation

Across the **20 internally profiled universe products** evaluated in Batches 1, 2, 3, and 5, this assessment recommends an **8-product Public Beta shortlist** spanning **5 of 6 canonical GTM categories** (`CRM and Revenue Operations`, `Sales Engagement and Outbound`, `Marketing Automation and ABM`, `Workflow Automation`, and `Analytics and Attribution`), while **intentionally leaving `Prospecting and Enrichment` unshortlisted (`0` products)** rather than forcing candidates with opaque quote-only tiers (`ZoomInfo`), unverified credit tables (`Clay`), or restrictive contact-directory Terms (`Apollo.io`) into the beta launch:

- **Recommended Core Technical Shortlist (`8` of `20` Profiled Products):**
  1. **Zoho CRM** (`CRM and Revenue Operations`, Batch 2) — **`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`**
  2. **HubSpot CRM** (`CRM and Revenue Operations`, Batch 3) — **`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`**
  3. **Smartlead.ai** (`Sales Engagement and Outbound`, Batch 2) — **`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`**
  4. **Customer.io** (`Marketing Automation and ABM`, Batch 2) — **`FEASIBLE_ONLY_IF_PERMISSION_GRANTED`** *(conservative verdict; broad site-asset reproduction Terms covenant without synthesis caveat)*
  5. **n8n** (`Workflow Automation`, Batch 5) — **`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`**
  6. **Zapier** (`Workflow Automation`, Batch 5) — **`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`**
  7. **PostHog** (`Analytics and Attribution`, Batch 5) — **`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`**
  8. **Plausible Analytics** (`Analytics and Attribution`, Batch 5) — **`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`**
- **Unconditional `FEASIBLE_WITHIN_BETA` Count Today:** **`0 / 20` products.** Every cited product-batch hostname (`43` batch hostnames cited by `fact_evidence`; `15` cited by the shortlist plus unlinked `docs.zapier.com` = `16` shortlist hostnames) carries **`Dimension 6 (Commercial Republication): Restricted`** in [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md), and `validateGovernanceManifest()` in `src/lib/governance/manifest.mjs` hard-fails unless `Dimension 6 === 'Allowed'`.
- **Focused Verification Feasibility:** Scoping Phase 5B WP2 verification and schema remediation to the **8 shortlisted products** cuts required scope from **485 product claims / 2,414 governance field slots** down to **180 product claims / 912 governance field slots** (`-62.2%`), eliminates all **Batch 1** un-audited claims (`150`), and leaves only **`74` claims** missing JSON provenance metadata (all `74` already audited in Markdown in [`docs/BATCH_2_EVIDENCE_AUDIT_MANIFEST.md`](./BATCH_2_EVIDENCE_AUDIT_MANIFEST.md)).
- **Recommendation Gate:** **Do NOT start December mass-verification or validator/JSON backfill (`Phase 5B WP2`) until qualified legal review determines whether a clean-room objective factual metadata route is permissible** (and/or vendor permission outreach is authorized by project owners). Once a rights path is confirmed for a subset of at least 6–8 shortlisted items, focused technical remediation is realistic before the 24 December RC freeze.

---

## 2. Shortlist Methodology, Scoring Criteria, and Phase 5A Audit Clarification

### 2.1 Explicit Evaluation Criteria (`20` Profiled Products)

Each of the 20 internally profiled universe products was evaluated directly against the live research corpus (`data/research/`), [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md), `src/lib/governance/manifest.mjs`, `src/lib/normalization/research_normalizer.mjs`, `src/lib/sanitizer/build_catalogue.mjs`, and the `/software` + `/software/[slug]` UI contracts across **8 explicit criteria**:

1. **India-First B2B SaaS GTM Relevance:** Utility to 10–200 employee Indian SaaS companies, agencies, and startups (self-serve viability vs enterprise lock-in).
2. **Evidence Strength & Recency:** Preference for Batches 5 (`15–16 Nov 2026`), 3 (`15 Nov`), and Markdown-audited Batch 2 (`14 Nov`) over completely unaudited Batch 1 (`12 Nov`).
3. **Product & Vendor Identity Completeness:** Presence of canonical URLs, descriptions, use cases, API status, and unambiguous corporate jurisdiction (`name`, `slug`, `category`, `description` mandatory under `build_catalogue.mjs`).
4. **Pricing Transparency & Currency Integrity:** Preference for public self-serve numeric pricing tiers over quote-only (`ZoomInfo`, `Workato`, `June.so`) or `Requires verification` (`Clay`), plus explicit currency consistency (`USD`/`EUR` vs India INR billing disclosures).
5. **Integration Evidence Quality:** Presence of `Verified` native/API integrations with documented `trigger_model` and `API_documentation_url` (Batches 2, 3, 5 have documented URLs and trigger models; Batch 1 has `null` trigger models and `0` API doc URLs).
6. **India Operational Suitability Clarity:** Verified INR billing, GST invoicing, domestic legal entity presence (`Zoho CRM`, `HubSpot CRM`, `Freshsales`, `Pabbly Connect`), or transparently documented cross-border Terms/residency disclosures.
7. **Source Governance & Commercial Rights Risk:** Preference for hostnames without active anti-bot WAF blocks (`Make` HTTP 403), directory/database anti-harvesting clauses (`Apollo.io`), or explicit competitive-benchmarking subscriber prohibitions (`Freshsales`, `Instantly`, `Mixpanel`).
8. **Pre-Beta Remediation Effort:** Total claims needing provenance backfill, `manifest.mjs` alignment, UI starting-price normalization compatibility (`formatStartingPrice`), and December re-verification.

### 2.2 Phase 5A Audit Methodology Clarification (Mandatory Ambiguity Resolution)

A programmatic review of [`docs/PHASE_5A_DATA_PUBLICATION_READINESS_AUDIT.md`](./PHASE_5A_DATA_PUBLICATION_READINESS_AUDIT.md) identified **two structural ambiguities** in the prior readiness framing that must be clarified cleanly (without modifying or rewriting the historical Phase 5A findings):

#### Ambiguity 1: Non-Exclusive Assignment of "Mutually Exclusive" Six States (`S1`–`S6`)
- **Finding in Phase 5A:** Section 4.1 defines states `S1` through `S6` as *"six mutually exclusive states"*, yet Section 5.1 assigns compound labels (e.g. `S4/S3/S2`, `S5/S4/S2`, `S5/S3/S2`) to profiled products. Compound labels occur because co-existing blockers apply to the same record (e.g. a Batch 2 field can simultaneously lack JSON `reviewer_status` [`S4`], fail strict string comparison [`S3`], and cite a `Dim 6: Restricted` hostname [`S2`]).
- **Proposed Precedence Rule (for Phase 5B+ Tracking):** Evaluate readiness at the **individual governance field-slot level** `(entity_type, entity_id, field_name)` defined by `FIELD_MAPPING` in `manifest.mjs`, assigning **exactly one state** via a deterministic **worst-blocker-first precedence order**:
  $$\text{Precedence: } S6 \succ S5 \succ S4 \succ S3 \succ S2 \succ S1$$
  1. **`S6` (Held / Prohibited / Non-Catalogue):** Applies if entity is under an Admin/Conditional/Legal hold, cites a `prohibited`/`permission_required` host for publication, or belongs to signal pilots.
  2. **`S5` (Unverified / Conflicting / Stale):** Applies if supporting `fact_evidence` uses `Unable to verify`, `Partially supported`, `Requires verification`, fails `validateFieldSpecificNullClaim()` (`null_claim_invalid`), or violates the freshness SLA (`> 21` days at RC freeze).
  3. **`S4` (Missing JSON Review Provenance):** Applies if `fact_evidence` lacks JSON `reviewer_status` or `evidence_type`, or if `evidence_sources` lacks `source_verification_status`.
  4. **`S3` (Schema / Normalization Blocked):** Applies if provenance is verified and `High` confidence, yet `validateGovernanceManifest()` rejects the field under a hypothetical `Dim 6 = Allowed` context (`no_direct_fact_evidence`, `string_mismatch`, `array_elem_mismatch`, `derivation_mismatch`).
  5. **`S2` (Rights-Blocked / Technically Ready):** Applies if **every** factual, provenance, freshness, and `manifest.mjs` check passes, and **only** `Dimension 6 != Allowed` blocks clearance.
  6. **`S1` (Ready for Clearance):** Passes all technical, freshness, provenance, and `Dimension 6 = Allowed` checks; ready for explicit addition to `catalogue_governance.json`.
  - *(Note: Compound labels in Phase 5A remain valid as multi-symptom diagnostic tags, whereas single-state `S1`–`S6` rollups MUST use the strict precedence chain above.)*

#### Ambiguity 2: Denominator Composition in "`0 / 523 claims` Technically Clearable"
- **Finding in Phase 5A:** Section 4.2 states `0 / 523 claims` pass the strict automated pipeline. Inspecting `fact_evidence.json` and `manifest.mjs` shows `523` is a **hybrid denominator** with two distortions:
  1. **`38` Non-Catalogue Pilot Claims Mixed In:** `523` equals `485` product-batch claims plus `38` permanently excluded signal-pilot claims (`8` Public Signals + `30` Buyer-Pain). Signal claims do not target `FIELD_MAPPING` entities and can never reach `S1`.
  2. **`fact_evidence` Rows Do Not Equal Clearable Public Fields:** Synthetic identifiers (`slug`, `vendor_slug`) have `0` evidence rows; mandatory fields (`product.name`, `product.category`, `product.product_url`, `vendor.website_url`) also have `0` evidence rows today (so missing evidence never appears in a `fact_evidence`-only denominator); and `IndiaSuitability` (`20 * 10 = 200` slots) reuses `160` evidence IDs (`8` per product). Meanwhile, each pricing plan (`123 * 10 = 1,230` slots) and integration (`78 * 8 = 624` slots) contains many field slots that currently lack separate evidence records (`2,414` total governance slots across 20 products, of which only `221` pass mocked `Dim 6` technical validation today).
- **Proposed Twin Metrics (to Preserve Historical Baseline While Clarifying Scope):**
  - **Metric A — Evidence-Record Denominator (`485` product-batch claims; `180` in the 8-product shortlist):** Measures what share of existing `fact_evidence` rows are reviewed (`Verified against source` + `High` confidence), fresh, and compatible with `FIELD_MAPPING`. Exclude the `38` signal-pilot claims (report them strictly separately as `0 / 38` permanently internal).
  - **Metric B — Governance Field-Slot Denominator (`2,414` total `(entity, field)` slots under `FIELD_MAPPING` across 20 products; `912` slots across the 8 shortlist products):** Counts every potential `GovernanceClearanceSchema` target (`14` product + `4` vendor + `10` India + `10 * P` pricing + `8 * I` integration per product). This surfaces `no_direct_fact_evidence` gaps explicitly and measures true percentage readiness toward a complete product record (`221 / 2,414 = 9.2%` technically compatible today under mocked `Dim 6 = Allowed`; `85 / 912 = 9.3%` on the 8 shortlisted candidates; `0 / 2,414` cleared under real `Dim 6` rules).

---

## 3. Product-by-Product Shortlist Matrix (`8` Candidates)

Using live diagnostic runs of `validateGovernanceManifest()` (with `Dim 6` isolated separately from schema/evidence checks) against the 20 profiled products:

| Field Group | Shortlist Total (`8` Products) | Mocked-`Dim 6` Tech Pass Today | Gap Count (`NE` + `Mismatch`) |
| --- | ---: | ---: | ---: |
| **Product (`14` fields x 8)** | 112 slots | **20** | 92 (`70` missing direct evidence, `22` mismatch) |
| **Vendor (`4` fields x 8)** | 32 slots | **8** | 24 (`17` missing direct evidence, `7` mismatch) |
| **India Suitability (`10` fields x 8)** | 80 slots | **17** | 63 (`63` prose vs enum/text mismatch) |
| **Pricing Plans (`10` fields x `44` plans)** | 440 slots | **40** | 400 (`396` missing direct evidence, `4` quote-status mismatch) |
| **Integrations (`8` fields x `31` ints)** | 248 slots | **0** | 248 (`217` missing direct evidence, `31` `integration_type`/`data_flow_direction` mismatch) |
| **Shortlist Total (`8` Products)** | **912 slots** | **85 (`9.3%`)** | **827 slots** (`0 / 912` under real `Dim 6`) |

### Detailed Assessment per Shortlisted Candidate (`1`–`8`)

#### 1. Zoho CRM (`zoho-crm`) — `CRM and Revenue Operations` (Batch 2)
- **Why shortlisted:** Anchor India-headquartered SaaS CRM (`Zoho Corporation Pvt. Ltd.`, Chennai); only profiled CRM confirming **all four** domestic operational realities (Indian legal entity, INR billing, GST invoicing, and in-country Chennai/Mumbai data centers) plus a perpetual Free plan and transparent paid tiers.
- **Required public fields:** Mandatory (`name`, `slug`, `category`, `description`, `vendor.name`, `vendor.slug`); Core Beta UX (`vendor_slug`, `product_url`, `primary_use_cases`, `target_customer_segments`, `deployment_type`, `api_status`, `api_available`, `free_plan_available`, `trial_status`, `free_trial_available`, all 9 pricing plans reconciled cleanly in INR/USD, and all 10 `india_suitability` fields).
- **Existing evidence coverage:** `28` `fact_evidence` rows (`25 High`, `3 Medium`, `14 Nov 2026`); in `docs/BATCH_2_EVIDENCE_AUDIT_MANIFEST.md`, `26` are `Verified against source` and `2` are `Partially supported` (`target_customer_segments`, `Zapier` integration). `12 / 158` field slots pass mocked `Dim 6` checks (`slug`, `vendor_slug`, `vendor.slug`, `9/9` `pricing.listed_price`).
- **Missing or conflicting evidence:** (a) **INR currency mismatch:** `india_suitability.json` confirms `INR` billing, but all `9` `pricing_plans.json` rows store `USD` (`0 INR`); (b) `product.description` evidence claim carries `'Zoho CRM: '` prefix causing exact-string mismatch; (c) `Zapier` integration is `Vendor-claimed` / `Partially supported`; (d) `10` mandatory/product/vendor attributes lack direct `fact_evidence` (`name`, `category`, `product_url`, `use_cases`, `deployment`, `API`, `free_plan`, `trial`, `vendor.website_url`, `vendor.hq_country`); (e) UI note: `Monthly` + `Annual` paid plans cause `formatStartingPrice()` to return `"Pricing varies"` unless standardized or filtered.
- **Source hostnames & governance decisions:** `www.zoho.com` (Section 6 Row 1: `approved_manual_only`, Dim 1 `Allowed`, Dim 2 `Permission required`, Dim 3 `Restricted`, Dim 4 `Prohibited`, Dim 5 `Allowed`); `help.zoho.com` (Row 38: `approved_manual_only`, Dim 5 `Allowed`).
- **Dimension 6 status:** `Restricted` on both `www.zoho.com` (profile notes *"Original editorial synthesis; no trademark/logo infringement"*) and `help.zoho.com`.
- **Schema compatibility blockers:** No direct `fact_evidence` for identity/enum fields or 9/10 pricing & 7/8 integration fields; `'Zoho CRM: '` claim prefix; prose `vendor.name`, `IndiaSuitability` (`10/10`), and `Integration.data_flow_direction` mismatches; `derived` boolean mismatches.
- **Provenance blockers:** All `28` claims lack `reviewer_status` and `evidence_type` in JSON (audit exists only in Markdown); `evidence_sources.json` lacks `source_verification_status`; captured `2026-11-14` (**40+ days stale** by Beta launch).
- **Estimated verification effort:** **Medium–High (~6–8 hrs):** Backfill `28` Batch 2 JSON provenance rows from audit manifest, verify official INR pricing tiers vs USD table on `zoho.com/crm/zohocrm-pricing.html` (fresh Dec timestamp), align identity/enum/India evidence claims, remediate `5` integrations.
- **Feasibility verdict:** **`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`** *(reverts to `FEASIBLE_ONLY_IF_PERMISSION_GRANTED` if clean-room factual cataloguing is not approved by counsel).*

#### 2. HubSpot CRM (`hubspot-crm`) — `CRM and Revenue Operations` (Batch 3)
- **Why shortlisted:** Primary global inbound CRM benchmark used by Indian B2B startups alongside Zoho; documents **`HubSpot India Private Limited`** contracting/operating structure via `legal.hubspot.com/jst-india` and has `100%` complete JSON audit metadata (`23/24` `Verified against source`, `High` confidence).
- **Required public fields:** Mandatory product & vendor fields + core overview/API/trial fields + `6` pricing plans (Free + Starter/Pro/Enterprise) + India suitability (`legal_contracting_entity`, `local_availability`, explicit `unknown` INR/GST flags, US/EU residency).
- **Existing evidence coverage:** `24` `fact_evidence` rows (`23 High`, `1 Medium`, `15 Nov 2026`; `23 Verified against source`, `1 Partially supported` [`Integration.integration_type` Zapier]). `11 / 128` slots pass mocked `Dim 6` (`slug`, `vendor_slug`, `vendor.slug`, `inr_billing_supported`, `gst_invoice_supported`, `6/6` `pricing.listed_price`).
- **Missing or conflicting evidence:** Only `1` weak claim (`Zapier` third-party integration `Partially supported`); `description` claim is an older shorter summary vs `products.json` (`string_mismatch`); `use_cases`, `api_status`, and `IndiaSuitability` status/entity fields differ verbatim from prose `claim_value`; `name`, `category`, `product_url`, `segments`, `deployment`, `trial`, `free_plan`, `vendor.*` lack direct `fact_evidence`. Mixed `Monthly`/`Annual` and `Per User`/`Flat Rate`/`Per Volume` trigger `"Pricing varies"` on `/software` cards if all tiers are shown.
- **Source hostnames & governance decisions:** `www.hubspot.com` (Row 9), `developers.hubspot.com` (Row 42), `legal.hubspot.com` (Row 78) — all 3 are `approved_manual_only`, Dim 5 `Allowed`, `verified_canonical_url` (Note Row 42 carries *"Original editorial synthesis"* note).
- **Dimension 6 status:** `Restricted` on all `3` hostnames.
- **Schema compatibility blockers:** Missing direct evidence on `8` product fields, `3` vendor fields, `9/10` pricing fields, `6/8` integration fields; mismatch on `description`, `use_cases`, `api_status`, `IndiaSuitability` (`8` non-derived fields), and `Integration` (`type`/`direction`).
- **Provenance blockers:** **Zero missing JSON metadata** (`reviewer_status`, `evidence_type`, `source_verification_status` all complete); needs **Dec freshness re-verification** (15 Nov snapshot -> 39 days old at 24 Dec freeze).
- **Estimated verification effort:** **Low–Medium (~4–5 hrs):** Re-verify pricing/legal pages in Dec, resolve or drop `Zapier` partial claim, align `description`/identity/enum `fact_evidence` claims cleanly.
- **Feasibility verdict:** **`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`** *(fallback `FEASIBLE_ONLY_IF_PERMISSION_GRANTED`)*.

#### 3. Smartlead.ai (`smartlead`) — `Sales Engagement and Outbound` (Batch 2)
- **Why shortlisted:** Outbound category seed with clean flat-rate pricing (`6` numeric USD plans across Basic, Pro, Custom — zero opaque enterprise quote plans), strong adoption among Indian B2B outbound agencies/startups, and lower Batch-2 claim volume (`23` vs Instantly's `34` unaudited Batch-1 claims & `14` pricing plans).
- **Required public fields:** Mandatory product/vendor fields + overview/API/trial fields + `6` USD pricing tiers (`Flat Rate` basis) + India suitability (`cross-border SaaS`, explicit `unknown` INR/GST, US/AWS global hosting).
- **Existing evidence coverage:** `23` `fact_evidence` rows (`13 High`, `10 Medium`, `14 Nov 2026`); `docs/BATCH_2_EVIDENCE_AUDIT_MANIFEST.md` logs `19 Verified against source`, `4 Partially supported` (`segments`, `zapier`, `make`, `ind_primary`), `1 Unsupported` (`clay`, cleanly removed). `11 / 120` slots pass mocked `Dim 6` (`slug`, `vendor_slug`, `vendor.slug`, `inr_billing_supported`, `gst_invoice_supported`, `6/6` `pricing.listed_price`).
- **Missing or conflicting evidence:** `10 / 23` claims are `Medium` confidence (mostly India cross-border billing/support deductions & segments); `2` of `4` integrations (`Zapier`, `Make`) are `Vendor-claimed` / `Partially supported` and lack `API_documentation_url`; `description` carries `'Smartlead.ai: '` prefix; `Monthly`/`Annual` pair triggers `"Pricing varies"` on card summary.
- **Source hostnames & governance decisions:** `www.smartlead.ai` (Row 4), `api.smartlead.ai` (Row 5 — also mapped to `www.smartlead.ai` in `APPROVED_SUBDOMAIN_MAPPINGS`), `helpcenter.smartlead.ai` (Row 40) — all `approved_manual_only`, Dim 5 `Allowed` (`www.smartlead.ai/robots.txt` shows `Content-Signal: ai-train=yes, search=yes`, while website Terms remain binding; Section 2.3 notes *"Original analysis"*).
- **Dimension 6 status:** `Restricted` across all `3` hostnames.
- **Schema compatibility blockers:** Same Batch-2 pattern (`10` missing direct evidence product fields, `2` missing vendor fields, `'Smartlead.ai: '` description prefix mismatch, `8/10` India prose mismatches, `9/10` pricing & `6/8` integration direct-evidence/string gaps).
- **Provenance blockers:** All `23` JSON rows lack `reviewer_status` & `evidence_type` (exist in `BATCH_2` Markdown); `evidence_sources.json` lacks `source_verification_status`; `14 Nov` snapshot staleness.
- **Estimated verification effort:** **Medium (~5–6 hrs):** JSON provenance backfill from Batch-2 manifest, Dec pricing/INR re-verification, drop or verify `Vendor-claimed` iPaaS connectors, align identity/enum claims.
- **Feasibility verdict:** **`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`** *(fallback `FEASIBLE_ONLY_IF_PERMISSION_GRANTED`)*.

#### 4. Customer.io (`customer-io`) — `Marketing Automation and ABM` (Batch 2)
- **Why shortlisted:** The **only** profiled product in `Marketing Automation and ABM` (`ActiveCampaign` requires Steering Committee approval; `WebEngage` and `Factors.ai` are on Admin hold; `Brevo` is legally gated). Strong product-led/SaaS lifecycle fit, single root hostname (`customer.io`), `4` public USD tiers + `1` Enterprise custom quote, `4` Verified technical integrations (`Segment`, `Mixpanel`, `Webhooks`, `Snowflake` with `customer.io/docs/` URLs).
- **Required public fields:** Mandatory product/vendor fields + overview/API/trial fields + `5` pricing tiers (`Essentials`/`Premium` Monthly & Annual + `Enterprise`) + cross-border India suitability (`US + EU` data centers documented).
- **Existing evidence coverage:** `23` `fact_evidence` rows (`14 High`, `9 Medium`, `14 Nov 2026`); Markdown audit records `20 Verified against source`, `3 Partially supported` (`segments`, `zapier`, `ind_primary`), `0` removed claims. `10 / 118` slots pass mocked `Dim 6` (`5/5` `listed_price` incl. quote tier).
- **Missing or conflicting evidence:** `Enterprise` tier has `currency: null` (requires explicit currency-null confirmation claim in `manifest.mjs` if included, or omit Enterprise/currency field from clearances); `Zapier` integration is `Vendor-claimed`; `9/23` claims `Medium` confidence; `'Customer.io: '` description prefix mismatch; `Monthly`/`Annual` cards trigger `"Pricing varies"`.
- **Source hostnames & governance decisions:** Single hostname `customer.io` (Row 6: `approved_manual_only`, Dim 1 `Allowed`, Dim 2 `Permission required`, Dim 3 `Restricted`, Dim 4 `Prohibited`, Dim 5 `Allowed`).
- **Dimension 6 status:** **`Restricted`** — critically, Section 2.4 of `SOURCE_REGISTER.md` documents that *"website terms prohibit unauthorized automated access, reproduction, or scraping of site assets"* **without** the *"Original editorial synthesis"* note present on Zoho/PostHog/Smartlead/HubSpot Docs.
- **Schema compatibility blockers:** Batch-2 pattern (`10` missing direct evidence product fields, `2` missing vendor fields, `'Customer.io: '` description prefix, `8/10` India prose mismatches, `9/10` pricing & `6/8` integration gaps, `Enterprise` `currency: null` missing null-claim evidence).
- **Provenance blockers:** `23` JSON rows lack `reviewer_status` & `evidence_type` (documented in `BATCH_2` Markdown); `evidence_sources.json` lacks `source_verification_status`; `14 Nov` staleness.
- **Estimated verification effort:** **Medium (~5 hrs technical work) + Outbound Permission Lead Time:** Technical alignment matches Smartlead/Zoho, but explicit **vendor permission** is the binding gate.
- **Feasibility verdict:** **`FEASIBLE_ONLY_IF_PERMISSION_GRANTED`** *(requires affirmative Peaberry Software/Customer.io permission unless qualified legal counsel explicitly rules narrow objective pricing/API facts outside the "reproduction of site assets" covenant)*.

#### 5. n8n (`n8n`) — `Workflow Automation` (Batch 5)
- **Why shortlisted:** Fair-code / self-hostable developer-first workflow engine delivering high value for cost-sensitive Indian engineering & RevOps teams (`Free` self-hosted tier + `3` transparent `EUR` Cloud tiers + `1` Enterprise custom quote); `100%` of vendor, product, pricing, and integration claims ALREADY verified in JSON (`High`).
- **Required public fields:** Mandatory product/vendor fields + `deployment_type: Hybrid` / `Cloud` metadata + `5` pricing tiers (retaining `EUR` currency) + `3` Verified integrations + cross-border India suitability (`Self-hosted` vs unverified Cloud region, explicit `unknown` INR/GST).
- **Existing evidence coverage:** `21` `fact_evidence` rows (`17 Verified against source` [`High`], `3 Unable to verify` [`Unknown`], `1 Partially supported` [`Medium`]; `15–16 Nov 2026`; `3` page-level fallback citations). `11 / 102` slots pass mocked `Dim 6` (`description`, `slug`, `vendor_slug`, `vendor.slug`, `3/10` India incl. `data_residency_options`, `4/5` `listed_price` — only `Enterprise` quote lacks pricing claim).
- **Missing or conflicting evidence:** (a) All `4` uncertain claims are India billing/support (`GST_invoice_status`, `support_region`, `support_hours` = `Unable to verify`; `INR_billing_status` = `Partially supported`); (b) `2` integrations (`Postgres`, `Slack` nodes) record verified `trigger_model: "Unknown"` (`GitHub` = `Event`); (c) `Enterprise` tier (`listed_price: null`) lacks a direct `listed_price` null-claim `fact_evidence` row; (d) `EUR` currency requires clear display (`€`) in USD/INR-oriented Beta UX (already supported by `pricing.ts` and `Stack Builder` FX!).
- **Source hostnames & governance decisions:** `n8n.io` (Row 69), `docs.n8n.io` (Row 70) — both `approved_manual_only`, Dim 5 `Allowed`, `verified_canonical_url`. (Sustainable Use License governs source code only, NOT marketing/cloud pricing).
- **Dimension 6 status:** `Restricted` on both hostnames.
- **Schema compatibility blockers:** Missing direct evidence for `8` product fields (`name`, `category`, `product_url`, `segments`, `deployment_type`, `trial_status`, `free_trial_available`, `free_plan_available`), `2` vendor fields (`name`, `website_url`), `9/10` pricing fields + `Enterprise` price, and `6/8` integration fields; prose vs enum mismatches on `use_cases`, `api_status`, `api_available`, `vendor.hq_country`, and `7/10` India fields.
- **Provenance blockers:** Zero missing JSON provenance fields; `3` `Unable to verify` + `1` `Partially supported` India claims must be either updated to definitive `unknown` status claims or withheld/badged cleanly; `15–16 Nov` snapshot requires Dec check.
- **Estimated verification effort:** **Low (~3–4 hrs):** Re-verify pricing/India pages in Dec, resolve/withhold the `4` India unknown fields, add structured identity/enum/Enterprise-null `fact_evidence` claims.
- **Feasibility verdict:** **`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`** *(fallback `FEASIBLE_ONLY_IF_PERMISSION_GRANTED`)*.

#### 6. Zapier (`zapier`) — `Workflow Automation` (Batch 5)
- **Why shortlisted:** Global iPaaS ecosystem baseline pairing naturally against `n8n` on `/compare`; cleanest paid pricing shape in the workflow cohort alongside `Plausible Analytics` (`Free` is `$0` `Flat Rate`, while both numeric paid plans — `Professional` `$19.99` and `Team` `$69` — share uniform `USD` + `Monthly` + `Per Volume / Usage Metric`, so `formatStartingPrice()` renders an exact numeric starting price on `/software` cards instead of `"Pricing varies"`). `100%` of vendor, product, pricing, and integration claims are already `Verified against source` (`High`) in JSON.
- **Required public fields:** Mandatory product/vendor fields + overview/API + `4` pricing tiers (`Free`, `Pro`, `Team`, `Enterprise`) + India suitability (`Cross-border SaaS`, US primary residency).
- **Existing evidence coverage:** `20` `fact_evidence` rows (`16 Verified against source` [`High`], `3 Unable to verify` [`Unknown`], `1 Partially supported` [`Medium`]; `15–16 Nov`; `3` page-level citations). `10 / 92` slots pass mocked `Dim 6` (`description`, `slug`, `vendor_slug`, `vendor.slug`, `3/10` India incl. `data_residency_options`, `3/4` `listed_price`).
- **Missing or conflicting evidence:** Only the `4` India billing/GST/support claims are non-Verified; `Enterprise` custom plan lacks direct `listed_price` null-claim; **minor source hygiene note:** `docs.zapier.com` (Row 68) is present in `evidence_sources.json` unlinked by `fact_evidence`, while `platform.zapier.com` (Row 67) is an HTTP 301 redirector to `docs.zapier.com/platform/`.
- **Source hostnames & governance decisions:** `zapier.com` (Row 66), `platform.zapier.com` (Row 67), `docs.zapier.com` (Row 68) — all 3 `approved_manual_only`, Dim 5 `Allowed`, `verified_canonical_url`.
- **Dimension 6 status:** `Restricted` across all `3` hostnames.
- **Schema compatibility blockers:** Identical Batch-5 pattern (`8` NE + `3` MM on product; `2` NE + `1` MM on vendor; `7/10` MM on India; missing `Enterprise` price evidence & structured pricing/integration evidence).
- **Provenance blockers:** Complete JSON provenance; migrate any legacy `platform.zapier.com` citation to canonical `docs.zapier.com` during Dec re-verification; handle `4` non-Verified India claims.
- **Estimated verification effort:** **Low (~3–4 hrs):** Dec refresh + canonical `docs.zapier.com` link hygiene + Batch-5 structured claim completion.
- **Feasibility verdict:** **`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`** *(fallback `FEASIBLE_ONLY_IF_PERMISSION_GRANTED`)*.

#### 7. PostHog (`posthog`) — `Analytics and Attribution` (Batch 5)
- **Why shortlisted:** Category seed and engineering-led B2B SaaS favorite combining product analytics, replay, feature flags, and experimentation; extensively assessed in [`docs/RESEARCH_PUBLICATION_RIGHTS_PILOT.md`](./RESEARCH_PUBLICATION_RIGHTS_PILOT.md); single root domain (`posthog.com`), `100%` of vendor/product/pricing/integration claims ALREADY `Verified against source` (`High`) in JSON (`15–16 Nov`).
- **Required public fields:** Mandatory product/vendor fields + overview/API + `5` usage/flat pricing plans (`USD`) + US/EU cloud data residency + India billing unknowns.
- **Existing evidence coverage:** `21` `fact_evidence` rows (`17 Verified against source` [`High`], `3 Unable to verify`, `1 Partially supported`; `4` page-level fallback citations). `11 / 102` slots pass mocked `Dim 6` (`description`, `slug`, `vendor_slug`, `vendor.slug`, `3/10` India incl. `data_residency_options`, `4/5` `listed_price`).
- **Missing or conflicting evidence:** Only the `4` cross-border India claims (`GST`, `support_region`, `support_hours`, `INR`) are non-Verified; `Enterprise` quote plan lacks `listed_price` evidence; pricing uses mixed `Monthly` + `Usage-based` / `Flat Rate` + `Per Volume` causing `formatStartingPrice()` to return `"Pricing varies"` if all paid tiers display together; `PostHog` homepage/blog copy vs `posthog.com/terms` must remain cleanly separated from its MIT code licence.
- **Source hostnames & governance decisions:** Single hostname `posthog.com` (Section 6 Row 8: `approved_manual_only`, Dim 1 `Allowed`, Dim 2 `Restricted`, Dim 3 `Restricted`, Dim 4 `Permission required`, Dim 5 `Allowed`, `verified_canonical_url`; Profile notes *"Attributed factual analysis only; no wholesale reproduction"*).
- **Dimension 6 status:** `Restricted` (`approved_manual_only` + MIT code licence do NOT confer website/pricing/trademark republication clearance).
- **Schema compatibility blockers:** Same Batch-5 pattern (`8` NE + `3` MM on product; `2` NE + `1` MM on vendor; `7/10` MM on India; structured pricing/integration field evidence).
- **Provenance blockers:** Complete JSON provenance; resolve/badge `4` India unknown fields cleanly; replace page-level fallbacks with anchored citations during Dec refresh.
- **Estimated verification effort:** **Low (~3–4 hrs)** *(lowest single-hostname complexity alongside Plausible)*.
- **Feasibility verdict:** **`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`** *(fallback `FEASIBLE_ONLY_IF_PERMISSION_GRANTED`)*.

#### 8. Plausible Analytics (`plausible-analytics`) — `Analytics and Attribution` (Batch 5)
- **Why shortlisted:** Second Analytics candidate enabling a live **`PostHog` vs `Plausible Analytics` comparison** on `/compare`; single root domain (`plausible.io`), ultra-clean **`3` uniform Monthly/USD tiers + `1` Enterprise custom** (`cardShowsPricingVariesIfAllPublished: false` -> **exact starting price displays cleanly on `/software`**!), `100%` of vendor/product/pricing/integration claims ALREADY `Verified against source` (`High`) in JSON (`15–16 Nov`).
- **Required public fields:** Mandatory product/vendor fields + overview/Stats API + `4` pageview pricing tiers (`USD`) + EU-only processing disclosure + cross-border India billing unknowns.
- **Existing evidence coverage:** `20` `fact_evidence` rows (`16 Verified against source` [`High`], `3 Unable to verify`, `1 Partially supported`; only `1` page-level citation). `9 / 92` slots pass mocked `Dim 6` (`description`, `slug`, `vendor_slug`, `vendor.slug`, `2/10` India, `3/4` `listed_price`).
- **Missing or conflicting evidence:** Only the `4` India claims (`GST`, `support_region`, `support_hours`, `INR`) are non-Verified; `data_residency_options` failed `string_mismatch` (`india_suitability.json` vs `fact_evidence` wording minor diff); `Enterprise` quote tier lacks `listed_price` evidence.
- **Source hostnames & governance decisions:** Single hostname `plausible.io` (Row 75: `approved_manual_only`, Dim 5 `Allowed`, `verified_canonical_url`).
- **Dimension 6 status:** `Restricted` (`plausible.io/terms` EU legal jurisdiction; commercial scraping barred).
- **Schema compatibility blockers:** Batch-5 pattern (`8` NE + `3` MM product; `2` NE + `1` MM vendor; `8/10` India MM; `3/40` pricing; `0/24` integrations).
- **Provenance blockers:** Complete JSON provenance; resolve/badge `4` India unknown fields; Dec pricing refresh.
- **Estimated verification effort:** **Low (~3 hrs)** *(cleanest data shape in the entire 20-product corpus)*.
- **Feasibility verdict:** **`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`** *(fallback `FEASIBLE_ONLY_IF_PERMISSION_GRANTED`)*.

---

## 4. Non-Shortlisted Product Rationale (`12` Profiled + `10` Held + `4` Pilot)

All **12 remaining profiled products** were excluded from the Beta MVP shortlist for explicit, source-backed reasons:

| Product | Category | Batch | Verdict | Concrete Exclusion Rationale |
| --- | --- | --- | --- | --- |
| **Pipedrive** | CRM and Revenue Ops | Batch 3 | `FEASIBLE_ONLY_WITH_LEGAL_REVIEW` | Strong technical readiness (`25/26` JSON Verified, `8` public USD plans), but CRM already has higher-India-relevance `Zoho CRM` + `HubSpot CRM` (`Pipedrive` lacks Indian entity/INR/GST). **Primary CRM reserve** if either top CRM stalls. |
| **Freshsales** | CRM and Revenue Ops | Batch 1 | `FEASIBLE_ONLY_IF_PERMISSION_GRANTED` | Strong India fit (INR/GST confirmed), **but** Batch 1 (`12 Nov`) lacks Markdown or JSON review provenance (`29` unreviewed claims), has `0` integration trigger/doc URLs (`4/4` null), stores `USD` (`0 INR`) in `pricing_plans.json`, and `www.freshworks.com` §5 explicitly restricts competitive benchmarking (`SOURCE_REGISTER.md` Profile 2.8 flags legal review). Deferred to post-Beta Batch-1 remediation. |
| **Apollo.io** | Prospecting & Enrichment | Batch 2 | `FEASIBLE_ONLY_IF_PERMISSION_GRANTED` | Closest Prospecting contender (`7` public USD plans), **but** core asset is a protected B2B contact database with strict anti-harvesting Terms (`SOURCE_REGISTER.md` §2.2), `11/24` (`45.8%`) claims are `Medium` confidence, `5/25` Markdown audit entries were `Partial`/`Removed` (incl. India coverage), plus Batch-2 JSON backfill & cross-border unknowns. **Do not force into Beta without explicit permission.** |
| **Clay** | Prospecting & Enrichment | Batch 1 | `INSUFFICIENT_EVIDENCE` | **6 of 8 pricing plans (`75%`) carry `Requires verification`** and actively fail `validateFieldSpecificNullClaim('listed_price')` (`null_claim_invalid`), `30` unaudited Batch-1 claims (`11` Medium), `5` integrations all with `null` triggers and `0` doc URLs. |
| **ZoomInfo** | Prospecting & Enrichment | Batch 3 | `NOT_FEASIBLE_WITHIN_BETA` | All **`3/3` pricing plans are `Custom / quote-based`** (`0` public prices, `null` currency), enterprise multi-year US sales motion mismatches Indian 10–200 SMB beta core, Cloudflare anti-bot active, `India_data_coverage` `Partially supported`. |
| **Instantly** | Sales Engagement | Batch 1 | `FEASIBLE_ONLY_IF_PERMISSION_GRANTED` | **`14` pricing plans** (`12` public + `2` custom), **`34` unaudited Batch-1 claims** (heaviest provenance rework in corpus), `0` integration trigger/doc URLs, and `instantly.ai` Terms §4 explicitly restrict subscriber benchmarking (flagged in `SOURCE_REGISTER.md` §2.14). Superseded by `Smartlead.ai`. |
| **Make** | Workflow Automation | Batch 2 | `FEASIBLE_ONLY_IF_PERMISSION_GRANTED` | **`www.make.com` enforces Cloudflare HTTP 403 WAF** (`Auto Monitoring: Prohibited`), broad anti-scraping Terms, `8` pricing tiers (`1` quote `null`), and `27` claims missing JSON provenance. Superseded by cleaner Batch-5 `n8n` + `Zapier`. |
| **Pabbly Connect** | Workflow Automation | Batch 1 | `FEASIBLE_ONLY_IF_PERMISSION_GRANTED` | Domestic Bhopal HQ + INR/GST confirmed, **but** `API_status: No API / Undocumented`, `0` integration doc URLs & `null` triggers, `USD`-only `pricing_plans.json` (`0 INR`), and `28` completely unaudited Batch-1 claims. Strongest **Phase 5C India-workflow expansion** candidate once Batch-1 is audited. |
| **Workato** | Workflow Automation | Batch 5 | `NOT_FEASIBLE_WITHIN_BETA` | **`4/4` pricing plans are `Custom / quote-based` (`0` public prices)**, **`3/3` integrations carry `trigger_model: "Unknown"`**, enterprise iPaaS cost exceeds Beta SMB target, and category already has `n8n` + `Zapier`. |
| **Mixpanel** | Analytics & Attribution | Batch 1 | `FEASIBLE_ONLY_IF_PERMISSION_GRANTED` | Batch 1 (`29` unaudited claims, `0` integration triggers/docs, `12 Nov`), `mixpanel.com` Terms explicitly bar external commercial dataset extraction, superseded by Batch-5 `PostHog` + `Plausible`. |
| **Amplitude** | Analytics & Attribution | Batch 5 | `NOT_FEASIBLE_WITHIN_BETA` | Self-serve Starter/Plus only while core `Growth` & `Enterprise` scale tiers are `Custom / quote-based` (`2/4` quote), lower India SMB utility than `PostHog`, and `3` page-level fallback citations. |
| **June.so** | Analytics & Attribution | Batch 5 | `INSUFFICIENT_EVIDENCE` | **Highest uncertainty ratio in Batch 5:** `4 Unable to verify` + `3 Partially supported` out of only `17` claims (including `Partially supported` vendor legal identity/address discrepancy and `Unable to verify` data residency), plus `0` public prices (`1/1` quote-based `null` currency). |

**Additional Out-of-Cohort Boundaries Confirmed:**
- **10 Unprofiled Universe Candidates (`0` JSON records):** `Lemlist`, `ActiveCampaign` (Steering Committee conditional, internal-only), `LeadSquared`, `Lusha`, `Hunter.io`, `Saleshandy`, `Outreach`, `WebEngage`, `Factors.ai` (`Factual Storage: Permission required` Admin holds), and `Brevo` (`unknown`/ToS gated) remain **`NOT_FEASIBLE_WITHIN_BETA`** / `S6` and must **not** be unheld or ingested for Beta.
- **4 Non-Universe Pilot Subjects (`0` JSON records):** `Mautic`, `Activepieces`, `EspoCRM`, `Umami` remain outside the 30-product universe (`docs/SOURCE_REGISTER.md` §8). `Mautic` is noted strictly as a **post-pilot governance option** (Section 8) if `Customer.io` permission is declined and Steering Committee formally admits Mautic into the universe and Section 6 register.

---

## 5. Field-Level Remediation Matrix for Shortlisted Products

Evaluating all **912 governance field slots** (`180` claims) across the `8` shortlisted products distinguishes **six mutually exclusive blocker mechanisms**: `(B1)` Missing direct evidence, `(B2)` Missing JSON provenance, `(B3)` Unverified/conflicting fact, `(B4)` Schema/normalization mismatch (`manifest.mjs`), `(B5)` Commercial rights restriction (`Dim 6`), and `(B6)` Administrative/source-policy hold *(zero `B6` holds exist on the 8 shortlisted items)*.

| Entity / Field Group | Shortlist Slots | Blocker Mechanism Breakdown & Root Cause (`validateGovernanceManifest` & `build_catalogue.mjs`) | Minimum Required Action to Reach `S1` (Post-Rights) |
| --- | ---: | --- | --- |
| **Product Identity & Category (`name`, `slug`, `category`)** | 24 (`8`x3) | **`slug` (8/8): `B5` only.** **`name` (8/8) & `category` (8/8): `B1` Missing Direct Evidence + `B5`.** `FIELD_MAPPING` maps `name -> ['product_name']` and `category -> ['primary_category']`, but `0/8` have `fact_evidence` rows targeting those field names (`product_name` / `primary_category` are verified inside Markdown docs, never emitted as claims in `fact_evidence.json`). | Author `16` verified direct `fact_evidence` claims (`name`, `category` per product) anchored to official homepage/product headers; verify `Dim 6`. |
| **Product URL & Vendor Website (`product.product_url`, `vendor.website_url`)** | 16 (`8`x2) | **`B1` Missing Direct Evidence (`16/16`) + `B5`.** `manifest.mjs` checks `product_url` & `official_website`/`website_url`, while `0/8` have direct `fact_evidence` rows with those field names. Also update `Zapier` legacy `platform.zapier.com` redirector citation to canonical `docs.zapier.com`. | Author `16` verified direct URL `fact_evidence` claims pointing to exact registered `evidence_sources` records. |
| **Product `description` & `primary_use_cases`** | 16 (`8`x2) | **`description`: Batch 5 (`4/4`) passes `B4` (`B5` only); Batch 2 (`Zoho CRM`, `Smartlead`, `Customer.io`) fails `B4` ONLY due to `'ProductName: '` prefix in `claim_value` (+ `B2` JSON backfill); HubSpot (Batch 3) fails `B4` due to older shorter claim wording.** **`primary_use_cases`: `3/3` Batch 2 lack `B1`; `5/5` Batch 3 & 5 fail `B4` `array_elem_mismatch` / `array_len_mismatch` (`claim_value` prose vs array elements).** | Strip `'Name: '` prefixes on Batch-2 descriptions; re-verify HubSpot desc parity; emit exact normalized `primary_use_cases` claims (`comma-separated` or matching array strings); complete Batch-2 `B2`. |
| **Product Metadata (`segments`, `deployment_type`, `api_status/available`, `trial_status/free_trial`, `free_plan_available`, `vendor.name`, `vendor.hq_country`, `vendor.slug`)** | 88 | **`vendor.slug` (8/8): `B5` only.** **`api_status`/`api_available`: `3/3` Batch 2 lack `B1`; `5/5` Batch 3 & 5 fail `B4` (`claim_value` is a descriptive sentence while `manifest.mjs` requires `'Documented Public API'` exact equality!).** **`segments`/`deployment`/`trial`/`free_plan`: `8/8` lack `B1` (`Batch 3/5`) or fail `B4` (`Batch 2 segments` `Partial`).** **`vendor.name`: Batch 2 has `'VendorName is a ...'` prose (`B4`); Batch 3/5 lack `B1`.** **`vendor.hq_country`: Batch 5 `'Germany'`/`'USA'` vs full sentence `claim_value` (`B4`); Batch 2/3 lack `B1`.** | **Design Choice in WP2:** Either (a) emit normalized structured-enum `fact_evidence` rows matching `manifest.mjs` exact strings/arrays + `derivationRule`, OR (b) enhance `manifest.mjs` comparator to support controlled `claim_value` normalization (preserving strict `validateFieldSpecificNullClaim()` checks). Re-verify `segments` (`Batch 2 Partial`). |
| **Pricing & Currency (`44` plans x `10` fields)** | 440 | **`listed_price`: `40/44` pass `B4` today (`40/440` total pricing slot passes).** Only the `4` quote-based Enterprise tiers (`Customer.io`, `n8n`, `Zapier`, `PostHog`) lack direct `listed_price` `null`-confirmation evidence (`B1`, and fail `pricing_status` prose comparison `B4`). All `8` auxiliary plan attributes per tier (`currency`, `billing_interval`, `billing_basis`, `minimum_seats`, `usage_limits`, `annual_commitment`, `tax_treatment`, plus `plan_name` and remaining `40` `pricing_status` slots -> `396` total `B1` slots) lack per-field direct evidence (`fact_evidence` targets `listed_price` or `pricing_status` only). **`Zoho CRM`: `B3` Conflicting Currency (`9` plans store `USD` while `india_suitability` confirms `INR`).** **UI check:** `Zoho`, `HubSpot`, `Smartlead`, `Customer.io`, `PostHog` have `Monthly`+`Annual` (or mixed-basis) paid tiers causing `/software` card `"Pricing varies"`. | 1. Reconcile `Zoho CRM` official INR tiers on `pricing_plans.json`.<br>2. Add `listed_price` `null`-confirmation claims matching `validateFieldSpecificNullClaim()` on the `4` Enterprise quote plans (or exclude opaque quote tiers from initial Beta clearances).<br>3. Decide Phase 5B pattern for the auxiliary pricing attributes per plan (granular field claims vs multi-field evidence mapping). |
| **Integration Attributes (`31` integrations x `8` fields)** | 248 | **`0/248` pass `B4` today (`217` `B1` across the remaining `6` integration fields [`186` slots] plus `16` `integration_type` and `15` `data_flow_direction` slots lacking direct evidence; `31` `B4` prose mismatches evenly split across `15` `integration_type` and `16` `data_flow_direction` slots; `B3` `Partial`/`Medium` on `4` `Vendor-claimed` iPaaS connectors: Zoho Zapier, HubSpot Zapier, Smartlead Zapier/Make, Customer.io Zapier).** Note `/software/[slug]/page.tsx` does **not** render integrations yet; only `/compare` or Stack Builder consumes `getPublishedIntegrations()`. | For Beta MVP: either omit `Vendor-claimed` iPaaS connectors and publish verified native/API core integrations (adding explicit `fact_evidence` or multi-field mapping + `verification_metadata_authorized` sign-off), **OR** defer `Integration` clearances to Phase 3E `/compare` unless needed by Stack Builder (`0/248` untouched for Dec 28 `/software` launch reduces Beta workload by **27%**). |
| **India Suitability (`8` records x `10` fields)** | 80 | **`17/80` pass `B4` (`inr_billing_supported`/`gst_invoice_supported` on `7` cross-border products where `null === null`, plus `data_residency_options` on `n8n`, `Zapier`, and `PostHog` = `3` exact matches).** Remaining `63` slots fail `B4` (`string_mismatch` between concise enum/`'confirmed'`/`'unknown'` values in `india_suitability.json` and full prose `claim_value` strings; `Zoho CRM` `inr/gst_supported` booleans fail `derivation_mismatch(null!=true)` because `derivationRule` checks `val === 'confirmed'` on a prose sentence!). Additionally, **`16` claims** on Batch 5 (`4` products x `4` claims: `GST`, `support_hours`, `support_region`, `INR`) are **`B3` (`Unable to verify` / `Partially supported`)**. | Distinguish honestly between *"Vendor verified not to disclose GST/INR -> normalized `'unknown'` verified against cited page"* vs unverified assertions; align `Zoho CRM` & cross-border derived/status fields cleanly in WP2 without upgrading unconfirmed foreign billing to `'confirmed'`. |
| **Provenance, Evidence Refs & Review Metadata** | 180 claims | **`B2` Missing JSON Provenance (`74/180` claims):** `Zoho CRM` (`28`), `Smartlead.ai` (`23`), `Customer.io` (`23`) have `0` JSON `reviewer_status` / `evidence_type` / `source_verification_status`, even though `docs/BATCH_2_EVIDENCE_AUDIT_MANIFEST.md` audits all `74`. Batch 3 & 5 (`106` claims) have `100%` JSON provenance, including **`11` page-level fallback citations** in Batch 5 (`PostHog`: `4`, `n8n`: `3`, `Zapier`: `3`, `Plausible`: `1`). **`manifest.mjs` Enforcement Gap:** Currently neither `validateGovernanceManifest()` nor `research_normalizer.mjs` inspects `reviewer_status`, `evidence_type`, `confidence`, or `verified_at` staleness! | 1. Port verified `BATCH_2` Markdown provenance fields into Batch 2 JSON cleanly (for shortlisted 3 only).<br>2. Update `research_normalizer.mjs` + `manifest.mjs` so Gate 2/3 code programmatically rejects missing/weak `reviewer_status` (`!= 'Verified against source'`), non-`High` confidence where disallowed, or stale `verified_at > 21` days! |

---

## 6. Source Rights and Permission Feasibility

### 6.1 Exact Source Register Hostname Mapping (`15` Actively Cited Hostnames + `1` Unlinked Canonical Redirect Target)

Every hostname referenced across the `8` shortlisted candidates maps directly to Section 6 and Section 6.1 of [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md):

| Shortlist Product | Exact Cited Hostname | Sec 6 Row | Dim 1 (Manual) | Dim 2 (API) | Dim 3 (Monitor) | Dim 4 (Extract) | Dim 5 (Internal Store) | Dim 6 (Commercial Pub.) | Final Decision & 6.1 API Posture |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Zoho CRM** | `www.zoho.com` | Row 1 | `Allowed` | `Permission req.` | `Restricted` | `Prohibited` | **`Allowed`** | **`Restricted`** | `approved_manual_only`; API Account-Holder only (§2.1 notes editorial synthesis / no TM infringement) |
| **Zoho CRM** | `help.zoho.com` | Row 38 | `Allowed` | `Not applicable` | `Restricted` | `Prohibited` | **`Allowed`** | **`Restricted`** | `approved_manual_only`; Sec 4 Terms bar scraping/copying |
| **HubSpot CRM** | `www.hubspot.com` | Row 9 | `Allowed` | `Permission req.` | `Restricted` | `Prohibited` | **`Allowed`** | **`Restricted`** | `approved_manual_only`; Account-holder API only |
| **HubSpot CRM** | `developers.hubspot.com` | Row 42 | `Allowed` | `Permission req.` | `Restricted` | `Prohibited` | **`Allowed`** | **`Restricted`** | `approved_manual_only`; §2.27 notes original editorial synthesis |
| **HubSpot CRM** | `legal.hubspot.com` | Row 78 | `Allowed` | `Not applicable` | `Restricted` | `Prohibited` | **`Allowed`** | **`Restricted`** | `approved_manual_only`; static India entity/legal terms |
| **Smartlead.ai** | `www.smartlead.ai` | Row 4 | `Allowed` | `Permission req.` | `Restricted` | `Prohibited` | **`Allowed`** | **`Restricted`** | `approved_manual_only`; §2.3 notes original analysis |
| **Smartlead.ai** | `api.smartlead.ai` | Row 5 *(also §1.4 -> Row 4)* | `Allowed` | `Permission req.` | `Restricted` | `Prohibited` | **`Allowed`** | **`Restricted`** | `approved_manual_only`; ReadMe REST API docs |
| **Smartlead.ai** | `helpcenter.smartlead.ai` | Row 40 | `Allowed` | `Not applicable` | `Restricted` | `Prohibited` | **`Allowed`** | **`Restricted`** | `approved_manual_only`; KB guides |
| **Customer.io** | `customer.io` | Row 6 | `Allowed` | `Permission req.` | `Restricted` | `Prohibited` | **`Allowed`** | **`Restricted`** | `approved_manual_only`; **explicitly bars unauthorized reproduction/scraping of site assets** |
| **n8n** | `n8n.io` | Row 69 | `Allowed` | `Permission req.` | `Restricted` | `Prohibited` | **`Allowed`** | **`Restricted`** | `approved_manual_only`; Sustainable Use License covers code, NOT marketing site |
| **n8n** | `docs.n8n.io` | Row 70 | `Allowed` | `Permission req.` | `Restricted` | `Prohibited` | **`Allowed`** | **`Restricted`** | `approved_manual_only`; instance API key required |
| **Zapier** | `zapier.com` | Row 66 | `Allowed` | `Permission req.` | `Restricted` | `Prohibited` | **`Allowed`** | **`Restricted`** | `approved_manual_only`; Terms §5 ban automated copying/monitoring |
| **Zapier** | `platform.zapier.com` | Row 67 | `Allowed` | `Permission req.` | `Restricted` | `Prohibited` | **`Allowed`** | **`Restricted`** | `approved_manual_only`; 301 redirector -> `docs.zapier.com` |
| **Zapier** | `docs.zapier.com` *(unlinked in `ev`)* | Row 68 | `Allowed` | `Permission req.` | `Restricted` | `Prohibited` | **`Allowed`** | **`Restricted`** | `approved_manual_only`; canonical Mintlify developer docs |
| **PostHog** | `posthog.com` | Row 8 | `Allowed` | `Restricted` | `Restricted` | `Perm. req.` | **`Allowed`** | **`Restricted`** | `approved_manual_only`; MIT code != site/pricing rights (§2.6 notes attributed factual analysis / no wholesale reproduction) |
| **Plausible Analytics** | `plausible.io` | Row 75 | `Allowed` | `Permission req.` | `Restricted` | `Prohibited` | **`Allowed`** | **`Restricted`** | `approved_manual_only`; AGPL/OSS code != hosted SaaS pricing rights |

### 6.2 Strict Separation of Rights & Legal Review Questions

1. **Access != Storage != Republication:** All `16` hostnames above allow human browser inspection (`Dim 1 = Allowed`) and internal factual recording (`Dim 5 = Allowed`), and **none** grant API-based market-research collection (`Dim 2` / §6.1 `Supports Public Research = No`). All **16** prohibit or restrict **`Dim 6` (Commercial Republication)**. As established in `docs/RESEARCH_PUBLICATION_RIGHTS_PILOT.md`, neither permissive `robots.txt` (`Smartlead.ai`, `PostHog`) nor open-source software licences (`PostHog` MIT, `n8n` Sustainable Use, `Plausible`) waive proprietary website Terms or trademark rights.
2. **Where Explicit Vendor/Publisher Permission Is Required:**
   - **Always required** for reproducing vendor prose, documentation guides, screenshots, or logos/trademarks, and for publishing `Customer.io` if legal review reads its broad *"prohibit unauthorized... reproduction... of site assets"* term strictly.
   - **Required for ALL 8 products** if legal review concludes that publishing clean-room non-copyrighted factual tables (vendor name, product name, URL, self-serve currency/price numbers, binary API/trial/India-entity facts, independently authored concise descriptions) breaches applicable website Terms of Use (`zapier.com` §5, `hubspot.com` §4.2, `zoho.com` §4, `posthog.com`, `n8n.io`, `plausible.io`, `smartlead.ai`) or EU/UK sui generis database rights (`Plausible` Estonia / `n8n` Germany).
3. **Specific Open Questions Requiring Qualified Legal Review (No Legal Conclusion Made Here):**
   - *Q1 (Contractual Enforceability vs Bare Factual Cataloguing):* Under Indian contract/copyright law and US/EU Terms governing browsewrap marketing pages (without creating an account or clicking through customer Terms), does compiling and publishing independent factual directories (bare plan prices, currencies, API availability, corporate entities) constitute restricted "reproduction/commercial exploitation" of website content or permissible nominative/factual reference?
   - *Q2 (EU Database Directive 96/9/EC Scope for `n8n` & `Plausible`):* Does manually extracting 4–5 self-serve pricing tiers from German (`n8n.io`) or Estonian (`plausible.io`) vendor pages trigger EU *sui generis* database extraction prohibitions under CJEU precedent?
   - *Q3 (Trademark Nominative Use):* Does plain-text rendering of product and vendor names (zero vendor logos are currently rendered in `/software` or `/software/[slug]`) satisfy nominative fair-use limits across India, US, and EU jurisdictions?

---

## 7. Schema and Provenance Remediation Estimates

### 7.1 Focused Shortlist Work vs Mass Batch 1–2 Backfill

Mass-backfilling all **275** unreviewed Batch 1 (`150`) and Batch 2 (`125`) `fact_evidence` rows—plus researching missing integration trigger models & API doc URLs for `19` Batch-1 records and resolving `6` broken `Clay` pricing plans—would consume **~65–85 researcher/engineering hours** across `2,414` governance slots before December freeze, jeopardizing core beta journeys.

Focusing strictly on the **8-product shortlist** cuts effort dramatically while resolving every validator gap:

| Remediation Work Package (Post-Legal Gate) | Scope Count | Estimated Effort | Justification |
| --- | --- | --- | --- |
| **WP2-A: Enforce Missing Governance Checks in Code (`research_normalizer.mjs`, `manifest.mjs`, `source_register.mjs`)** | `3` modules + gate tests | **4–6 hrs** | **Mandatory architectural fix.** Today `research_normalizer.mjs` drops `evidence_type`, `confidence`, `verified_at`, and `source_section`; `manifest.mjs` fails to reject unreviewed (`missing`), `Unable to verify`, `Partially supported`, or stale (`> 21d`) evidence! Also decide whether `manifest.mjs` supports strict enum/derivation normalization or whether claims must mirror exact normalized strings. |
| **WP2-B: Targeted Batch-2 JSON Provenance Backfill (`Zoho CRM`, `Smartlead.ai`, `Customer.io` only)** | `74` claims + `7` sources *(vs `275` across Batch 1–2)* | **3–4 hrs** | **Justified ONLY as a surgical 3-product backfill** (porting already-audited `BATCH_2_EVIDENCE_AUDIT_MANIFEST.md` determinations + `source_verification_status` + `access_method`), saving >70% effort vs full Batch 1–2 backfill. *(If `Customer.io` permission is declined, only `51` claims across `2` products remain!)* |
| **WP2-C: `Zoho CRM` INR Pricing & Missing Structured Claims (`name`, `category`, URLs, enums, quote nulls)** | `8` products (`~120–160` new/aligned claims for core + pricing, excluding integrations OR `+~60` if integrations included) | **8–12 hrs** | Closes `B1` (`name`, `category`, `product_url`, `vendor.website_url`, quote `listed_price: null` rules), strips `'Name: '` Batch-2 prefixes, aligns `Zoho CRM` INR tiers from `zoho.com`, and resolves `IndiaSuitability` status/boolean derivation alignment. |
| **WP2-D: December Primary-Source Freshness Re-Verification & Dual Review** | `6–8` products (`180` baseline claims; ~200–250 post-alignment) | **8–12 hrs** | Brings all shortlisted pricing, trial, API, and India fields to **`2026-12-*` (`<= 15` days old at RC freeze)** and produces clean `BATCH_5B` audit manifests with zero unresolved `Unable to verify` assertions masquerading as verified facts. |
| **Total Focused Shortlist Effort (if `Integration` table stays deferred on `[slug]`)** | **6–8 products** | **~23–34 hrs** *(~3–4.5 dev/researcher days)* | Achievable inside the Dec 3–11 Phase 5B window **provided the legal/rights decision lands by 2 Dec**. Full `31`-integration evidence backfill adds ~8–10 hrs if prioritized for Phase 3E `/compare` or Stack Builder. |

---

## 8. Beta Category Coverage Implications

With the recommended **8-product shortlist** (`7` Legal-Review gated + `1` Permission-Gated), the six canonical categories on `/software`, `/compare`, and `/stack-builder` take a specific **asymmetric shape**:

| Canonical GTM Category | Shortlist Count | Products | Public Beta UX & Feature Implications |
| --- | :---: | --- | --- |
| **1. CRM and Revenue Operations** | **2** | `Zoho CRM`, `HubSpot CRM` *(+ `Pipedrive` reserve)* | Supports category discovery, search, AND **meaningful India vs Global `/compare`** on CRM! |
| **2. Prospecting and Enrichment** | **0** *(Intentionally Unfilled)* | *(None: `ZoomInfo` quote, `Clay` broken pricing, `Apollo` directory Terms + 11M)* | **Critical UX implication:** `/software` Category Tab `"Prospecting and Enrichment (0)"` shows empty state; **Phase 3E `/compare`** cannot compare Prospecting tools; **Stack Builder `preset-prospecting-enrichment`** triggers on `outbound`/`account_based`/`hybrid` contexts (`src/lib/stack-builder/requirement-presets.ts` lines 269–307) — UI must gracefully show category gap notice instead of failing or returning unapproved `Apollo`/`Clay`/`ZoomInfo` records! |
| **3. Sales Engagement and Outbound** | **1** | `Smartlead.ai` | Supports discovery & detail page (`[slug]`); **`/compare` cannot run a peer 2-product comparison inside Sales Engagement** (`Smartlead` standalone unless `Instantly` Batch-1 rework + permission closes). |
| **4. Marketing Automation and ABM** | **1** *(Permission-Gated)* | `Customer.io` | If Peaberry Software grants permission -> `1` profile (still no peer `/compare` inside Marketing Automation). If permission is NOT granted -> **drops to `0`** for Dec 28 Beta (`Prospecting` + `Marketing Automation` both `0`; fallback requires admitting non-universe `Mautic` post-Beta or clearing `ActiveCampaign`). |
| **5. Workflow Automation** | **2** | `n8n`, `Zapier` | Supports full discovery AND strong **`/compare` pair (Open/Self-hosted EUR `n8n` vs SaaS Task USD `Zapier`)**. Covers both Stack Builder `workflow` preset and workflow blueprint proofing! |
| **6. Analytics and Attribution** | **2** | `PostHog`, `Plausible Analytics` | Supports full discovery AND strong **`/compare` pair (Full Product OS `PostHog` vs Lightweight Cookieless `Plausible`)**. Covers Stack Builder `analytics` preset! |

**Pricing Card UX Implication (`src/lib/catalogue/pricing.ts`):** Notice `formatStartingPrice()` strictly returns **`"Pricing varies"`** whenever a product's published paid plans contain `> 1` interval (`Monthly` AND `Annual`) or `> 1` billing basis (`Flat Rate` + `Per Volume`). In the shortlist, **only `Plausible Analytics`, `Zapier`, and `n8n` display a numeric starting price** if all paid plans are published (`Zoho CRM`, `HubSpot CRM`, `Smartlead.ai`, `Customer.io`, `PostHog` will display `"Pricing varies"` on `/software` cards unless standardized in a later UI enhancement or scoped carefully!).

**Roadmap Consistency Note (Read-Only Finding):** Existing [`docs/ROADMAP.md`](./ROADMAP.md) windows (`3–8 Dec` Data & publication readiness -> `9–14 Dec` Core beta journeys) remain mathematically viable **only** for a narrow shortlist **if legal direction clears by 2–3 Dec**. No dates in `docs/ROADMAP.md` are altered here; any slip in legal review shifts Phase 5B/5C into `9–14 Dec` and compresses `/compare` (marked *Conditional* in `docs/ROADMAP.md`) out of the Dec 28 Beta scope.

---

## 9. Risks, Dependencies, and Unresolved Questions

1. **Single Point of Dependency — Qualified Legal Review (`7/8` Shortlist Products):** If counsel determines clean-room factual cataloguing does **not** override commercial republication clauses in vendor Terms of Use, `7` `FEASIBLE_ONLY_WITH_LEGAL_REVIEW` candidates immediately convert to `FEASIBLE_ONLY_IF_PERMISSION_GRANTED`, making **December vendor outreach turnaround** the critical risk (25 days remaining until 24 Dec RC freeze).
2. **`Customer.io` Reproduction Clause & Category Attrition Risk:** Losing `Customer.io` without a replacement leaves `Marketing Automation and ABM` at `0` products on 28 Dec alongside `Prospecting and Enrichment` (`0`).
3. **`manifest.mjs` Validation Blind Spots:** Relying solely on existing `validateGovernanceManifest()` without adding `reviewer_status`, `confidence`, and `verified_at <= 21d` enforcement risks accidentally permitting unreviewed Batch-1/2 or stale `Unable to verify` records if human operators make a manifest mistake.
4. **Year-End SaaS Pricing Churn:** `n8n`, `HubSpot CRM`, `Zapier`, and `PostHog` frequently adjust limits/tiers late in Q4; November captures (`14–16 Nov`) cannot be trusted unrefreshed for a `28 Dec` launch.
5. **UX Degradation Under Empty Filter Tabs / Single-Tool Categories:** `Prospecting (0)`, `Outbound (1)`, and `Marketing Automation (0–1)` require clean UX messaging on `/software` and `/compare` (Phase 3E) and honest handling in Stack Builder `published_catalogue` mode.

---

## 10. Recommended Next Implementation Workstream (`Phase 5B WP2`)

Split strictly into **Decision Gate First, Execution Second**:

1. **Immediate Human / Legal Decision Gate (`29 Nov – 2 Dec`):**
   - Route Section 6.2 (`Q1`–`Q3`) to qualified legal counsel / project lead covering the **16 hostnames** (`15` actively cited + `docs.zapier.com`) across the 8-product shortlist, specifically testing clean-room objective factual cataloguing vs explicit vendor outreach.
   - Confirm whether `Customer.io` permission outreach is initiated (or accept `0` Marketing Automation for Beta MVP) and confirm `Prospecting = 0` Beta UX treatment.
2. **Bounded Technical Workstream `Phase 5B WP2` (`3 – 10 Dec`, triggered ONLY after Decision Gate):**
   - **Step 1 (Governance Engine Hardening):** Extend `research_normalizer.mjs` to preserve `reviewer_status`, `evidence_type`, `confidence`, `verified_at`, and `source_section`, and add fail-closed `reviewer_status === 'Verified against source'`, staleness (`verified_at` SLA), and unresolved-evidence checks to `manifest.mjs` + new Gate 2/3 unit tests.
   - **Step 2 (Focused Cohort Refresh & Backfill):** Re-verify the cleared subset (6–8 shortlisted products) with fresh `2026-12-*` timestamps; backfill Batch-2 JSON provenance strictly for shortlisted Batch-2 winners (`Zoho CRM`, `Smartlead.ai`, plus `Customer.io` if approved); reconcile `Zoho CRM` INR pricing tiers in `pricing_plans.json`; add direct identity/enum/quote-null claims cleanly; and update `docs/SOURCE_REGISTER.md` Section 6 Dimension 6 entries strictly backed by formal legal sign-off or written vendor consent.
   - **Step 3 (`Phase 5C` Controlled Manifest Build):** Populate `src/config/catalogue_governance.json` strictly for verified, Dim-6-cleared fields, run `build_catalogue_dataset.mjs` + all Gates 1–8 (`scan_production_artifacts.mjs` clean), and validate `/software` + `/software/[slug]`.

---

## 11. Explicit Go / No-Go Recommendation for Proceeding with Focused Verification

- **Current Verdict for Catalogue Publication:** **`NO-GO`** (`0 / 20` products clear `Dim 6` or `manifest.mjs` today; keep `catalogue_governance.json` empty).
- **Verdict for Focused Technical Verification (`Phase 5B WP2`) Today:** **`CONDITIONAL NO-GO UNTIL RIGHTS GATE SELECTION — READY TO EXECUTE IMMEDIATELY UPON LEGAL/OWNER SIGN-OFF.`**
  - **Do NOT proceed with bulk Batch 1–2 backfills (`275` records)** or un-gated December re-verification until the project owner selects:
    1. Counsel review of clean-room factual cataloguing for the **`7` `FEASIBLE_ONLY_WITH_LEGAL_REVIEW` shortlist items**, and/or
    2. Explicit permission outreach for **`Customer.io`** (`FEASIBLE_ONLY_IF_PERMISSION_GRANTED`) or any fallback vendor.
  - **Proceed immediately** once rights sign-off narrows the active target list to the cleared subset (`6–8` products across CRM, Outbound, Workflow, Analytics, and optional Marketing Automation), ensuring zero wasted verification hours before the **24 December 2026** Release Candidate freeze.
