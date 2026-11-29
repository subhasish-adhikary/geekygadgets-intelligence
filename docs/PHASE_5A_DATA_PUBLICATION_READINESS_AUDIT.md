# Phase 5A: Data and Publication Readiness Audit

- **Audit Date:** 29 November 2026
- **Public Beta Target:** 28 December 2026
- **Verified Repository Baseline:** `origin/main` at `14c0856baf0bf2c2f5674f82869498075bbdb659` (`Merge pull request #38 from subhasish-adhikary/test/phase-4-5-1-stack-builder-acceptance`)
- **Active Audit Workstream:** Branch `docs/phase-5a-data-publication-readiness-audit`
- **Authorization Boundary:** **Audit and planning only.** This document does **not** authorize publication of any product, pricing tier, integration claim, or signal record. `src/config/catalogue_governance.json` remains `{"version":"1.0.0","clearances":[]}` and all `src/data/catalogue/*.json` datasets remain empty (`0` published records).

---

## 1. Executive Summary

GeekyGadgets Intelligence has completed and deployed its core interactive **Stack Builder** workflow (`PR #35`, `PR #36`, `PR #38`) and aligned its delivery schedule to a **28 December 2026 Public Beta** (`PR #37`). However, the public software catalogue (`/software` and `/software/[slug]`) intentionally renders zero products because **0 of 30 universe candidate products and 0 of 4 non-universe rights-pilot products are currently eligible for public release.**

Programmatic inspection of the complete research corpus (`data/research/`, 35 JSON files), source governance register (`docs/SOURCE_REGISTER.md`), and manifest validation engine (`src/lib/governance/manifest.mjs`) identifies **three structural blockers** that prevent immediate publication clearance:

1. **Universal Commercial Republication Restriction (Dimension 6):** Across all **49 distinct hostnames** cited in the 170 `evidence_sources.json` entries (**42** across Batches 1–5 and **7** across the two internal signal pilots), **49 of 49 (100%)** carry **Dimension 6 (Commercial Republication) = `Restricted`** in `docs/SOURCE_REGISTER.md` (with `47` marked `approved_manual_only` for internal desk research and `2` marked `permission_required`). Across the entire Section 6 register (`78` rows), **0 hostnames** currently hold `Allowed` for commercial republication.
2. **Evidence Provenance & Freshness Deficits:** All **275** `fact_evidence` records in **Batch 1 (`150`)** and **Batch 2 (`125`)** — representing **56.7%** of the **485** product-batch evidence claims — lack `reviewer_status` and `evidence_type` fields in JSON (even though Batch 2 has a partial Markdown audit log). In addition, **Batch 5 (`139` claims)** contains **22 `Unable to verify`** and **9 `Partially supported`** claims, **Batch 3 (`71` claims)** contains **3 `Partially supported`** claims, **Clay** has **6 `Requires verification`** pricing plans, and all product research snapshots were captured on **12–16 November 2026** (**13–17 days old** on 29 November; **42–46 days old** by 28 December).
3. **Manifest-to-Corpus Schema Incompatibility (`validateGovernanceManifest()`):** Even if Dimension 6 legal rights were cleared today, **0 of 20 profiled products** pass the existing automated gate in `src/lib/governance/manifest.mjs`. Required product identifiers (`product.name`, `product.category`, `product.product_url`) and vendor identifiers (`vendor.website_url`, `vendor.hq_country`) either have **0 direct `fact_evidence` mappings** or fail strict string/array/derivation matching against prose `claim_value` strings (`20/20` failures on `api_status`, `deployment_type`, `trial_status`, `legal_contracting_entity`, `inr_billing_status`, `gst_invoice_status`, `support_region`, `support_hours`, and `india_data_coverage`; `0/78` passing integrations).

**Phase 5A Publication Verdict:** **NO-GO** for immediate publication clearance. **GO** to execute targeted **Phase 5B Verification, Schema Alignment, and Rights Clearance** on a prioritized Public Beta shortlist while keeping the public catalogue strictly behind fail-closed governance gates.

---

## 2. Verified Baseline & Corpus Reconciliation

### 2.1 GitHub & Vercel Production Baseline

| Milestone / PR | Merge / Head SHA | Merged Timestamp (UTC) | CI Verification | Vercel Deployment | Status in `main` |
| --- | --- | --- | --- | --- | --- |
| **PR #35** (Phase 4.5 WP2A API & DTO) | `843ab63a03c68e0279efc7a822cb9d4e2e987c29` | 2026-11-26 | Run `46043537470` (`success`) | `8K1QrYk8RnTKYFoVKMEKP8YJewH9` (`SUCCESS`) | Merged & Deployed |
| **PR #36** (Phase 4.5 WP2B Client UI) | `f88b0d9800a4820c29007c0fda0d807df74c65b1` | 2026-11-28T19:09:14Z | Verified on merge | `Dte2YNSgJXSLExmiRE9jjfcUn1my` (`success`) | Merged & Deployed |
| **PR #37** (28 Dec Beta Roadmap Alignment) | `475ddd94222a53b5ee90a73e4a81f5ccc3ffdf1b` | 2026-11-28T19:29:17Z | Verified on merge | `BTBBuxy97C6j1McLfA1zwHdVULpy` (`success`) | Merged & Deployed |
| **PR #38** (Phase 4.5.1 Acceptance & A11y Fixes) | `14c0856baf0bf2c2f5674f82869498075bbdb659` | 2026-11-29T13:00:13Z | Run `46265143227` (`success`) | `5JHZYCyf2gwnC5FFobGPa9Jsoiac` (`success`) | Merged & Deployed |

Open PRs on `origin/main` at audit start: **0**. Governance manifest (`src/config/catalogue_governance.json`) clearances: **0**. Published records across `src/data/catalogue/*.json`: **0**.

### 2.2 Corpus File & Record Accounting

Direct inspection of `data/research/` establishes **35 JSON files** on disk (**34** primary entity/evidence array files + **`1`** clustering index `data/research/buyer-pain-pilot/recurrence_clusters.json`):

| Dataset / Batch | Verified Dates | Vendors | Products | Pricing Plans | Integrations | India Suit. | Signals | Sources | Fact Evidence | Cluster Themes (+ Unclustered) | Primary JSON Records |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | ---: |
| **Batch 1** | 2026-11-12 | 5 | 5 | 44 | 19 | 5 | — | 25 | 150 | — | 253 |
| **Batch 2** | 2026-11-14 | 5 | 5 | 35 | 23 | 5 | — | 44 | 125 | — | 242 |
| **Batch 3** | 2026-11-15 | 3 | 3 | 17 | 15 | 3 | — | 13 | 71 | — | 125 |
| **Batch 5** | 2026-11-15..16 | 7 | 7 | 27 | 21 | 7 | — | 51 | 139 | — | 259 |
| **Subtotal (Product Batches)** | **2026-11-12..16** | **20** | **20** | **123** | **78** | **20** | **—** | **133** | **485** | **—** | **879** |
| **Public Signals Pilot** | 2026-11-13 | — | — | — | — | — | 8 | 7 | 8 | — | 23 |
| **Buyer-Pain Pilot** | 2026-11-14 | — | — | — | — | — | 30 | 30 | 30 | 5 themes (+5 unclustered refs) | 90 (+5) |
| **Corpus Grand Total** | **2026-11-12..16** | **20** | **20** | **123** | **78** | **20** | **38** | **170** | **523** | **5 (+5)** | **992 primary (+5 = 997 / 1,002 logical)** |

- **Documentation Discrepancies Identified During Reconciliation:**
  1. **File Count Header Note:** `src/lib/normalization/research_normalizer.mjs` comments reference `36` corpus files, whereas the actual workspace contains **35** JSON files (consistent with `docs/PHASE_3B_PUBLICATION_ELIGIBILITY_PREFLIGHT.md` §2.1, which counts 32 core product/evidence JSON files plus 3 pilot/cluster JSON files excluding `recurrence_clusters.json` vs including it).
  2. **Pricing Currency Mismatch in `docs/DATA_ARCHITECTURE_AUDIT.md`:** `docs/DATA_ARCHITECTURE_AUDIT.md` §4.4 states that `pricing_plans.json` contains *"USD (106 plans), INR (15 plans across Zoho CRM, Freshsales, and Pabbly Connect), EUR (2 plans)"*. Live inspection of all **123** `pricing_plans.json` rows proves the actual distribution is **108 `USD`**, **5 `EUR`** (`n8n`), **10 `null`** (`Workato` [4], `ZoomInfo` [3], `Customer.io` [1], `Make` [1], `June.so` [1]), and **`0 INR`**. (`Freshsales` [7], `Pabbly Connect` [7], and `Zoho CRM` [9] all record `currency: "USD"`, while INR billing support is documented only in `india_suitability.json` and `fact_evidence.json`.)
  3. **Cohort Tracker Reconciliation:** The initial 30-product GTM universe comprises **20 internally profiled products** (`Batch 1` [5], `Batch 2` [5], `Batch 3` [3], `Batch 5` [7]) plus **10 unprofiled candidates** (`2` Steering Committee conditional holds, `7` administrative factual-storage holds, `1` ToS prohibition/unknown-hostname block). Four additional **non-universe open/OSS products** (`Mautic`, `Activepieces`, `EspoCRM`, `Umami`) were evaluated alongside `PostHog` in `docs/RESEARCH_PUBLICATION_RIGHTS_PILOT.md` (prose Markdown only; `0` JSON records for those four). Note that earlier roadmap notes referencing "Batch 4" correspond to `docs/PHASE_2_BATCH_4_SOURCE_ELIGIBILITY_REVIEW.md`, which blocked all 10 remaining universe candidates from unapproved JSON ingestion.

---

## 3. Source Governance & Permission Findings (`docs/SOURCE_REGISTER.md`)

### 3.1 Full Section 6 Register Distribution (`78` Assessed Hostnames)

`src/lib/governance/source_register.mjs` parses **78 rows** from Section 6 of `docs/SOURCE_REGISTER.md`:

| Governance Dimension | Outcome Distribution Across 78 Section 6 Rows |
| --- | --- |
| **Final Decision (`finalDecision`)** | `approved_manual_only`: **69** \| `permission_required`: **2** \| `prohibited`: **4** \| `unknown`: **3** |
| **Dim 1 — Manual Research** | `Allowed`: **53** \| `Allowed (view only)`: **2** \| `Allowed (public pages only)`: **2** \| `Viewing: Allowed; Recording: Permission required`: **10** \| `Viewing: Allowed; Recording: Conditional (internal only)`: **4** \| `Restricted`: **4** \| `Unknown` / `Viewing: Unknown`: **3** |
| **Dim 2 — Public API / Feeds** | `Permission required`: **51** \| `Not applicable`: **21** \| `Allowed`: **3** \| `Restricted`: **1** \| `Unknown` / pending: **2** |
| **Dim 3 — Automated Monitoring** | `Restricted`: **61** \| `Prohibited`: **11** \| `Allowed`: **3** \| `Unknown`: **3** |
| **Dim 4 — Automated Extraction** | `Prohibited`: **73** \| `Permission required`: **2** \| `Unknown`: **3** |
| **Dim 5 — Factual Storage (Internal)** | `Allowed`: **53** \| `Permission required`: **14** \| `Conditional (Steering Committee)`: **4** \| `Prohibited`: **4** \| `Unknown`: **3** |
| **Dim 6 — Commercial Republication** | **`Allowed`: 0** \| `Restricted`: **59** \| `Permission required`: **12** \| `Prohibited`: **4** \| `Unknown`: **3** |

### 3.2 Corpus-Cited Hostname Posture (`49` Unique Hostnames Across `170` Source Records)

Every `exact_source_url` in `data/research/**/evidence_sources.json` maps to `docs/SOURCE_REGISTER.md`:

- **42 hostnames cited across Batches 1, 2, 3, and 5 (`133` source records):**
  - `approved_manual_only`: **42 / 42 (100%)**
  - **Dimension 5 (Factual Storage):** `Allowed` for internal evidence recording (`42 / 42`).
  - **Dimension 6 (Commercial Republication):** **`Restricted` for all 42 / 42 hostnames (100%)**.
  - **Unreferenced Source Rows (`9` of `133`):** Nine batch `evidence_sources.json` rows — including `3` distinct hostnames (`docs.apollo.io`, `www.june.so`, `docs.zapier.com`) plus 6 additional source entries across `www.clay.com`, `www.zoho.com`, `api.smartlead.ai`, `customer.io` (2), and `www.make.com` — are recorded in `evidence_sources.json` but not directly linked by any `fact_evidence.source_ids` array (meaning `fact_evidence` references **39** unique product hostnames while `evidence_sources.json` records **42**).
- **7 hostnames cited across Signal Pilots (`37` source records):**
  - Public Signals Pilot (`7` sources): `boards.greenhouse.io` (4), `jobs.lever.co` (2), `saasboomi.org` (1) — all `approved_manual_only`, `Dim 6: Restricted`.
  - Buyer-Pain Pilot (`30` sources): `community.hubspot.com` (5) and `news.ycombinator.com` (5) are `approved_manual_only` (`Dim 6: Restricted`); **`www.reddit.com` (12)** and **`github.com` (8)** are **`permission_required`** (`Dim 6: Restricted`).
- **5 Outside-Universe Rights-Pilot Hostnames (`docs/SOURCE_REGISTER.md` §8):**
  - `mautic.org`, `activepieces.com`, `espocrm.com`, and `umami.is` are rated **`Dim 6: Restricted`**; `docs.mautic.org` (Apache 2.0 documentation) is rated **`Dim 6: Permission required`** pending licence attribution/trademark clearance. Note that `source_register.mjs` currently parses Section 6 only and does **not** ingest Section 8 rows into automated manifest classification.

> [!IMPORTANT]
> **Critical Governance Rule:** Internal research clearance (`approved_manual_only` / `Dim 5 = Allowed`), technical access, factual accuracy, and `High` verification confidence do **not** grant commercial republication rights (`Dim 6`). Currently, **0 of 49** cited corpus hostnames clear Dimension 6 without either explicit vendor/publisher republication clearance or a formally approved legal determination covering clean-room public factual metadata.

---

## 4. Field-Level Publication Readiness Methodology & Manifest Compatibility

### 4.1 Six-State Field-Level Readiness Taxonomy

To plan Phase 5B/5C remediation cleanly without conflating factual verification with legal rights, every record field is classified into one of six mutually exclusive states:

| State | Code | Definition | Required Criteria to Exit State | Current Corpus Volume |
| --- | --- | --- | --- | --- |
| **1. Ready for Clearance** | `S1` | Verified factual value + complete JSON review provenance + passes `validateGovernanceManifest()` + `Dim 6` cleared | Explicit human sign-off adding record/field to `catalogue_governance.json` | **0%** (`0` fields) |
| **2. Rights-Blocked (Facts Ready)** | `S2` | Verified (`High` / `Verified against source`), schema-compatible in `manifest.mjs`, blocked solely by `Dim 6: Restricted` | Vendor republication grant **or** legal sign-off on clean-room public factual summary + Section 6 `SOURCE_REGISTER.md` update | **Minimal subset** (e.g., Batch 3/5 matching `description`, verified `listed_price` & `data_residency_options` claims) |
| **3. Schema / Normalization Blocked** | `S3` | Factually verified in corpus or prose, but fails `validateGovernanceManifest()` strict match/derivation rules | Add direct `fact_evidence` claims for `name`/`category`/URLs, align normalized enums/booleans, or refine structured comparator | **Majority of Batch 3 & 5 structured fields** (`20/20` products affected) |
| **4. Unreviewed Provenance Missing** | `S4` | Missing JSON `reviewer_status` and `evidence_type` (`Batches 1 & 2`) | Independent review & JSON backfill of `reviewer_status` and `evidence_type` (plus Markdown-to-JSON reconciliation for Batch 2) | **275 / 485** batch claims (`56.7%`) |
| **5. Unverified / Incomplete / Conflicting** | `S5` | Marked `Unable to verify`, `Partially supported`, `Requires verification`, `Unknown` required attributes, or fails `null_claim_invalid` | Fresh primary-source re-verification (`Batch 5` 22+9 claims, `Batch 3` 3 partial, `Clay` 6 pricing plans, `Batch 1` null triggers/API doc URLs) | **100+ structured claims** across Batches 1–5 |
| **6. Prohibited / Held / Internal Only** | `S6` | Admin factual-storage hold, Steering Committee conditional, ToS/WAF/technical block, or Internal-Only pilot corpus | Excluded from Public Beta unless hold resolved (`Lemlist`/`ActiveCampaign` or Phase 5+); pilots permanently non-catalogue | **10** unprofiled universe + **113** pilot records + **4** prohibited aggregators |

### 4.2 Aggregate `validateGovernanceManifest()` Field-Compatibility Diagnostic (`20` Profiled Products)

Running the exact comparison logic from `src/lib/governance/manifest.mjs` against all 20 internally profiled products demonstrates why **0 / 20 products can be published today even after legal clearance**:

| Entity & Field | Total Evaluated | Matches / Synthetic OK | Fails Verification Compatibility | Dominant Technical Blocker(s) |
| --- | ---: | ---: | ---: | --- |
| **Product `name`, `category`, `product_url`** | 20 products | **0** | **20 (100%)** | `no_direct_fact_evidence` (0 direct `fact_evidence` rows target these mandatory fields) |
| **Product `slug`, `vendor_slug`** | 20 products | 20 (`synthetic_ok`) | 0 | Synthetic identifiers (bypass direct evidence lookup) |
| **Product `description`** | 20 products | **12** (Batch 1 & 5) | **8** (Batch 2 & 3) | `string_mismatch` (`8` Batch 2/3 product descriptions differ from `fact_evidence.claim_value`) |
| **Product `primary_use_cases`** | 20 products | **5** (Batch 1) | **15** (Batch 2, 3, 5) | `array_elem_mismatch` (7), `array_len_mismatch` (3), `no_direct_fact_evidence` (5) |
| **Product `target_customer_segments`** | 20 products | **0** | **20 (100%)** | `array_elem_mismatch` (10), `no_direct_fact_evidence` (10) |
| **Product `deployment_type`, `trial_status`, `free_trial_available`** | 20 products | **0** | **20 (100%)** | `no_direct_fact_evidence` (15), prose vs canonical enum `string_mismatch` / `derivation_mismatch` (5) |
| **Product `api_status`, `api_available`** | 20 products | **0** | **20 (100%)** | `string_mismatch` / `derivation_mismatch` (15 prose claims != `"Documented Public API"`), `no_direct_fact_evidence` (5) |
| **Product `free_plan_available`** | 20 products | **1** | **19** | `no_direct_fact_evidence` (15), `derivation_mismatch(false!=true)` (4) |
| **Vendor `name`, `hq_country`, `website_url`** | 20 vendors | **0** | **20 (100%)** | `website_url`: `no_direct_fact_evidence` (20); `name`/`hq_country`: `no_direct_fact_evidence` (10–11) & prose `string_mismatch` (9–10) |
| **Pricing Plan `listed_price`** | 123 plans | **103** | **20** | `no_direct_fact_evidence` (14), `null_claim_invalid` (**6 Clay plans** in `Requires verification` cite dollar amounts in prose) |
| **Pricing Plan remaining 9 fields** (`plan_name`, `currency`, `billing_interval`, `billing_basis`, `minimum_seats`, `usage_limits`, `annual_commitment`, `tax_treatment`, `pricing_status`) | 123 plans each | **0** | **123 (100%)** | `no_direct_fact_evidence` (109–123 per field); `pricing_status` prose `string_mismatch` (14) |
| **Integration (all 8 fields)** | 78 integrations | **0** | **78 (100%)** | `target_name`, `target_product_name`, `trigger_model`, `plan_dependency`, `api_documentation_url`, `verification_status`: `no_direct_fact_evidence` (78); `data_flow_direction`: prose `string_mismatch` (53) / missing (25); `integration_type`: `string_mismatch` (25) / missing (53) |
| **India Suitability `inr_billing_supported`, `gst_invoice_supported`** | 20 records | **17** (`derived_match`) | **3** | `derivation_mismatch(null!=true)` where status is `confirmed` or evidence phrase doesn't confirm/deny boolean |
| **India Suitability `data_residency_options`** | 20 records | **6** (Batch 5 except Plausible) | **14** | `string_mismatch` (14 — normalized summaries differ from evidence strings) |
| **India Suitability remaining 7 fields** (`legal_contracting_entity`, `inr_billing_status`, `gst_invoice_status`, `support_region`, `support_hours`, `india_data_coverage`, `local_availability`) | 20 records each | **0** | **20 (100%)** | `string_mismatch` (20/20 on every field — enum values like `"confirmed"` / `"unknown"` do not match prose `claim_value` strings) |

**Total Publication-Ready Eligibility Today (Strict Automated Pipeline):** **`0 / 20` products**, **`0 / 523` claims**. Even relaxing provenance metadata (`Batch 1–2`) leaves every product failing mandatory top-level identity fields (`name`, `category`, `product_url`, `vendor.website_url`) and commercial republication (`Dim 6: Restricted`).

---

## 5. Product-by-Product Readiness Matrix

### 5.1 Internally Profiled Products (`20` Universe Candidates — Batches 1, 2, 3, 5)

All 20 products below currently hold `Internal only` publication status across **485** product `fact_evidence` records. No product clears Dimension 6 or `validateGovernanceManifest()` today.

| # | Product Name (`slug`) | Category | Batch (`Verified`) | Pricing Plans & Currencies | Integrations & API Docs | India Billing / GST / Local Availability | Fact Evidence (Review / Conf.) | Cited Hostnames (All `approved_manual_only`, `Dim 6: Restricted`) | Readiness State & Primary Blockers |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | **Freshsales** (`freshsales`) | CRM and Revenue Operations | Batch 1 (`2026-11-12`) | 7 Publicly listed (`7 USD`, **`0 INR`**) | 4 Verified (`4 null` trigger; `0` doc URLs) | INR: `confirmed` / GST: `confirmed` / Direct Indian Legal Entity | 29 (`29 unreviewed`; 28H / 1M) | `www.freshworks.com`, `developer.freshsales.io` | **S4/S3/S2** — Missing JSON review fields; null triggers & doc URLs; USD vs INR audit note; `Dim 6` |
| 2 | **Clay** (`clay`) | Prospecting and Enrichment | Batch 1 (`2026-11-12`) | 8 (1 Public, **6 Req. verif.**, 1 Custom; `8 USD`) | 5 Verified (`5 null` trigger; `0` doc URLs) | INR: `unknown` / GST: `unknown` / Cross-border SaaS | 30 (`30 unreviewed`; 19H / 11M) | `www.clay.com`, `developers.clay.com`, `university.clay.com` | **S5/S4/S2** — **6 pricing tiers fail `null_claim_invalid`** & need verification; unreviewed JSON; `Dim 6` |
| 3 | **Instantly** (`instantly`) | Sales Engagement and Outbound | Batch 1 (`2026-11-12`) | 14 (12 Public, 2 Custom; `14 USD`) | 3 Verified (`3 null` trigger; `0` doc URLs) | INR: `unknown` / GST: `unknown` / Cross-border SaaS | 34 (`34 unreviewed`; 30H / 4M) | `instantly.ai`, `developer.instantly.ai` | **S4/S3/S2** — Unreviewed JSON; null triggers & doc URLs; `manifest` mismatches; `Dim 6` |
| 4 | **Pabbly Connect** (`pabbly-connect`) | Workflow Automation | Batch 1 (`2026-11-12`) | 7 Publicly listed (`7 USD`, **`0 INR`**) | 3 Verified (`3 null` trigger; `0` doc URLs) | INR: `confirmed` / GST: `confirmed` / Direct Indian Legal Entity | 28 (`28 unreviewed`; 27H / 1M) | `www.pabbly.com`, `docs.pabbly.com` | **S4/S3/S2** — Unreviewed JSON; USD vs INR audit note; null triggers & doc URLs; `Dim 6` |
| 5 | **Mixpanel** (`mixpanel`) | Analytics and Attribution | Batch 1 (`2026-11-12`) | 8 (7 Public, 1 Custom; `8 USD`) | 4 Verified (`4 null` trigger; `0` doc URLs) | INR: `unknown` / GST: `unknown` / Cross-border SaaS | 29 (`29 unreviewed`; 27H / 2M) | `mixpanel.com`, `docs.mixpanel.com` | **S4/S3/S2** — Unreviewed JSON; null triggers & doc URLs; `manifest` mismatches; `Dim 6` |
| 6 | **Zoho CRM** (`zoho-crm`) | CRM and Revenue Operations | Batch 2 (`2026-11-14`) | 9 Publicly listed (`9 USD`, **`0 INR`**) | 5 (4 Verif., 1 Claimed; `4` doc URLs) | INR: `confirmed` / GST: `confirmed` / Direct Indian Legal Entity (Chennai+Mumbai) | 28 (`28 unreviewed` JSON; 25H / 3M) | `www.zoho.com`, `help.zoho.com` | **S4/S3/S2** — Unreviewed JSON (`BATCH_2` MD not in JSON); USD vs INR audit note; `desc` mismatch; `Dim 6` |
| 7 | **Apollo.io** (`apollo`) | Prospecting and Enrichment | Batch 2 (`2026-11-14`) | 7 Publicly listed (`7 USD`) | 4 (3 Verif., 1 Claimed; `3` doc URLs) | INR: `unknown` / GST: `unknown` / Cross-border SaaS | 24 (`24 unreviewed` JSON; 13H / 11M) | `www.apollo.io`, `knowledge.apollo.io` (+ unlinked `docs.apollo.io`) | **S4/S3/S2** — Unreviewed JSON; 11 Medium claims; unlinked source row; `desc` mismatch; `Dim 6` |
| 8 | **Smartlead.ai** (`smartlead`) | Sales Engagement and Outbound | Batch 2 (`2026-11-14`) | 6 Publicly listed (`6 USD`) | 4 (2 Verif., 2 Claimed; `2` doc URLs) | INR: `unknown` / GST: `unknown` / Cross-border SaaS | 23 (`23 unreviewed` JSON; 13H / 10M) | `www.smartlead.ai`, `helpcenter.smartlead.ai`, `api.smartlead.ai` | **S4/S3/S2** — Unreviewed JSON; 2 vendor-claimed integrations; `desc` mismatch; `Dim 6` |
| 9 | **Customer.io** (`customer-io`) | Marketing Automation and ABM | Batch 2 (`2026-11-14`) | 5 (4 Public, 1 Custom; `4 USD / 1 null`) | 5 (4 Verif., 1 Claimed; `4` doc URLs) | INR: `unknown` / GST: `unknown` / Cross-border SaaS | 23 (`23 unreviewed` JSON; 14H / 9M) | `customer.io` | **S4/S3/S2** — Unreviewed JSON; 1 null currency tier; `desc` mismatch; `Dim 6` |
| 10 | **Make** (`make`) | Workflow Automation | Batch 2 (`2026-11-14`) | 8 (7 Public, 1 Custom; `7 USD / 1 null`) | 5 Verified (`5` doc URLs) | INR: `unknown` / GST: `unknown` / Cross-border SaaS | 27 (`27 unreviewed` JSON; 19H / 8M) | `www.make.com`, `apps.make.com` | **S4/S3/S2** — Unreviewed JSON; 1 null currency tier; `desc` mismatch; `Dim 6` |
| 11 | **HubSpot CRM** (`hubspot-crm`) | CRM and Revenue Operations | Batch 3 (`2026-11-15`) | 6 Publicly listed (`6 USD`) | 5 (4 Verif., 1 Claimed; `4` doc URLs) | INR: `unknown` / GST: `unknown` / Direct Indian Legal Entity | 24 (`23 Verif., 1 Partial`; 23H / 1M) | `www.hubspot.com`, `developers.hubspot.com`, `legal.hubspot.com` | **S3/S2** — 1 Partial claim; `desc` & structured `manifest` mismatches; `Dim 6` |
| 12 | **Pipedrive** (`pipedrive`) | CRM and Revenue Operations | Batch 3 (`2026-11-15`) | 8 Publicly listed (`8 USD`) | 5 (4 Verif., 1 Claimed; `4` doc URLs) | INR: `unknown` / GST: `unknown` / Cross-border SaaS | 26 (`25 Verif., 1 Partial`; 25H / 1M) | `www.pipedrive.com`, `developers.pipedrive.com` | **S3/S2** — 1 Partial claim; `desc` & structured `manifest` mismatches; `Dim 6` |
| 13 | **ZoomInfo** (`zoominfo`) | Prospecting and Enrichment | Batch 3 (`2026-11-15`) | 3 **Custom / quote-based** (`3 null` currency) | 5 Verified (`5` doc URLs) | INR: `unknown` / GST: `unknown` / Cross-border SaaS | 21 (`20 Verif., 1 Partial`; 20H / 1M) | `www.zoominfo.com`, `api-docs.zoominfo.com` | **S5/S3/S2** — **0 public prices (`3 null`)**; 1 Partial claim; `manifest` mismatches; `Dim 6` |
| 14 | **Amplitude** (`amplitude`) | Analytics and Attribution | Batch 5 (`2026-11-15..16`) | 4 (2 Public, 2 Custom; `4 USD`) | 3 Verified (`3` doc URLs) | INR: `unknown` / GST: `unknown` / Cross-border SaaS | 20 (`16 Verif., 3 Unable, 1 Partial`; 16H / 3U / 1M) | `amplitude.com`, `www.amplitude.com` | **S5/S3/S2** — 3 Unable to verify + 1 Partial; `manifest` field gaps; `Dim 6` |
| 15 | **June.so** (`june`) | Analytics and Attribution | Batch 5 (`2026-11-15..16`) | 1 **Custom / quote-based** (`1 null` currency) | 3 Verified (`3` doc URLs) | INR: `unknown` / GST: `unknown` / Cross-border SaaS | 17 (`10 Verif., 4 Unable, 3 Partial`; 10H / 4U / 3M) | `help.june.so` (+ unlinked `www.june.so`) | **S5/S3/S2** — **Highest Batch 5 uncertainty (4 Unable, 3 Partial)**; `0` public prices; `Dim 6` |
| 16 | **n8n** (`n8n`) | Workflow Automation | Batch 5 (`2026-11-15..16`) | 5 (4 Public, 1 Custom; `5 EUR`) | 3 Verified (`2 Unknown` trigger; `3` doc URLs) | INR: `unknown` / GST: `unknown` / Cross-border SaaS | 21 (`17 Verif., 3 Unable, 1 Partial`; 17H / 3U / 1M) | `n8n.io`, `docs.n8n.io` | **S5/S3/S2** — 3 Unable + 1 Partial; 2 Unknown triggers; EUR currency handling; `Dim 6` |
| 17 | **Plausible Analytics** (`plausible-analytics`) | Analytics and Attribution | Batch 5 (`2026-11-15..16`) | 4 (3 Public, 1 Custom; `4 USD`) | 3 Verified (`3` doc URLs) | INR: `unknown` / GST: `unknown` / Cross-border SaaS | 20 (`16 Verif., 3 Unable, 1 Partial`; 16H / 3U / 1M) | `plausible.io` | **S5/S3/S2** — 3 Unable + 1 Partial; `data_residency_options` mismatch; `Dim 6` |
| 18 | **PostHog** (`posthog`) | Analytics and Attribution | Batch 5 (`2026-11-15..16`) | 5 (4 Public, 1 Custom; `5 USD`) | 3 Verified (`3` doc URLs) | INR: `unknown` / GST: `unknown` / Cross-border SaaS | 21 (`17 Verif., 3 Unable, 1 Partial`; 17H / 3U / 1M) | `posthog.com` | **S5/S3/S2** — 3 Unable + 1 Partial; MIT/OSS vs commercial site terms (`Dim 6`); `manifest` field gaps |
| 19 | **Workato** (`workato`) | Workflow Automation | Batch 5 (`2026-11-15..16`) | 4 **Custom / quote-based** (`4 null` currency) | 3 Verified (`3 Unknown` trigger; `3` doc URLs) | INR: `unknown` / GST: `unknown` / Cross-border SaaS | 20 (`16 Verif., 3 Unable, 1 Partial`; 16H / 3U / 1M) | `www.workato.com`, `docs.workato.com` | **S5/S3/S2** — **0 public prices (`4 null`)**; 3 Unable + 1 Partial; 3 Unknown triggers; `Dim 6` |
| 20 | **Zapier** (`zapier`) | Workflow Automation | Batch 5 (`2026-11-15..16`) | 4 (3 Public, 1 Custom; `4 USD`) | 3 Verified (`3` doc URLs) | INR: `unknown` / GST: `unknown` / Cross-border SaaS | 20 (`16 Verif., 3 Unable, 1 Partial`; 16H / 3U / 1M) | `zapier.com`, `platform.zapier.com` (+ unlinked `docs.zapier.com`) | **S5/S3/S2** — 3 Unable + 1 Partial; unlinked `docs.zapier.com`; `manifest` field gaps; `Dim 6` |

### 5.2 Unprofiled Universe Candidates (`10` Products — Batch 4 Source Eligibility Holds)

Per `docs/PHASE_2_BATCH_4_SOURCE_ELIGIBILITY_REVIEW.md` and `docs/SOURCE_REGISTER.md`, all 10 unprofiled candidates carry **`0` JSON records** and remain in **`S6` (Held / Prohibited)** until explicit governance clearances or alternative evidence channels are approved:

| Product | Category | Blocker Category | Specific Documented Blocker (`SOURCE_REGISTER.md` / Batch 4 Review) | Required Resolution Path |
| --- | --- | --- | --- | --- |
| **Lemlist** | Sales Engagement and Outbound | Conditional Internal Hold | Viewing allowed; recording & factual storage `Conditional (Steering Committee approval required)` on `www.lemlist.com` & `developer.lemlist.com` (`Dim 6: Restricted`) | Steering Committee sign-off for internal research; written permission for public use (defer from Beta MVP) |
| **ActiveCampaign** | Marketing Automation and ABM | Conditional Internal Hold | Viewing allowed; recording & factual storage `Conditional (Steering Committee approval required)` on `www.activecampaign.com` & `developers.activecampaign.com` (`Dim 6: Restricted`) | Steering Committee sign-off for internal research; written permission for public use (defer from Beta MVP) |
| **LeadSquared** | CRM and Revenue Operations | Admin Hold + WAF Block | Recording/factual storage `Permission required` (ToS §5.1 restrictive terms; WAF `403` on automation) (`Dim 6: Restricted`) | Formal written vendor permission or India legal entity consent (defer from Beta MVP unless strategic priority resolves hold) |
| **Lusha** | Prospecting and Enrichment | Admin Hold | Recording/factual storage `Permission required` (ToS §4 + strict Zero-PII / scraping prohibition) (`Dim 6: Restricted`) | Written vendor permission; strict no-personal-data boundary (defer) |
| **Hunter.io** | Prospecting and Enrichment | Admin Hold | Recording/factual storage `Permission required` (ToS §4.1 reuse restriction) (`Dim 6: Restricted`) | Written vendor permission (defer) |
| **Saleshandy** | Sales Engagement and Outbound | Admin Hold | Recording/factual storage `Permission required` (ToS §6 & §12; competitive/commercial restrictions) (`Dim 6: Restricted`) | Written vendor permission (defer) |
| **Outreach** | Sales Engagement and Outbound | Admin Hold | Recording/factual storage `Permission required` (ToS *Your Responsibilities* clause) (`Dim 6: Restricted`) | Written vendor permission (defer) |
| **WebEngage** | Marketing Automation and ABM | Admin Hold | Recording/factual storage `Permission required` (India MSA §3.8; public site terms unverified; India-relevant ABM vendor) (`Dim 6: Restricted`) | Counsel/vendor check of public site terms vs MSA (defer unless India ABM priority triggers clearance) |
| **Factors.ai** | Marketing Automation and ABM | Admin Hold + Broken Docs | Recording/factual storage `Permission required` (Customer Agreement §2.2(viii) / Website Terms §4; `docs.factors.ai` HTTP 404 / SSL mismatch; `unknown` decision) (`Dim 6: Unknown`) | Domain & legal terms resolution (defer) |
| **Brevo** | Marketing Automation and ABM | Legal / Unassessed Hold | ToS §5.4 / §8.2 restrictions; `www.brevo.com` and `developers.brevo.com` remain `unknown` in `SOURCE_REGISTER.md` (`Dim 6: Unknown`) | Complete Section 6 source-rights review + vendor clearance (defer) |

### 5.3 Non-Universe Publication Rights Pilot Products (`4` Open-Source / Public-Facing Subjects)

Evaluated alongside `PostHog` in `docs/RESEARCH_PUBLICATION_RIGHTS_PILOT.md` (`21–22 Nov 2026` Markdown desk research only; **`0` JSON records**, **`0` manifest clearances**):

| Product | Category | Software / Docs Licence | `SOURCE_REGISTER.md` §8 Status | Beta Candidacy Assessment |
| --- | --- | --- | --- | --- |
| **Mautic** | Marketing Automation and ABM | Software: `GPLv3`; Docs (`docs.mautic.org`): `Apache 2.0` (`CC BY-SA 4.0` community website assets; Open Source Collective nominative trademark use) | `mautic.org`: `approved_manual_only` (`Dim 6: Restricted`); `docs.mautic.org`: `permission_required` (`Dim 6: Permission required`) | **Strong post-audit Beta candidate** if ingested into structured JSON + Section 6 register + Apache 2.0 attribution workflow (provides clean open-source Marketing Automation coverage where Customer.io/Brevo/ActiveCampaign are restricted) |
| **Umami** | Analytics and Attribution | Software: `MIT` (`umami.is` marketing website/pricing remains proprietary) | `umami.is`: `approved_manual_only` (`Dim 6: Restricted`) | Secondary Analytics candidate (Analytics already has 4 universe profiles); requires vendor permission or factual clean-room policy for hosted cloud pricing |
| **Activepieces** | Workflow Automation | Software: `MIT` Core + Enterprise Edition; Docs MIT scope ambiguous | `activepieces.com`: `approved_manual_only` (`Dim 6: Restricted`) | Secondary Workflow candidate (Workflow already has `n8n`, `Pabbly Connect`, `Make`, `Zapier`, `Workato`) |
| **EspoCRM** | CRM and Revenue Operations | Software: `AGPLv3`; Docs & cloud Terms (`terms-of-service/`) proprietary with competitive/AI restrictions | `espocrm.com`: `approved_manual_only` (`Dim 6: Restricted`) | Defer; restrictive cloud Terms conflict with automated/AI commercial reuse |

### 5.4 Signal Pilot Corpora (`S6` — Permanently `Internal only`)

- **Public Signals Pilot (`2026-11-13`):** `8` signals, `7` sources (`boards.greenhouse.io`, `jobs.lever.co`, `saasboomi.org`), `8` `fact_evidence` records (`Internal only`). Purpose: GTM hiring & ecosystem demand validation only; **must never enter public catalogue datasets**.
- **Buyer-Pain Pilot (`2026-11-14`):** `30` signals, `30` sources (`www.reddit.com` [12], `github.com` [8], `community.hubspot.com` [5], `news.ycombinator.com` [5]), `30` `fact_evidence` records (`Internal only`), plus `5` themes and `5` unclustered refs in `recurrence_clusters.json`. Notably, `20 / 30` sources come from `permission_required` hosts (`www.reddit.com`, `github.com`); **permanently excluded from public catalogue publication**.

---

## 6. Evidence Gaps & Stale Records Analysis

1. **Temporal Staleness Window:** All 485 product evidence claims were verified between **12 November and 16 November 2026**. By **28 December 2026**, pricing tiers, usage allowances, free-tier limits, and regional residency commitments will be **42–46 days old** unless refreshed prior to launch freeze (24 December).
2. **Missing JSON Review Metadata (`275 / 485` Batch Claims = `56.7%`):**
   - **Batch 1 (`150` claims)** and **Batch 2 (`125` claims)** contain **0** `reviewer_status` and **0** `evidence_type` values in `fact_evidence.json`.
   - `docs/BATCH_2_EVIDENCE_AUDIT_MANIFEST.md` records an independent audit outcome of **`110 Verified against source` / `15 Partially supported`**, but those fields were never backfilled into `data/research/batch-2/fact_evidence.json` (and Batch 1 lacks both Markdown audit reconciliation and JSON fields).
3. **Unresolved Verification Uncertainty Across Batches 1, 3, and 5:**
   - **Clay (Batch 1):** **6 of 8 pricing plans** carry status `Requires verification` and fail `validateGovernanceManifest()` with `null_claim_invalid: Claim documents a concrete numeric price instead of an unlisted/quote-based state`.
   - **Batch 5 (`139` claims):** **22 `Unable to verify`** (`Confidence: Unknown`) and **9 `Partially supported`** (`Confidence: Medium`) — highest density on **June.so** (`4 Unable`, `3 Partial` of `17` claims) and uniform `3 Unable / 1 Partial` on the remaining 6 Batch 5 products (largely billing/GST/INR/tax items).
   - **Batch 3 (`71` claims):** **3 `Partially supported`** (`1` per product across HubSpot CRM, Pipedrive, ZoomInfo).
   - **Custom/Quote-Only Opaque Pricing (`10` plans):** `Workato` (`4/4` plans), `ZoomInfo` (`3/3` plans), `June.so` (`1/1` plan), plus Enterprise tiers on `Customer.io` (`1`) and `Make` (`1`) have `null` currencies and no transparent price bounds.
4. **Integration & API Documentation Deficits:**
   - **Batch 1 (`19` integrations across 5 products):** All **19** have `trigger_model: null` and **0** `api_documentation_url` links (`Freshsales`, `Clay`, `Instantly`, `Pabbly Connect`, `Mixpanel`).
   - **Batch 5 (`21` integrations):** `5` integrations carry `trigger_model: "Unknown"` (`Workato` [3], `n8n` [2]).
   - **Vendor-Claimed Integrations (`7` of `78`):** `Zoho CRM` (1), `Apollo.io` (1), `Smartlead.ai` (2), `Customer.io` (1), `HubSpot CRM` (1), `Pipedrive` (1) remain `Vendor-claimed` without independent API doc verification.
5. **India Suitability Verification Deficits:**
   - **INR Billing & GST Invoicing:** Only **3 / 20** products (`Freshsales`, `Pabbly Connect`, `Zoho CRM`) have `confirmed` INR billing and GST invoicing — and all three store **`USD`** (not `INR`) in `pricing_plans.json`. **17 / 20** record `inr_billing_status: "unknown"` and `gst_invoice_status: "unknown"`.
   - **Data Residency:** Only **1 / 20** (`Zoho CRM`, Chennai + Mumbai) confirms Indian data centers; **16 / 20** document US/EU/global or self-hosted options; **3 / 20** (`Freshsales`, `Pabbly Connect`, `June.so`) record `Unknown`.
6. **Unlinked Evidence Sources (`9` batch source rows):** `docs.apollo.io`, `www.june.so`, `docs.zapier.com`, plus 6 extra rows (`www.clay.com`, `www.zoho.com`, `api.smartlead.ai`, `customer.io` x2, `www.make.com`) sit in `evidence_sources.json` without any referencing `fact_evidence.source_ids`.

---

## 7. Permission Blockers & Unresolved Source Classifications

1. **Zero Section 6 Commercial Republication Clearances (`0 / 78`):** Every active vendor/documentation/community domain cited in the corpus has `Dim 6 = Restricted` (`59`), `Permission required` (`12`), `Prohibited` (`4`), or `Unknown` (`3`). This reflects the deliberately conservative baseline established in Phase 1/2 prior to counsel review or vendor outreach.
2. **Prohibited Third-Party Review / Social Sources (`4`):** `www.g2.com`, `www.capterra.com`, `www.trustradius.com`, `www.linkedin.com` (`Final Decision: prohibited`) — must remain permanently blocked from both manual research and automated ingestion.
3. **Unresolved Hostname Assessments (`3`):** `www.brevo.com`, `developers.brevo.com`, and `docs.factors.ai` remain `unknown` in `SOURCE_REGISTER.md`.
4. **Section 8 Pilot Exclusion from Automated Register Parser:** `source_register.mjs` parses Section 6 tables only (`78` rows). Any promotion of `Mautic` (`mautic.org` / `docs.mautic.org`), `Umami`, `Activepieces`, or `EspoCRM` requires adding their canonical hostnames into Section 6 with complete 6-dimension classifications.
5. **Missing Source Verification Metadata in Batches 1–2:** `evidence_sources.json` in Batch 1, Batch 2, and `public-signals-pilot` omit `access_method`, `metadata_verification_method`, `research_use_permission`, `reuse_restriction`, and `source_verification_status` fields that are enforced in Batches 3 & 5.

---

## 8. Recommended Manual Verification Priorities (28 December Public Beta Critical Path)

Given 29 days between **29 November** and **28 December**, attempting full clearance and verification of all 30 universe + 4 pilot products creates high delivery risk. Priorities should follow a strict **Beta Core Shortlist** approach:

- **Priority 0 — Legal / Governance Path & MVP Beta Shortlist Selection (Target: 30 Nov – 2 Dec):**
  - Determine with legal/project lead whether public beta entries rely on:
    - *(a)* Explicit written vendor republication clearances (outreach-gated; slower), **or**
    - *(b)* Counsel-approved clean-room factual cataloguing (published list prices, vendor legal names, official URLs, API documentation links, confirmed India billing/residency facts paraphrased strictly without copyrighted marketing copy or protected database extraction) recorded explicitly in `SOURCE_REGISTER.md` Dimension 6 + `catalogue_governance.json`, prioritizing **open-source / developer-transparent vendors** (`PostHog`, `Plausible Analytics`, `n8n`, plus potential `Mautic` JSON ingestion) and **high-India-relevance / transparent SaaS** (`Freshsales`, `Zoho CRM`, `Pabbly Connect`, `HubSpot CRM`, `Pipedrive`, `Make`, `Zapier`, `Apollo.io`, `Mixpanel`).
  - Defer opaque/adversarial/enterprise-quote products (`Workato`, `ZoomInfo`, `June.so`) and all `10` Batch-4 holds (`Lemlist`, `ActiveCampaign`, `LeadSquared`, `Lusha`, `Hunter.io`, `Saleshandy`, `Outreach`, `WebEngage`, `Factors.ai`, `Brevo`) until post-Beta unless customer demand specifically justifies clearance effort.
- **Priority 1 — JSON Provenance Backfill & `manifest.mjs` Structural Alignment (Target: 2–6 Dec):**
  - Backfill JSON `reviewer_status` and `evidence_type` for selected Batch 1 & Batch 2 products (reconciling `docs/BATCH_2_EVIDENCE_AUDIT_MANIFEST.md` into `data/research/batch-2/fact_evidence.json`).
  - Backfill Batch 1–2 `evidence_sources.json` verification fields (`access_method`, `source_verification_status`, etc.) and resolve the `9` unlinked source rows.
  - Resolve `Clay`'s `6` `Requires verification` pricing tiers (if Clay is included in the Beta shortlist), Batch 1 null `trigger_model` / missing `api_documentation_url` fields, and `pricing_plans.json` USD-vs-INR billing documentation alignment (`Freshsales`, `Pabbly Connect`, `Zoho CRM`).
  - Extend structured evidence generation + `manifest.mjs` compatibility so verified `name`, `category`, URL, enum (`api_status`, `deployment_type`, `trial_status`), `IndiaSuitability`, `PricingPlan`, and `Integration` fields pass deterministic Gate 1–5 checks cleanly.
- **Priority 2 — Freshness Re-Verification Sweep (Target: 7–11 Dec):**
  - Re-verify all shortlisted Beta products against official vendor pages/APIs (capturing `2026-12-*` timestamps across pricing, currency/INR billing, GST support, data residency, and `Unable to verify` items) and run an independent reviewer pass.
- **Priority 3 — Post-Beta Backlog (After 28 Dec):**
  - Revisit Batch 4 holds (`WebEngage`, `LeadSquared`, `Lemlist`, `ActiveCampaign`, etc.), enterprise quote-based listings (`ZoomInfo`, `Workato`, `June.so`), and remaining pilot subjects.

---

## 9. Data-Quality & Governance Risks

1. **Catalogue Population vs. Stack Builder Coupling Risk:**
   - **Current State:** Live `/stack-builder` (`PR #38`) executes deterministic blueprint/constraint rules in the Stack Builder engine; its UI was verified with `published_catalogue` mode intentionally aware of zero published products. Meanwhile, `/software` and `/software/[slug]` display the intentional empty state.
   - **Risk:** Launching a "Public Beta" with `/software` still displaying *"No software products are currently approved for publication"* weakens user trust unless at least a vetted, legally cleared **seed catalogue** (8–14 transparent GTM products across all 6 categories) clears Gates 1–8 cleanly — **without** relaxing a single governance check.
2. **Pressure to Relax Fail-Closed Gates Before 28 December:**
   - Because `0/20` products currently pass `manifest.mjs` without Phase 5B provenance/matching fixes, there is schedule temptation to loosen exact-match checks, skip `reviewer_status`, or flip `Dim 6` flags without documented rationale. Doing so would violate fail-closed publication guarantees and risk Gate 3/4 regressions or IP/ToS exposure.
3. **Documentation-vs-Data Drift:**
   - The `0 INR` vs `15 INR` pricing currency discrepancy in `docs/DATA_ARCHITECTURE_AUDIT.md`, un-synced `BATCH_2_EVIDENCE_AUDIT_MANIFEST.md` status, `36` vs `35` normalizer comment, and Batch 1–5 schema variance demonstrate that Markdown reports previously drifted from raw JSON state. Phase 5B should add automated CI checks verifying Markdown summaries against JSON ground truth where applicable.
4. **Pricing Volatility Across Year-End:**
   - SaaS vendors frequently revise pricing/plan limits in late November and December (`42–46` day drift window from mid-Nov). Publishing November snapshots unverified in late December risks displaying inaccurate prices on launch day.
5. **Internal-Only Data Leakage Surface:**
   - `notes`, verbatim `evidence_excerpt` strings, and `public_signals_pilot` / `buyer_pain_pilot` datasets (containing `www.reddit.com` and `github.com` `permission_required` references) must remain strictly server/research-only and verified absent from `.next/static` and `/software` / `/stack-builder` HTML/RSC payloads via `scripts/scan_production_artifacts.mjs` (Gate 6) and Gate 8 import-boundary tests.

---

## 10. Recommended Next Implementation Tasks (Roadmap to 28 December 2026)

Mapped cleanly to `docs/ROADMAP.md`:

1. **Task 5B.1 — Governance & Compatibility Engineering (`30 Nov – 4 Dec`):**
   - Document formal Dimension 6 clearance criteria in `docs/SOURCE_REGISTER.md` (written permissions and/or counsel-approved factual clean-room rules per host).
   - Align `manifest.mjs` / `research_normalizer.mjs` / structured `fact_evidence` generators so verified top-level identity fields, normalized enums, pricing plans, integrations, and India suitability records validate cleanly without lowering verification rigor.
   - Reconcile `docs/DATA_ARCHITECTURE_AUDIT.md` pricing currency documentation (`0 INR` stored vs INR billing status) and Batch 1–2 `evidence_sources.json` schemas.
2. **Task 5B.2 — Beta Shortlist Backfill & Dec Freshness Re-Verification (`5 – 11 Dec`):**
   - Lock the Beta shortlist (aiming for **8–14 products** spanning CRM, Prospecting, Sales Engagement, Marketing Automation, Workflow Automation, and Analytics — optionally adding clean-room `Mautic` JSON if cleared).
   - Backfill JSON `reviewer_status`, `evidence_type`, missing `api_documentation_url` / `trigger_model` fields, and `2026-12-*` re-verified pricing/India attributes.
3. **Task 5C — Controlled Governance Manifest & Seed Catalogue Publication Build (`12 – 14 Dec`):**
   - Populate `src/config/catalogue_governance.json` **strictly** for verified, Dim-6-cleared records and fields; run `build_catalogue.mjs` + all Gate 1–8 tests + Gate 6 artifact scan to generate non-empty public `src/data/catalogue/*.json`.
4. **Task 5D — Public Beta Core Journeys & Conditional Phase 3E / Phase 5 UI (`15 – 20 Dec`):**
   - Validate `/software` discovery and `/software/[slug]` product pages populated with cleared Beta records (including INR vs USD display clarity and transparent verification timestamps).
   - Deliver **Phase 3E Comparison** and at most **1–2 validated Stack Blueprints** only if Tasks 5B–5C close on schedule.
5. **Task 5E — Pre-Launch Validation & Release Freeze (`21 – 24 Dec`):**
   - Complete WCAG AA accessibility, responsive QA, live Chromium acceptance across `/`, `/software`, `/software/[slug]`, and `/stack-builder`, full security/artifact scans (`Gate 1–8`), and release-candidate freeze by **24 December**.
6. **Public Beta Launch (`28 Dec`):**
   - Explicit user authorization only; existing Vercel URL only.

---

## 11. Explicit Go / No-Go Criteria

### 11.1 Field & Record Governance Clearance Gate (Before Editing `catalogue_governance.json`)

Every single `(product, field)` entry added to `src/config/catalogue_governance.json` **must** satisfy **all** of the following:
- [ ] **Dimension 6 Cleared:** Every supporting hostname in `evidence_sources.json` has `Dimension 6 = Allowed` (via explicit written vendor/publisher clearance or documented clean-room factual determination in `docs/SOURCE_REGISTER.md` Section 6) and `finalDecision` permitting publication.
- [ ] **Independent JSON Review Complete:** Linked `fact_evidence` row in JSON has `reviewer_status = "Verified against source"`, explicit `evidence_type`, `confidence = "High"`, and does **not** use `Unable to verify`, `Partially supported`, or `Requires verification`.
- [ ] **Freshness SLA Met:** Both `verified_on` and (for pricing fields) `pricing_verified_on` are **<= 21 days old** at release-candidate freeze (i.e., verified **on or after 3 December 2026** for the 24 December RC freeze).
- [ ] **Strict Manifest Compatibility:** `validateGovernanceManifest()` passes with **zero** errors (`no_direct_fact_evidence`, `string_mismatch`, `derivation_mismatch`, `null_claim_invalid`, etc.).
- [ ] **Sanitization Verified:** Public value contains zero researcher `notes`, zero verbatim `evidence_excerpt` strings, zero PII, zero internal-only pilot signals, and preserves exact currency/unit semantics (`USD`/`EUR` not mislabeled `INR`).

### 11.2 Public Beta Release Gate (24 December Freeze / 28 December Launch)

- [ ] **Viable Cleared Catalogue Floor:** Minimum of **1 cleared product per active Beta category** (at least 6–10 verified, Dim-6-cleared products total) or an explicit user/product sign-off adjusting Beta scope.
- [ ] **Full Automated CI & Governance Pass:** `npm run lint`, `npm run typecheck`, `npm run test` (Gates 1–8), all corpus/normalizer validation scripts, `npx next build`, and `node scripts/scan_production_artifacts.mjs` pass cleanly on the RC commit.
- [ ] **Live Browser Acceptance:** End-to-end production Chromium verification passes across `/`, `/software`, cleared `/software/[slug]` detail pages, `/stack-builder`, and any shipped comparison/blueprint views at desktop (`1440x900`) and mobile (`390x844`) with zero console/page errors and WCAG AA compliance.
- [ ] **Explicit User Approval:** Written user go-ahead obtained prior to 28 December deployment on the existing Vercel URL.
