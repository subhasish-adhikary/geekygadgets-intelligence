# Phase 5B WP2A: Option C Clarification Workstream (`WP-C1`–`WP-C5`)

- **Workstream Document:** `docs/PHASE_5B_OPTION_C_CLARIFICATION_WORKSTREAM.md`
- **Date Prepared:** `2026-12-05`
- **Verified Repository Baseline:** `origin/main` at `5533a89fc8aa0bfefd74fb534705da16afdb29b6` (`Merge pull request #52 from subhasish-adhikary/docs/phase-5b-option-c-clarification-workstream`, merged `2026-12-05T05:13:43Z`; post-merge `CI` Run `47482735942` `completed` / `success`; Vercel `AhBCinix9CRngeoWFyNetnc8CwLf` `success`)
- **Primary Governance & Evidence References:**
  - [`docs/PHASE_5B_STAGE_2_AUTHORIZATION_DECISION_PACKET.md`](./PHASE_5B_STAGE_2_AUTHORIZATION_DECISION_PACKET.md) (Option C `DEFERRED PENDING CLARIFICATION`, §6.1, §8)
  - [`docs/PHASE_5B_STAGE_1_EVIDENCE_PACKET.md`](./PHASE_5B_STAGE_1_EVIDENCE_PACKET.md) (Stage 0/1 packet, §2–§6)
  - [`docs/PHASE_5B_STAGE_1_COMPLETION_REPORT.md`](./PHASE_5B_STAGE_1_COMPLETION_REPORT.md)
  - [`docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md`](./PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md)
  - [`docs/PHASE_5B_INDIVIDUAL_RIGHTS_DECISION_WORKSTREAM.md`](./PHASE_5B_INDIVIDUAL_RIGHTS_DECISION_WORKSTREAM.md)
  - [`docs/PHASE_5B_BETA_PRODUCT_SHORTLIST.md`](./PHASE_5B_BETA_PRODUCT_SHORTLIST.md)
  - [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) (v1.4.5, read-only baseline)
  - [`docs/PROJECT_STATUS.md`](./PROJECT_STATUS.md) & [`docs/ROADMAP.md`](./ROADMAP.md)
- **Authorization & Gate Posture:** **`DEFERRED PENDING CLARIFICATION` — INTERNAL PREPARATION ONLY.** Recording the Product Owner's **`WP-C1` Choice 1** scope election (`2026-12-05`, including `Customer.io` in future Stage 2 / Stage 3 qualified-counsel review on `ULQ-03`) does **not** authorize Stage 2 external routing, Stage 3 Qualified Legal Counsel engagement, or Stage 4 vendor/rights-holder outreach; does **not** resolve the legal question `ULQ-03`; keeps `WP-C1` open for its remaining factual/technical questions (`docs.customer.io` Terms/footer and registration vs avoidance, `customer.io/legal/usage-policy`, `MEA-07` & `Enterprise currency: null`); leaves `WP-C2`–`WP-C5` open/unselected; does **not** change any product rights decision (`8/8` remain `PENDING`, including `Customer.io = PENDING`) or `Prospecting & Enrichment` (`KEEP UNDER CONSIDERATION` / `PENDING`); leaves `docs/SOURCE_REGISTER.md` Dimension 6 unchanged (`16/16` registered shortlist hostnames `Restricted`); keeps `src/config/catalogue_governance.json` (`clearances: []`) and all `5` `src/data/catalogue/*.json` datasets empty (`0` published records); leaves `MEA-07` and `AMB-01`–`AMB-07` `UNRESOLVED`; and keeps **`Phase 5B WP2` strictly `Blocked / Gated`**.

---

## 0. Workstream Purpose, Evidence Classification Key & Ownership Boundaries

Under PR #51 (`56de981158c12a5b2178a56a43699c0796f1067b`), the Product Owner selected **Option C (`DEFERRED PENDING CLARIFICATION`)** on the Stage 2 Authorization Decision Packet, leaving five prerequisite clarification areas open before Stage 2 can be re-submitted for authorization, modification, or decline. This document consolidates verified repository facts, existing recorded evidence, contradictory-source disclosures, and bounded decision matrices across **Work Packages `WP-C1` through `WP-C5`**.

Every item across `WP-C1`–`WP-C5` separates five distinct evidentiary and governance categories:

1. **Verified Repository Fact:** Exact classifications, file paths, JSON/script rules, schema constraints, and counts observed directly in tracked repository files.
2. **Existing Recorded Evidence:** Primary-source URLs, clauses, dates, entities, screenshots, and DOM snapshots previously archived during repository profiling (`2026-11-11`–`2026-11-22`) and Stage 1 manual browser capture (`2026-12-02`–`2026-12-03`).
3. **Outstanding Factual Question:** Unverified, unquoted, or contradictory operational/documentary facts that remain open without inference.
4. **Product Owner Decision Required:** Business, scope, prioritization, budget, vendor-outreach authorization, or procedural elections reserved strictly to the Product Owner (preserving Gate §5.2 rule 4).
5. **Qualified Legal Counsel Determination Required:** Legal enforceability, copyright/database-right, trademark, or governing-law determinations reserved strictly to independent Qualified Legal Counsel (`Category 1`, Stage 3, only if separately authorized in a future Stage 2 decision).

No legal interpretations are stated here as established facts, no contradictory repository records are silently reconciled, no option is selected on the Product Owner's behalf, and no external communication or quotation request has occurred.

---

## WP-C1: `Customer.io` Clarification (`customer-io` / `prod_customerio` / `ven_customerio`)

### 1.1 Evidentiary Breakdown

- **Verified Repository Facts:**
  - **Gate Verdict & Controlled Status:** Classified as **`FEASIBLE_ONLY_IF_PERMISSION_GRANTED`** in `docs/PHASE_5B_BETA_PRODUCT_SHORTLIST.md` §4 item 4 (p. 122–132) and `docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md` §2.1 & §2.2 Record 4; current rights decision status is **`PENDING`**.
  - **Category Shortlist Position:** `Customer.io` is the **only** profiled/shortlisted product in **`Marketing Automation and ABM`** (`PHASE_5B_BETA_PRODUCT_SHORTLIST.md` §4 line 123, §8 line 291: `ActiveCampaign` requires Steering Committee approval; `WebEngage` and `Factors.ai` are on Administrative Factual-Storage Hold; `Brevo` is legally gated).
  - **Registered Hostname & Source Register Classification:** Single registered hostname **`customer.io`** (`docs/SOURCE_REGISTER.md` §2.4 lines 181–209, Section 6 Row 6 line 1950): `Dim 1 Manual Research = Allowed`, `Dim 2 Public API = Permission required`, `Dim 3 Automated Monitoring = Restricted`, `Dim 4 Automated Extraction = Prohibited`, `Dim 5 Factual Storage = Allowed`, `Dim 6 Commercial Republication = Restricted`, final decision `approved_manual_only`. Crucially, §2.4 omits any *"Original editorial synthesis"* note on `Dim 6` and states *"website terms prohibit unauthorized automated access, reproduction, or scraping of site assets"*. `SOURCE_REGISTER.md` §6.1 (line 2042) records **Track API & App API** as `Account-Holder API` (`Supports Public Research? = No`).
  - **`docs.customer.io` Registration Status:** Direct inspection of `docs/SOURCE_REGISTER.md` Section 6, Section 2, and Section 1.4 confirms **`docs.customer.io` is UNREGISTERED** (`0` Section 6 rows, `0` §2 profiles, `0` §1.4 subdomain mappings).
  - **Internal Research Corpus & Provenance Posture (`MEA-07`):** `data/research/batch-2/` holds `23` `fact_evidence` rows (`14 High`, `9 Medium`, `2026-11-14`; Markdown `docs/BATCH_2_EVIDENCE_AUDIT_MANIFEST.md` logs `20 Verified against source`, `3 Partially supported`, `0` removed), `5` pricing tiers (`Essentials` & `Premium` Monthly/Annual USD + `Enterprise` with `currency: null`), and `4` integrations (`Segment`, `Mixpanel`, `Webhooks`, `Snowflake`, plus `Vendor-claimed` `Zapier`; `PHASE_5B_BETA_PRODUCT_SHORTLIST.md` §4 lines 124–130). All `23` Batch-2 JSON rows lack `reviewer_status` / `evidence_type`, and all Batch-2 `evidence_sources.json` rows lack `source_verification_status` (`MEA-07` `UNRESOLVED`, gated behind `Phase 5B WP2`).

- **Existing Recorded Evidence (`EVD-LIVE-H09`, `Stage 1 Packet` §3.2 item 9 & §3.3D line 762):**
  - **Verification Status:** **`PARTIALLY_VERIFIED`** (`2026-12-02` PNGs `evd_live_customer_io_terms.png`, `evd_live_customer_io_docs_api.png` + `2026-12-03` remediation PNGs `evd_live_r2_h09_customer_io_aup.png`, `evd_live_r2_h09_customer_io_tos_entity.png`, `evd_live_r2_h09_customer_io_tos_sec2.png`, `evd_live_r2_h09_customer_io_tos_sec8.png` + `2` archived DOM snapshots `.txt`). Marked `PARTIALLY_VERIFIED` because Chrome DevTools viewport screenshots omit the omnibox and HTTP redirect hop trace (`§3.3A` tier 5 & `§3.3D` line 762).
  - **Primary Terms & AUP Captured:**
    - `https://customer.io/legal/terms-of-service` (`Revised: August 2026`, `Effective: November 2023`; entity `Peaberry Software, Inc. d/b/a Customer.io`, Beaverton, Oregon; `evd_batch2_customerio_legal_us` notes Delaware incorporation): **`Section 2 Intellectual Property Rights`** (`"You will not copy or store any portion of the Services other than for your personal, noncommercial use, without prior written permission from Customer.io..."` and bar on exploiting `"any of the Services in whole or in part"`) and **`Section 8 Restrictions (a)`** (`"prohibited from: (a) copying, modifying, reproducing, duplicating, publishing, licensing, or creating derivative works or improvements of the Services, or any material made available within the Services;"`).
    - `https://customer.io/legal/acceptable-use-policy` (`Revised: November 2024`, `Effective: November 2023`; anti-spam/messaging AUP).
    - `/legal/` navigation sidebar observed without a standalone `"Website Terms of Use"` document (`Stage 1 Packet` §3.2 item 9).
  - **Redirect Captured (`§3.2` / `§3.2C` #4 / `§3.3B`):** Navigating `https://customer.io/docs/api/` (registered under `src_batch2_customerio_api` on `customer.io`) redirected cross-hostname to **`https://docs.customer.io/integrations/api/customerio-apis/`** (`"About Customer.io's APIs - Customer.io Documentation"`, effective/updated date `NOT_STATED`).
  - **Documented Ambiguity (`AMB-07` = `UNRESOLVED`):** `Stage 1 Packet` §4.2 (line 805) records unresolved legal/governance ambiguity across ToS `§2`/`§8` applicability to factual tables, absence of separate `"Website Terms of Use"` on `/legal/`, and unregistered redirect target `docs.customer.io`.

- **Outstanding Factual Questions:**
  1. Whether `docs.customer.io` publishes a distinct Terms footer or shares `customer.io/legal/terms-of-service` (the `2026-12-02` screenshot captured API overview content without footer legal links archived in `.txt` snapshot form for `docs.customer.io`).
  2. Whether `customer.io/legal/usage-policy` (observed in `/legal/` sidebar navigation in `Stage 1 Packet` §3.2 line 476) contains website/content provisions beyond `Terms of Service` `§2`/`§8` and `Acceptable Use Policy`.
  3. Technical WP2 prerequisites remain unexecuted (`MEA-07` Batch-2 JSON provenance backfill of `23` claims; `Enterprise` tier `currency: null` null-claim handling or exclusion).

- **Product Owner Decisions & Scope Status (`WP-C1`):**
  1. **Customer.io Strategic Path (`Choice 1 Selected on 2026-12-05`):** Include `Customer.io` (`customer.io`) in the scope of a future Stage 2 / Stage 3 qualified-counsel review (`ULQ-03`), subject to a separate explicit Stage 2 Product Owner authorization decision. **Scope election only — Stage 2/3/4 remain Not authorized, `Customer.io` remains `PENDING`, and `ULQ-03` remains unanswered.**
  2. **Post-Counsel Contingency (Still Open):** If future authorized counsel review concludes `PERMISSION_REQUIRED` under `ULQ-03` and the Product Owner declines Stage 4 vendor outreach or defers `Customer.io`, confirm Beta acceptance of `Marketing Automation and ABM = 0` products on `/software`, `/compare`, and `/stack-builder` (or separately authorize post-Beta candidate evaluation such as `ActiveCampaign` / `Mautic`, noting neither is shortlisted today; `Shortlist` §8 line 291).
  3. **Unresolved Hostname Citation Decision (`Still Open`):** Determine whether `docs.customer.io` (redirect target of `customer.io/docs/api/`, currently unregistered in `docs/SOURCE_REGISTER.md`) should be registered in `SOURCE_REGISTER.md` or avoided in future citations (alongside resolving the remaining factual questions above: `docs.customer.io` Terms/footer verification, `customer.io/legal/usage-policy` provisions, and `MEA-07` Batch-2 provenance / `Enterprise` `currency: null` handling).

- **Qualified Legal Counsel Determinations Required (`Stage 3`, Only If Choice 1 Selected & Authorized):**
  - `ULQ-03` (`Stage 1 Packet` §6 & `Stage 2 Packet` §5.3): Whether `customer.io/legal/terms-of-service` `§2` / `§8(a)` (`"material made available within the Services"`) contractually prohibits compiling and commercially publishing `FIELD_MAPPING` bare pricing/API/residency facts from `customer.io` (and `docs.customer.io`), or whether written permission from `Peaberry Software, Inc.` (`Category 2`) is strictly mandatory.

### 1.2 Available Product Owner Choices for `Customer.io` (`Choice 1 Selected: Include in Future Qualified-Counsel Review Scope — 2026-12-05`)

#### Product Owner `WP-C1` Decision Record (`2026-12-05` — Scope Election Only)

- **Work Package:** `WP-C1` (`Customer.io` Clarification)
- **Product:** `Customer.io` (`customer-io` / `prod_customerio` / `ven_customerio`)
- **Selected Option:** **Choice 1**
- **Recorded Decision:** Include `Customer.io` in the scope of a future Stage 2 / Stage 3 qualified-counsel review, subject to a separate Stage 2 Product Owner authorization decision.
- **Relevant Legal Question:** `ULQ-03` (concerning the potential application of `Customer.io` Terms of Service Sections `2` and `8(a)` to commercial publication of `FIELD_MAPPING` factual information; legal question remains unanswered).
- **Current Product Rights Status:** **`PENDING`** *(unchanged across `Gate` §2.1 & §2.2 Record 4)*.
- **Decision Date (`YYYY-MM-DD`):** `2026-12-05`
- **Explicit Non-Authorization & Open-Items Notice:** This is a **Product Owner scope election only**. It does **not** authorize Stage 2 external routing (`DEFERRED PENDING CLARIFICATION`), Stage 3 legal counsel engagement (`Not authorized`), or Stage 4 vendor/rights-holder outreach (`Not authorized`), and does **not** answer `ULQ-03` or clear `customer.io` (`Dim 6 = Restricted`). `WP-C1` remains **open** for its remaining factual and technical questions (`docs.customer.io` Terms/footer verification and whether `docs.customer.io` should be registered or avoided in future citations, `customer.io/legal/usage-policy` provisions, and `MEA-07` Batch-2 provenance / `Enterprise` `currency: null` handling).

| PO Option | Status | Operational Implications (Repo-Supported) | Governance Implications (Repo-Supported) |
| --- | :---: | --- | --- |
| **Choice 1: Include `Customer.io` in future Stage 2 -> Stage 3 counsel review (`ULQ-03`)** | **`SELECTED` (`2026-12-05`)** | Counsel analyzes ToS `§2`/`§8(a)` alongside the other scoped products once Stage 2 is separately authorized (`Stage 1` PNGs/DOM snapshots for `H09` already remediated in §3.3). If counsel later clears bare-fact scope, post-gate WP2 still requires **~5 hrs** (`Shortlist` §4 line 131) to backfill `23` Batch-2 JSON rows (`MEA-07`), align prefixes/`Enterprise` `currency: null`, and refresh December pricing. Unresolved `docs.customer.io` registration vs avoidance and `usage-policy` checks remain open. | Scope election only — **Stage 2 remains `DEFERRED PENDING CLARIFICATION`**, and **Stage 3 counsel engagement & Stage 4 vendor outreach remain Not authorized**. Preserves `Customer.io` as `PENDING` (`Gate` §2.2 Record 4). Even under Choice 1, **Stage 4 vendor outreach remains unauthorized** unless counsel advises `PERMISSION_REQUIRED` AND the Product Owner subsequently issues a separate Stage 4 outreach authorization (`Workstream` §4 Stage 2 rule 3). |
| **Choice 2: Hold `Customer.io` for a separately authorized future Stage 4 vendor-consent decision (`Category 2`)** | *Not selected* | Excludes `customer.io` from `Stage 3` legal fees/questions for now; relies on direct outbound permission request to `Peaberry Software, Inc.` (`Stage 2 Packet` §7). Adds vendor-response lead time uncertainty relative to the `24 Dec` RC freeze (`Shortlist` §9 item 2 & §11). Technical WP2 work (~5 hrs) waits until written consent is obtained. | Would align with conservative `FEASIBLE_ONLY_IF_PERMISSION_GRANTED` classification (`Shortlist` §4, `Gate` Record 4) and require a **separate written Stage 4 Product Owner authorization** before contacting Peaberry Software, Inc. (`Workstream` §4 Stage 2 rule 3 & `Stage 2 Packet` §7). |
| **Choice 3: Defer `Customer.io` beyond the `28 December 2026` Public Beta (`DEFERRED`)** | *Not selected* | Cuts Batch-2 WP2 backfill load from `74` claims (`3` products) down to `51` claims (`Zoho CRM` + `Smartlead.ai`, saving ~5 hrs / >30% of Batch-2 backfill; `Shortlist` §7 line 275), reducing Beta `Marketing Automation and ABM` coverage to `0` products (`Shortlist` §8 line 291). | Would move `Customer.io` from `PENDING` to `DEFERRED` via Gate §5.2 closure without altering `customer.io` Dim 6 (`Restricted`) or contacting Peaberry Software, Inc. |

---

## WP-C2: Zapier Hostname Clarification (`zapier` / `prod_zapier` / `ven_zapier`)

### 2.1 Evidentiary Breakdown & Live Discrepancies

- **Verified Repository Facts:**
  - **Gate Verdict & Controlled Status:** **`FEASIBLE_ONLY_WITH_LEGAL_REVIEW`** (`Gate` §2.2 Record 6, `Shortlist` §4 item 6); status remains **`PENDING`**.
  - **Registered Hostnames & Source Register Rows (`3`):**
    1. `zapier.com` — Section 6 Row `66` (line 2010), `§2.51` (lines 1359–1381): `Dim 1/5 = Allowed`, `Dim 2 = Permission required`, `Dim 3 = Restricted`, `Dim 4 = Prohibited`, `Dim 6 = Restricted`, `approved_manual_only`.
    2. `platform.zapier.com` — Section 6 Row `67` (line 2011), `§2.52` (lines 1383–1403): `Dim 1/5 = Allowed`, `Dim 3 = Restricted`, `Dim 4 = Prohibited`, `Dim 6 = Restricted`, `approved_manual_only`. **Internal conflict:** Row 67 records `Dim 2 Public API = Permission required`, whereas `§2.52` (line 1396) records `Public API Access: Not applicable`.
    3. `docs.zapier.com` — Section 6 Row `68` (line 2012), `§2.53` (lines 1405–1427), `§6.1` (line 2073): `Dim 1/5 = Allowed`, `Dim 2 = Permission required`, `Dim 3 = Restricted`, `Dim 4 = Prohibited`, `Dim 6 = Restricted`, `approved_manual_only`; §6.1 registers **Zapier Platform CLI & Partner API** (`Account-Holder API`, `Supports Public Research? = No`).
  - **Evidence Linkage Asymmetry in `batch-5` JSON:** `data/research/batch-5/evidence_sources.json` defines `src_batch5_zapier_docs` (`docs.zapier.com`, `https://docs.zapier.com/platform/`, lines 619–631) with **`0` citing `fact_evidence` rows** (`Phase 5A` Finding #6), while `src_batch5_zapier_platform` (`platform.zapier.com`, `https://platform.zapier.com/`, lines 675–687) is actively cited by `evd_batch5_zapier_prod_api` (`data/research/batch-5/fact_evidence.json` line 2009: `API_status`).
  - **Hardcoded Validator Dependencies (`Critical Engineering Constraint`):**
    - `scripts/validate_batch_5_research.js` line 234 requires `registeredHostnames.size === 78`, line 244 includes `'platform.zapier.com'` in `permittedBatch5Hostnames`, and line 620 includes `'platform.zapier.com'` in `approvedDevHosts` for API claims.
    - `scripts/test_batch_5_validation.js` lines 602–610 (`Test 46`) tests rejection if `docs/SOURCE_REGISTER.md` Section 6 parses fewer than `78` hostnames (`| 78 |`).
    - Batch 1 and Batch 2 research validators similarly parse all `78` registered hostnames dynamically from Section 6.

- **Existing Recorded Evidence (`EVD-LIVE-H12`, `EVD-LIVE-H13`, `EVD-LIVE-H14`):**
  - **`EVD-LIVE-H12` (`zapier.com`) — `PARTIALLY_VERIFIED` (`§3.3D` line 765):** `2026-12-02` PNGs + `2026-12-03` remediation `4` PNGs + `3` `.txt` snapshots captured:
    - **Terms of Service (`https://zapier.com/legal/terms-of-service`):** `Posted Date: April 8, 2026`, `Effective Date: April 9, 2026`; entity `Zapier, Inc.` (Delaware corp; footer `© 2026 Zapier Inc.`). **Primary-source discrepancy vs legacy `SOURCE_REGISTER.md` §2.51:** Live **Section `5` is `"Our Security and Data Privacy Practices"`**, NOT anti-scraping; usage restrictions appear in **Section `4(b) Prohibited Use` (`(iii)`, `(v)`)**, **`Acceptable Use Policy`** (`Effective Date: October 15, 2025`), and **`Website Terms of Use`** (`https://zapier.com/legal/website-terms-of-use`, `Effective Date: October 1, 2020`, `1(c) Limited Site Content License`, `1(d) Trademarks`).
    - **Legacy URL `HTTP 404` & Replacement Document (`EVD-LIVE-H12`):** `https://zapier.com/legal/platform-developer-terms` returned **HTTP `404`** (`"The page you’re looking for can’t be found."`, `evd_live_zapier_com_platform_developer_terms_404.png`). Its live replacement linked from `https://zapier.com/legal` (`https://zapier.com/platform/tos` -> redirected to **`https://zapier.com/developer-platform/tos`**, `Last Updated: June 3, 2025`) was captured (`2.c. Restrictions (i)–(vii)`).
  - **`EVD-LIVE-H13` (`platform.zapier.com`) — `PARTIALLY_VERIFIED` (`§3.3D` line 766):** `2026-12-02` PNG duplicated `H14` (`212,423` bytes, `1927966600ba`, `NOT_VERIFIED`, preserved untouched); remediated `2026-12-03` with `2` distinct PNGs (`redirect`, `footer`) + `1` `.txt` DOM snapshot (`RootWebArea url="https://docs.zapier.com/integrations"` after navigating `https://platform.zapier.com/`). Shows live shift: `platform.zapier.com/` now redirects to **`https://docs.zapier.com/integrations`** (`"Zapier integration builder: developer documentation and guides"`, footer `Last modified on October 9, 2026`, `© 2026 Zapier Inc.`), rather than historical `/platform/`. Still `PARTIALLY_VERIFIED` because viewport PNGs omit the browser omnibox proving the wire-level redirect hop.
  - **`EVD-LIVE-H14` (`docs.zapier.com`) — `PARTIALLY_VERIFIED` (`§3.3D` line 767):** Navigating `https://docs.zapier.com/platform/` also redirected to **`https://docs.zapier.com/integrations`** (top page date `NOT_STATED`, footer `Last modified on October 9, 2026` covered in `r2_h13` footer PNG, `Legal` links `https://zapier.com/legal`).
  - **Documented Ambiguities (`UNRESOLVED`):** **`AMB-01`** (`§2.52` vs Row 67 `Dim 2` conflict, redirect shift to `/integrations`, legacy `404` -> `/developer-platform/tos`, unlinked `src_batch5_zapier_docs`) and **`AMB-03`** (`Zapier Inc.` vs `Zapier, Inc.` punctuation variance).

- **Exact Repository Citations Potentially Requiring Retirement or Correction After a Future Decision (`No Edits Authorized Here`):**

  | Layer | Exact File & Line / Location | Legacy Reference Observed | Potential Future Post-Decision Action *(Gate / WP2 Only)* |
  | --- | --- | --- | --- |
  | **Batch-5 Data** | `data/research/batch-5/fact_evidence.json` (line 2009: `evd_batch5_zapier_prod_api`) | `source_id: "src_batch5_zapier_platform"` | Re-point to `src_batch5_zapier_docs` (if retiring `platform.zapier.com` citations) & refresh `verified_at` |
  | **Batch-5 Data** | `data/research/batch-5/evidence_sources.json` (lines 619–631 `src_batch5_zapier_docs`; lines 675–687 `src_batch5_zapier_platform`) | `docs.zapier.com/platform/` (redirects to `/integrations`); `platform.zapier.com/` | Update canonical URL `/platform/` -> `/integrations` and add `developer-platform/tos`; remove/mark deprecated `src_batch5_zapier_platform` only if Choice 2 selected |
  | **Data Generator** | `scripts/generate_batch_5_research.js` (lines 1861, 1917–1921, 3968) | `src_batch5_zapier_docs` (`/platform/`), `src_batch5_zapier_platform`, `evd_batch5_zapier_prod_api` | Synchronize with `batch-5` JSON updates |
  | **Validator / Test** | `scripts/validate_batch_5_research.js` (lines 234, 244, 620) & `scripts/test_batch_5_validation.js` (lines 602–610) | Requires `78` SR §6 hostnames; lists `'platform.zapier.com'` | Only modify if `SOURCE_REGISTER.md` Row 67 is removed from §6 (`78` -> `77` across suite); **not** needed if Row 67 stays registered as a historical redirector while only JSON citations migrate |
  | **Source Register** | `docs/SOURCE_REGISTER.md` (§2.51 line 1368; §2.52 lines 1383–1403; §2.53 lines 1411–1414; Row 67 line 2011) | Cites ToS `Section 5`, legacy `zapier.com/legal/platform-developer-terms` (`404`), `/platform/` destination, and `§2.52` `Not applicable` vs Row 67 `Permission required` | Update in an authorized **Stage 5** SR PR only after legal/PO closure (`AMB-01` & §3.2C #6) |
  | **Historical & Gate Docs** | `docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md` (lines 52, 174–192), `docs/PHASE_5B_STAGE_1_EVIDENCE_PACKET.md` (§2/§6), `docs/PHASE_5B_BETA_PRODUCT_SHORTLIST.md` (lines 150–154, 216, 246), `docs/PHASE_5A_DATA_PUBLICATION_READINESS_AUDIT.md` (line 164), `docs/BATCH_5_EVIDENCE_AUDIT_MANIFEST.md` (lines 49, 182), `docs/PHASE_2_SOURCE_ASSESSMENT.md` (lines 353–373), `docs/PHASE_2_BATCH_5_MANUAL_PRODUCT_PROFILES.md` (lines 131, 135), `docs/PHASE_1_2_PRODUCT_UNIVERSE.md` (line 101) | Legacy `platform.zapier.com` citation / `zapier.com/legal/platform-developer-terms` / `Section 5` references | Historical Phase 1/2/Stage 1 records preserve audit provenance; update Gate §2.2 / `manifest` only during authorized Stage 5 / WP2 execution |

- **Outstanding Factual Questions & Counsel/PO Ownership:**
  - *PO Decision Required:* Choose between Choice 1 (retain `platform.zapier.com` in counsel scope) or Choice 2 (retire `platform.zapier.com` citations in favor of `docs.zapier.com` during WP2, and specify whether Row 67 stays archived as a historical redirector vs removed from SR §6).
  - *Counsel Determination Required (`ULQ-10` reconciled with §3.2C):* Confirm whether citing Zapier's public API existence (`API_status`) implicates `zapier.com/developer-platform/tos` (`2.c`) when `docs.zapier.com/integrations` hosts the target docs, alongside `zapier.com/legal/terms-of-service` (`4(b)`), `Website Terms` (`1(c)`/`1(d)`), and `AUP`.

### 2.2 Available Product Owner Choices for Zapier Hostnames (`No Selection Made`)

| PO Option | Operational & Validation Implications | Governance & Legal Implications |
| --- | --- | --- |
| **Choice 1: Retain `platform.zapier.com` in future Stage 2 -> Stage 3 counsel scope alongside `zapier.com` & `docs.zapier.com`** | Zero pre-counsel changes needed to `batch-5` JSON (`evd_batch5_zapier_prod_api` stays on `src_batch5_zapier_platform`) or `validate_batch_5_research.js`. Requires briefing counsel on `AMB-01` (live redirect shift to `docs.zapier.com/integrations`, `§2.52` vs Row 67 `Dim 2` mismatch, and HTTP `404` on `/legal/platform-developer-terms`). | Evaluates all `3` registered Zapier hostnames (`Rows 66–68`) explicitly under Gate §5.2 rule 3. Cannot infer `docs.zapier.com` clearance from `platform.zapier.com` (or vice versa); still requires post-gate WP2 cleanup of legacy `/platform/` URLs and `404` developer-terms link. |
| **Choice 2: Retire `platform.zapier.com` citations in favor of canonical `docs.zapier.com`** | In future **authorized WP2**, migrates `evd_batch5_zapier_prod_api` from `src_batch5_zapier_platform` -> `src_batch5_zapier_docs` and updates `docs.zapier.com/platform/` -> `docs.zapier.com/integrations`. If Row 67 remains in `SOURCE_REGISTER.md` §6 as a historical/retired redirector (`Dim 6 = Restricted`), `validate_batch_5_research.js` (`78` hostnames) stays intact; if Row 67 is removed from §6, synchronized updates to `validate_batch_5_research.js`, `test_batch_5_validation.js`, and Batch 1–2 `78`-hostname checks are required. | Simplifies future counsel & Stage 5 closure scope to **`zapier.com` (Row 66) + `docs.zapier.com` (Row 68)** (`Workstream` §5 SC-3 explicitly anticipates retiring the legacy redirect citation in favor of the canonical destination). Does **not** bypass legal review of `zapier.com/developer-platform/tos` or `docs.zapier.com`. |

---

## WP-C3: Qualified Counsel Selection Requirements (`Stage 2 §5.1 Checklist`)

Extracted verbatim in scope from [`docs/PHASE_5B_STAGE_2_AUTHORIZATION_DECISION_PACKET.md`](./PHASE_5B_STAGE_2_AUTHORIZATION_DECISION_PACKET.md) §5.1, cross-checked against §5.3 `ULQ-01` and [`docs/PHASE_5B_STAGE_1_EVIDENCE_PACKET.md`](./PHASE_5B_STAGE_1_EVIDENCE_PACKET.md). **No law firm is named, recommended, or contacted here.**

### 3.1 Multi-Jurisdictional & Credential Checklist

| Requirement / Jurisdiction | Source Basis in Repository / Archived Stage 1 Artifacts | Explicit vs Needs PO / Counsel Confirmation |
| --- | --- | --- |
| **1. Core Counsel Qualification & Independence** | Gate §4 (`Category 1`), Workstream §2.1, Stage 2 §5.1 items 1 & 3: duly licensed commercial SaaS/IP/copyright/database-right/trademark practitioner(s); formal conflict check independent of all `8` vendors prior to briefing; authorized to issue signed/documented memo for Gate §4 Field #12. | **Explicit in governance docs;** specific bar-admission structure (single multi-office firm vs lead counsel + local co-counsel) is **unprescribed** and requires PO confirmation. |
| **2. India** | Indian Contract Act & Copyright/Trademark law: site operator context (`geekygadgets-intelligence`), `Zoho` India row (`ZOHO CORPORATION PRIVATE LIMITED`, Governing Law — Laws of India, Chennai jurisdiction; `EVD-LIVE-H01`), and `HubSpot` `jst-india §5` (`HubSpot India Private Limited`, `CIN: U62099KA2024FTC187995`, contracts on/after `2025-07-14`, laws of India; `EVD-LIVE-H05`). | **Explicit** across Stage 1 §3.2 (`H01`, `H05`), Gate §2.2, and Stage 2 §5.1/§5.3 (`ULQ-01`, `ULQ-02`, `ULQ-05`). |
| **3. United States — California** | `Zoho` US contracting row (`Zoho Corporation`, Laws of California / Northern California; `EVD-LIVE-H01`) and `PostHog` Terms Clause `12` (`PostHog Inc.`, California / San Francisco County courts; `EVD-LIVE-H15`), plus federal `Feist` & nominative fair use. | **Explicit** in Stage 1 §3.2 (`H01`, `H15`) & §3.3C #7 (`r2_h15_posthog_terms_sec12.png`). |
| **4. United States — Delaware** | Corporate entities `Zapier, Inc.` (Delaware corporation; `EVD-LIVE-H12`) and `Peaberry Software, Inc.` (`Customer.io` Delaware incorporation summarized in `evd_batch2_customerio_legal_us`; Stage 1 Packet §2 Product 4 line 177). | **Corporate entity state explicit;** exact governing-law clause inside `Zapier` ToS (`EVD-LIVE-H12`) and `Customer.io` ToS (`EVD-LIVE-H09`) was not separately transcribed in Stage 1 §3.2 summaries — **requires counsel verification** on full Terms text/snapshots. |
| **5. United States — Massachusetts *(Direct Competence or Local Co-Counsel)*** | **Direct Massachusetts legal competence OR appropriately qualified Massachusetts local co-counsel** covering **`HubSpot, Inc.` (Massachusetts)** (`Stage 1 Packet` §3.3C row #26 noting `Customer Terms of Service §11.2 Contracting Entity; Applicable Law; Additional Terms`, plus archived Stage 1 DOM snapshots for `Website Terms of Use §10.3` and `Developer Terms` naming laws of the Commonwealth of Massachusetts and Boston, Massachusetts venue/jurisdiction). | **Preserved explicit requirement (`Stage 2 Packet` §5.1); limitation flagged:** `Gate` and `Workstream` do not prescribe local-bar co-counsel mechanics, and verbatim Massachusetts governing-law/venue text sits in archived `.txt` snapshots (`§3.3B`) rather than Packet §3.2 prose; **PO must confirm direct vs local co-counsel coverage before engagement**. |
| **6. United States — Oregon** | `Peaberry Software, Inc. d/b/a Customer.io` Beaverton, Oregon address (`EVD-LIVE-H09`; Stage 1 Packet §3.2 line 475), plus federal `Feist` & nominative fair use. | **Principal address explicit (`Stage 1 Packet` §3.2 line 475);** governing-law clause inside `customer.io/legal/terms-of-service` not quoted in §3.2 summary prose (**confirm scope vs Delaware if `Customer.io` included under Choice 1**). |
| **7. Australia / New South Wales** | `Smartlead.ai` / `521 Products Pty Ltd` Terms (`19 May 2026`) Clause `19.9` & `20.21` (`State means New South Wales`, Australia; `EVD-LIVE-H06`, `r2_h06_smartlead_governing_law.png`). | **Explicit** in Stage 1 §3.2 (`H06`) & §3.3C #33. |
| **8. England and Wales** | `n8n` `Self-Serve Terms` (`26 October 2026`) Clause `9.1` (`"governed by the laws of England and Wales and subject to the exclusive jurisdiction of the courts of London, England"`; `EVD-LIVE-H10`, `r2_h10_n8n_sec9_1_law.png`). | **Explicit in live `EVD-LIVE-H10` capture; repository tension flagged (`Stage 2 Packet` §2.3 #3):** `Gate` Record 5 and `Workstream` §3 framed `n8n` around German/EU law without mentioning Clause `9.1` England & Wales law (**PO/Counsel must confirm UK coverage**). |
| **9. Germany and Estonia** | `n8n GmbH` Berlin corporate registration (`HRB 212509 B`, Germany; `EVD-LIVE-H10`) and `Plausible Insights OÜ` (`14856094`, Tallinn, Estonia; `plausible.io/terms` `Liability` Estonian law & courts; `EVD-LIVE-H16`, `r2_h16_plausible_liability_date.png`). | **Explicit** across `Gate` Records 5 & 8, `Workstream` §3, and Stage 1 §3.2 (`H10`, `H16`). |
| **10. EU Database Directive `96/9/EC`** | *Sui generis* database extraction scope for `n8n.io` / `docs.n8n.io` (German establishment vs UK Clause `9.1` overlap) and `plausible.io` (Estonia; `Gate` `Q2`, `Workstream` §3–§4, `ULQ-04`). | **Explicit** across `Gate`, `Workstream`, and `ULQ-04`; post-Brexit UK vs EU interface requires counsel analysis (`Stage 3`). |

### 3.2 Procedural Selection Checklist for Product Owner (`No Firm Pre-Selected`)
- [ ] Confirm selection process (internal RFP, panel counsel, lead firm + local co-counsel model).
- [ ] Confirm explicit competence across all `10` rows above (adjusting Delaware/Oregon if `Customer.io` Choice 2/3 excludes it from counsel scope).
- [ ] Confirm direct Massachusetts admission OR qualified Massachusetts local co-counsel for `HubSpot, Inc.` (`Website Terms §10.3`, `Developer Terms`, `Customer ToS §11.2`).
- [ ] Require vendor conflict-of-interest clearance covering all approved vendors before sharing private archive files.
- [ ] Confirm engagement format outputs satisfy Gate §4 (`13` mandatory metadata fields) and Gate §5.2 (`9` scope bindings).

---

## WP-C4: Budget and Timing Inputs (`Product Owner Checklist`)

*(Zero legal fee estimates and zero invented turnaround commitments appear here. All budget/timing figures remain blank pending Product Owner input.)*

### 4.1 Required Product Owner Input Checklist (`Stage 2 §5.4 & §5.6`)

| Parameter | Required Product Owner Decision / Entry | Repository Context & Constraints (`Verified Facts Only`) |
| --- | --- | --- |
| **1. Maximum Approved Budget & Currency** | `[TO BE COMPLETED BY PRODUCT OWNER]` | Must cover approved jurisdictions in `WP-C3` (single firm or lead + local co-counsel). Zero fee quotes have been solicited. |
| **2. Engagement / Fee Structure** | `[ ] Fixed Fee` / `[ ] Capped Hourly` / `[ ] Standard Hourly` *(PO to specify billing & overage pre-approval rule)* | Must govern Stage 3 written `Category 1` memo delivery only (excludes Stage 4 vendor negotiation unless separately authorized). |
| **3. Conflict-of-Interest Check Gate** | `[ ] Mandatory Before Sharing Non-Public Stage 1 Archive` | Independent check across all scoped vendor entities (`Zoho`, `HubSpot`, `521 Products / Smartlead`, optionally `Peaberry / Customer.io`, `n8n GmbH`, `Zapier`, `PostHog`, `Plausible Insights OÜ`). |
| **4. Counsel Turnaround Target** | `[TO BE COMPLETED BY PRODUCT OWNER — YYYY-MM-DD]` | Must leave downstream time for Stage 5 closure PRs and `Phase 5B WP2` / `Phase 5C` execution (no commitment assumed). |
| **5. Required Written Deliverables** | `[ ] Confirm Stage 2 §5.4 Deliverable Spec` | Signed/documented per-hostname `Category 1` memo answering scoped `ULQ-01`–`ULQ-11`, mapped per hostname to Gate §4 (`13` fields) & §5.2 (`9` scope bindings), plus optional non-binding Stage 4 question framing only where counsel advises `PERMISSION_REQUIRED`. |
| **6. Scope & Priority Assumptions** | `[ ] Single Tranche` vs `[ ] Phased Cohort Priority` *(+ `WP-C1` & `WP-C2` elections)* | E.g., prioritizing CRM pair (`Zoho CRM` + `HubSpot CRM`) alongside Outbound/Workflow/Analytics (`Smartlead`, `Zapier`, `n8n`, `PostHog`, `Plausible`), vs single-pass memo across `15` or `16` hostnames. |

### 4.2 Relationship to `24 December` RC Freeze & `28 December 2026` Public Beta Target

- **Verified Planning Milestones (`docs/ROADMAP.md` & `docs/PHASE_5B_BETA_PRODUCT_SHORTLIST.md`):**
  - `docs/ROADMAP.md` (line 128) sets **`Public Beta target: 28 December 2026`** (with **`24 December 2026`** Release Candidate freeze noted in `PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md` line 5 and `PROJECT_STATUS.md` line 124).
  - `docs/PHASE_5B_BETA_PRODUCT_SHORTLIST.md` §7 (lines 274–278) estimates **post-gate `Phase 5B WP2`** technical effort for the `6`–`8` shortlisted products at **`~23–34` researcher/engineering hours (~`3–4.5` working days)** if Integrations stay deferred (`4–6 hrs` `WP2-A` engine hardening + `3–4 hrs` `WP2-B` Batch-2 surgical backfill [reduced by ~`1 hr`/23 claims if `Customer.io` deferred] + `8–12 hrs` `WP2-C` `Zoho CRM` INR & structured claims + `8–12 hrs` `WP2-D` December freshness verification), or **`+~8–10 hrs`** if integration tables are included — **in addition to** counsel turnaround (`Stage 3`), optional vendor outreach (`Stage 4`), Stage 5 closure PRs, and `Phase 5C` build/QA.
- **Explicit Non-Bypass Rule (`docs/ROADMAP.md` Lines 161–163):**
  > *"The date is fixed as the planning target; scope is adjustable. Evidence integrity, publication permissions, privacy, security, and release approval are non-negotiable. If a launch gate fails, narrow the beta or delay release rather than bypass the gate."*
  - Accordingly, `24 December` and `28 December 2026` **never** authorize bypassing Stage 2 approval, Stage 3/4 legal/vendor evidence, Gate §4/§5 closure, or `WP2` verification. If Product Owner turnaround expectations under Option C compress the pre-`24 December` execution window, the only permitted governance adjustments are narrowing Beta scope (`DEFERRED` items) or adjusting release timing.

---

## WP-C5: Evidence Archive and Supplemental Capture Reconciliation

### 5.1 Verified Archive Inventory & Git vs Local-Only Split

- **External Archive Location Documented in Repository (`Stage 1 Packet` §3.2D, §3.3, §3.3B–D; `Completion Report` §2A):**
  - `C:\Users\subh9\.gemini\antigravity\brain\62eaa098-68c5-4476-b7be-1695269c2e5f\stage1-evidence\`
  - `C:\Users\subh9\.gemini\antigravity\brain\62eaa098-68c5-4476-b7be-1695269c2e5f\stage1-evidence-remediation\` (and `\snapshots\`)
- **Inventory & Git Verification (`Read-Only Workspace Check on 2026-12-05`):**

  | Artifact Group | Documented Count | Local Disk Read-Only Count | Git-Tracked Count | Stage 1 Combined Coverage Role (`§3.3D`) |
  | --- | :-: | :-: | :-: | --- |
  | **Original `2026-12-02` PNGs (`stage1-evidence\`)** | `36` | `36` | **`0`** | Baseline full-page/viewport captures (`2026-12-03` audit: `1 VERIFIED`, `18 PARTIALLY_VERIFIED`, `1 NOT_VERIFIED` [`H13` dup `1927966600ba`], `0 UNREADABLE`); preserved untouched. |
  | **Remediation `2026-12-03` PNGs (`stage1-evidence-remediation\`)** | `43` | `43` | **`0`** | Targeted Priority 1 & 2 clause/date/entity/AUP/PostHog/`H13`-distinct PNGs (`0` duplicates). |
  | **Archived DOM Snapshots (`\snapshots\*.txt`, `2026-12-03`)** | `20` | `20` | **`0`** | Raw accessibility-tree `.txt` artifacts substantiating full clauses, `<title>`, and `RootWebArea url="..."` across Priority 1 & 2 targets. |
  | **Combined `20` Evidence IDs (`H01`–`H16`, `C01`–`C04`)** | `20` IDs | N/A | Text dossier in Git | **`7 VERIFIED`** (`H06`, `H08`, `H15`, `H16`, `C01`, `C03`, `C04`), **`13 PARTIALLY_VERIFIED`**, **`0 NOT_VERIFIED`**, **`0 UNREADABLE`**. |

- **What Is in Git vs Local-Only Storage:**
  - **In Git (`docs/PHASE_5B_STAGE_1_EVIDENCE_PACKET.md`):** Structured tables, verbatim clause excerpts (§3.2A–B), `6` primary-source discrepancies (§3.2C), filename/URL/timestamp inventories (§3.2D, §3.3B–C), `5`-tier substantiation rules (§3.3A), and verification matrix (§3.3D).
  - **Local-Only Outside Git (`99` files total):** All `79` vendor PNG screenshots and `20` raw DOM `.txt` files. **None** may be committed to Git due to commercial-republication / screenshot exclusions (`Gate` §4 Field #11; `Stage 1 Packet` §3.2 line 394; `Stage 2 Packet` §5.5).
- **Packaging & Confidentiality Constraints (`Stage 2 Packet` §5.2 & §5.5):**
  - Any external transfer of the `99`-file local bundle requires Stage 2 **Option A authorization**, confirmed counsel conflict clearance, NDA / attorney-client confidentiality handling, and access-controlled private transfer (never public links/git, zero Chrome `User Data`, zero tokens/PII).

### 5.2 Priority 3 Below-the-Fold Footer Gaps (`H02`, `H03`, `H04`) & Current Status

- **Documented Gaps (`Stage 1 Packet` §3.3A Tier 4 & §3.3D lines 755–757):**
  - **`EVD-LIVE-H02` (`www.zoho.com` -> `help.zoho.com` Row 38):** `evd_live_help_zoho_com_kb.png` visually confirms the KB article (`Slack Extension`) and omitted page date (`NOT_STATED`), **but omits** HTML `<title>`, browser URL bar, and below-the-fold footer (`Terms of Service` link -> `www.zoho.com/terms.html` & `"© 2026, Zoho Corporation Pvt. Ltd."`). Priority 3 untouched on `2026-12-03`; `0` archived `.txt` snapshots for `H02`.
  - **`EVD-LIVE-H03` (`www.hubspot.com` Row 9):** `evd_live_www_hubspot_com_pricing.png` visually confirms `/pricing/crm` (`Free Tools`, localized `₹` INR display, date `NOT_STATED`), **but omits** HTML `<title>`, browser URL bar, and below-the-fold footer (`Legal Center` link & `"Copyright © 2026 HubSpot, Inc."`). Priority 3 untouched; `0` archived `.txt` snapshots for `H03`.
  - **`EVD-LIVE-H04` (`developers.hubspot.com` Row 42):** `evd_live_developers_hubspot_com_docs.png` visually confirms `/docs` welcome view and omitted date (`NOT_STATED`), **but omits** HTML `<title>`, browser URL bar, and below-the-fold footer (`legal.hubspot.com` links & `"Copyright © 2026 HubSpot, Inc"`). Priority 3 untouched; `0` archived `.txt` snapshots for `H04`.
  - *(Related Priority 3 / viewport limitations also documented in §3.3D lines 760, 764, 767 for `H07` `api.smartlead.ai`, `H11` `docs.n8n.io`, and `H14` `docs.zapier.com`, plus URL-bar redirect hops across §3.3A tier 5 — e.g., `H09` `docs.customer.io` cross-host link & footer — and §3.3B `2026-12-02` unarchived session snapshots.)*
- **Resolution Confirmation:** **Repository records establish that NONE of these `H02`, `H03`, `H04` (or `H07`/`H11`/`H14`/`H09` redirect) visual gaps have since been resolved** through `origin/main` `56de981158c12a5b2178a56a43699c0796f1067b`. `EVD-LIVE-H02`, `EVD-LIVE-H03`, and `EVD-LIVE-H04` remain `PARTIALLY_VERIFIED`.

### 5.3 Product Owner Decision Framework: Pre-Counsel Supplemental Capture vs If-Requested

| Approach | Scope & Execution Boundary *(If PO Selects)* | Tradeoffs & Governance Readiness Assessment |
| --- | --- | --- |
| **Path 1: Complete Priority 3 Supplemental Captures *Before* Counsel Review** | Narrow internal-only manual browser session (`Stage1PublicResearch`, `127.0.0.1:9222`, `chrome_devtools_stage1`; zero `evaluate_script`, zero HTTP clients) capturing below-the-fold footer PNGs + archived `.txt` DOM snapshots (`title`, `RootWebArea url`, footer links) for `H02`, `H03`, `H04` (and optionally `H07`, `H11`, `H14`, plus `docs.customer.io` Terms/footer check if `WP-C1` Choice 1 applies and `usage-policy` check). | **Pros:** Eliminates any counsel pushback over whether `help.zoho.com`, `www.hubspot.com`, and `developers.hubspot.com` visibly link their governing Terms of Service; archives immutable `.txt` `<title>`/footer provenance matching `H01`/`H05`/`H06`/`H12`/`H15`/`H16`; low internal effort (`Dim 1 = Allowed` on registered hostnames, **except note `docs.customer.io` is currently unregistered in SR §6**).<br>**Cons:** Minor pre-counsel delay; PNG viewports still cannot show omnibox URL-bar redirects cleanly (§3.3A tier 5); requires separate docs PR updating Packet §3.3 without invalidating existing `36`+`43` files. |
| **Path 2: Defer Supplemental Captures Unless *Specifically Requested* by Counsel (`Stage 3`)** | Submit existing `99`-file archive (`36` + `43` PNGs + `20` `.txt` snapshots) plus Git `Stage 1 Packet` directly once Stage 2 Option A is authorized; trigger supplemental `Stage1PublicResearch` capture only if Counsel identifies a missing footer/page link as material to a `Category 1` opinion (`ULQ-11`). | **Pros:** Zero upfront delay before Stage 2 re-decision; governing Terms themselves (`www.zoho.com/terms.html`, `legal.hubspot.com/terms-of-service`, `hs-developer-terms`, `website-terms-of-use`) are already `VERIFIED`/`PARTIALLY_VERIFIED` with full `.txt` DOM snapshots.<br>**Cons:** Risk of a mid-engagement round-trip pause (`ULQ-11`) if counsel requires signed visual proof that `help.zoho.com` or `developers.hubspot.com` links to `www.zoho.com/terms.html` or `legal.hubspot.com` before issuing a formal per-hostname opinion (`Gate` §5.2 rule 3). |

---

## 6. Consolidated Governance & Readiness Confirmation (`2026-12-05`)

- **Stage 2 Authorization Status:** **`DEFERRED PENDING CLARIFICATION`** (`Option C`, `PR #51` `56de981158c12a5b2178a56a43699c0796f1067b`); **Stage 2 external routing, Stage 3 counsel engagement, and Stage 4 vendor/rights-holder outreach remain NOT authorized**.
- **Clarification Work Packages (`WP-C1`–`WP-C5`):** **`WP-C1` Choice 1** (`Include Customer.io in future Stage 2 / Stage 3 qualified-counsel review on ULQ-03`, subject to separate Stage 2 authorization) recorded on `2026-12-05`; `WP-C1` remains **open** for its remaining factual/technical questions (`docs.customer.io` Terms/footer and registration vs avoidance, `customer.io/legal/usage-policy`, `MEA-07` & `Enterprise currency: null`), and **`WP-C2`–`WP-C5` remain OPEN and UNRESOLVED** until explicit subsequent Product Owner decisions are recorded (`ULQ-03` remains unanswered).
- **Unchanged Release-Gate Invariants:**
  - All `8` shortlisted products remain **`PENDING`** (`0` clearances, `0` exclusions, `0` deferrals).
  - `Prospecting & Enrichment` remains **`KEEP UNDER CONSIDERATION`** under controlled status **`PENDING`**.
  - `src/config/catalogue_governance.json` retains `{"version": "1.0.0", "clearances": []}`.
  - All `5` `src/data/catalogue/*.json` files remain `[]` (`0` totals in `catalogue_metadata.json`).
  - `docs/SOURCE_REGISTER.md` Dimension 6 remains unchanged (`16/16` registered shortlist hostnames `Restricted`).
  - `MEA-07` and `AMB-01`–`AMB-07` remain explicitly **`UNRESOLVED`**.
  - `Phase 5B WP2` remains **`Blocked / Gated`**.
  - Public Beta target remains **`28 December 2026`** (RC freeze target `24 December 2026`; no gate may be bypassed).
