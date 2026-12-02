# Phase 5B WP2A Stage 1: Internal Factual Evidence Packet (`8` Shortlisted Products / `16` Hostnames)

- **Packet Document:** `docs/PHASE_5B_STAGE_1_EVIDENCE_PACKET.md`
- **Companion Summary:** [`docs/PHASE_5B_STAGE_1_COMPLETION_REPORT.md`](./PHASE_5B_STAGE_1_COMPLETION_REPORT.md)
- **Workstream Baseline:**
  - *Stage 0 & Initial Repository Packet Baseline:* `origin/main` at `9c560ac995b30b3bae69495ca60a8311f6e95555` (`Merge pull request #44`, `2026-11-30T14:36:11Z`)
  - *Live Manual Browser Evidence Addendum Baseline:* `origin/main` at `468f05a44d9ae52aff2f7a45e8f1a6eb234cb420` (`Merge pull request #47`, `2026-11-30`)
- **Stage 1 Assembly Date:** `2026-11-30` | **Stage 1 Live Manual Browser Addendum Date:** `2026-12-02`
- **Stage Execution Status:** **Stage 0 freeze:** Completed against recorded repository baseline (`9c560ac`) and re-verified (`468f05a`); **Repository-based Stage 1 evidence packet assembly:** Completed (`2026-11-30`); **Live manual browser evidence addendum (`2026-11-30` attempt):** Not completed / Failed preflight; **Live manual browser evidence addendum (`2026-12-02` isolated Chrome `Stage1PublicResearch` via `chrome_devtools_stage1`):** Completed across all `16` registered hostnames and `4` companion documents (`MEA-01`–`MEA-06` reconciled; `MEA-07` & `AMB-01`–`AMB-07` remain `UNRESOLVED`); **Stages 2–6:** Not started / Blocked.
- **Authorization & Governance Scope:** **Strictly internal, read-only, non-interpretive factual evidence consolidation and live manual browser capture (Stage 0 + Stage 1 only).** Not legal advice, states zero legal enforceability or IP conclusions, grants zero clearances, initiates zero external counsel or vendor outreach, modifies zero Source Register rows, and leaves **Phase 5B WP2 strictly `Blocked / Gated`**.

---

## 0. Stage 0 Governance Freeze Verification (`2026-11-30`)

Verified programmatically against `origin/main` (`9c560ac995b30b3bae69495ca60a8311f6e95555`) prior to Stage 1 assembly:

| Governance Invariant | Expected State | Observed State (`2026-11-30`) | Status |
| --- | --- | --- | :---: |
| **8 Shortlisted Product Rights Decisions** | All `8` `PENDING` | `8/8` summary rows & `8/8` Gate §2.2 records `PENDING` | **Verified** |
| **Prospecting & Enrichment Category Decision** | `PENDING` (`KEEP UNDER CONSIDERATION`) | Gate §3.2 `Decision Status: PENDING`; PO note `KEEP UNDER CONSIDERATION` | **Verified** |
| **Governance Manifest (`src/config/catalogue_governance.json`)** | `"clearances": []` | `{"version":"1.0.0","clearances":[]}` (`0` clearances) | **Verified** |
| **5 Public Catalogue Datasets (`src/data/catalogue/*.json`)** | All `5` arrays `[]` (`0` records) | `products`: `0`, `vendors`: `0`, `pricing_plans`: `0`, `integrations`: `0`, `india_suitability`: `0` | **Verified** |
| **Phase 5B WP2 Remediation** | `Blocked / Gated` | Explicitly `Blocked / Gated` across Gate, Workstream Plan, and `PROJECT_STATUS.md` | **Verified** |
| **External Counsel / Vendor Outreach Authorization** | Zero authorized | Zero counsel engagements or vendor requests authorized | **Verified** |

### Methodological & Live-Access Disclosure (`2026-11-30`)

- **Repository Records Consolidated (not recaptured on `2026-11-30`):** This packet assembles and cross-references existing repository records — official primary URLs, section citations, entity disclosures, six-dimension permissions, §6.1 API governance postures, `robots.txt` summaries, and stored excerpts — that were previously captured via manual human browser inspection during the original profiling sessions (`2026-11-11`–`2026-11-22`). No new primary-source evidence was obtained on `2026-11-30`; all quoted text and factual descriptions below originate from the following repository documents, accessed and cited in their recorded state: [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) (v1.4.5), [`docs/PHASE_2_SOURCE_ASSESSMENT.md`](./PHASE_2_SOURCE_ASSESSMENT.md), [`docs/RESEARCH_PUBLICATION_RIGHTS_PILOT.md`](./RESEARCH_PUBLICATION_RIGHTS_PILOT.md) (v1.2.0), [`docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md`](./PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md), and `data/research/batch-{2,3,5}/{evidence_sources,fact_evidence}.json`.
- **Live Browser Addendum Status on `2026-11-30` (`UNAVAILABLE`):** Read-only Chrome inspection attempts via the `browser` subagent (`chrome_devtools` MCP, including the dedicated `docs/phase-5b-stage1-browser-addendum` execution on `cebaa78` targeting `https://www.zoho.com/terms.html` as the preflight connectivity gate) failed to connect (`DevToolsActivePort` missing at `C:\Users\subh9\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`, `ENOENT`), and the `chrome_devtools` toolset exposed in this runtime lacked navigation/reading primitives (`new_page`, `navigate_page`, `take_snapshot`, `take_screenshot`, `evaluate_script`). Under [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) Section 6 (`Dimension 3 = Restricted`, `Dimension 4 = Prohibited` on `15/16` hostnames and `Permission required` on `posthog.com`), automated shell/HTTP scraping (`curl`, `wget`, `Invoke-WebRequest`, Python/Node HTTP clients) is strictly prohibited. Consequently, **`0` live pages were `CAPTURED`, `0` were `PARTIAL`, and `MEA-01`–`MEA-06` remain `UNAVAILABLE`**.
- **Fail-Closed Rule Applied:** Accordingly, all uncaptured live fields (exact effective/last-updated dates, full page `<title>`/`<h1>` strings where omitted in repo JSON, and full verbatim anti-scraping/IP clauses not previously transcribed into repo files) are marked explicitly **`[UNAVAILABLE]`** rather than inferred or fabricated.

---

## 1. Shared Proposed `FIELD_MAPPING` Allowlist Baseline (`src/lib/governance/manifest.mjs`)

For every shortlisted product, proposed factual catalogue fields align strictly with `FIELD_MAPPING` (`46` field definitions across `5` entities; `2` synthetic slug keys + `44` evidenced fields). **No field below has received publication clearance (`0 / 912` shortlist slots cleared; `clearances: []`).**

> **Scope clarification:** `FIELD_MAPPING` is a **technical schema allowlist** identifying fields recognized by the application governance schema (`src/lib/governance/manifest.mjs`). Inclusion in `FIELD_MAPPING` does **not** grant contractual, copyright, database-right, or trademark permissions, does **not** authorize commercial republication of any field's value, and does **not** constitute legal approval. All fields remain subject to the separate hostname-level rights decision process (Stages 2–5) and individual Product Owner authorization before any value may be published.

- **`product` (`14`):** `name` (`product_name`), `category` (`primary_category`), `description` (`product_description`), `product_url` (`product_url`), `primary_use_cases`, `target_customer_segments`, `deployment_type`, `api_status` (`API_status`), `api_available` (`derived`), `trial_status`, `free_trial_available` (`derived`), `free_plan_available` (`derived` from `free_plan_status`), `slug` (`synthetic`), `vendor_slug` (`synthetic`).
- **`vendor` (`4`):** `name` (`vendor_name`), `website_url` (`official_website` / `website_url`), `hq_country` (`headquarters_country` / `hq_country`), `slug` (`synthetic`).
- **`pricing_plan` (`10`):** `plan_name`, `listed_price` (nullable), `currency` (nullable), `billing_interval`, `billing_basis`, `minimum_seats` (nullable), `usage_limits` / `documented_limits` (nullable), `annual_commitment` (nullable), `tax_treatment`, `pricing_status`.
- **`integration` (`8`):** `target_name` (`target_product_or_service` / `target_system`), `target_product_name` (nullable), `integration_type`, `data_flow_direction` / `directionality`, `trigger_model` (nullable), `plan_dependency`, `api_documentation_url` (nullable), `verification_status`.
- **`india_suitability` (`10`):** `legal_contracting_entity`, `inr_billing_status` (`INR_billing_status`), `inr_billing_supported` (`derived`, nullable), `gst_invoice_status` (`GST_invoice_status`), `gst_invoice_supported` (`derived`, nullable), `support_region`, `support_hours`, `india_data_coverage` (`India_data_coverage`), `data_residency_options`, `local_availability`.

---

## 2. Internal Evidence Packet by Product & Hostname (`8` Products / `16` Hostnames)

> **Evidence Provenance Classification Key (used across all Product tables below):**
> 1. **Previously Captured Primary-Source Material (`2026-11-11`–`2026-11-22`):** Exact quotes, `robots.txt` directives, or verbatim excerpts previously captured and stored in repository records (`fact_evidence.json` rows classified `Verbatim` in audit manifests, or quoted clauses in `SOURCE_REGISTER.md`). **Not recaptured on `2026-11-30`.**
> 2. **Repository-Derived Summary:** Operational or legal-terms descriptions and `Source-grounded paraphrase` entries inherited from existing repository summaries (`SOURCE_REGISTER.md`, `PHASE_2_SOURCE_ASSESSMENT.md`, `RESEARCH_PUBLICATION_RIGHTS_PILOT.md`, or audit manifests) without a verbatim primary-source quote in the repository.
> 3. **`[UNAVAILABLE]`:** Primary-source clauses, effective/version dates, HTML titles, or standalone companion legal URLs not recorded in prior repository files and **not captured on `2026-11-30`** (live manual browser evidence addendum **Not completed**).

---

### Product 1: Zoho CRM (`zoho-crm` | `prod_zoho_crm` | `ven_zoho` | Batch 2)

- **Registered Hostnames (`2`):** `www.zoho.com` (`SOURCE_REGISTER.md` Sec. 6 Row 1, §2.1), `help.zoho.com` (`SOURCE_REGISTER.md` Sec. 6 Row 38, §2.23).
- **Redirects & Hostname Boundaries:** Separate governance evaluation required for `www.zoho.com` (`Zoho CRM REST API v6`, §2.1 editorial-synthesis/no-trademark note) and `help.zoho.com` (KB portal, no §6.1 API, no §2.1 editorial note). No cross-subdomain permission inheritance.
- **Ambiguities & Missing Documents:** (1) Vendor naming differs across repo docs: `Zoho Corporation Pvt. Ltd.` (`batch-2/vendors.json`, SR §2.23), `Zoho Corporation Private Limited` (SR §2.1, `fact_evidence.json`), and `Zoho Corporation` (SR Sec. 6); (2) `Zoho API Terms of Use` cited in SR §2.1 & §6.1 without a standalone URL; (3) Live effective/version dates and full verbatim §4 text `[UNAVAILABLE]` on `2026-11-30`.

#### Primary Source Records (`Zoho CRM`)

| Source ID / Hostname | Canonical Document URL | Title & Document Type | Version / Effective Date | Access / Capture Date | Clause Ref & Section | Prior Primary-Source Material vs Repository-Derived Summary vs Unavailable |
| --- | --- | --- | --- | --- | --- | --- |
| `src_batch2_zoho_terms` (`www.zoho.com`) | `https://www.zoho.com/terms.html` | Zoho Terms of Service *(Website & Cloud Terms)* | `[UNAVAILABLE]` *(not stated in repo; live browser addendum not completed `2026-11-30`)* | Prior: `2026-11-11` & `2026-11-14`; Live `2026-11-30`: `UNAVAILABLE` | `Section 4` (automated access/crawling); `Section 26` (Contracting Entities — cited in `BATCH_2_EVIDENCE_AUDIT_MANIFEST.md` lines 120–121) | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]` *(verbatim text of Section 4 and Section 26 is not stored in repo).*<br>**Repository-Derived Summary:** `BATCH_2_EVIDENCE_AUDIT_MANIFEST.md` (`evd_batch2_zohocrm_ind_entity`, classified `Source-grounded paraphrase`, captured `2026-11-14`) summarizes Section 26 as stating that entities incorporated in India contract with Zoho Corporation Private Limited (Estella IT Park, Chengalpattu District, Tamil Nadu, India); `SOURCE_REGISTER.md` §2.1 summarizes Section 4 as restricting automated access, querying, or crawling without authorization; SR Row 1 sets `Dim 1: Allowed`, `Dim 2: Permission required`, `Dim 3: Restricted`, `Dim 4: Prohibited`, `Dim 5: Allowed`, `Dim 6: Restricted`. |
| `src_batch2_zoho_contracting_entities` (`www.zoho.com`) | `https://www.zoho.com/legal/zoho-contracting-entities.html` | Zoho Contracting Entities Directory *(Legal Disclosure)* | `[UNAVAILABLE]` | Prior: `2026-11-14`; Live `2026-11-30`: `UNAVAILABLE` | Jurisdictional entity disclosures (`India`, `United States`) | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]` *(live capture not completed; no verbatim quote stored in repo).*<br>**Repository-Derived Summary:** Batch-2 `evd_batch2_zoho_legal_in` / `evd_batch2_zoho_legal_us` (classified `Source-grounded paraphrase` in `BATCH_2_EVIDENCE_AUDIT_MANIFEST.md`, captured `2026-11-14`) summarize the regional contracting entities as `Zoho Corporation Private Limited, Estella IT Park, Chengalpattu District, Tamil Nadu, India` and `Zoho Corporation, 4141 Hacienda Drive, Pleasanton, California 94588, USA`. |
| `src_batch2_zoho_api` (`www.zoho.com`) | `https://www.zoho.com/crm/developer/docs/api/v6/` | Zoho CRM REST API v6 Documentation *(API Reference)* | `[UNAVAILABLE]` | Prior: `2026-11-11`, `2026-11-14`; Live `2026-11-30`: `UNAVAILABLE` | OAuth 2.0 & rolling 24h edition credits (`5,000–50,000`) | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]`.<br>**Repository-Derived Summary:** SR §6.1 & §2.1 record **Zoho CRM REST API v6** (`Account-Holder API`, `Supports Public Research = No`, governed by Zoho API Terms of Use — standalone API Terms URL `[UNAVAILABLE]`). |
| SR §2.1 (`www.zoho.com`) | `https://www.zoho.com/robots.txt` | Zoho Robots Exclusion Protocol | `[UNAVAILABLE]` | Prior: `2026-11-11` *(not recaptured `2026-11-30`)* | `/unsubscribe*` & marketing paths | **Previously Captured Primary-Source Material (`2026-11-11` via SR §2.1):** `Disallow` path token `/unsubscribe*`.<br>**Repository-Derived Summary:** SR §2.1 summarizes marketing paths as allowed and user consoles as disallowed (`robots.txt` confers zero contractual licence). |
| `src_batch2_zoho_slack_help`, `src_batch2_zoho_google_apps` (`help.zoho.com`) | `https://help.zoho.com/portal/en/kb/crm/extensions/team-collaboration/articles/slack-crm-integration` (+ `.../google-apps-sync-crm-integration`), `https://help.zoho.com/robots.txt` | Zoho CRM Knowledge Base Articles *(Integration KB Docs)* | `[UNAVAILABLE]` | Prior: `2026-11-14`; Live `2026-11-30`: `UNAVAILABLE` | Governed by `https://www.zoho.com/terms.html` Section 4 | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]`.<br>**Repository-Derived Summary:** SR §2.23 & Row 38 record `Dim 1: Allowed`, `Dim 2: Not applicable`, `Dim 3: Restricted`, `Dim 4: Prohibited`, `Dim 5: Allowed`, `Dim 6: Restricted`; no API exists on `help.zoho.com`. |
| Missing Document (`www.zoho.com`) | `[URL UNAVAILABLE]` *(referenced in SR §2.1 & §6.1)* | Zoho API Terms of Use *(API Governance)* | `[UNAVAILABLE]` | `[UNAVAILABLE]` | Cited in SR §2.1 & §6.1 | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]`.<br>**Repository-Derived Summary:** Referenced in SR §2.1 & §6.1 without a URL; cannot be evaluated or cited until retrieved via authorized manual inspection. |

#### Section 4 Mandatory Metadata Status (`Zoho CRM`)

| # | Metadata Field | Stage 1 Factual Value / Status |
| :-: | --- | --- |
| 1 | Exact Source URL | Prior recorded URLs: `https://www.zoho.com/terms.html`, `https://www.zoho.com/legal/zoho-contracting-entities.html`, `https://www.zoho.com/crm/developer/docs/api/v6/`, `https://www.zoho.com/crm/zohocrm-pricing.html`, `https://www.zoho.com/security.html`, KB articles on `help.zoho.com`; **Missing:** Zoho API Terms URL |
| 2 | Terms / Policy Version | Cited in repo summaries: Zoho Terms of Service `Section 4`, `Section 26` — **Full version / Zoho API Terms version `[UNAVAILABLE]`** |
| 3 | Effective Date | `[UNAVAILABLE]` *(live manual browser addendum not completed)* |
| 4 | Access / Capture Date | Prior: `2026-11-11`, `2026-11-14`; Live manual browser addendum (`2026-11-30`): `UNAVAILABLE` |
| 5 | Relevant Hostname | `www.zoho.com` (Row 1) and `help.zoho.com` (Row 38) — **evaluated separately** |
| 6 | Permitted Activities | **Source Register recorded posture:** Manual Research Viewing (`Dim 1`) = `Allowed`; Internal Factual Storage (`Dim 5`) = `Allowed` *(operational Source Register labels only — not a legal or commercial publication approval)*. **Commercial Republication (`Dim 6`):** `PENDING` (`Restricted`) |
| 7 | Permitted Fields | **Proposed schema scope only (`0` cleared for publication):** Public `FIELD_MAPPING` identity, USD/INR pricing plans (post-WP2 INR alignment), API boolean, India entity/INR/GST/residency; no logos/verbatim prose |
| 8 | Source Methods | `100%` manual human browser inspection only (zero automated scraping/polling) |
| 9 | Storage Scope | `data/research/batch-2/` and raw excerpts strictly `Internal only` |
| 10 | Republication Scope | `NONE` (`PENDING`; proposed `/software`, `/software/[slug]`, `/compare`, Stack Builder only upon closure) |
| 11 | Limitations & Exclusions | No verbatim copy, no screenshots, no Zoho trademarks/logos; §4 & API Terms prohibitions unresolved |
| 12 | Reviewer Identity & Authority | `PENDING` *(requires Qualified Legal Counsel and/or Zoho Corporation Signatory + Product Owner)* |
| 13 | Evidence Reference | Repo provenance: `SR §2.1, §2.23, Row 1, Row 38, §6.1`, `src_batch2_zoho_*`; **Closing Legal/Vendor Ref: `[BLANK — PENDING]`** |

---

### Product 2: HubSpot CRM (`hubspot-crm` | `prod_hubspot_crm` | `ven_hubspot` | `cand_crm_002` | Batch 3)

- **Registered Hostnames (`3`):** `www.hubspot.com` (Row 9, §2.7), `developers.hubspot.com` (Row 42, §2.27), `legal.hubspot.com` (Row 78, §2.63).
- **Redirects & Hostname Boundaries:** `www.hubspot.com`, `developers.hubspot.com` (§2.27 carries *"Original editorial synthesis"* note on `Dim 6`), and `legal.hubspot.com` (no API, static legal portal) are distinct hostnames requiring independent closure. `ecosystem.hubspot.com` is listed in §2.7 Exact URLs without a separate Section 6 row (not among the 16 shortlisted hostnames).
- **Ambiguities & Missing Documents:** (1) SR §2.7 references `"HubSpot Customer Terms of Service and Website Terms of Use"`, yet no standalone URL for `Website Terms of Use` is recorded in `SOURCE_REGISTER.md` or `batch-3/evidence_sources.json`; (2) Live `Last Modified` dates and verbatim §4.2 / Developer Terms clauses `[UNAVAILABLE]` on `2026-11-30`; (3) Dual entity structure (`HubSpot, Inc.` vs `HubSpot India Private Limited` for contracts starting on/after `2025-07-14`).

#### Primary Source Records (`HubSpot CRM`)

| Source ID / Hostname | Canonical Document URL | Title & Document Type | Version / Effective Date | Access / Capture Date | Clause Ref & Section | Prior Primary-Source Material vs Repository-Derived Summary vs Unavailable |
| --- | --- | --- | --- | --- | --- | --- |
| `src_batch3_hubspot_terms` (`legal.hubspot.com`) | `https://legal.hubspot.com/terms-of-service` | HubSpot Customer Terms of Service *(Master Subscription Terms)* | `[UNAVAILABLE]` *(not stated in repo; live addendum `2026-11-30` `UNAVAILABLE`)* | Prior: `2026-11-15`; Live `2026-11-30`: `UNAVAILABLE` | `Section 4.2` (cited in SR §2.27); `Preamble` (`evd_batch3_hubspot_vendor_corp` marked `Verbatim` in `BATCH_3_EVIDENCE_AUDIT_MANIFEST.md`) | **Previously Captured Primary-Source Material (`evd_batch3_hubspot_vendor_corp`, `2026-11-15`, `Verbatim`):** `"These Customer Terms of Service are between the entity identified in the Order Form (\"Customer\") and HubSpot, Inc."` *(§4.2 verbatim scraping restriction text: `[UNAVAILABLE]`).*<br>**Repository-Derived Summary:** SR §2.7 & §2.27 summarize Section 4.2 as prohibiting automated web scraping, harvesting, or copying directory/customer information; SR Row 78 sets `Dim 1: Allowed`, `Dim 2: Not applicable`, `Dim 3: Restricted`, `Dim 4: Prohibited`, `Dim 5: Allowed`, `Dim 6: Restricted`. |
| `src_batch3_hubspot_legal` (`legal.hubspot.com`) | `https://legal.hubspot.com/jst-india` | HubSpot Jurisdiction Specific Terms — India *(Regional Addendum)* | Effective boundary recorded in repo summary: contracts beginning on/after `2025-07-14` (`HubSpot India Private Limited`); doc revision date `[UNAVAILABLE]` | Prior: `2026-11-15`; Live `2026-11-30`: `UNAVAILABLE` | India contracting entity & tax addendum (`evd_batch3_hubspot_legal_jst`, `evd_batch3_hubspot_suit_entity`, `evd_batch3_hubspot_suit_gst`) | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]` *(no verbatim clause excerpt stored in repo).*<br>**Repository-Derived Summary:** `BATCH_3_EVIDENCE_AUDIT_MANIFEST.md` classifies `evd_batch3_hubspot_legal_jst` (`2026-11-15`) as `Source-grounded paraphrase`, summarizing that Indian customers with contracts beginning on or after `2025-07-14` generally contract with `HubSpot India Private Limited` (while earlier contracts stay with `HubSpot, Inc.`) and GST is charged extra under the relevant India terms. |
| SR §2.27 & §2.63 (`legal.hubspot.com`) | `https://legal.hubspot.com/developer-terms` | HubSpot Developer Terms *(API & Developer Agreement)* | `[UNAVAILABLE]` | Prior: `2026-11-14`, `2026-11-15`; Live `2026-11-30`: `UNAVAILABLE` | Developer Terms & Acceptable Use (`§6.1`) | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]`.<br>**Repository-Derived Summary:** SR §2.27 & §6.1 summarize Developer Terms as governing Private App / OAuth API integrations (`100–150 req/10s`, `Supports Public Research = No`) and not authorizing scraping public docs or directories. |
| `src_batch3_hubspot_api` (`developers.hubspot.com`) | `https://developers.hubspot.com/docs/` | HubSpot Developer Documentation *(API Portal)* | `[UNAVAILABLE]` | Prior: `2026-11-14`, `2026-11-15`; Live `2026-11-30`: `UNAVAILABLE` | Portal docs & `robots.txt` (`https://developers.hubspot.com/robots.txt`) | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]`.<br>**Repository-Derived Summary:** SR Row 42 (`approved_manual_only`, `Dim 6: Restricted` with *"Original editorial synthesis"* note in §2.27). |
| `src_batch3_hubspot_corp`, `src_batch3_hubspot_pricing` (`www.hubspot.com`) | `https://www.hubspot.com/`, `https://www.hubspot.com/pricing/crm`, `https://www.hubspot.com/products/crm` | HubSpot CRM Homepage & Pricing Matrix | `[UNAVAILABLE]` | Prior: `2026-11-15`; Live `2026-11-30`: `UNAVAILABLE` | Public marketing/pricing & `robots.txt` | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]` for legal clauses *(prior pricing tier numbers verified separately in `BATCH_3` pricing claims, `2026-11-15`)*.<br>**Repository-Derived Summary:** SR Row 9 (`approved_manual_only`, `Dim 6: Restricted`); §6.1 lists `HubSpot Developer APIs` (`Supports Public Research = No`). |
| Missing Document (`legal.hubspot.com`) | `[URL UNAVAILABLE]` *(prose cited in SR §2.7: "Website Terms of Use")* | HubSpot Website Terms of Use *(Website Visitor Terms)* | `[UNAVAILABLE]` | `[UNAVAILABLE]` | Cited in SR §2.7 prose | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]`.<br>**Repository-Derived Summary:** Referenced in SR §2.7 without URL; distinct from Customer Terms of Service if HubSpot separates visitor vs subscriber contracts. |

#### Section 4 Mandatory Metadata Status (`HubSpot CRM`)

| # | Metadata Field | Stage 1 Factual Value / Status |
| :-: | --- | --- |
| 1 | Exact Source URL | Prior recorded URLs: `https://legal.hubspot.com/terms-of-service`, `https://legal.hubspot.com/developer-terms`, `https://legal.hubspot.com/jst-india`, `https://www.hubspot.com/pricing/crm`, `https://www.hubspot.com/`, `https://developers.hubspot.com/docs/`; **Missing:** standalone Website Terms of Use URL |
| 2 | Terms / Policy Version | Customer Terms `Section 4.2` & Preamble + JST India (`2025-07-14` threshold) cited in repo records; document version/headings `[UNAVAILABLE]` |
| 3 | Effective Date | `2025-07-14` noted in repo `jst-india` summary for `HubSpot India Private Limited` transition; document Last Modified dates `[UNAVAILABLE]` |
| 4 | Access / Capture Date | Prior: `2026-11-14`, `2026-11-15`; Live manual browser addendum (`2026-11-30`): `UNAVAILABLE` |
| 5 | Relevant Hostname | `www.hubspot.com` (Row 9), `developers.hubspot.com` (Row 42), `legal.hubspot.com` (Row 78) — **evaluated independently** |
| 6 | Permitted Activities | **Source Register recorded posture:** Manual Research Viewing (`Dim 1`) = `Allowed`; Internal Factual Storage (`Dim 5`) = `Allowed` *(operational Source Register labels only — not a legal or commercial publication approval)*. **Commercial Republication (`Dim 6`):** `PENDING` (`Restricted` on all 3 hostnames) |
| 7 | Permitted Fields | **Proposed schema scope only (`0` cleared for publication):** Public `FIELD_MAPPING` identity, USD pricing tiers, API status, `HubSpot India Private Limited` entity & residency/GST metadata |
| 8 | Source Methods | `100%` manual browser inspection only |
| 9 | Storage Scope | `data/research/batch-3/` strictly `Internal only` |
| 10 | Republication Scope | `NONE` (`PENDING`) |
| 11 | Limitations & Exclusions | No verbatim copy, no screenshots, no HubSpot logos/trademarks; Customer Terms §4.2 / Developer Terms / Website Terms unresolved |
| 12 | Reviewer Identity & Authority | `PENDING` *(Qualified Legal Counsel and/or HubSpot, Inc. Signatory + Product Owner)* |
| 13 | Evidence Reference | `SR §2.7, §2.27, §2.63, Rows 9/42/78, §6.1`, `src_batch3_hubspot_*`; **Closing Ref: `[BLANK — PENDING]`** |

---

### Product 3: Smartlead.ai (`smartlead` | `prod_smartlead` | `ven_smartlead` | Batch 2)

- **Registered Hostnames (`3`):** `www.smartlead.ai` (Row 4, §2.3), `api.smartlead.ai` (Row 5 + §1.4 mapped subdomain), `helpcenter.smartlead.ai` (Row 40, §2.25).
- **Redirects & Hostname Boundaries:** SR §2.3 notes `smartlead.ai` (apex) redirects to `www.smartlead.ai`. `api.smartlead.ai` hosts ReadMe REST API docs (`api.smartlead.ai/reference/`), mapped under §1.4 to `www.smartlead.ai` and registered in Row 5, while `helpcenter.smartlead.ai` is Intercom/custom-hosted KB with `Dim 2 = Not applicable`.
- **Ambiguities & Missing Documents:** (1) `api.smartlead.ai` lacks a standalone §2 profile heading (covered inside §2.3) and has no separate §6.1 line (`www.smartlead.ai` §6.1 row covers `Smartlead REST API (api.smartlead.ai)`); (2) `www.smartlead.ai/robots.txt` declares `Content-Signal: ai-train=yes, search=yes`, which is non-contractual vs binding `new-terms-and-conditions`; (3) §2.3 carries *"Original analysis"* note while `helpcenter.smartlead.ai` and `api.smartlead.ai` do not; (4) Exact version/effective date and full Terms section numbers `[UNAVAILABLE]` on `2026-11-30`.

#### Primary Source Records (`Smartlead.ai`)

| Source ID / Hostname | Canonical Document URL | Title & Document Type | Version / Effective Date | Access / Capture Date | Clause Ref & Section | Prior Primary-Source Material vs Repository-Derived Summary vs Unavailable |
| --- | --- | --- | --- | --- | --- | --- |
| `src_batch2_smartlead_terms` (`www.smartlead.ai`) | `https://www.smartlead.ai/new-terms-and-conditions` | Smartlead Terms and Conditions *(Website & Service Agreement)* | `[UNAVAILABLE]` | Prior: `2026-11-11`, `2026-11-14`; Live `2026-11-30`: `UNAVAILABLE` | Contracting Party (`521 Products Pty Ltd`, `ABN 64 647 626 521`); Automated tools clause (`SR §2.3`) | **Previously Captured Primary-Source Material (`2026-11-11` via SR §2.3 line 163):** `"use bots or other automated tools to operate the Service other than automation integrations permitted by us."` *(Contracting entity quote & section numbers: `[UNAVAILABLE]`).*<br>**Repository-Derived Summary:** Batch-2 `evd_batch2_smartlead_legal_au` (classified `Source-grounded paraphrase` in `BATCH_2_EVIDENCE_AUDIT_MANIFEST.md`, captured `2026-11-14`) summarizes `521 Products Pty Ltd` (Australia) as legal operator; SR §2.3 summarizes website terms as restricting unauthorized automated extraction; SR Row 4 sets `Dim 1: Allowed`, `Dim 2: Permission required`, `Dim 3: Restricted`, `Dim 4: Prohibited`, `Dim 5: Allowed`, `Dim 6: Restricted`. |
| SR §2.3 (`www.smartlead.ai`) | `https://www.smartlead.ai/robots.txt` | Smartlead Robots Exclusion File | N/A (`robots.txt`) | Prior: `2026-11-11` *(not recaptured `2026-11-30`)* | Directives captured in SR §2.3 line 164 | **Previously Captured Primary-Source Material (`2026-11-11` via SR §2.3 line 164):** `Allow: /`, `Allow: /?via=`, `Content-Signal: ai-train=yes, search=yes`, `Disallow: /*?*`.<br>**Repository-Derived Summary:** `robots.txt` technical directives permit general crawling with `Content-Signal`, which does not grant contractual commercial republication rights. |
| `src_batch2_smartlead_api`, `src_batch2_smartlead_webhooks_docs` (`api.smartlead.ai`) | `https://api.smartlead.ai/reference/`, `https://api.smartlead.ai/reference/webhook-settings` | Smartlead REST API Documentation *(ReadMe Portal)* | `[UNAVAILABLE]` | Prior: `2026-11-14`; Live `2026-11-30`: `UNAVAILABLE` | ReadMe REST API & webhook reference (`§6.1`) | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]`.<br>**Repository-Derived Summary:** SR §6.1 records **Smartlead REST API (`api.smartlead.ai`)** (`Account-Holder API`, User API Key, `~10 req/s`, `Supports Public Research = No`); SR Row 5 sets `Dim 6: Restricted`. |
| `src_batch2_smartlead_hubspot_help` (`helpcenter.smartlead.ai`) | `https://helpcenter.smartlead.ai/en/articles/127-how-to-set-up-hubspot-integration-with-smartlead`, `https://helpcenter.smartlead.ai/robots.txt` | Smartlead Help Center Article *(KB Guide)* | `[UNAVAILABLE]` | Prior: `2026-11-14`; Live `2026-11-30`: `UNAVAILABLE` | Governed by `www.smartlead.ai/new-terms-and-conditions` | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]`.<br>**Repository-Derived Summary:** SR §2.25 & Row 40 record `Dim 2: Not applicable`, `Dim 6: Restricted`, `approved_manual_only`. |

#### Section 4 Mandatory Metadata Status (`Smartlead.ai`)

| # | Metadata Field | Stage 1 Factual Value / Status |
| :-: | --- | --- |
| 1 | Exact Source URL | Prior recorded URLs: `https://www.smartlead.ai/new-terms-and-conditions`, `https://www.smartlead.ai/robots.txt`, `https://www.smartlead.ai/`, `https://www.smartlead.ai/pricing`, `https://www.smartlead.ai/faq`, `https://api.smartlead.ai/reference/`, `https://api.smartlead.ai/reference/webhook-settings`, `https://helpcenter.smartlead.ai/en/articles/127-how-to-set-up-hubspot-integration-with-smartlead` |
| 2 | Terms / Policy Version | Automated tools quote captured `2026-11-11` in SR §2.3; exact section numbers & document version `[UNAVAILABLE]` |
| 3 | Effective Date | `[UNAVAILABLE]` *(live manual browser addendum not completed)* |
| 4 | Access / Capture Date | Prior: `2026-11-11`, `2026-11-14`; Live manual browser addendum (`2026-11-30`): `UNAVAILABLE` |
| 5 | Relevant Hostname | `www.smartlead.ai` (Row 4), `api.smartlead.ai` (Row 5 & §1.4), `helpcenter.smartlead.ai` (Row 40) |
| 6 | Permitted Activities | **Source Register recorded posture:** Manual Research Viewing (`Dim 1`) = `Allowed`; Internal Factual Storage (`Dim 5`) = `Allowed` *(operational Source Register labels only — not a legal or commercial publication approval)*. **Commercial Republication (`Dim 6`):** `PENDING` (`Restricted`) |
| 7 | Permitted Fields | **Proposed schema scope only (`0` cleared for publication):** Public `FIELD_MAPPING` identity, USD flat tiers, API status, verified webhook/HubSpot specs, Australian cross-border metadata |
| 8 | Source Methods | `100%` manual human browser inspection only |
| 9 | Storage Scope | `data/research/batch-2/` strictly `Internal only` |
| 10 | Republication Scope | `NONE` (`PENDING`) |
| 11 | Limitations & Exclusions | No reliance on `robots.txt` `Content-Signal`, no verbatim copy, no logos; Terms restrictions unresolved |
| 12 | Reviewer Identity & Authority | `PENDING` *(Qualified Legal Counsel and/or `521 Products Pty Ltd` Signatory + Product Owner)* |
| 13 | Evidence Reference | `SR §1.4, §2.3, §2.25, Rows 4/5/40, §6.1`, `src_batch2_smartlead_*`; **Closing Ref: `[BLANK — PENDING]`** |

---

### Product 4: Customer.io (`customer-io` | `prod_customerio` | `ven_customerio` | Batch 2)

- **Registered Hostnames (`1`):** `customer.io` (Row 6, §2.4).
- **Redirects & Hostname Boundaries:** Single root hostname `customer.io` hosts marketing, pricing, docs (`/docs/api/`), and legal (`/legal/terms-of-service/`). API usage (`Track API`, `App API`) is governed separately as an `Account-Holder API` (`No` public research).
- **Ambiguities & Missing Documents:** (1) SR §2.4 omits any *"Original editorial synthesis"* note on `Dim 6` and summarizes that website terms prohibit unauthorized automated access, reproduction, or scraping of site assets (not stored verbatim in repo), driving the conservative WP1 verdict `FEASIBLE_ONLY_IF_PERMISSION_GRANTED`; (2) Exact Terms section numbers, verbatim reproduction/site-assets clause text, effective date, and confirmation of whether separate Website Terms / Acceptable Use Policies exist on `customer.io/legal/` are `[UNAVAILABLE]` on `2026-11-30`.

#### Primary Source Records (`Customer.io`)

| Source ID / Hostname | Canonical Document URL | Title & Document Type | Version / Effective Date | Access / Capture Date | Clause Ref & Section | Prior Primary-Source Material vs Repository-Derived Summary vs Unavailable |
| --- | --- | --- | --- | --- | --- | --- |
| `src_batch2_customerio_terms` (`customer.io`) | `https://customer.io/legal/terms-of-service/` | Customer.io Terms of Service *(Master Terms & Website Restrictions)* | `[UNAVAILABLE]` | Prior: `2026-11-11`, `2026-11-14`; Live `2026-11-30`: `UNAVAILABLE` | Repository summary cites unauthorized automated access, reproduction, or scraping of site assets (`SR §2.4`); Contracting Party (`Peaberry Software, Inc. dba Customer.io`) | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]` *(no verbatim Terms text stored in repo).*<br>**Repository-Derived Summary:** SR §2.4 line 192 (captured `2026-11-11`) summarizes that website terms prohibit unauthorized automated access, reproduction, or scraping of site assets; Batch-2 `evd_batch2_customerio_legal_us` (classified `Source-grounded paraphrase` in `BATCH_2_EVIDENCE_AUDIT_MANIFEST.md`, captured `2026-11-14`) summarizes `Peaberry Software, Inc.` (Delaware corporation, Portland, OR); SR Row 6 sets `Dim 1: Allowed`, `Dim 2: Permission required`, `Dim 3: Restricted`, `Dim 4: Prohibited`, `Dim 5: Allowed`, `Dim 6: Restricted`. |
| `src_batch2_customerio_api` (`customer.io`) | `https://customer.io/docs/api/` | Customer.io Track API & App API Documentation | `[UNAVAILABLE]` | Prior: `2026-11-11`, `2026-11-14`; Live `2026-11-30`: `UNAVAILABLE` | Track API (`100 req/s`) & App API (`10 req/s`) (`§6.1`) | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]`.<br>**Repository-Derived Summary:** SR §6.1 registers **Track API & App API** (`Account-Holder API`, Site ID + API Key / Bearer Token, `Supports Public Research = No`). |
| SR §2.4 (`customer.io`) | `https://customer.io/robots.txt` | Customer.io Robots Exclusion File | N/A | Prior: `2026-11-11` *(not recaptured `2026-11-30`)* | `/api`, `/studio` disallowed (`SR §2.4`) | **Previously Captured Primary-Source Material (`2026-11-11` via SR §2.4):** `Disallow` paths `/api`, `/studio`.<br>**Repository-Derived Summary:** Marketing and docs summarized as open in `robots.txt`; `robots.txt` grants zero scraping or republication rights. |

#### Section 4 Mandatory Metadata Status (`Customer.io`)

| # | Metadata Field | Stage 1 Factual Value / Status |
| :-: | --- | --- |
| 1 | Exact Source URL | Prior recorded URLs: `https://customer.io/legal/terms-of-service/`, `https://customer.io/docs/api/`, `https://customer.io/robots.txt`, `https://customer.io/`, `https://customer.io/pricing/`, verified docs URLs (`Segment`, `Mixpanel`, `Webhooks`, `Snowflake`) |
| 2 | Terms / Policy Version | `[UNAVAILABLE]` *(exact section numbers & version not stated in repo)* |
| 3 | Effective Date | `[UNAVAILABLE]` *(live manual browser addendum not completed)* |
| 4 | Access / Capture Date | Prior: `2026-11-11`, `2026-11-14`; Live manual browser addendum (`2026-11-30`): `UNAVAILABLE` |
| 5 | Relevant Hostname | `customer.io` (Row 6) |
| 6 | Permitted Activities | **Source Register recorded posture:** Manual Research Viewing (`Dim 1`) = `Allowed`; Internal Factual Storage (`Dim 5`) = `Allowed` *(operational Source Register labels only — not a legal or commercial publication approval)*. **Commercial Republication (`Dim 6`):** `PENDING` (`Restricted`; conservative consent gate) |
| 7 | Permitted Fields | **Proposed schema scope only (`0` cleared for publication):** Public `FIELD_MAPPING` identity, USD public tiers (`Enterprise` quote null-claim gap in WP2), Track/App API specs, US/EU data centers |
| 8 | Source Methods | `100%` manual human browser inspection only |
| 9 | Storage Scope | `data/research/batch-2/` strictly `Internal only` |
| 10 | Republication Scope | `NONE` (`PENDING`) |
| 11 | Limitations & Exclusions | Broad repository-summarized prohibition on unauthorized reproduction or scraping of site assets; zero synthesis note in SR §2.4; zero verbatim prose/logos |
| 12 | Reviewer Identity & Authority | `PENDING` *(Authorized Representative of `Peaberry Software, Inc.` primary; Qualified Legal Counsel & Product Owner)* |
| 13 | Evidence Reference | `SR §2.4, Row 6, §6.1`, `src_batch2_customerio_*`; **Closing Ref: `[BLANK — PENDING]`** |

---

### Product 5: n8n (`n8n` | `prod_n8n` | `ven_n8n` | `cand_wrk_003` | Batch 5)

- **Registered Hostnames (`2`):** `n8n.io` (Row 69, §2.54), `docs.n8n.io` (Row 70, §2.55).
- **Redirects & Hostname Boundaries:** `n8n.io` hosts marketing and `EUR` Cloud/Self-Hosted pricing (no API on `n8n.io` per §2.54); `docs.n8n.io` hosts technical docs and **n8n Public REST API** (`docs.n8n.io/api/`). Both must be closed separately. `Sustainable Use License` governs software source code only, not website/cloud pricing pages.
- **Ambiguities & Missing Documents:** (1) Standalone URL for the `Sustainable Use License` is `[UNAVAILABLE]` in `SOURCE_REGISTER.md` §2.54 and `batch-5/evidence_sources.json`; (2) Exact clause wording & effective date of `https://n8n.io/terms/` `[UNAVAILABLE]` on `2026-11-30`; (3) EU Database Directive 96/9/EC *sui generis* database applicability in Germany unresolved.

#### Primary Source Records (`n8n`)

| Source ID / Hostname | Canonical Document URL | Title & Document Type | Version / Effective Date | Access / Capture Date | Clause Ref & Section | Prior Primary-Source Material vs Repository-Derived Summary vs Unavailable |
| --- | --- | --- | --- | --- | --- | --- |
| `src_batch5_n8n_terms` (`n8n.io`) | `https://n8n.io/terms/` | n8n Terms of Service *(Website & Cloud Service Terms)* | `[UNAVAILABLE]` | Prior: `2026-11-14`, `2026-11-15`; Live `2026-11-30`: `UNAVAILABLE` | Preamble (contracting entity `n8n GmbH`, Berlin, Germany); crawling/scraping restriction noted in SR §2.54 | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]` *(no verbatim Terms text stored in repo).*<br>**Repository-Derived Summary:** Batch-5 `evd_batch5_n8n_vendor_corp` / `evd_batch5_n8n_suit_entity` (classified `Source-grounded paraphrase` in `BATCH_5_EVIDENCE_AUDIT_MANIFEST.md`, captured `2026-11-14`–`15`) summarize German entity `n8n GmbH`; SR §2.54 summarizes Terms as prohibiting malicious crawling/automated scraping on `n8n.io` and cloud services; SR Row 69 sets `Dim 1: Allowed`, `Dim 2: Permission required`, `Dim 3: Restricted`, `Dim 4: Prohibited`, `Dim 5: Allowed`, `Dim 6: Restricted`. |
| `src_batch5_n8n_docs` (`docs.n8n.io`) | `https://docs.n8n.io/api/` (+ `https://docs.n8n.io/`), `https://docs.n8n.io/robots.txt` | n8n Public REST API & Technical Docs | `[UNAVAILABLE]` | Prior: `2026-11-14`, `2026-11-15`; Live `2026-11-30`: `UNAVAILABLE` | Governed by `https://n8n.io/terms/`; API requires `X-N8N-API-KEY` (`§6.1`) | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]`.<br>**Repository-Derived Summary:** SR Row 70 & §6.1 register **n8n Public REST API** (`Account-Holder API`, Instance API Key `X-N8N-API-KEY`, `Supports Public Research = No`, `Dim 6: Restricted`). |
| Missing Document (`n8n.io` / GitHub) | `[URL UNAVAILABLE]` *(referenced in SR §2.54 & §6.1)* | n8n Fair-Code Sustainable Use License | `[UNAVAILABLE]` | `[UNAVAILABLE]` | Source-code licence only (`SR §2.54`) | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]`.<br>**Repository-Derived Summary:** Referenced without URL in SR §2.54 & §6.1; summarizes software source-code governance only and confers zero website/pricing/trademark rights. |

#### Section 4 Mandatory Metadata Status (`n8n`)

| # | Metadata Field | Stage 1 Factual Value / Status |
| :-: | --- | --- |
| 1 | Exact Source URL | Prior recorded URLs: `https://n8n.io/terms/`, `https://n8n.io/pricing/`, `https://n8n.io/`, `https://docs.n8n.io/api/`, verified node URLs on `docs.n8n.io`; **Missing:** standalone Sustainable Use License URL |
| 2 | Terms / Policy Version | `[UNAVAILABLE]` |
| 3 | Effective Date | `[UNAVAILABLE]` *(live manual browser addendum not completed)* |
| 4 | Access / Capture Date | Prior: `2026-11-14`, `2026-11-15`, `2026-11-16`; Live manual browser addendum (`2026-11-30`): `UNAVAILABLE` |
| 5 | Relevant Hostname | `n8n.io` (Row 69) and `docs.n8n.io` (Row 70) — **evaluated independently** |
| 6 | Permitted Activities | **Source Register recorded posture:** Manual Research Viewing (`Dim 1`) = `Allowed`; Internal Factual Storage (`Dim 5`) = `Allowed` *(operational Source Register labels only — not a legal or commercial publication approval)*. **Commercial Republication (`Dim 6`):** `PENDING` (`Restricted` on both) |
| 7 | Permitted Fields | **Proposed schema scope only (`0` cleared for publication):** Public `FIELD_MAPPING` identity, `EUR` Cloud + Community tiers, REST API / node capabilities, Berlin HQ / self-hosted metadata |
| 8 | Source Methods | `100%` manual human browser inspection only |
| 9 | Storage Scope | `data/research/batch-5/` strictly `Internal only` |
| 10 | Republication Scope | `NONE` (`PENDING`) |
| 11 | Limitations & Exclusions | Zero reliance on Sustainable Use License for website/pricing/docs; EU Directive 96/9/EC & Terms unresolved |
| 12 | Reviewer Identity & Authority | `PENDING` *(Qualified Legal Counsel incl. EU Database Directive and/or `n8n GmbH` Signatory + Product Owner)* |
| 13 | Evidence Reference | `SR §2.54, §2.55, Rows 69/70, §6.1`, `src_batch5_n8n_*`; **Closing Ref: `[BLANK — PENDING]`** |

---

### Product 6: Zapier (`zapier` | `prod_zapier` | `ven_zapier` | `cand_wrk_002` | Batch 5)

- **Registered Hostnames (`3`):** `zapier.com` (Row 66, §2.51), `platform.zapier.com` (Row 67, §2.52), `docs.zapier.com` (Row 68, §2.53).
- **Redirects & Hostname Boundaries:** `platform.zapier.com` issues HTTP `301 Moved Permanently` to `https://docs.zapier.com/platform/` (Mintlify-hosted portal). Currently `evd_batch5_zapier_prod_api` cites `src_batch5_zapier_platform` (`platform.zapier.com`), whereas `src_batch5_zapier_docs` (`docs.zapier.com`) exists in `evidence_sources.json` with `0` citing `fact_evidence` rows (`Phase 5A` Finding #6). Zero cross-hostname/redirect inheritance permitted.
- **Ambiguities & Missing Documents:** (1) **Explicit Internal Source Register Conflict:** SR §2.52 records `Public API Access: Not applicable` for `platform.zapier.com`, whereas SR §6 Row 67 records `Public API: Permission required`; (2) Vendor legal entity punctuation (`Zapier Inc.` in `vendors.json` / `fact_evidence.json` vs `Zapier, Inc.` in `SOURCE_REGISTER.md`); (3) Live effective dates and full verbatim Terms §5 & Platform Developer Terms text `[UNAVAILABLE]` on `2026-11-30`.

#### Primary Source Records (`Zapier`)

| Source ID / Hostname | Canonical Document URL | Title & Document Type | Version / Effective Date | Access / Capture Date | Clause Ref & Section | Prior Primary-Source Material vs Repository-Derived Summary vs Unavailable |
| --- | --- | --- | --- | --- | --- | --- |
| `src_batch5_zapier_terms` (`zapier.com`) | `https://zapier.com/legal/terms-of-service` | Zapier Terms of Service *(Website & Subscription Agreement)* | `[UNAVAILABLE]` | Prior: `2026-11-14`, `2026-11-15`; Live `2026-11-30`: `UNAVAILABLE` | `Section 5` (automated tools/scraping ban cited in SR §2.51); `Preamble` (`evd_batch5_zapier_vendor_corp` marked `Verbatim` in `BATCH_5_EVIDENCE_AUDIT_MANIFEST.md`) | **Previously Captured Primary-Source Material (`evd_batch5_zapier_vendor_corp`, `2026-11-14`–`15`, `Verbatim`):** `"These Terms of Service are entered into by and between you and Zapier Inc. (\"Zapier\", \"we\", or \"us\")."` *(Section 5 verbatim scraping-ban text: `[UNAVAILABLE]`).*<br>**Repository-Derived Summary:** SR §2.51 & `PHASE_2_SOURCE_ASSESSMENT.md` §3.4 summarize Section 5 as banning spiders, robots, crawlers, and automated tools for copying, monitoring, or scraping content; SR Row 66 sets `Dim 1: Allowed`, `Dim 2: Permission required`, `Dim 3: Restricted`, `Dim 4: Prohibited`, `Dim 5: Allowed`, `Dim 6: Restricted`. |
| SR §2.53 (`docs.zapier.com` / `zapier.com`) | `https://zapier.com/legal/platform-developer-terms` | Zapier Platform Developer Terms *(Developer Agreement)* | `[UNAVAILABLE]` | Prior: `2026-11-14`; Live `2026-11-30`: `UNAVAILABLE` | Connector building & directory terms (`§2.53`, `§6.1`) | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]`.<br>**Repository-Derived Summary:** SR §2.53 & §6.1 summarize Platform Developer Terms as governing Zapier Platform CLI & Partner API (`docs.zapier.com`, `Supports Public Research = No`) and barring automated documentation scraping. |
| `src_batch5_zapier_platform` (`platform.zapier.com`) | `https://platform.zapier.com/` | Legacy Zapier Developer Platform URL *(HTTP 301 Redirector)* | N/A | Prior: `2026-11-14`, `2026-11-15`; Live `2026-11-30`: `UNAVAILABLE` | HTTP `301 Moved Permanently` -> `https://docs.zapier.com/platform/` | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]`.<br>**Repository-Derived Summary:** Recorded active canonical redirector; carries internal conflict between §2.52 (`Not applicable`) and Row 67 (`Permission required`). |
| `src_batch5_zapier_docs` (`docs.zapier.com`) | `https://docs.zapier.com/platform/`, `https://docs.zapier.com/` | Zapier Developer Platform Documentation *(Mintlify Portal)* | `[UNAVAILABLE]` | Prior: `2026-11-14`, `2026-11-15`; Live `2026-11-30`: `UNAVAILABLE` | Platform CLI & Partner API docs (`§6.1`) | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]`.<br>**Repository-Derived Summary:** Registered in Row 68 & `evidence_sources.json`, currently unlinked in `fact_evidence.json`; `Dim 6: Restricted`. |

#### Section 4 Mandatory Metadata Status (`Zapier`)

| # | Metadata Field | Stage 1 Factual Value / Status |
| :-: | --- | --- |
| 1 | Exact Source URL | Prior recorded URLs: `https://zapier.com/legal/terms-of-service`, `https://zapier.com/legal/platform-developer-terms`, `https://zapier.com/pricing`, `https://zapier.com/`, app integration URLs on `zapier.com`, `https://platform.zapier.com/` (301 redirector), `https://docs.zapier.com/platform/` |
| 2 | Terms / Policy Version | Terms `Section 5` & Preamble cited in repo records; Platform Developer Terms sections & versions `[UNAVAILABLE]` |
| 3 | Effective Date | `[UNAVAILABLE]` *(live manual browser addendum not completed)* |
| 4 | Access / Capture Date | Prior: `2026-11-14`, `2026-11-15`, `2026-11-16`; Live manual browser addendum (`2026-11-30`): `UNAVAILABLE` |
| 5 | Relevant Hostname | `zapier.com` (Row 66), `platform.zapier.com` (Row 67 — candidate for citation retirement), `docs.zapier.com` (Row 68) — **evaluated independently** |
| 6 | Permitted Activities | **Source Register recorded posture:** Manual Research Viewing (`Dim 1`) = `Allowed`; Internal Factual Storage (`Dim 5`) = `Allowed` *(operational Source Register labels only — not a legal or commercial publication approval)*. **Commercial Republication (`Dim 6`):** `PENDING` (`Restricted` on all 3) |
| 7 | Permitted Fields | **Proposed schema scope only (`0` cleared for publication):** Public `FIELD_MAPPING` identity, USD numeric tiers, verified HubSpot/Sheets/Slack connectors, US hosting / Delaware entity metadata |
| 8 | Source Methods | `100%` manual human browser inspection only |
| 9 | Storage Scope | `data/research/batch-5/` strictly `Internal only` |
| 10 | Republication Scope | `NONE` (`PENDING`) |
| 11 | Limitations & Exclusions | No cross-hostname/301-redirect permission inference; Terms §5 & Platform Developer Terms restrictions + Row 67 vs §2.52 discrepancy unresolved |
| 12 | Reviewer Identity & Authority | `PENDING` *(Qualified Legal Counsel and/or `Zapier, Inc.` Signatory + Product Owner)* |
| 13 | Evidence Reference | `SR §2.51–§2.53, Rows 66–68, §6.1`, `src_batch5_zapier_*`; **Closing Ref: `[BLANK — PENDING]`** |

---

### Product 7: PostHog (`posthog` | `prod_posthog` | `ven_posthog` | `cand_ana_001` | Batch 5 & Rights Pilot)

- **Registered Hostnames (`1` in shortlist scope):** `posthog.com` (Row 8, §2.6). *(Note: `github.com/PostHog` was additionally inspected in `docs/RESEARCH_PUBLICATION_RIGHTS_PILOT.md` §2.2 for OSS licence verification only; `github.com` is Row 16 `permission_required` in `SOURCE_REGISTER.md` and is not one of the 16 vendor hostnames.)*
- **Redirects & Hostname Boundaries:** Single primary vendor hostname `posthog.com` serves marketing, pricing, docs, blog, and Cloud Terms. Critically separated across `RESEARCH_PUBLICATION_RIGHTS_PILOT.md` §2.2.F: (a) open-source code licence (`MIT` outside proprietary `ee/` directory) and `/contents/` Markdown docs repo (`github.com/PostHog/posthog.com`) vs (b) proprietary `posthog.com` marketing/pricing/trademark rights governed by `posthog.com/terms`.
- **Ambiguities & Missing Documents:** (1) `posthog.com` carries `Dim 2 = Restricted` and `Dim 4 = Permission required` (rather than `Prohibited`) alongside permissive `robots.txt` (`Allow: /`), yet SR §2.6 states neither confers commercial republication rights; (2) §2.6 carries *"Attributed factual analysis only; no wholesale reproduction"* note on `Dim 6 = Restricted`; (3) Exact section numbers, effective date, and full verbatim clauses of `https://posthog.com/terms` `[UNAVAILABLE]` on `2026-11-30`.

#### Primary Source Records (`PostHog`)

| Source ID / Hostname | Canonical Document URL | Title & Document Type | Version / Effective Date | Access / Capture Date | Clause Ref & Section | Prior Primary-Source Material vs Repository-Derived Summary vs Unavailable |
| --- | --- | --- | --- | --- | --- | --- |
| `src_batch5_posthog_terms` (`posthog.com`) | `https://posthog.com/terms` | PostHog Cloud Terms of Service *(Website & Cloud Service Terms)* | `[UNAVAILABLE]` | Prior: `2026-11-14`, `2026-11-15`, `2026-11-21`, `2026-11-22`; Live `2026-11-30`: `UNAVAILABLE` | `Introduction` (`PostHog, Inc.`, San Francisco address noted in `evd_batch5_posthog_suit_entity`) | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]` *(exact text of `posthog.com/terms` clauses not transcribed verbatim in repo; SR §2.6 and Pilot §2.2 summarize governance posture).*<br>**Repository-Derived Summary:** SR §2.6 & Pilot §2.2 summarize that `posthog.com/terms` governs the PostHog Cloud service and does not grant a commercial website/pricing/trademark republication licence; SR Row 8 sets `Dim 1: Allowed`, `Dim 2: Restricted`, `Dim 3: Restricted`, `Dim 4: Permission required`, `Dim 5: Allowed`, `Dim 6: Restricted`. |
| `src_batch5_posthog_docs` (`posthog.com`) | `https://posthog.com/docs/api`, `https://posthog.com/docs/billing/what-you-pay-for-per-event`, `https://posthog.com/docs/data/anonymous-vs-identified-events`, `https://posthog.com/docs/privacy/data-residency` | PostHog API & Billing Documentation | Billing snapshot dated `2026-11-21..22` in Pilot; doc version `[UNAVAILABLE]` | Prior: `2026-11-15`, `2026-11-16`, `2026-11-21`, `2026-11-22`; Live `2026-11-30`: `UNAVAILABLE` | Project API / Query API limits (`480 req/min`, `120 req/min`) & event pricing rules (`§6.1`) | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]` for legal clauses *(numerical rates verified separately in Pilot §2.2.G, `2026-11-21`–`22`)*.<br>**Repository-Derived Summary:** SR §6.1 registers **PostHog REST API** (`Account-Holder API`, Project/Personal API Key, `Supports Public Research = No`). |
| SR §2.6 (`posthog.com`) | `https://posthog.com/robots.txt` | PostHog Robots Exclusion File | N/A | Prior: `2026-11-14` *(not recaptured `2026-11-30`)* | `Allow: /` (`SR §2.6` line 252) | **Previously Captured Primary-Source Material (`2026-11-14` via SR §2.6 line 252):** `Allow: /`.<br>**Repository-Derived Summary:** Permissive crawl directive explicitly rejected in SR §2.6 & §7 as a contractual licence for automated extraction or commercial republication. |
| Pilot §2.2 (`github.com` ref) | `https://github.com/PostHog/posthog/blob/master/LICENSE`, `https://github.com/PostHog/posthog.com` (`/contents/`) | PostHog Software & Docs Repository Licences | `[UNAVAILABLE]` | Prior: `2026-11-21`; Live `2026-11-30`: `UNAVAILABLE` | `MIT License` (core code outside proprietary `ee/` + `/contents/` docs); PostHog Enterprise License (`ee/`) | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]`.<br>**Repository-Derived Summary:** Summarized in Pilot §2.2.E–F (`2026-11-21`–`22`) as covering open-source code and `/contents/` docs only — excludes `/pricing`, marketing copy, and hedgehog/wordmark trademarks. |

#### Section 4 Mandatory Metadata Status (`PostHog`)

| # | Metadata Field | Stage 1 Factual Value / Status |
| :-: | --- | --- |
| 1 | Exact Source URL | Prior recorded URLs: `https://posthog.com/terms`, `https://posthog.com/docs/api`, `https://posthog.com/pricing`, `https://posthog.com/enterprise`, `https://posthog.com/product-analytics/pricing`, `https://posthog.com/robots.txt`, Pilot docs URLs (+ MIT GitHub licence refs) |
| 2 | Terms / Policy Version | `[UNAVAILABLE]` *(exact Terms clauses/version not transcribed)* |
| 3 | Effective Date | `[UNAVAILABLE]` *(live manual browser addendum not completed)* |
| 4 | Access / Capture Date | Prior: `2026-11-14`–`2026-11-16`, `2026-11-21`–`2026-11-22`; Live manual browser addendum (`2026-11-30`): `UNAVAILABLE` |
| 5 | Relevant Hostname | `posthog.com` (Row 8) |
| 6 | Permitted Activities | **Source Register recorded posture:** Manual Research Viewing (`Dim 1`) = `Allowed`; Internal Factual Storage (`Dim 5`) = `Allowed` *(operational Source Register labels only — not a legal or commercial publication approval)*. **Commercial Republication (`Dim 6`):** `PENDING` (`Restricted`) |
| 7 | Permitted Fields | **Proposed schema scope only (`0` cleared for publication):** Public `FIELD_MAPPING` identity, USD usage/platform plans, API status, US/EU residency, verified BigQuery/Segment/Alerts integrations |
| 8 | Source Methods | `100%` manual human browser inspection only |
| 9 | Storage Scope | `data/research/batch-5/` strictly `Internal only` |
| 10 | Republication Scope | `NONE` (`PENDING`) |
| 11 | Limitations & Exclusions | MIT licence & `robots.txt Allow: /` confer zero website/pricing/trademark rights; verbatim prose & logos barred |
| 12 | Reviewer Identity & Authority | `PENDING` *(Qualified Legal Counsel and/or `PostHog, Inc.` Signatory + Product Owner)* |
| 13 | Evidence Reference | `SR §2.6, Row 8, §6.1`, `RESEARCH_PUBLICATION_RIGHTS_PILOT.md §2.2`, `src_batch5_posthog_*`; **Closing Ref: `[BLANK — PENDING]`** |

---

### Product 8: Plausible Analytics (`plausible-analytics` | `prod_plausible` | `ven_plausible` | `cand_ana_004` | Batch 5)

- **Registered Hostnames (`1`):** `plausible.io` (Row 75, §2.60).
- **Redirects & Hostname Boundaries:** Single Estonian hostname `plausible.io` serves marketing, pageview pricing (`#pricing`), Stats API docs (`/docs/stats-api`), and Terms (`/terms`). Stats API requires site-owner Bearer API token (`Supports Public Research = No`).
- **Ambiguities & Missing Documents:** (1) Source repository URL for Plausible's AGPL/OSS code licence (noted in Gate §2.2 Record 8 and Shortlist §6.1 as non-applicable to hosted SaaS pricing/trademarks) is not recorded in `SOURCE_REGISTER.md` §2.60 or `batch-5/evidence_sources.json`; (2) Exact section numbers, effective date, and verbatim clauses of `https://plausible.io/terms` `[UNAVAILABLE]` on `2026-11-30`; (3) Estonian jurisdiction & EU Database Directive 96/9/EC applicability unresolved.

#### Primary Source Records (`Plausible Analytics`)

| Source ID / Hostname | Canonical Document URL | Title & Document Type | Version / Effective Date | Access / Capture Date | Clause Ref & Section | Prior Primary-Source Material vs Repository-Derived Summary vs Unavailable |
| --- | --- | --- | --- | --- | --- | --- |
| `src_batch5_plausible_terms` (`plausible.io`) | `https://plausible.io/terms` | Plausible Analytics Terms of Service *(Website & Cloud Analytics Terms)* | `[UNAVAILABLE]` | Prior: `2026-11-14`, `2026-11-15`; Live `2026-11-30`: `UNAVAILABLE` | `Preamble` (`Plausible Insights OÜ`, Estonian registry code `14856094`, Tallinn, Estonia); commercial scraping restriction cited in SR §2.60 | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]` *(no verbatim Terms text stored in repo).*<br>**Repository-Derived Summary:** Batch-5 `evd_batch5_plausible_*` rows (classified `Source-grounded paraphrase` in `BATCH_5_EVIDENCE_AUDIT_MANIFEST.md`, captured `2026-11-14`–`15`) summarize Estonian entity `Plausible Insights OÜ` (`14856094`); SR §2.60 summarizes Terms as barring commercial scraping of visitor dashboards; SR Row 75 sets `Dim 1: Allowed`, `Dim 2: Permission required`, `Dim 3: Restricted`, `Dim 4: Prohibited`, `Dim 5: Allowed`, `Dim 6: Restricted`. |
| `src_batch5_plausible_docs` (`plausible.io`) | `https://plausible.io/docs/stats-api`, `https://plausible.io/robots.txt` | Plausible Stats API Documentation & Robots File | `[UNAVAILABLE]` | Prior: `2026-11-14`, `2026-11-15`; Live `2026-11-30`: `UNAVAILABLE` | Bearer token auth & `600 req/hour` limit (`§6.1`); `/stats/*` disallowed in `robots.txt` | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]` *(exact `robots.txt` lines not stored verbatim; `/stats/*` disallow summarized in SR §2.60)*.<br>**Repository-Derived Summary:** SR §6.1 registers **Plausible Stats API** (`Account-Holder API`, `Supports Public Research = No`); public docs & `#pricing` summarized as open to manual browser viewing. |
| Missing Document (`plausible.io` / OSS Repo) | `[URL UNAVAILABLE]` *(OSS/AGPL code licence referenced in Gate §2.2 Record 8)* | Plausible Open-Source Code Licence (`AGPL`) | `[UNAVAILABLE]` | `[UNAVAILABLE]` | Referenced as software code licence only | **Previously Captured Primary-Source Material:** `[UNAVAILABLE]`.<br>**Repository-Derived Summary:** Not recorded in `SOURCE_REGISTER.md` §2.60 or `evidence_sources.json`; software licence confers zero hosted-SaaS pricing/trademark republication rights. |

#### Section 4 Mandatory Metadata Status (`Plausible Analytics`)

| # | Metadata Field | Stage 1 Factual Value / Status |
| :-: | --- | --- |
| 1 | Exact Source URL | Prior recorded URLs: `https://plausible.io/terms`, `https://plausible.io/docs/stats-api`, `https://plausible.io/#pricing`, `https://plausible.io/robots.txt`, integration docs (`GSC`, `GTM`, `WordPress`); **Missing:** OSS repository licence URL |
| 2 | Terms / Policy Version | `[UNAVAILABLE]` |
| 3 | Effective Date | `[UNAVAILABLE]` *(live manual browser addendum not completed)* |
| 4 | Access / Capture Date | Prior: `2026-11-14`, `2026-11-15`, `2026-11-16`; Live manual browser addendum (`2026-11-30`): `UNAVAILABLE` |
| 5 | Relevant Hostname | `plausible.io` (Row 75) |
| 6 | Permitted Activities | **Source Register recorded posture:** Manual Research Viewing (`Dim 1`) = `Allowed`; Internal Factual Storage (`Dim 5`) = `Allowed` *(operational Source Register labels only — not a legal or commercial publication approval)*. **Commercial Republication (`Dim 6`):** `PENDING` (`Restricted`) |
| 7 | Permitted Fields | **Proposed schema scope only (`0` cleared for publication):** Public `FIELD_MAPPING` identity, USD pageview plans, Stats API specs, EU-only processing / Tallinn HQ disclosures |
| 8 | Source Methods | `100%` manual human browser inspection only |
| 9 | Storage Scope | `data/research/batch-5/` strictly `Internal only` |
| 10 | Republication Scope | `NONE` (`PENDING`) |
| 11 | Limitations & Exclusions | AGPL licence confers zero pricing/trademark rights; EU Database Directive 96/9/EC & `plausible.io/terms` unresolved |
| 12 | Reviewer Identity & Authority | `PENDING` *(Qualified Legal Counsel — Estonian/EU scope and/or `Plausible Insights OÜ` Signatory + Product Owner)* |
| 13 | Evidence Reference | `SR §2.60, Row 75, §6.1`, `src_batch5_plausible_*`; **Closing Ref: `[BLANK — PENDING]`** |

---

## 3. Deliverable 2: Coverage Matrix (`8` Products / `16` Hostnames)

| # | Product | Hostname | Sec 6 Row | SR Sec 6 Tag (`approved_manual_only`) & Dim 1–5 | Dim 6 | §6.1 API (`Public Research`) | Prior Repo Record (`accessed_on`) | Live Browser Addendum (`2026-11-30`) | Live Browser Addendum (`2026-12-02`) | Legal Version / Eff. Date & Key Clauses (Combined Stage 1 Posture) | Sec 4 Metadata Slots Populated | Decision Status |
| :-: | --- | --- | :-: | --- | :-: | --- | --- | --- | --- | --- | :-: | :-: |
| 1 | Zoho CRM | `www.zoho.com` | 1 | D1/D5 Allowed; D2 PermReq; D3 Restr; D4 Prohib | `Restricted` | `Yes` (`No`) | `Prior record` (`2026-11-11`, `11-14`) | `Not completed` (Chrome MCP error) | **`CAPTURED`** (`EVD-LIVE-H01`, `EVD-LIVE-C01`) | `CAPTURED` (`/terms.html` -> `en-in/terms.html` & `?zredirect=f` `Last updated: 2nd March 2022`; Contracting Entities; API v6; Zoho API Terms via `/crm/terms.html` `Nov 1, 2024` & `/developer/terms.html`) | `8/13` Stage 1 factual (`#1,#2,#3,#4,#5,#8,#9,#13`) + `#7` proposed | `PENDING` |
| 1 | Zoho CRM | `help.zoho.com` | 38 | D1/D5 Allowed; D2 N/A; D3 Restr; D4 Prohib | `Restricted` | None | `Prior record` (`2026-11-14`) | `Not completed` | **`CAPTURED` / `NOT_STATED`** (`EVD-LIVE-H02`) | `CAPTURED` (KB article accessible; page date `NOT STATED`; footer links `www.zoho.com/terms.html`) | `7/13` Stage 1 factual (`#1,#4,#5,#8,#9,#13`, `#3`=`NOT_STATED`) + `#7` proposed | `PENDING` |
| 2 | HubSpot CRM | `www.hubspot.com` | 9 | D1/D5 Allowed; D2 PermReq; D3 Restr; D4 Prohib | `Restricted` | `Yes` (`No`) | `Prior record` (`2026-11-15`) | `Not completed` | **`CAPTURED` / `NOT_STATED`** (`EVD-LIVE-H03`, `EVD-LIVE-C02`) | `CAPTURED` (`/pricing/crm` date `NOT STATED`; Legal Center & Website Terms captured at `legal.hubspot.com/website-terms-of-use`) | `7/13` Stage 1 factual (`#3`=`NOT_STATED`) + `#7` proposed | `PENDING` |
| 2 | HubSpot CRM | `developers.hubspot.com` | 42 | D1/D5 Allowed; D2 PermReq; D3 Restr; D4 Prohib | `Restricted` | `Yes` (`No`) | `Prior record` (`2026-11-14`, `11-15`) | `Not completed` | **`CAPTURED` / `NOT_STATED`** (`EVD-LIVE-H04`) | `CAPTURED` (`/docs` date `NOT STATED`; links `legal.hubspot.com` Developer Terms) | `7/13` Stage 1 factual (`#3`=`NOT_STATED`) + `#7` proposed | `PENDING` |
| 2 | HubSpot CRM | `legal.hubspot.com` | 78 | D1/D5 Allowed; D2 N/A; D3 Restr; D4 Prohib | `Restricted` | None | `Prior record` (`2026-11-15`) | `Not completed` | **`CAPTURED` / `REDIRECTED`** (`EVD-LIVE-H05`, `EVD-LIVE-C02`) | `CAPTURED` (Customer ToS `Sept 16, 2026` §6.1 & §2.9; `jst-india` `July 14, 2025`; Developer Terms redirected to `/hs-developer-terms` `May 4, 2026`; Website Terms `Apr 14, 2026`) | `8/13` Stage 1 factual + `#7` proposed | `PENDING` |
| 3 | Smartlead.ai | `www.smartlead.ai` | 4 | D1/D5 Allowed; D2 PermReq; D3 Restr; D4 Prohib | `Restricted` | `Yes` (`No`) | `Prior record` (`2026-11-11`, `11-14`) | `Not completed` | **`CAPTURED`** (`EVD-LIVE-H06`) | `CAPTURED` (`/new-terms-and-conditions` `Updated/Effective: 19 May 2026`; `521 Products Pty Ltd`; `3.4(e)` & `11.3` verbatim captured) | `8/13` Stage 1 factual + `#7` proposed | `PENDING` |
| 3 | Smartlead.ai | `api.smartlead.ai` | 5 | D1/D5 Allowed; D2 PermReq; D3 Restr; D4 Prohib | `Restricted` | Via Row 4 (`No`) | `Prior record` (`2026-11-14`) | `Not completed` | **`REDIRECTED` / `CAPTURED`** (`EVD-LIVE-H07`) | `CAPTURED` (`/reference/` -> `/api-reference/campaigns/get-all`; page date `NOT STATED`) | `7/13` Stage 1 factual + ambiguity flag | `PENDING` |
| 3 | Smartlead.ai | `helpcenter.smartlead.ai` | 40 | D1/D5 Allowed; D2 N/A; D3 Restr; D4 Prohib | `Restricted` | None | `Prior record` (`2026-11-14`) | `Not completed` | **`CAPTURED` / `NOT_STATED`** (`EVD-LIVE-H08`) | `CAPTURED` (KB article accessible; page date `NOT STATED`) | `7/13` Stage 1 factual + `#7` proposed | `PENDING` |
| 4 | Customer.io | `customer.io` | 6 | D1/D5 Allowed; D2 PermReq; D3 Restr; D4 Prohib | `Restricted` | `Yes` (`No`) | `Prior record` (`2026-11-11`, `11-14`) | `Not completed` | **`CAPTURED` / `REDIRECTED`** (`EVD-LIVE-H09`) | `CAPTURED` (`/legal/terms-of-service` `Revised: August 2026`, `Effective: November 2023` §2 & §8; AUP `Nov 2024`; `/docs/api/` cross-hostname redirects to `docs.customer.io`) | `8/13` Stage 1 factual + `#7` proposed | `PENDING` |
| 5 | n8n | `n8n.io` | 69 | D1/D5 Allowed; D2 PermReq; D3 Restr; D4 Prohib | `Restricted` | None | `Prior record` (`2026-11-14`–`16`) | `Not completed` | **`REDIRECTED` / `CAPTURED`** (`EVD-LIVE-H10`, `EVD-LIVE-C03`) | `CAPTURED` (`/terms/` -> `/legal/`; `/legal/self-serve-terms/` `Last updated: 26 October 2026`; `n8n GmbH`; §3.1 & §3.6; companion Sustainable Use License v1.0 captured) | `8/13` Stage 1 factual + `#7` proposed | `PENDING` |
| 5 | n8n | `docs.n8n.io` | 70 | D1/D5 Allowed; D2 PermReq; D3 Restr; D4 Prohib | `Restricted` | `Yes` (`No`) | `Prior record` (`2026-11-14`, `11-15`) | `Not completed` | **`REDIRECTED` / `CAPTURED`** (`EVD-LIVE-H11`, `EVD-LIVE-C03`) | `CAPTURED` (`/api/` -> `/connect/n8n-api`, date `NOT STATED`; `/n8n-community-license` links `github.com/n8n-io/n8n/blob/master/LICENSE.md`) | `7/13` Stage 1 factual + `#7` proposed | `PENDING` |
| 6 | Zapier | `zapier.com` | 66 | D1/D5 Allowed; D2 PermReq; D3 Restr; D4 Prohib | `Restricted` | None | `Prior record` (`2026-11-14`–`16`) | `Not completed` | **`PARTIALLY_CAPTURED` / `CAPTURED`** (`EVD-LIVE-H12`) | `CAPTURED` (`/legal/terms-of-service` `Posted Apr 8, 2026` / `Eff Apr 9, 2026` §4(b); AUP `Oct 15, 2025`; Website Terms `Oct 1, 2020` `1(c)`; `/legal/platform-developer-terms` **HTTP 404** -> replacement `/developer-platform/tos` `June 3, 2025`) | `8/13` Stage 1 factual + 404 flag | `PENDING` |
| 6 | Zapier | `platform.zapier.com` | 67 | D1/D5 Allowed; **D2 Ambiguous**; D3 Restr; D4 Prohib | `Restricted` | None (301) | `Prior record` (`2026-11-14`, `11-15`) | `Not completed` | **`REDIRECTED` / `CAPTURED`** (`EVD-LIVE-H13`) | `REDIRECTED` (`platform.zapier.com/` -> `docs.zapier.com/integrations`; target shifted from `/platform/`; Row 67 vs §2.52 remains `UNRESOLVED`) | `7/13` Stage 1 factual + ambiguity flag | `PENDING` |
| 6 | Zapier | `docs.zapier.com` | 68 | D1/D5 Allowed; D2 PermReq; D3 Restr; D4 Prohib | `Restricted` | `Yes` (`No`) | `Prior record` (`2026-11-14`, `11-15`) | `Not completed` | **`REDIRECTED` / `CAPTURED`** (`EVD-LIVE-H14`) | `CAPTURED` (`/platform/` -> `/integrations`, date `NOT STATED`; footer `Legal` -> `zapier.com/legal`; `/developer-platform/tos` captured) | `7/13` Stage 1 factual + `#7` proposed | `PENDING` |
| 7 | PostHog | `posthog.com` | 8 | D1/D5 Allowed; D2 Restr; D3 Restr; **D4 PermReq** | `Restricted` | `Yes` (`No`) | `Prior record` (`2026-11-14`–`22`) | `Not completed` | **`CAPTURED`** (`EVD-LIVE-H15`) | `CAPTURED` (`/terms` `Last Updated: June 29, 2026`, `2.1` & `4.2`; `/docs/api` date `NOT STATED`) | `8/13` Stage 1 factual + GitHub ref | `PENDING` |
| 8 | Plausible Analytics | `plausible.io` | 75 | D1/D5 Allowed; D2 PermReq; D3 Restr; D4 Prohib | `Restricted` | `Yes` (`No`) | `Prior record` (`2026-11-14`–`16`) | `Not completed` | **`CAPTURED`** (`EVD-LIVE-H16`, `EVD-LIVE-C04`) | `CAPTURED` (`/terms` `Last updated: September 2026`; `/docs/stats-api` date `NOT STATED`; AGPLv3 repo & `LICENSE.md` captured) | `8/13` Stage 1 factual + `#7` proposed | `PENDING` |

*Terminology & Completion Notes:*
- `approved_manual_only` is the verbatim `SOURCE_REGISTER.md` Section 6 classification tag for manual internal research and internal factual storage (`Dim 1` / `Dim 5`); it does **not** grant legal approval or commercial republication clearance (`Dim 6` remains `Restricted` / `PENDING`).
- `Prior Repo Record` dates reflect original repository captures (`2026-11-11`–`2026-11-22`). `Live Browser Addendum (2026-11-30)` records the historical failed preflight (`cebaa78`). `Live Browser Addendum (2026-12-02)` records live manual captures performed via isolated Chrome `Stage1PublicResearch` (`chrome_devtools_stage1`) against `468f05a`.
- *Note on `13`-field slots:* Fields `#12 Reviewer Identity & Authority` (legal counsel/vendor signatory + PO) and closing decisions (`#6`, `#7` cleared fields, `#10`, `#11` final, `#13` closing ID) remain strictly **`PENDING Stage 2–5`** and cannot be completed during Stage 1.

### 3.1 Live Manual Browser Evidence Addendum (`2026-11-30` — Branch `docs/phase-5b-stage1-browser-addendum`)

- **Addendum Baseline (`origin/main`):** `cebaa7818e984b620f995de2c9ed9919f9737b5c` (`Merge pull request #46`, `2026-11-30T17:54:28Z`, CI Run `46478478198` `completed` / `success`).
- **Attempted Preflight & Connectivity Gate (`2026-11-30`):** Invoked read-only standard browser inspection via `browser` subagent targeting `https://www.zoho.com/terms.html` (`www.zoho.com`, Row 1) prior to traversing all `16` registered hostnames and `4` missing companion legal URLs.
- **Capture Totals (`2026-11-30`):** **`0` `CAPTURED`**, **`0` `PARTIAL`**, **`6/6` browser-scoped MEA items (`MEA-01`–`MEA-06`) `UNAVAILABLE`** (`MEA-07` remains `UNRESOLVED` WP2 repository work out of Stage 1 browser scope).
- **Exact Environment & Tooling Failure Observed:**
  1. `mcp_chrome_devtools_list_pages` returned `Could not connect to Chrome. Check if Chrome is running and remote debugging is enabled by going to chrome://inspect/#remote-debugging.` (`ENOENT: no such file or directory, open 'C:\Users\subh9\AppData\Local\Google\Chrome\User Data\DevToolsActivePort'`).
  2. The `chrome_devtools` MCP server exposed only interaction/profiling primitives (`click`, `close_page`, `drag`, `get_console_message`, `handle_dialog`, `hover`, `list_pages`, `performance_stop_trace`, `resize_page`, `select_page`, `take_heapsnapshot`, `type_text`, `get_css_styles`, `screencast_start`, `screencast_stop`, `set_logpoints`) and lacked URL navigation (`new_page`, `navigate_page`) and visible-content reading (`take_snapshot`, `take_screenshot`, `evaluate_script`).
  3. Per stop conditions and Source Register `Dim 3`/`Dim 4` restrictions, browser capture halted immediately on the first failed preflight without retrying, substituting automated HTTP clients, inferring dates/clauses, or altering prior historical records (`2026-11-11`–`2026-11-22`).

#### Live Manual Browser Addendum — MEA Evidence Coverage Table (`2026-11-30`)

| MEA ID | Product | Hostname | Exact Source URL | Capture Status | Captured Evidence | Capture Date | Remaining Gap |
| :---: | --- | --- | --- | :---: | --- | :---: | --- |
| **MEA-01** | All `8` shortlist products (`Zoho CRM`, `HubSpot CRM`, `Smartlead.ai`, `Customer.io`, `n8n`, `Zapier`, `PostHog`, `Plausible Analytics`) | All `16` registered hostnames (Rows `1, 4, 5, 6, 8, 9, 38, 40, 42, 66, 67, 68, 69, 70, 75, 78`) | `https://www.zoho.com/terms.html` (preflight), `www.zoho.com/legal/zoho-contracting-entities.html`, `www.zoho.com/crm/developer/docs/api/v6/`, `help.zoho.com` KB URLs, `www.hubspot.com/pricing/crm`, `developers.hubspot.com/docs/`, `legal.hubspot.com/{terms-of-service,jst-india,developer-terms}`, `www.smartlead.ai/new-terms-and-conditions`, `api.smartlead.ai/reference/`, `helpcenter.smartlead.ai` KB URL, `customer.io/legal/terms-of-service/`, `customer.io/docs/api/`, `n8n.io/terms/`, `docs.n8n.io/api/`, `zapier.com/legal/{terms-of-service,platform-developer-terms}`, `platform.zapier.com/`, `docs.zapier.com/platform/`, `posthog.com/{terms,docs/api}`, `plausible.io/{terms,docs/stats-api}` | **`UNAVAILABLE`** | None (`0` new captures on `2026-11-30`; `chrome_devtools` `DevToolsActivePort` `ENOENT` & missing nav/read tools) | `2026-11-30` (failed preflight) | Live document titles, explicit Version / Effective / Last-Updated dates, accessibility checks, and live redirect confirmations (`platform.zapier.com` → `docs.zapier.com/platform/`) remain uncaptured |
| **MEA-02** | All `8` shortlist products | All `16` registered hostnames | Same governing Terms / Developer / API URLs listed above | **`UNAVAILABLE`** | None (`0` new verbatim excerpts on `2026-11-30`; prior repo excerpts from `2026-11-11`–`2026-11-22` preserved separately in Section 2) | `2026-11-30` (failed preflight) | Exact section headings/numbers and verbatim anti-scraping, copying, extraction, IP, and database-use clauses for Zoho §4, HubSpot §4.2 & Developer Terms, Customer.io `/legal/terms-of-service/`, n8n `/terms/`, Zapier §5 & Developer Terms, PostHog `/terms`, and Plausible `/terms` remain uncaptured |
| **MEA-03** | **Zoho CRM** | `www.zoho.com` (Row 1) | `[URL UNAVAILABLE]` *(expected discovery path: links from `https://www.zoho.com/terms.html` or `https://www.zoho.com/crm/developer/docs/api/v6/`)* | **`UNAVAILABLE`** | None (browser preflight failed before link inspection) | `2026-11-30` (failed preflight) | Standalone canonical URL, version/effective date, and relevant anti-scraping/API-use verbatim clauses for **Zoho API Terms of Use** remain unlocated |
| **MEA-04** | **HubSpot CRM** | `www.hubspot.com` (Row 9) / `legal.hubspot.com` (Row 78) | `[URL UNAVAILABLE]` *(expected discovery path: navigation from `https://legal.hubspot.com/terms-of-service` or `https://legal.hubspot.com/`)* | **`UNAVAILABLE`** | None (browser preflight failed before link inspection) | `2026-11-30` (failed preflight) | Standalone canonical URL, version/effective date, and visitor anti-scraping/IP clauses for **HubSpot Website Terms of Use** remain unlocated |
| **MEA-05** | **n8n** | `n8n.io` (Row 69) / `docs.n8n.io` (Row 70) / `github.com` (Row 16) | `[URL UNAVAILABLE]` *(expected discovery path: links from `https://n8n.io/terms/` or `https://docs.n8n.io/`)* | **`UNAVAILABLE`** | None (browser preflight failed before link inspection) | `2026-11-30` (failed preflight) | Standalone canonical URL, version string, and scope clauses for **n8n Fair-Code Sustainable Use License** remain unlocated |
| **MEA-06** | **Plausible Analytics** | `plausible.io` (Row 75) / `github.com` (Row 16) | `[URL UNAVAILABLE]` *(expected discovery path: links from `https://plausible.io/terms` or `https://plausible.io/`)* | **`UNAVAILABLE`** | None (browser preflight failed before link inspection) | `2026-11-30` (failed preflight) | Official **Plausible AGPL Open-Source Repository / License** URL and licence metadata remain unlocated |
| **MEA-07** | **Zoho CRM**, **Smartlead.ai**, **Customer.io** (`Batch 2`) | `www.zoho.com`, `help.zoho.com`, `www.smartlead.ai`, `api.smartlead.ai`, `helpcenter.smartlead.ai`, `customer.io` | `data/research/batch-2/{fact_evidence,evidence_sources}.json` & `docs/BATCH_2_EVIDENCE_AUDIT_MANIFEST.md` *(internal repo artifacts; not a browser target)* | **`UNAVAILABLE`** *(browser N/A; repo status **`UNRESOLVED`**)* | None (out of Stage 1 browser addendum scope per instructions) | N/A (`WP2` gated) | `74` `fact_evidence.json` rows lack JSON `reviewer_status`/`evidence_type` and `evidence_sources.json` lacks `source_verification_status`; gated behind `Phase 5B WP2` |

### 3.2 Live Manual Browser Evidence Addendum (`2026-12-02` — Branch `docs/phase-5b-stage1-live-evidence-addendum`)

- **Addendum Baseline (`origin/main`):** `468f05a44d9ae52aff2f7a45e8f1a6eb234cb420` (`Merge pull request #47 from subhasish-adhikary/docs/phase-5b-stage1-browser-addendum`, `2026-11-30`).
- **Execution Environment & Protocol (`2026-12-02`, ~`23:34–23:55 IST`):**
  - Isolated, unauthenticated Chrome profile (`%LOCALAPPDATA%\Google\Chrome\Stage1PublicResearch`, PID `26048`), DevTools bound strictly to `127.0.0.1:9222`, via MCP server `chrome_devtools_stage1`.
  - Manual one-page-at-a-time navigation (`navigate_page`, `click`, `hover`, `take_snapshot`, `take_screenshot`). Zero `evaluate_script`, zero CLI/script HTTP clients, zero logins, zero security/access bypasses, zero outreach, zero `SOURCE_REGISTER.md` Dim 6 edits, and zero legal determinations.
  - Existing user Chrome profiles (`Default`, `Profile 10`, `Profile 18` under `User Data`) remained untouched.
- **Screenshot Storage Boundary:** Per repository governance scope (no repository screenshot asset folder; commercial exclusions bar screenshots in repo deliverables), all `36` captured PNG screenshots are stored outside git at `C:\Users\subh9\.gemini\antigravity\brain\62eaa098-68c5-4476-b7be-1695269c2e5f\stage1-evidence\` and referenced below by Evidence ID and exact filename.
- **Capture Totals (`2026-12-02`):** **`16/16` registered hostnames inspected live**; **`4/4` companion documents inspected live**; **`36` PNG screenshots archived**; **`MEA-01`–`MEA-06` reconciled (`CAPTURED` with explicit `NOT_STATED` / `404` / redirect notations)**; **`MEA-07` & `AMB-01`–`AMB-07` preserved strictly `UNRESOLVED`**.

#### A. Live Factual Evidence Records — `16` Registered Hostnames (`EVD-LIVE-H01`–`EVD-LIVE-H16`)

1. **`EVD-LIVE-H01` — Zoho CRM / `www.zoho.com` (`SOURCE_REGISTER.md` Row 1)**
   - **Target URLs & Redirects:**
     - `https://www.zoho.com/terms.html` → redirected to `https://www.zoho.com/en-in/terms.html` (**`REDIRECTED`** / **`CAPTURED`**)
     - `https://www.zoho.com/terms.html?zredirect=f` (Global Terms — **`CAPTURED`**)
     - `https://www.zoho.com/legal/zoho-contracting-entities.html` (**`CAPTURED`**)
     - `https://www.zoho.com/crm/developer/docs/api/v6/` (**`CAPTURED`**)
   - **Document Metadata:**
     - Terms (India & Global): HTML `<title>` `"Zoho - Terms of Service"` | `<h1>`: `"Terms of Service - India"` (India) / `"Terms of Service"` (Global) | Date: `Last updated on: 2nd March 2022.` | Contracting Entities: `ZOHO CORPORATION PRIVATE LIMITED` (India; Governing Law: Chennai/India) vs `"THE APPLICABLE ZOHO CONTRACTING ENTITY LISTED HERE"` → `zoho-contracting-entities.html` (`Row 1: India and Russian Federation -> Zoho Corporation Private Limited (India)`, Governing Law - Laws of India, Jurisdiction - Chennai; `Row 2: United States of America... -> Zoho Corporation (US)`, Laws of California / Northern California) | Footer: `"© 2026, Zoho Corporation Pvt. Ltd. All Rights Reserved."`
     - API Docs (`/crm/developer/docs/api/v6/`): Title `"Zoho CRM V6 APIs"` | Standalone Terms Date: **`NOT_STATED`**.
   - **Minimum Verbatim Excerpts** (Global URL `https://www.zoho.com/terms.html?zredirect=f`, captured `2026-12-02T23:35:10+05:30`):
     - `Restrictions on Use` *(Completeness: Partial)*: `"In addition to all other terms and conditions of this Agreement, you shall not: (i) transfer the Services or otherwise make it available to any third party; (ii) provide any service based on the Services without prior written permission; ... (iv) except as permitted under applicable law, attempt to disassemble, reverse engineer or decompile the Services; ... (vi) post links to third party sites or use their logo, company name, etc. without their prior written permission; ... (xv) use the Services for any form of competitive or benchmarking purposes; and (xvi) remove or obscure any proprietary or other notices contained in the Services."` *(Note: India `/en-in/terms.html` contains `18` subclauses `(i)–(xviii)` with competitive/benchmarking at `(xiii)`.)*
     - `Trademark` *(Completeness: Complete)*: `"'Zoho', Zoho logo, the names of individual Services and their logos are trademarks of Zoho Corporation Private Limited. You agree not to display or use, in any manner, the Zoho trademarks, without Zoho’s prior permission."`
   - **Screenshots:** `evd_live_www_zoho_com_terms_india.png`, `evd_live_www_zoho_com_terms_global.png`, `evd_live_www_zoho_com_contracting_entities.png`, `evd_live_www_zoho_com_api_v6.png`.
   - **Status & Discrepancy Note:** **`CAPTURED`** (geo-redirect **`REDIRECTED`** observed on `/terms.html`). Live webpage uses unnumbered `<h3>` headings (`"Restrictions on Use"`) rather than `"Section 4"` / `"Section 26"` cited in legacy repository summaries.

2. **`EVD-LIVE-H02` — Zoho CRM / `help.zoho.com` (`SOURCE_REGISTER.md` Row 38)**
   - **Target URL:** `https://help.zoho.com/portal/en/kb/crm/extensions/team-collaboration/articles/slack-crm-integration` (**`CAPTURED`**, `2026-12-02T23:38:36+05:30`).
   - **Document Metadata:** Title `"Slack Extension - Integrations - Online Help - Zoho CRM"` | Effective/Updated Date: **`NOT_STATED`** | Footer links `Terms of Service` → `https://www.zoho.com/terms.html` and states `"© 2026, Zoho Corporation Pvt. Ltd. All Rights Reserved."`
   - **Screenshot:** `evd_live_help_zoho_com_kb.png`.
   - **Status:** **`CAPTURED`** (page date **`NOT_STATED`**).

3. **`EVD-LIVE-H03` — HubSpot CRM / `www.hubspot.com` (`SOURCE_REGISTER.md` Row 9)**
   - **Target URL:** `https://www.hubspot.com/pricing/crm` (**`CAPTURED`**, `2026-12-02T23:39:17+05:30`).
   - **Document Metadata:** Title `"Free Tools | HubSpot"` | Effective/Updated Date: **`NOT_STATED`** | Footer: `"Copyright © 2026 HubSpot, Inc."` with `Legal Center` → `https://legal.hubspot.com/legal-center`.
   - **Screenshot:** `evd_live_www_hubspot_com_pricing.png`.
   - **Status:** **`CAPTURED`** (page date **`NOT_STATED`**). Governance terms hosted separately on `legal.hubspot.com` (see `EVD-LIVE-C02`).

4. **`EVD-LIVE-H04` — HubSpot CRM / `developers.hubspot.com` (`SOURCE_REGISTER.md` Row 42)**
   - **Target URL:** `https://developers.hubspot.com/docs/` → `https://developers.hubspot.com/docs` (**`CAPTURED`**, `2026-12-02T23:39:48+05:30`).
   - **Document Metadata:** Title `"HubSpot Developer Documentation - HubSpot docs"` | Effective/Updated Date: **`NOT_STATED`** | Mintlify-hosted documentation portal; footer `"Copyright © 2026 HubSpot, Inc"` and links to `legal.hubspot.com`.
   - **Screenshot:** `evd_live_developers_hubspot_com_docs.png`.
   - **Status:** **`CAPTURED`** (page date **`NOT_STATED`**).

5. **`EVD-LIVE-H05` — HubSpot CRM / `legal.hubspot.com` (`SOURCE_REGISTER.md` Row 78)**
   - **Target URLs & Redirects:**
     - `https://legal.hubspot.com/terms-of-service` (**`CAPTURED`**, `2026-12-02T23:40:15+05:30`)
     - `https://legal.hubspot.com/jst-india` (**`CAPTURED`**, `2026-12-02T23:40:47+05:30`)
     - `https://legal.hubspot.com/developer-terms` → redirected to `https://legal.hubspot.com/hs-developer-terms` (**`REDIRECTED`** / **`CAPTURED`**, `2026-12-02T23:41:18+05:30`; body also states canonical `https://legal.hubspot.com/hubspot-developer-terms`)
   - **Document Metadata:**
     - Customer Terms: Title `"Customer Terms of Service"` / Document Title `"HubSpot Customer Terms of Service"` | `Last Modified: September 16, 2026` | Entity: `HubSpot, Inc.` (plus Appendix listing regional entities including `HubSpot India Private Limited`).
     - Jurisdiction Specific Terms — India: Title `"Jurisdiction Specific Terms - India"` | `Last Modified: July 14, 2025` | `HubSpot India Private Limited` (`CIN: U62099KA2024FTC187995`; contracts beginning on/after `July 14, 2025`; GST extra in §2).
     - Developer Terms: Title `"Developer Terms"` | `Last Modified: May 4, 2026` | Entity: `HubSpot, Inc.`
   - **Minimum Verbatim Excerpts:**
     - `Customer Terms of Service`, `Section 6.1 Ownership` *(Completeness: Partial; `https://legal.hubspot.com/terms-of-service`, `2026-12-02T23:40:15+05:30`)*: `"You agree not to copy, rent, lease, sell, distribute, or create derivative works based on the HubSpot Content, the Subscription Service, or the Consulting Services in whole or in part, by any means, except as expressly authorized in writing by us."` *(Also `2.8 Acceptable Use` & `2.9 Prohibited and Unauthorized Use`.)*
     - `Jurisdiction Specific Terms - India`, `Section 5. GOVERNING LAW AND JURISDICTION` *(Completeness: Complete; `https://legal.hubspot.com/jst-india`, `2026-12-02T23:40:47+05:30`)*: `"If your Customer Location is in India, then you are contracting with HubSpot India Private Limited, Corporate Identity Number: U62099KA2024FTC187995, and this Agreement is governed by the laws of India, without reference to conflicts of law principles."`
     - `Developer Terms`, `4.B.4 LIMITS AND RESTRICTIONS` *(Completeness: Complete; `https://legal.hubspot.com/hs-developer-terms`, `2026-12-02T23:41:18+05:30`)*: `"You will not collect, store, or share HubSpot Account passwords. You will not copy, reformat, reverse-engineer, or otherwise modify the Developer Tools or any HubSpot product or service."` *(`4.B.6` restricts caching/storing Content/Customer Data.)*
   - **Screenshots:** `evd_live_legal_hubspot_com_tos.png`, `evd_live_legal_hubspot_com_jst_india.png`, `evd_live_legal_hubspot_com_developer_terms.png`.
   - **Status & Discrepancy Note:** **`CAPTURED`** (Developer Terms **`REDIRECTED`** `/developer-terms` → `/hs-developer-terms`). **Primary-source correction:** Live Customer ToS Section `4.2` is `"Notice of Non-Renewal"`, NOT anti-scraping; copying prohibitions appear in Section `6.1` (`Ownership`) and Section `2.8`–`2.9`.

6. **`EVD-LIVE-H06` — Smartlead.ai / `www.smartlead.ai` (`SOURCE_REGISTER.md` Row 4)**
   - **Target URL:** `https://www.smartlead.ai/new-terms-and-conditions` (**`CAPTURED`**, `2026-12-02T23:44:13+05:30`).
   - **Document Metadata:** HTML `<title>` `"Terms and Conditions"` / `<h1>` `"Terms & Conditions"` / `<h2>` `"Smartlead SaaS Terms of Use"` | `Updated on: 19 May 2026 | Effective Date: 19 May 2026` | Entity: `521 Products Pty Ltd` | Governing Law (`19.9` & `20.21`): State of New South Wales (Australia).
   - **Minimum Verbatim Excerpts** (`https://www.smartlead.ai/new-terms-and-conditions`, `2026-12-02T23:44:13+05:30`):
     - `Clause 3.4(e) Licence` *(Completeness: Complete)*: `"use bots or other automated tools to operate the Service other than automated tools provided by Smartlead in the Service; or"`
     - `Clause 11.3(b),(f),(h) Intellectual Property` *(Completeness: Partial)*: `"reproduce, retransmit, distribute, disseminate, sell, publish, broadcast, or circulate any of our Intellectual Property Rights to any third party;"` / `"create derivative works or reproductions of any of our Intellectual Property Rights or the Service;"` / `"“frame”, “mirror” or serve any of the Service on any web server or other computer server over the Internet or any other network;"`
   - **Screenshot:** `evd_live_www_smartlead_ai_terms.png`.
   - **Status & Discrepancy Note:** **`CAPTURED`**. Live `3.4(e)` (`19 May 2026`) differs from legacy repo quote (`2026-11-11`: `"other than automation integrations permitted by us."`).

7. **`EVD-LIVE-H07` — Smartlead.ai / `api.smartlead.ai` (`SOURCE_REGISTER.md` Row 5)**
   - **Target URL & Redirect:** `https://api.smartlead.ai/reference/` → redirected to `https://api.smartlead.ai/api-reference/campaigns/get-all` (**`REDIRECTED`** / **`CAPTURED`**, `2026-12-02T23:44:48+05:30`).
   - **Document Metadata:** Title `"Get All Campaigns - SmartLead API"` | Mintlify docs | Effective/Updated Date: **`NOT_STATED`** | No standalone Terms link in header/footer.
   - **Screenshot:** `evd_live_api_smartlead_ai_reference.png`.
   - **Status:** **`REDIRECTED`** / **`CAPTURED`** (page date **`NOT_STATED`**).

8. **`EVD-LIVE-H08` — Smartlead.ai / `helpcenter.smartlead.ai` (`SOURCE_REGISTER.md` Row 40)**
   - **Target URL:** `https://helpcenter.smartlead.ai/en/articles/127-how-to-set-up-hubspot-integration-with-smartlead` (**`CAPTURED`**, `2026-12-02T23:45:26+05:30`).
   - **Document Metadata:** Title `"How to Set Up HubSpot Integration with Smartlead | Smartlead.ai"` | Effective/Updated Date: **`NOT_STATED`**.
   - **Screenshot:** `evd_live_helpcenter_smartlead_ai_kb.png`.
   - **Status:** **`CAPTURED`** (page date **`NOT_STATED`**).

9. **`EVD-LIVE-H09` — Customer.io / `customer.io` (`SOURCE_REGISTER.md` Row 6)**
   - **Target URLs & Redirects:**
     - `https://customer.io/legal/terms-of-service/` → `https://customer.io/legal/terms-of-service` (**`CAPTURED`**, `2026-12-02T23:46:07+05:30`)
     - `https://customer.io/docs/api/` → cross-hostname redirect to `https://docs.customer.io/integrations/api/customerio-apis/` (**`REDIRECTED`** / **`CAPTURED`**, `2026-12-02T23:46:42+05:30`)
     - `https://customer.io/legal/acceptable-use-policy` (**`CAPTURED`** via browser snapshot, `2026-12-02T23:47:08+05:30`; no separate PNG screenshot taken)
   - **Document Metadata:**
     - Terms of Service: Title `"Terms of Service | Customer.io"` | `Revised: August 2026`, `Effective: November 2023` | Entity: `Peaberry Software, Inc. d/b/a Customer.io` (`9450 SW Gemini Dr., Suite 43920, Beaverton, Oregon 97008-7105`).
     - Acceptable Use Policy: Title `"Acceptable Use Policy | Customer.io"` | `Revised: November 2024`, `Effective: November 2023` (anti-spam/messaging AUP; `/legal/` sidebar contains no standalone `"Website Terms of Use"`, while `/legal/usage-policy` exists).
     - API Docs (`docs.customer.io`): Title `"About Customer.io's APIs - Customer.io Documentation"` | Effective/Updated Date: **`NOT_STATED`**.
   - **Minimum Verbatim Excerpts** (`https://customer.io/legal/terms-of-service`, `2026-12-02T23:46:07+05:30`):
     - `2. Intellectual Property Rights` *(Completeness: Partial)*: `"You will not copy or store any portion of the Services other than for your personal, noncommercial use, without prior written permission from Customer.io, or from the applicable copyright holder."` and `"Except as provided in this Section, you may not modify, publish, transmit, participate in the transfer or sale of, reproduce, create derivative works based on, distribute, perform, display, or in any way exploit, any of the Services in whole or in part."`
     - `8. Restrictions` *(Completeness: Partial)*: `"You agree that you will not, and that you are prohibited from: (a) copying, modifying, reproducing, duplicating, publishing, licensing, or creating derivative works or improvements of the Services, or any material made available within the Services;"`
   - **Screenshots:** `evd_live_customer_io_terms.png`, `evd_live_customer_io_docs_api.png` *(no separate screenshot for `/legal/acceptable-use-policy`, read via live snapshot)*.
   - **Status & Discrepancy Note:** **`CAPTURED`** (with cross-hostname API docs **`REDIRECTED`** to unregistered `docs.customer.io`). `/legal/` contains no separate `"Website Terms of Use"`.

10. **`EVD-LIVE-H10` — n8n / `n8n.io` (`SOURCE_REGISTER.md` Row 69)**
    - **Target URLs & Redirects:**
      - `https://n8n.io/terms/` → redirected to `https://n8n.io/legal/` (**`REDIRECTED`** / **`CAPTURED`**, `2026-12-02T23:47:32+05:30`)
      - `https://n8n.io/legal/self-serve-terms/` (**`CAPTURED`**, `2026-12-02T23:47:57+05:30`)
    - **Document Metadata:**
      - Legal Hub (`/legal/`): Title `"n8n Legal"` | Links Self-Serve Terms and other legal notices.
      - Self-Serve Terms (`/legal/self-serve-terms/`): Title `"n8n Self-Serve Terms"` | `Last updated: 26 October 2026` | Entity: `n8n GmbH` (`HRB 212509 B`, `Novalisstr. 10, 10115, Berlin, Germany`) | Governing Law (`9.1`): `"These Terms are governed by the laws of England and Wales and subject to the exclusive jurisdiction of the courts of London, England."`
    - **Minimum Verbatim Excerpts** (`https://n8n.io/legal/self-serve-terms/`, `2026-12-02T23:47:57+05:30`):
      - `3.1 n8n Website Content` *(Completeness: Complete)*: `"We are the owner or the licensee of all intellectual property rights in all of the Website Content and in the material published on them. Those works are protected by copyright laws and treaties around the world. All such rights are reserved."`
      - `3.6 Use Limitations` *(Completeness: Partial)*: `"You will not reverse engineer or otherwise attempt to derive or obtain information about the functioning, manufacture or operation of the Licensed Software. Nor will you attempt to modify, translate, or create derivative works based on the Licensed Software; or copy (save for archival purposes), rent, lease, distribute, pledge, assign or otherwise transfer or encumber rights to the Licensed Software."`
    - **Screenshots:** `evd_live_n8n_io_legal.png`, `evd_live_n8n_io_self_serve_terms.png`.
    - **Status & Discrepancy Note:** **`REDIRECTED`** / **`CAPTURED`**. `/terms/` redirects to legal index `/legal/`; `n8n GmbH` is Berlin-registered (`HRB 212509 B`) while Clause `9.1` specifies laws of England and Wales / London courts.

11. **`EVD-LIVE-H11` — n8n / `docs.n8n.io` (`SOURCE_REGISTER.md` Row 70)**
    - **Target URL & Redirect:** `https://docs.n8n.io/api/` → redirected to `https://docs.n8n.io/connect/n8n-api` (**`REDIRECTED`** / **`CAPTURED`**, `2026-12-02T23:48:50+05:30`). *(See `EVD-LIVE-C03` for `https://docs.n8n.io/n8n-community-license`.)*
    - **Document Metadata:** Title `"n8n API | Connect | n8n Docs"` | Effective/Updated Date: **`NOT_STATED`**.
    - **Screenshot:** `evd_live_docs_n8n_io_api.png`.
    - **Status:** **`REDIRECTED`** / **`CAPTURED`** (page date **`NOT_STATED`**).

12. **`EVD-LIVE-H12` — Zapier / `zapier.com` (`SOURCE_REGISTER.md` Row 66)**
    - **Target URLs & Statuses:**
      - `https://zapier.com/legal/terms-of-service` (**`CAPTURED`**, `2026-12-02T23:49:16+05:30`)
      - `https://zapier.com/legal/acceptable-use-policy` (**`CAPTURED`**, `2026-12-02T23:50:08+05:30`)
      - `https://zapier.com/legal/website-terms-of-use` (**`CAPTURED`**, `2026-12-02T23:51:24+05:30`)
      - `https://zapier.com/legal/platform-developer-terms` → **HTTP 404** (`"The page you’re looking for can’t be found."`, **`UNAVAILABLE`** at legacy URL, `2026-12-02T23:49:43+05:30`)
      - Replacement linked from `https://zapier.com/legal`: `https://zapier.com/platform/tos` → redirected to `https://zapier.com/developer-platform/tos` (**`REDIRECTED`** / **`CAPTURED`**, `2026-12-02T23:51:48+05:30`)
    - **Document Metadata:**
      - Terms of Service: Title `"Terms of Service | Zapier"` | `Posted Date: April 8, 2026`, `Effective Date: April 9, 2026` | Entity: `Zapier, Inc.` (Delaware corp; footer `"2026 Zapier Inc."`).
      - Acceptable Use Policy: Title `"Acceptable Use Policy | Zapier"` | `Effective Date: October 15, 2025`.
      - Website Terms of Use: Title `"Website Terms of Use | Zapier"` | `Posted on: August 31, 2020`, `EFFECTIVE DATE OF THIS VERSION OF TERMS OF USE: OCTOBER 1, 2020`.
      - Developer Platform Terms (`/developer-platform/tos`): Title `"Zapier Developer Platform Terms | Zapier"` | `Last Updated: June 3, 2025` | Entity: `Zapier, Inc.`
    - **Minimum Verbatim Excerpts:**
      - `Terms of Service`, `4(b) Prohibited Use` *(Completeness: Partial; `https://zapier.com/legal/terms-of-service`, `2026-12-02T23:49:16+05:30`)*: `"You shall not use or access the Service in violation of the Acceptable Use Policy. Further, you will not and will not permit anyone else to: ... (iii) copy, modify, create derivative works of or remove proprietary notices from the Service; ... (v) use the Service to develop a product or Service competitive to Zapier;"`
      - `Website Terms of Use`, `1(c) Limited Site Content License` *(Completeness: Partial; `https://zapier.com/legal/website-terms-of-use`, `2026-12-02T23:51:24+05:30`)*: `"Zapier grants you the limited, revocable, non-transferable, non-exclusive right to use the Zapier Content and Third Party Content (collectively, “Site Content”) by displaying the Site Content on your computer, and downloading and printing pages from the Site containing Site Content, under the condition that (i) such activity is solely for your personal, education or other noncommercial use, ... (iv) you do not otherwise reproduce, re-distribute or publicly display any of the Site Content and (v) you do not copy any Site Content to any other media or other storage format."`
      - `Zapier Developer Platform Terms`, `2.c Restrictions` *(Completeness: Partial; `https://zapier.com/developer-platform/tos`, `2026-12-02T23:51:48+05:30`)*: `"Developer will not, and will not permit any third party to, directly or indirectly: (i) redistribute, sell, lease, license, copy, publicly perform or display, transmit, publish, edit, adapt, create derivative works of, modify, or otherwise use the Developer Platform (or any portion), except as expressly permitted;"` and `"(vi) copy, frame, or display any elements of the Services through Connectors or Apps without Zapier's written consent;"`
    - **Screenshots:** `evd_live_zapier_com_terms.png`, `evd_live_zapier_com_platform_developer_terms_404.png`, `evd_live_zapier_com_aup.png`, `evd_live_zapier_com_website_terms.png`, `evd_live_zapier_com_developer_platform_tos.png`.
    - **Status & Discrepancy Note:** **`CAPTURED`** (legacy `/legal/platform-developer-terms` **`UNAVAILABLE`** HTTP 404; replacement `/developer-platform/tos` **`CAPTURED`**). **Primary-source correction:** Live Terms of Service `Section 5` is `"Our Security and Data Privacy Practices"`, NOT anti-scraping; use restrictions reside in Section `4(b)`, AUP, Website Terms `1(c)`, and Developer Platform Terms `2.c`.

13. **`EVD-LIVE-H13` — Zapier / `platform.zapier.com` (`SOURCE_REGISTER.md` Row 67)**
    - **Target URL & Redirect:** `https://platform.zapier.com/` → redirected to `https://docs.zapier.com/integrations` (**`REDIRECTED`** / **`CAPTURED`**, `2026-12-02T23:50:31+05:30`).
    - **Document Metadata:** Title `"Zapier integration builder: developer documentation and guides"` | Effective/Updated Date: **`NOT_STATED`**.
    - **Screenshot:** `evd_live_platform_zapier_com_redirect.png`.
    - **Status & Discrepancy Note:** **`REDIRECTED`** / **`CAPTURED`** (page date **`NOT_STATED`**). Live redirect target changed from historical `/platform/` to `/integrations`.

14. **`EVD-LIVE-H14` — Zapier / `docs.zapier.com` (`SOURCE_REGISTER.md` Row 68)**
    - **Target URL & Redirect:** `https://docs.zapier.com/platform/` → redirected to `https://docs.zapier.com/integrations` (**`REDIRECTED`** / **`CAPTURED`**, `2026-12-02T23:50:54+05:30`).
    - **Document Metadata:** Title `"Zapier integration builder: developer documentation and guides"` | Mintlify-hosted | Effective/Updated Date: **`NOT_STATED`** | Footer links `Legal` → `https://zapier.com/legal`.
    - **Screenshot:** `evd_live_docs_zapier_com_integrations.png`.
    - **Status:** **`REDIRECTED`** / **`CAPTURED`** (page date **`NOT_STATED`**).

15. **`EVD-LIVE-H15` — PostHog / `posthog.com` (`SOURCE_REGISTER.md` Row 8)**
    - **Target URLs:**
      - `https://posthog.com/terms` (**`CAPTURED`**, `2026-12-02T23:52:18+05:30`)
      - `https://posthog.com/docs/api` (**`CAPTURED`**, `2026-12-02T23:52:46+05:30`)
    - **Document Metadata:**
      - Terms: Title `"Terms, PostHog style"` | `Last Updated: June 29, 2026` | Entity: `PostHog Inc.` | Governing Law (`12`): California / San Francisco County courts.
      - API Docs (`/docs/api`): Title `"API overview - Docs - PostHog"` | Effective/Updated Date: **`NOT_STATED`**.
    - **Minimum Verbatim Excerpts** (`https://posthog.com/terms`, `2026-12-02T23:52:18+05:30`):
      - `2.1 Restrictions and responsibilities` *(Completeness: Partial)*: `"Customer and its Affiliates will not, and will not permit any third party to: ... (b) use the Licensed Materials or any other PostHog software for timesharing, service bureau, managed service, or similar purposes, or otherwise make the Licensed Materials available to any third party other than Users, including without limitation, by selling, reselling, sublicensing, distributing, leasing or otherwise commercially exploiting the Licensed Materials; (c) remove, obscure, or alter any copyright, trademark, or other proprietary notices contained in or on the Licensed Materials; ... (i) use the Licensed Materials for the purpose of monitoring their availability, performance, or functionality for benchmarking or competitive analysis, or publicly disclose the results of any benchmarking or performance testing of the Licensed Materials without PostHog’s prior written consent;"`
      - `4.2` *(Completeness: Complete)*: `"Notwithstanding anything to the contrary herein, certain components of the Licensed Materials, including without limitation, any component of the Licensed Materials distributed by PostHog as part of PostHog FOSS, are licensed by third parties pursuant to their respective third-party licenses, as described in the applicable source code annotations."` *(Links OSS self-hosted terms to `https://github.com/PostHog/posthog-foss/blob/master/LICENSE`.)*
    - **Screenshots:** `evd_live_posthog_com_terms.png`, `evd_live_posthog_com_docs_api.png`.
    - **Status:** **`CAPTURED`** (`/docs/api` date **`NOT_STATED`**).

16. **`EVD-LIVE-H16` — Plausible Analytics / `plausible.io` (`SOURCE_REGISTER.md` Row 75)**
    - **Target URLs:**
      - `https://plausible.io/terms` (**`CAPTURED`**, `2026-12-02T23:53:10+05:30`)
      - `https://plausible.io/docs/stats-api` (**`CAPTURED`**, `2026-12-02T23:53:40+05:30`)
    - **Document Metadata:**
      - Terms: Title `"Terms of Service | Plausible Analytics"` | `Last updated: September 2026` | Entity: `Plausible Analytics` (governed by laws of Estonia / Estonian courts under `Liability`); links `GitHub` → `https://github.com/plausible/analytics`.
      - Stats API Docs: Title `"Plausible Stats API reference | Plausible docs"` | Effective/Updated Date: **`NOT_STATED`**.
    - **Minimum Verbatim Excerpt** (`https://plausible.io/terms`, `2026-12-02T23:53:10+05:30`):
      - `Content ownership, copyright and trademark` *(Completeness: Complete)*: `"You must not modify another website to falsely imply association with Plausible Analytics. The service is protected by copyright and trademark laws. You agree not to reproduce, duplicate, copy, sell, resell or exploit any portion of the service without permission."`
    - **Screenshots:** `evd_live_plausible_io_terms.png`, `evd_live_plausible_io_stats_api.png`.
    - **Status:** **`CAPTURED`** (`/docs/stats-api` date **`NOT_STATED`**).

#### B. Live Factual Evidence Records — `4` Companion Documents (`EVD-LIVE-C01`–`EVD-LIVE-C04`)

*(Recorded separately from the `16`-hostname inventory while preserving product and hostname linkage.)*

1. **`EVD-LIVE-C01` — Zoho API Terms (`MEA-03`, linked to Zoho CRM / `www.zoho.com`, Row 1)**
   - **Target URLs:**
     - Source A: `https://www.zoho.com/crm/terms.html` (**`CAPTURED`**, `2026-12-02T23:37:06+05:30`; screenshot `23:55:37`)
     - Source B: `https://www.zoho.com/developer/terms.html` (**`CAPTURED`**, `2026-12-02T23:37:58+05:30`, linked via `https://www.zoho.com/developer/`)
   - **Document Metadata:**
     - Source A: Title `"Zoho CRM Terms of Use - Zoho CRM"` / `<h1>` `"Zoho CRM - Terms of Use"` | `Updated on: November 1, 2024`.
     - Source B: Title `"Zoho Developer - Terms of Service"` / `<h1>` `"Zoho Developer Agreement"` | Effective/Updated Date: **`NOT_STATED`** | Entity: `Zoho Corporation Private Limited`.
   - **Minimum Verbatim Excerpts:**
     - `Zoho CRM Terms of Use`, `TERMS FOR USE OF API` *(Completeness: Partial; `https://www.zoho.com/crm/terms.html`, `2026-12-02T23:37:06+05:30`)*: `"You must not try to access any functionality that is not exposed in the documentation for the API. You understand and agree that Zoho will not be liable for the consequences of accessing or using any unexposed functionality of the API."`
     - `Zoho Developer Agreement`, `Developer Tools` *(Completeness: Partial; `https://www.zoho.com/developer/terms.html`, `2026-12-02T23:37:58+05:30`)*: `"Subject to the terms and conditions set forth herein, Zoho grants to you a revocable, non - transferable, non - exclusive and non - sublicenseable limited license to use the Developer Tools to create the Applications."`
   - **Screenshots:** `evd_live_www_zoho_com_crm_terms.png`, `evd_live_zoho_developer_terms.png`.
   - **Status:** **`CAPTURED`** (resolves `MEA-03` missing-URL gap; `developer/terms.html` date **`NOT_STATED`**).

2. **`EVD-LIVE-C02` — HubSpot Website Terms (`MEA-04`, linked to HubSpot CRM / `www.hubspot.com` Row 9 & `legal.hubspot.com` Row 78)**
   - **Target URL:** `https://legal.hubspot.com/website-terms-of-use` (**`CAPTURED`**, `2026-12-02T23:43:42+05:30`).
   - **Document Metadata:** Title `"Website Terms of Use"` / `<h1>` `"HubSpot Website Terms of Use"` | `Last Modified: April 14, 2026` | Entity: `HubSpot Inc.`
   - **Minimum Verbatim Excerpts** (`https://legal.hubspot.com/website-terms-of-use`, `2026-12-02T23:43:42+05:30`):
     - `1. PERMITTED USE OF A SITE` *(Completeness: Complete)*: `"You may use a Site, and the information, writings, images and/or other works that you see, hear or otherwise experience on a Site (singly or collectively, the "Content") solely for your non-commercial, personal purposes and/or to learn about HubSpot and the products, services, and opportunities we offer solely in compliance with these Terms of Use."`
     - `2. PROHIBITED USE OF A SITE` *(Completeness: Partial)*: `"By accessing a Site, you agree that you will not: ... (iii) copy, modify, create a derivative work from, reverse engineer or reverse assemble a Site, or otherwise attempt to discover any source code, or allow any third party to do so; (iv) sell, assign, sublicense, distribute, commercially exploit, grant a security interest in or otherwise transfer any right in, or make available to a third party, the Content or Site in any way; (v) use or launch any automated system, including without limitation, "robots," "spiders," or "offline readers," that accesses a Site in a manner that sends more request messages to the servers hosting HubSpot’s products, services, and Sites, in a given period of time than a human can reasonably produce in the same period by using a conventional on-line web browser;"`
   - **Screenshot:** `evd_live_legal_hubspot_com_website_terms.png`.
   - **Status:** **`CAPTURED`** (resolves `MEA-04` missing-URL gap).

3. **`EVD-LIVE-C03` — n8n Sustainable Use License (`MEA-05`, linked to n8n / `n8n.io` Row 69 & `docs.n8n.io` Row 70)**
   - **Target URLs:**
     - Source A: `https://docs.n8n.io/n8n-community-license` (**`CAPTURED`**, `2026-12-02T23:48:22+05:30`; links to `LICENSE.md`)
     - Source B: `https://github.com/n8n-io/n8n/blob/master/LICENSE.md` (**`CAPTURED`**, `2026-12-02T23:55:05+05:30`)
   - **Document Metadata:**
     - Source A: Title `"Community license | n8n Community license | n8n Docs"` | Date: **`NOT_STATED`**.
     - Source B: Title `"n8n/LICENSE.md at master · n8n-io/n8n · GitHub"` | License Version: `Sustainable Use License Version 1.0`.
   - **Minimum Verbatim Excerpts** (`https://github.com/n8n-io/n8n/blob/master/LICENSE.md`, `2026-12-02T23:55:05+05:30`):
     - `Limitations` *(Completeness: Complete)*: `"You may use or modify the software only for your own internal business purposes or for non-commercial or personal use. You may distribute the software or provide it to others only if you do so free of charge for non-commercial purposes. You may not alter, remove, or obscure any licensing, copyright, or other notices of the licensor in the software. Any use of the licensor’s trademarks is subject to applicable law."`
     - `No Other Rights` *(Completeness: Complete)*: `"These terms do not imply any licenses other than those expressly granted in these terms."`
   - **Screenshots:** `evd_live_docs_n8n_io_sustainable_use_license.png`, `evd_live_github_n8n_license_md.png`.
   - **Status:** **`CAPTURED`** (resolves `MEA-05` missing-URL gap).

4. **`EVD-LIVE-C04` — Plausible AGPL Repository/License (`MEA-06`, linked to Plausible Analytics / `plausible.io` Row 75)**
   - **Target URLs:**
     - Source A: `https://github.com/plausible/analytics` (**`CAPTURED`**, `2026-12-02T23:54:06+05:30`)
     - Source B: `https://github.com/plausible/analytics/blob/master/LICENSE.md` (**`CAPTURED`**, `2026-12-02T23:54:40+05:30`)
   - **Document Metadata:**
     - Source A: Title `"GitHub - plausible/analytics: Open source, privacy-first web analytics..."`
     - Source B: Title `"analytics/LICENSE.md at master · plausible/analytics · GitHub"` | License: `GNU AFFERO GENERAL PUBLIC LICENSE Version 3, 19 November 2007`.
   - **Minimum Verbatim Excerpts** (`https://github.com/plausible/analytics`, `2026-12-02T23:54:06+05:30`):
     - `License & Trademarks` *(Completeness: Partial)*: `"Plausible CE is open source under the GNU Affero General Public License Version 3 (AGPLv3) or any later version."` and `"Copyright (c) 2018-present Plausible Insights OÜ. Plausible Analytics name and logo are trademarks of Plausible Insights OÜ."`
   - **Screenshots:** `evd_live_github_plausible_analytics_repo.png`, `evd_live_github_plausible_license_md.png`.
   - **Status:** **`CAPTURED`** (resolves `MEA-06` missing-URL gap).

#### C. Live Primary-Source Discrepancy Log (`2026-12-02`)

1. **`www.zoho.com`:** `/terms.html` geo-redirects to `/en-in/terms.html` (Global view via `?zredirect=f`), and live HTML uses unnumbered `<h3>` headings (`"Restrictions on Use"`) rather than legacy `"Section 4"` / `"Section 26"` numbers.
2. **`legal.hubspot.com`:** Live `Customer Terms of Service` Section `4.2` is `"Notice of Non-Renewal"` (not anti-scraping; copying ban is in Section `6.1` and Section `2.8`–`2.9`), and `/developer-terms` redirects to `/hs-developer-terms` (canonical body string: `/hubspot-developer-terms`).
3. **`www.smartlead.ai` & `api.smartlead.ai`:** Live `Clause 3.4(e)` (`19 May 2026`) reads `"automated tools provided by Smartlead in the Service"` vs prior `2026-11-11` repo quote (`"other than automation integrations permitted by us."`), and `api.smartlead.ai/reference/` redirects to `/api-reference/campaigns/get-all`.
4. **`customer.io`:** `customer.io/docs/api/` performs a cross-hostname redirect to `docs.customer.io/integrations/api/customerio-apis/` (`docs.customer.io` unregistered in `SOURCE_REGISTER.md`), and `/legal/` lists no separate `"Website Terms of Use"`.
5. **`n8n.io` & `docs.n8n.io`:** `n8n.io/terms/` redirects to `n8n.io/legal/`; `self-serve-terms/` (`26 October 2026`) names Berlin-registered `n8n GmbH` (`HRB 212509 B`) while Clause `9.1` governs under England and Wales / London courts; `docs.n8n.io/api/` redirects to `/connect/n8n-api`.
6. **`zapier.com`, `platform.zapier.com`, `docs.zapier.com`:** Live `Terms of Service` (`April 9, 2026`) `Section 5` is Privacy/Security (restrictions in `4(b)`, AUP, Website Terms `1(c)`, Developer Platform Terms `2.c`); legacy `https://zapier.com/legal/platform-developer-terms` returns **HTTP 404** (replaced by `zapier.com/developer-platform/tos`, `June 3, 2025`); both `platform.zapier.com/` and `docs.zapier.com/platform/` now redirect to `docs.zapier.com/integrations`.

#### D. External Screenshot Provenance Inventory (`36` PNGs in Artifact Directory)

*(Stored outside git at `C:\Users\subh9\.gemini\antigravity\brain\62eaa098-68c5-4476-b7be-1695269c2e5f\stage1-evidence\`.)*

| # | Evidence ID | Exact Screenshot Filename | Target / Observed URL |
| :-: | --- | --- | --- |
| 1 | `EVD-LIVE-H01` | `evd_live_www_zoho_com_terms_india.png` | `https://www.zoho.com/en-in/terms.html` |
| 2 | `EVD-LIVE-H01` | `evd_live_www_zoho_com_terms_global.png` | `https://www.zoho.com/terms.html?zredirect=f` |
| 3 | `EVD-LIVE-H01` | `evd_live_www_zoho_com_contracting_entities.png` | `https://www.zoho.com/legal/zoho-contracting-entities.html` |
| 4 | `EVD-LIVE-H01` | `evd_live_www_zoho_com_api_v6.png` | `https://www.zoho.com/crm/developer/docs/api/v6/` |
| 5 | `EVD-LIVE-C01` | `evd_live_www_zoho_com_crm_terms.png` | `https://www.zoho.com/crm/terms.html` |
| 6 | `EVD-LIVE-C01` | `evd_live_zoho_developer_terms.png` | `https://www.zoho.com/developer/terms.html` |
| 7 | `EVD-LIVE-H02` | `evd_live_help_zoho_com_kb.png` | `https://help.zoho.com/portal/en/kb/crm/extensions/team-collaboration/articles/slack-crm-integration` |
| 8 | `EVD-LIVE-H03` | `evd_live_www_hubspot_com_pricing.png` | `https://www.hubspot.com/pricing/crm` |
| 9 | `EVD-LIVE-H04` | `evd_live_developers_hubspot_com_docs.png` | `https://developers.hubspot.com/docs` |
| 10 | `EVD-LIVE-H05` | `evd_live_legal_hubspot_com_tos.png` | `https://legal.hubspot.com/terms-of-service` |
| 11 | `EVD-LIVE-H05` | `evd_live_legal_hubspot_com_jst_india.png` | `https://legal.hubspot.com/jst-india` |
| 12 | `EVD-LIVE-H05` | `evd_live_legal_hubspot_com_developer_terms.png` | `https://legal.hubspot.com/hs-developer-terms` |
| 13 | `EVD-LIVE-C02` | `evd_live_legal_hubspot_com_website_terms.png` | `https://legal.hubspot.com/website-terms-of-use` |
| 14 | `EVD-LIVE-H06` | `evd_live_www_smartlead_ai_terms.png` | `https://www.smartlead.ai/new-terms-and-conditions` |
| 15 | `EVD-LIVE-H07` | `evd_live_api_smartlead_ai_reference.png` | `https://api.smartlead.ai/api-reference/campaigns/get-all` |
| 16 | `EVD-LIVE-H08` | `evd_live_helpcenter_smartlead_ai_kb.png` | `https://helpcenter.smartlead.ai/en/articles/127-how-to-set-up-hubspot-integration-with-smartlead` |
| 17 | `EVD-LIVE-H09` | `evd_live_customer_io_terms.png` | `https://customer.io/legal/terms-of-service` |
| 18 | `EVD-LIVE-H09` | `evd_live_customer_io_docs_api.png` | `https://docs.customer.io/integrations/api/customerio-apis/` |
| 19 | `EVD-LIVE-H10` | `evd_live_n8n_io_legal.png` | `https://n8n.io/legal/` |
| 20 | `EVD-LIVE-H10` | `evd_live_n8n_io_self_serve_terms.png` | `https://n8n.io/legal/self-serve-terms/` |
| 21 | `EVD-LIVE-C03` | `evd_live_docs_n8n_io_sustainable_use_license.png` | `https://docs.n8n.io/n8n-community-license` |
| 22 | `EVD-LIVE-H11` | `evd_live_docs_n8n_io_api.png` | `https://docs.n8n.io/connect/n8n-api` |
| 23 | `EVD-LIVE-H12` | `evd_live_zapier_com_terms.png` | `https://zapier.com/legal/terms-of-service` |
| 24 | `EVD-LIVE-H12` | `evd_live_zapier_com_platform_developer_terms_404.png` | `https://zapier.com/legal/platform-developer-terms` (`404`) |
| 25 | `EVD-LIVE-H12` | `evd_live_zapier_com_aup.png` | `https://zapier.com/legal/acceptable-use-policy` |
| 26 | `EVD-LIVE-H13` | `evd_live_platform_zapier_com_redirect.png` | `https://docs.zapier.com/integrations` (from `platform.zapier.com/`) |
| 27 | `EVD-LIVE-H14` | `evd_live_docs_zapier_com_integrations.png` | `https://docs.zapier.com/integrations` (from `docs.zapier.com/platform/`) |
| 28 | `EVD-LIVE-H12` | `evd_live_zapier_com_website_terms.png` | `https://zapier.com/legal/website-terms-of-use` |
| 29 | `EVD-LIVE-H12` | `evd_live_zapier_com_developer_platform_tos.png` | `https://zapier.com/developer-platform/tos` |
| 30 | `EVD-LIVE-H15` | `evd_live_posthog_com_terms.png` | `https://posthog.com/terms` |
| 31 | `EVD-LIVE-H15` | `evd_live_posthog_com_docs_api.png` | `https://posthog.com/docs/api` |
| 32 | `EVD-LIVE-H16` | `evd_live_plausible_io_terms.png` | `https://plausible.io/terms` |
| 33 | `EVD-LIVE-H16` | `evd_live_plausible_io_stats_api.png` | `https://plausible.io/docs/stats-api` |
| 34 | `EVD-LIVE-C04` | `evd_live_github_plausible_analytics_repo.png` | `https://github.com/plausible/analytics` |
| 35 | `EVD-LIVE-C04` | `evd_live_github_plausible_license_md.png` | `https://github.com/plausible/analytics/blob/master/LICENSE.md` |
| 36 | `EVD-LIVE-C03` | `evd_live_github_n8n_license_md.png` | `https://github.com/n8n-io/n8n/blob/master/LICENSE.md` |

---

## 4. Deliverable 3: Missing-Evidence and Ambiguity Register

### 4.1 Missing Documents & Unavailable Primary Evidence (`MEA`)

| ID | Affected Product(s) / Hostname(s) | Category | Prior Status (`2026-11-30`) | Addendum Status (`2026-12-02`) | Supporting Live Evidence IDs | Historical Basis (`2026-11-30`) & `2026-12-02` Reconciliation / Remaining Gap |
| :---: | --- | --- | :---: | :---: | --- | --- |
| **MEA-01** | All `8` products / `16` hostnames | **Evidence Unavailable -> Live Captured** | **`UNAVAILABLE`** | **`CAPTURED`** *(with `NOT_STATED` / `404` notes)* | `EVD-LIVE-H01`–`EVD-LIVE-H16` | **Prior (`2026-11-30`):** Live Chrome DevTools inspection failed (`DevToolsActivePort` `ENOENT`, missing nav/read tools).<br>**`2026-12-02` Reconciliation:** All `16/16` registered hostnames inspected via `Stage1PublicResearch` (`chrome_devtools_stage1`): live titles, entity disclosures, redirects, and explicit effective/updated dates captured where stated (`NOT_STATED` noted on vendor API/KB/pricing pages lacking dates; legacy `zapier.com/legal/platform-developer-terms` HTTP `404` -> replacement `zapier.com/developer-platform/tos` `June 3, 2025` captured). **Closure:** Stage 1 browser capture complete. |
| **MEA-02** | All `8` products / `16` hostnames | **Evidence Unavailable -> Live Captured** | **`UNAVAILABLE`** | **`CAPTURED`** | `EVD-LIVE-H01`, `EVD-LIVE-H05`, `EVD-LIVE-H06`, `EVD-LIVE-H09`, `EVD-LIVE-H10`, `EVD-LIVE-H12`, `EVD-LIVE-H15`, `EVD-LIVE-H16`, `EVD-LIVE-C01`–`C04` | **Prior (`2026-11-30`):** Full verbatim contractual restriction clauses uncaptured live.<br>**`2026-12-02` Reconciliation:** Exact live headings/clauses and verbatim excerpts captured across Zoho (`Restrictions on Use`, `Trademark`), HubSpot (`6.1`, `jst-india §5`, `Developer Terms 4.B.4`, `Website Terms §1–§2`), Smartlead (`3.4(e)`, `11.3`), Customer.io (`§2`, `§8`, `AUP`), n8n (`Self-Serve 3.1`, `3.6`), Zapier (`4(b)`, `Website Terms 1(c)`, `Developer Platform 2.c`), PostHog (`2.1`, `4.2`), and Plausible (`Content ownership`). Live section-number discrepancies logged in §3.2C. **Closure:** Stage 1 browser capture complete; legal enforceability deferred to Stage 3. |
| **MEA-03** | **Zoho CRM** (`www.zoho.com`) | **Missing Document -> Live Captured** | **`UNAVAILABLE`** | **`CAPTURED`** | `EVD-LIVE-C01` | **Prior (`2026-11-30`):** Standalone **Zoho API Terms of Use** URL missing.<br>**`2026-12-02` Reconciliation:** Located and captured `https://www.zoho.com/crm/terms.html` (`Updated on: November 1, 2024`, `TERMS FOR USE OF API`) and `https://www.zoho.com/developer/terms.html` (`Zoho Developer Agreement`, date `NOT_STATED`). **Remaining Gap:** Counsel confirmation in Stage 3 on which companion API/Developer agreement applies alongside main Zoho Terms. |
| **MEA-04** | **HubSpot CRM** (`www.hubspot.com` / `legal.hubspot.com`) | **Missing Document -> Live Captured** | **`UNAVAILABLE`** | **`CAPTURED`** | `EVD-LIVE-C02` | **Prior (`2026-11-30`):** Standalone **HubSpot Website Terms of Use** URL missing.<br>**`2026-12-02` Reconciliation:** Located and captured `https://legal.hubspot.com/website-terms-of-use` (`Last Modified: April 14, 2026`; `§1`, `§2(iii)–(v)`). **Closure:** Primary document captured. |
| **MEA-05** | **n8n** (`n8n.io` / `docs.n8n.io`) | **Missing Document -> Live Captured** | **`UNAVAILABLE`** | **`CAPTURED`** | `EVD-LIVE-C03` | **Prior (`2026-11-30`):** Standalone **n8n Sustainable Use License** URL missing.<br>**`2026-12-02` Reconciliation:** Captured `https://docs.n8n.io/n8n-community-license` and full `Sustainable Use License Version 1.0` text at `https://github.com/n8n-io/n8n/blob/master/LICENSE.md`. **Closure:** Primary document captured. |
| **MEA-06** | **Plausible Analytics** (`plausible.io`) | **Missing Document -> Live Captured** | **`UNAVAILABLE`** | **`CAPTURED`** | `EVD-LIVE-C04` | **Prior (`2026-11-30`):** Official OSS repository / `AGPL` licence URL missing.<br>**`2026-12-02` Reconciliation:** Captured `https://github.com/plausible/analytics` (`AGPLv3`) and `https://github.com/plausible/analytics/blob/master/LICENSE.md` (`GNU AFFERO GENERAL PUBLIC LICENSE Version 3, 19 November 2007`). **Closure:** Primary document captured. |
| **MEA-07** | **Zoho CRM**, **Smartlead.ai**, **Customer.io** (`Batch 2`) | **Work Not Started (WP2)** | **`UNRESOLVED`** | **`UNRESOLVED`** *(unchanged)* | N/A (`WP2` gated) | `74` `fact_evidence.json` rows lack JSON `reviewer_status` / `evidence_type` metadata and `evidence_sources.json` lacks `source_verification_status` (`docs/BATCH_2_EVIDENCE_AUDIT_MANIFEST.md`; WP2 backfill outside Stage 1 browser scope). **Remaining:** Gated behind `Phase 5B WP2`. |

### 4.2 Documented Ambiguities & Conflicting Records (`AMB`)

| ID | Affected Product(s) / Hostname(s) | Category | Prior Status (`2026-11-30`) | Addendum Status (`2026-12-02`) | Supporting Live Evidence IDs | Factual Ambiguity / Conflict Recorded & `2026-12-02` Reconciliation Notes |
| :---: | --- | --- | :---: | :---: | --- | --- |
| **AMB-01** | **Zapier** (`platform.zapier.com`, `docs.zapier.com`) | **Evidence Requiring Clarification** | **`UNRESOLVED`** | **`UNRESOLVED`** *(preserved)* | `EVD-LIVE-H12`, `EVD-LIVE-H13`, `EVD-LIVE-H14` | **Prior (`2026-11-30`):** Internal SR conflict (§2.52 `Not applicable` vs Row 67 `Permission required`); `platform.zapier.com` redirect vs `src_batch5_zapier_docs`.<br>**`2026-12-02` Factual Observation:** Both `platform.zapier.com/` and `docs.zapier.com/platform/` now redirect to `docs.zapier.com/integrations`; legacy `/legal/platform-developer-terms` returns `404` while `/developer-platform/tos` (`June 3, 2025`) is live. **Remaining Gap:** Repository `SOURCE_REGISTER.md` Dim 6/§2.52 reconciliation and legal scoping (`ULQ-10`) remain **`UNRESOLVED`** pending Stage 3/5 & WP2. |
| **AMB-02** | **Smartlead.ai** (`api.smartlead.ai`, `www.smartlead.ai`) | **Evidence Requiring Clarification** | **`UNRESOLVED`** | **`UNRESOLVED`** *(preserved)* | `EVD-LIVE-H06`, `EVD-LIVE-H07` | **Prior (`2026-11-30`):** `api.smartlead.ai` lacks standalone §2 / §6.1 rows; `robots.txt` `Content-Signal` vs Terms.<br>**`2026-12-02` Factual Observation:** `api.smartlead.ai/reference/` redirects to `/api-reference/campaigns/get-all` (`date NOT_STATED`, no standalone Terms link); `www.smartlead.ai` Clause `3.4(e)` (`19 May 2026`) updated wording. **Remaining Gap:** Subdomain governance alignment and `robots.txt` legal effect (`ULQ-07`) remain **`UNRESOLVED`**. |
| **AMB-03** | **Zoho CRM**, **Zapier** | **Evidence Requiring Clarification** | **`UNRESOLVED`** | **`UNRESOLVED`** *(preserved)* | `EVD-LIVE-H01`, `EVD-LIVE-H12` | **Prior (`2026-11-30`):** Entity naming strings vary in repo (`Zoho Corporation Pvt. Ltd.` / `Private Limited` / `Zoho Corporation`; `Zapier Inc.` / `Zapier, Inc.`).<br>**`2026-12-02` Factual Observation:** Live Zoho pages show both `ZOHO CORPORATION PRIVATE LIMITED` (India) / `Zoho Corporation` (US row) and footer `Zoho Corporation Pvt. Ltd.`; live Zapier body states `Zapier, Inc.` while footer states `2026 Zapier Inc.` **Remaining Gap:** Canonical catalogue entity naming normalization remains **`UNRESOLVED`** (`ULQ-09`, WP2). |
| **AMB-04** | `www.zoho.com`, `developers.hubspot.com`, `www.smartlead.ai`, `posthog.com` vs other `12` hostnames | **Evidence Requiring Clarification** | **`UNRESOLVED`** | **`UNRESOLVED`** *(preserved)* | `EVD-LIVE-H01`–`H16` | **Prior & `2026-12-02` Status:** SR §2 & Sec. 6 carry editorial-synthesis notes on these `4` hostnames under `Dim 6: Restricted` while omitting them on the other `12` hostnames. **Remaining Gap:** Source Register governance / Stage 3 legal reconciliation (`ULQ-02`, `ULQ-06`) remains **`UNRESOLVED`**. |
| **AMB-05** | **HubSpot CRM** (`legal.hubspot.com`) | **Evidence Requiring Clarification** | **`UNRESOLVED`** | **`UNRESOLVED`** *(preserved)* | `EVD-LIVE-H05`, `EVD-LIVE-C02` | **Prior (`2026-11-30`):** Dual regional entities (`HubSpot, Inc.` vs `HubSpot India Private Limited` on/after `2025-07-14`).<br>**`2026-12-02` Factual Observation:** Live `jst-india` (`Last Modified: July 14, 2025`, `§5`) confirms `HubSpot India Private Limited` (`CIN: U62099KA2024FTC187995`), while Customer ToS (`Sept 16, 2026`) and Website Terms (`Apr 14, 2026`) name `HubSpot, Inc.` **Remaining Gap:** Legal contracting-entity attribution for commercial directory disclosures remains **`UNRESOLVED`** (`ULQ-09`). |
| **AMB-06** | **PostHog** (`posthog.com`), **n8n** (`n8n.io`), **Plausible** (`plausible.io`) | **Evidence Requiring Clarification** | **`UNRESOLVED`** | **`UNRESOLVED`** *(preserved)* | `EVD-LIVE-H10`, `H15`, `H16`, `EVD-LIVE-C03`, `C04` | **Prior & `2026-12-02` Status:** Live OSS/fair-code licences (`PostHog` §4.2 link, `n8n` `Sustainable Use License v1.0`, `Plausible` `AGPLv3`) captured alongside Cloud/Website Terms (`PostHog §2.1`, `n8n §3.1/§3.6`, `Plausible Content ownership`; note also `n8n GmbH` Berlin reg vs England & Wales governing law §9.1). **Remaining Gap:** Legal boundary between OSS code licences and commercial pricing/SaaS terms (`ULQ-04`, `ULQ-08`) remains **`UNRESOLVED`**. |
| **AMB-07** | **Customer.io** (`customer.io`) | **Evidence Requiring Clarification** | **`UNRESOLVED`** | **`UNRESOLVED`** *(preserved)* | `EVD-LIVE-H09` | **Prior (`2026-11-30`):** Unclear whether separate Website Terms of Use or AUP supplements `/legal/terms-of-service/`.<br>**`2026-12-02` Factual Observation:** Live `/legal/terms-of-service` (`Revised: August 2026`) `§2` & `§8` and `acceptable-use-policy` (`Revised: November 2024`, anti-spam AUP) were captured; `/legal/` sidebar contains no standalone `"Website Terms of Use"`, while `customer.io/docs/api/` cross-hostname redirects to unregistered `docs.customer.io`. **Remaining Gap:** Legal applicability of ToS `§2`/`§8` to factual directory compilation (`ULQ-03`) and `docs.customer.io` hostname scoping remain **`UNRESOLVED`**. |

---

## 5. Deliverable 4: Provenance and Document-Version Record

| Capture Event / Source Artifact | Date(s) | Scope Covered | Document Versions / States Recorded | Traceability Note |
| --- | --- | --- | --- | --- |
| **Phase 1.1 Source Register Baseline** (`docs/SOURCE_REGISTER.md` v1.0–v1.4.5, §2.1–§2.7) | `2026-11-11` | `www.zoho.com`, `www.smartlead.ai`, `customer.io`, `posthog.com`, `www.hubspot.com` | Terms section numbers only where stated (`Zoho §4`, `HubSpot §4.2`, `Smartlead quote`, `PostHog Allow: /`); effective dates not captured | Baseline operational governance; zero legal advice |
| **Phase 1.2.3 Batch 2 Dataset & Audit** (`data/research/batch-2/`, `docs/BATCH_2_EVIDENCE_AUDIT_MANIFEST.md`) | `2026-11-14` | `Zoho CRM`, `Smartlead.ai`, `Customer.io` (`www.zoho.com`, `help.zoho.com`, `www.smartlead.ai`, `api.smartlead.ai`, `helpcenter.smartlead.ai`, `customer.io`) | `Zoho §26` cited in audit table; `BATCH_2` manual browser captures; JSON lacks `reviewer_status` / `source_verification_status` | Traceable via `src_batch2_*` & `evd_batch2_*` |
| **Phase 2 Batch 3 Dataset & Audit** (`data/research/batch-3/`, `docs/BATCH_3_EVIDENCE_AUDIT_MANIFEST.md`, `SR §2.27, §2.63`) | `2026-11-14`–`2026-11-15` | `HubSpot CRM` (`www.hubspot.com`, `developers.hubspot.com`, `legal.hubspot.com`) | `legal.hubspot.com/jst-india` documents `2025-07-14` India entity transition; Customer Terms Preamble `Verbatim` (`evd_batch3_hubspot_vendor_corp`) | Complete JSON provenance (`src_batch3_*`, `evd_batch3_*`) |
| **Phase 2 Batch 4–5 & Source Assessment** (`data/research/batch-5/`, `docs/PHASE_2_SOURCE_ASSESSMENT.md`, `docs/BATCH_5_EVIDENCE_AUDIT_MANIFEST.md`, `SR v1.4.3–1.4.5`) | `2026-11-14`–`2026-11-16` | `n8n` (`n8n.io`, `docs.n8n.io`), `Zapier` (`zapier.com`, `platform.zapier.com`, `docs.zapier.com`), `PostHog` (`posthog.com`), `Plausible` (`plausible.io`) | `Zapier §5`, `Platform HTTP 301`, `Plausible registry 14856094`, `n8n` Berlin registration; entity & residency facts verified in JSON | Complete JSON provenance (`src_batch5_*`, `evd_batch5_*`) |
| **Publication Rights Pilot** (`docs/RESEARCH_PUBLICATION_RIGHTS_PILOT.md` v1.2.0) | `2026-11-21`–`2026-11-22` | `PostHog` (`posthog.com`, `github.com/PostHog/*`) | Distinguishes `MIT` code (excl. `ee/`), `/contents/` MIT docs, proprietary `/pricing` & trademarks, and EU Directive 96/9/EC baseline | Snapshot `v1.2.0`; `0` fields cleared |
| **Repository-Based Stage 1 Evidence Packet Assembly** (This Packet) | `2026-11-30` | All `8` shortlisted products / `16` hostnames | Consolidates existing repository records (`2026-11-11`–`2026-11-22`) with zero new live primary captures on `2026-11-30`; flags gaps neutrally | Stage 0 invariants preserved; prior records kept distinct from live addendum |
| **Live Manual Browser Evidence Addendum Attempt** (Section 3.1) | `2026-11-30` | `https://www.zoho.com/terms.html` preflight -> `MEA-01`–`MEA-06` (`8` products / `16` hostnames & `4` missing URLs; branch `docs/phase-5b-stage1-browser-addendum` from `cebaa78`, merged PR #47 `468f05a`) | **Not completed / Incomplete (`0` `CAPTURED`, `0` `PARTIAL`, `MEA-01`–`MEA-06`=`UNAVAILABLE`):** Chrome DevTools `DevToolsActivePort` `ENOENT` and missing navigation/reading primitives; Dim 3/4 automated fetch barred; `MEA-07` & `AMB-01`–`AMB-07` remain `UNRESOLVED` | Preserved historical failure record |
| **Live Manual Browser Evidence Addendum Completion** (Section 3.2) | `2026-12-02` (`23:34–23:55 IST`) | All `16` registered hostnames (`EVD-LIVE-H01`–`H16`) + `4` companion documents (`EVD-LIVE-C01`–`C04`) across all `8` shortlisted products (branch `docs/phase-5b-stage1-live-evidence-addendum` from `468f05a`) | **Completed via isolated Chrome `Stage1PublicResearch` (`chrome_devtools_stage1`, `127.0.0.1:9222`):** Exact URLs, redirects, titles, visible dates (`NOT_STATED` where absent), verbatim excerpts, `36` external PNG screenshots, and `6` primary-source discrepancies (`Zoho`, `HubSpot`, `Smartlead`, `Customer.io`, `n8n`, `Zapier` legacy `404` -> replacement); `MEA-01`–`MEA-06` reconciled `CAPTURED`, `MEA-07` & `AMB-01`–`AMB-07` remain `UNRESOLVED` | Stage 0 invariants preserved; `0` clearances (`clearances: []`), `8/8` `PENDING`, `Dim 6` unchanged, Stages 2–6 & WP2 Blocked |

---

## 6. Deliverable 6: Unresolved Questions Requiring Qualified Legal Review *(Neutral Framing — Zero Answers Given)*

*(Listed purely for future authorized Stage 2 routing to Qualified Legal Counsel (`Category 1`). Stage 1 makes zero determinations on any question below.)*

1. **ULQ-01 (Enforceability of Website Browsewrap Terms on Non-Subscriber Factual Inspection):** Under applicable governing laws (India, USA — California/Delaware/Oregon, Australia, Germany, Estonia), are anti-copying, anti-scraping, or anti-directory restrictions in public Terms of Service enforceable against a manual human researcher who has not created an account or clicked through a subscriber agreement, and does that answer change across the 16 cited hostnames?
2. **ULQ-02 (Bare Facts vs Contractual Restrictions — `Q1` from Gate/Shortlist):** Assuming manual human verification, does commercial publication of structured bare numerical facts and factual metadata (canonical product/vendor names, public self-serve prices, currency codes, billing basis/intervals, API/trial existence booleans, corporate legal entity disclosures, and data-residency regions) — authored without reproducing vendor prose or marketing layouts — violate the Terms of `www.zoho.com` (§4), `help.zoho.com`, `legal.hubspot.com` (§4.2 & Developer Terms), `www.smartlead.ai`, `zapier.com` (§5), `docs.zapier.com` (Platform Developer Terms), `posthog.com`, `n8n.io`, or `plausible.io`?
3. **ULQ-03 (Customer.io Site-Assets Restriction):** Does `customer.io/legal/terms-of-service/` (summarized in SR §2.4 as prohibiting unauthorized automated access, reproduction, or scraping of site assets) prohibit publishing independently compiled structured factual tables (prices, API capabilities, US/EU data centers) from `customer.io`, or does commercial publication strictly require written consent from `Peaberry Software, Inc.`?
4. **ULQ-04 (EU Database Directive 96/9/EC — `Q2` from Gate/Shortlist):** Does extracting and commercially republishing `4`–`5` pricing tiers and core technical facts from German (`n8n.io` / `docs.n8n.io`) or Estonian (`plausible.io`) vendor sites trigger *sui generis* database extraction restrictions under Directive 96/9/EC or national implementations?
5. **ULQ-05 (Trademark Nominative Use — `Q3` from Gate/Shortlist):** Under Indian, US, Australian, and EU trademark law, does plain-text reference to product and vendor names (with zero logos, badges, mascots, or trade dress displayed) fall within permissible nominative fair use, and are any additional disclaimers required?
6. **ULQ-06 (Hostname & Subdomain Scoping Independence):** Where documentation portals (`help.zoho.com`, `developers.hubspot.com`, `helpcenter.smartlead.ai`, `api.smartlead.ai`, `docs.n8n.io`, `docs.zapier.com`) or legal portals (`legal.hubspot.com`) are governed by root-domain Terms or separate Developer Terms, which exact clauses govern commercial factual citations derived from each subdomain individually?
7. **ULQ-07 (`robots.txt` `Content-Signal` vs Contractual Terms):** Does `www.smartlead.ai/robots.txt` (`Content-Signal: ai-train=yes, search=yes`) or `posthog.com/robots.txt` (`Allow: /`) have any legal effect on contractual Terms restrictions, or are `robots.txt` directives legally non-authoritative?
8. **ULQ-08 (OSS / Fair-Code Licence Boundaries):** Confirmation of exact legal boundaries separating `MIT`/`Enterprise` (`PostHog`), `Sustainable Use License` (`n8n`), and `AGPL` (`Plausible`) software licences from commercial website/SaaS pricing and trademark rights.
9. **ULQ-09 (Dual Regional Contracting Disclosures):** For `Zoho CRM` (`Zoho Corporation Private Limited` vs `Zoho Corporation`) and `HubSpot CRM` (`HubSpot India Private Limited` on/after `2025-07-14` vs `HubSpot, Inc.`), what legal-entity naming precision is required to avoid misleading commercial attribution?
10. **ULQ-10 (Zapier Canonical Redirect & Developer Terms Scope):** If `platform.zapier.com` (`301` -> `docs.zapier.com/platform/`) citations are migrated cleanly to `docs.zapier.com`, does referencing public developer API existence (`API_status`) implicate `zapier.com/legal/platform-developer-terms`?
11. **ULQ-11 (Missing Primary Legal Documents Needed Before Counsel Memo):** Which exact missing documents (`Zoho API Terms of Use`, `HubSpot Website Terms of Use`, `n8n Sustainable Use License`, plus fresh live captures of all Terms pages) must be captured via authorized standard human browser review and appended to this dossier before Counsel can issue a signed `Category 1` opinion?
