# Phase 3B Preflight: Field-Level Publication Eligibility & Data Readiness Audit

**Document:** `docs/PHASE_3B_PUBLICATION_ELIGIBILITY_PREFLIGHT.md`
**Milestone:** Phase 3B Preflight (Data Readiness and Publication Eligibility Final Remediation)
**Repository:** `subhasish-adhikary/geekygadgets-intelligence`
**Base Commit:** `709ff09bc76c32c8db5d0ce548804e8df31b2ab7` (`main` post-PR #19 merge commit)
**Branch:** `research/phase-3b-publication-eligibility-audit`
**Date:** 19 November 2026
**Status:** Canonical Preflight Audit Baseline (Final Consistency Remediation)

---

## 1. Executive Summary

### 1.1 Purpose & Governance Mandate
Before implementing the Phase 3B data sanitization script (`scripts/build_catalogue_dataset.ts`) and generating public Software Catalogue datasets (`src/data/catalogue/`), this preflight audit conducts an exhaustive field-level analysis across all six research directories in the repository:
1. `data/research/batch-1/`
2. `data/research/batch-2/`
3. `data/research/batch-3/`
4. `data/research/batch-5/`
5. `data/research/public-signals-pilot/`
6. `data/research/buyer-pain-pilot/`

The primary objective is to verify data readiness, audit source references, document historical schema drift, and determine the exact publication eligibility status of every proposed catalogue field under the repository's strict default-deny governance framework.

This document is strictly an audit and technical preflight specification. It introduces zero modifications to `src/`, research datasets, validators, or regression suites, and creates zero publication clearances.

### 1.2 Core Preflight Findings

1. **The Empty Catalogue Reality (Default-Deny Operational Impact):**
   - **0 out of 523 fact evidence records (0.0%)** have received an affirmative `approved_for_publication` decision. 100% of fact evidence records (523 of 523) are explicitly marked `publication_status: "Internal only"`.
   - **0 out of 78 registered hostnames (0.0%)** in `docs/SOURCE_REGISTER.md` possess an affirmative grant for commercial republication under Dimension 6 (`Commercial Republication: Allowed`).
   - **0 out of 20 profiled products (0.0%)** have explicit, documented clearance for public catalogue publication.
   - **Operational Consequence:** Under the strict default-deny policy established in the Phase 3A Architecture Audit (`docs/DATA_ARCHITECTURE_AUDIT.md`), running an automated sanitizer today against a valid clearance manifest containing zero approved entries would output a completely empty public catalogue (`[]`). The application UI must handle this valid empty state gracefully.

2. **Reconciliation of Source Register Decisions vs. Cited Research Sources:**
   - **Master Register Scope (78 Registered Hostnames):**
     - *Dimension 6 (Commercial Republication):* 59 Restricted, 12 Permission required, 4 Prohibited, 3 Unknown, 0 Allowed. Category subtotals sum exactly to 78.
     - *Final Master Decision:* 69 `approved_manual_only`, 4 `prohibited`, 3 `unknown`, 2 `permission_required`. Decision totals sum exactly to 78.
   - **Research Corpus Scope (49 Unique Cited Hostnames across 170 Cited Sources):**
     - *Dimension 6 (Commercial Republication):* Exactly 49 out of 49 cited hostnames (100.0%)—and all 170 cited source records (100.0%)—are classified as `Restricted`. Zero cited sources or hostnames have `Allowed` or `Permission required` on Dimension 6.
     - *Final Source Decision Breakdown:* 47 cited hostnames (accounting for 150 cited sources) have the decision `approved_manual_only`. Exactly 2 cited hostnames (accounting for 20 cited sources) have the decision `permission_required` (`github.com` with 8 sources and `www.reddit.com` with 12 sources).
   - *Crucial Distinction:* The 150 / 20 source breakdown reflects the Source Register's **Final Source Decision** (`approved_manual_only` vs `permission_required`), not the Commercial Republication dimension (where 100% of cited sources are `Restricted`).

3. **Separation of Four Permission and Governance Layers:**
   The audit strictly separates four distinct conceptual layers that must all be satisfied before public display:
   - *Layer 1: Source Permission (Hostname Level):* Evaluated in `docs/SOURCE_REGISTER.md`. Terms and conditions of the originating website.
   - *Layer 2: Factual Provenance (Record Level):* Sourced in `evidence_sources.json` and `fact_evidence.json`. Verifiability of the raw recorded fact against cited primary documentation.
   - *Layer 3: Editorial Synthesis (Content Level):* Transformation of raw vendor descriptions into independently authored, factual summaries. This is an internal content-production control; it does not confer legal authorization or override source terms.
   - *Layer 4: Explicit Field-Level Publication Authorization (Governance Level):* An affirmative decision in an independent publication clearance manifest approving a specific field of a specific entity for public display.
   *Rule:* Fulfilling Layers 1, 2, or 3 does **not** grant publication clearance. Only Layer 4 establishes publication eligibility.

4. **Accurate Fact Verification and Reviewer Status Distribution:**
   - Direct evidence records must not be conflated with verified facts.
   - Of the 523 fact evidence records, only **176 records (33.7%)** are marked `reviewer_status: "Verified against source"` (68 in Batch 3, 108 in Batch 5).
   - **12 records (2.3%)** are marked `reviewer_status: "Partially supported"` (3 in Batch 3, 9 in Batch 5).
   - **22 records (4.2%)** are explicitly marked `reviewer_status: "Unable to verify"` (all 22 in Batch 5).
   - **275 records (52.6%)** (all 150 records in Batch 1 and all 125 records in Batch 2) lack a `reviewer_status` field entirely (`None` / unassessed by the dual-reviewer verification protocol).
   - **38 records (7.3%)** (8 public signals, 30 buyer pain) represent exploratory pilot observations without dual-reviewer governance metadata.

5. **Complete Referential Integrity:**
   - **Zero Broken Foreign Keys:** Programmatic audit confirmed 100% referential integrity across all 1,002 research records.
   - **Zero Unregistered Sources:** All 170 cited source records resolve to canonical hostnames registered in `docs/SOURCE_REGISTER.md` (covering 49 unique hostnames).
   - **100% India Dimension Coverage:** All 20 profiled products possess 8 discrete operational suitability evaluations, backed by 160 claim-level evidence links.

6. **Complete Exclusion of Internal Tracking Metadata (`candidate_id`):**
   - `candidate_id` is internal research tracking metadata introduced in Batch 3.
   - It must never appear in public catalogue types or serialized output, must not be retained as a null placeholder, must be excluded by the public-field allowlist, and must be verified as absent by automated leakage prevention tests.

7. **Deterministic Partial-Entity Handling & Valid Empty Catalogue:**
   - A product is publishable only when the product entity and every mandatory public field (`name`, `slug`, `category`, `description`) are affirmatively cleared. If any mandatory field is missing clearance, the entire product and its dependent public records (pricing, integrations, India suitability) are completely excluded.
   - Child records (pricing plans, integrations) are evaluated independently only after the parent product passes mandatory-field clearance.
   - A valid manifest clearing 0 products outputs a valid empty catalogue (`[]`) with a successful build. In contrast, a malformed manifest (syntax error, schema violation, non-existent entity IDs, or contradictory rules) causes the build to fail with a non-zero exit code.

---

## 2. Research Data Inventory & Reconciliation

### 2.1 Entity Counts by Research Directory

An exhaustive programmatic inventory across all six research directories yields 1,002 active data records:

| Research Directory | Milestone / Cohort | Vendors | Products | Pricing Plans | Integrations | India Suitability | Evidence Sources | Fact Evidence | Adoption Signals | Buyer-Pain Signals | Total Records |
|---|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| `data/research/batch-1/` | Batch 1 Manual Profiles (PR #9) | 5 | 5 | 44 | 19 | 5 | 25 | 150 | — | — | 253 |
| `data/research/batch-2/` | Batch 2 Manual Profiles (PR #12) | 5 | 5 | 35 | 23 | 5 | 44 | 125 | — | — | 242 |
| `data/research/batch-3/` | Batch 3 Manual Profiles (PR #14) | 3 | 3 | 17 | 15 | 3 | 13 | 71 | — | — | 125 |
| `data/research/batch-5/` | Batch 5 Manual Profiles (PR #17) | 7 | 7 | 27 | 21 | 7 | 51 | 139 | — | — | 259 |
| `data/research/public-signals-pilot/` | Public Adoption Signals (PR #10) | — | — | — | — | — | 7 | 8 | 8 | — | 23 |
| `data/research/buyer-pain-pilot/` | Buyer-Pain Signals Pilot (PR #11) | — | — | — | — | — | 30 | 30 | — | 30 | 90 |
| **Active Dataset Totals** | **Full Research Foundation** | **20** | **20** | **123** | **78** | **20** | **170** | **523** | **8** | **30** | **1,002** |

*(Note: In addition to the 30 individual buyer-pain signals, `data/research/buyer-pain-pilot/recurrence_clusters.json` structures 25 of the signals into 5 recurrence clusters alongside 5 unclustered observations).*

### 2.2 Reconciliation with Phase 3A Architecture Audit
The record counts match the figures established in `docs/DATA_ARCHITECTURE_AUDIT.md` with zero deviations:
- **Vendors:** 20 corporate entities across 4 product profiling batches (Batches 1, 2, 3, and 5).
- **Products:** 20 software products across 6 canonical B2B GTM categories.
- **Pricing Plans:** 123 structured tiers (97 publicly listed with numeric prices, 20 custom/quote-based tiers with `listed_price: null`, and 6 tiers in Batch 1 explicitly designated `pricing_status: "Requires verification"`). Not all pricing plans are verified.
- **Integrations:** 78 integration records (59 native, 7 third-party connectors, 7 webhook triggers, 5 direct API connections).
- **India Suitability:** 20 records (100% coverage across all 8 operational vectors).
- **Evidence Sources:** 170 sources (133 official vendor docs + 7 public signal pages + 30 buyer-pain community discussions).
- **Fact Evidence:** 523 claim-level records (485 batch product claims + 8 adoption signal claims + 30 buyer-pain claims).
- **Public Technology Signals:** 8 records across 7 organizations.
- **Buyer-Pain Signals:** 30 records across 7 problem categories.

---

## 3. Six-Dimension Source Permission Assessment

In accordance with `docs/SOURCE_REGISTER.md` v1.4.3, source permissions are evaluated across six distinct operational dimensions:
1. `Manual Research / Human Viewing`
2. `Public Research API Availability`
3. `Automated Monitoring / Availability`
4. `Automated Scraping / DOM Extraction`
5. `Factual Storage / Internal Representation`
6. `Commercial Republication / Public Distribution`

### 3.1 Master Register Scope (78 Registered Hostnames)

An independent, row-by-row enumeration of all 78 registered hostnames in `docs/SOURCE_REGISTER.md` Section 6 produces two rigorous reconciliations:

#### A. Dimension 6 (Commercial Republication) Reconciliation by Category

| Category Name | Restricted | Permission Required | Prohibited | Unknown | Allowed | Category Total |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| **Official Vendor** (Rows 1–9, 23–78) | 50 | 12 | 0 | 3 | 0 | **65** |
| **Adoption Signals** (Rows 10–14) | 5 | 0 | 0 | 0 | 0 | **5** |
| **Buyer-Pain Signals** (Rows 15, 17, 18) | 3 | 0 | 0 | 0 | 0 | **3** |
| **Tech Limitations** (Row 16: `github.com`) | 1 | 0 | 0 | 0 | 0 | **1** |
| **Category Directory** (Rows 19–22) | 0 | 0 | 4 | 0 | 0 | **4** |
| **REGISTER TOTALS** | **59** | **12** | **4** | **3** | **0** | **78** |

*Calculation Notes:*
- Category subtotals sum exactly to 78 (65 + 5 + 3 + 1 + 4 = 78).
- Dimension 6 status totals sum exactly to 78 (59 + 12 + 4 + 3 + 0 = 78).
- 0 out of 78 registered hostnames (0.0%) permit commercial republication (`Allowed: 0`).

#### B. Final Source Decision Reconciliation by Category

| Category Name | `approved_manual_only` | `permission_required` | `prohibited` | `unknown` | Category Total |
|---|:---:|:---:|:---:|:---:|:---:|
| **Official Vendor** | 62 | 0 | 0 | 3 | **65** |
| **Adoption Signals** | 5 | 0 | 0 | 0 | **5** |
| **Buyer-Pain Signals** | 2 | 1 | 0 | 0 | **3** |
| **Tech Limitations** (`github.com`) | 0 | 1 | 0 | 0 | **1** |
| **Category Directory** | 0 | 0 | 4 | 0 | **4** |
| **REGISTER TOTALS** | **69** | **2** | **4** | **3** | **78** |

*Calculation Notes:*
- The two hostnames with Final Source Decision `permission_required` are `www.reddit.com` (Row 18) and `github.com` (Row 16).
- The three hostnames with Final Source Decision `unknown` are Rows 76–78 in the register.
- The four hostnames with Final Source Decision `prohibited` are Rows 19–22 (`trustradius.com`, `g2.com`, `capterra.com`, `linkedin.com`).
- Decision totals sum exactly to 78 (69 + 2 + 4 + 3 = 78).

---

### 3.2 Research Corpus Scope (49 Distinct Cited Hostnames across 170 Cited Sources)

Cross-referencing the 170 cited source records across all six research directories against the registered hostnames produces the following exact mappings:

#### A. Cited Hostnames and Sources by Dimension 6 (Commercial Republication)

| Dimension 6 Status | Distinct Cited Hostnames (Count & %) | Cited Source Records (Count & %) | Operational Interpretation |
|---|:---:|:---:|---|
| **Restricted** | 49 (100.0%) | 170 (100.0%) | Proprietary website terms prohibit commercial redistribution. |
| **Permission required** | 0 (0.0%) | 0 (0.0%) | No cited hostname possesses this status on Dimension 6. |
| **Prohibited** | 0 (0.0%) | 0 (0.0%) | No prohibited hostnames are cited in the research corpus. |
| **Unknown** | 0 (0.0%) | 0 (0.0%) | Zero cited hostnames have unassessed Dimension 6 status. |
| **Allowed** | 0 (0.0%) | 0 (0.0%) | Zero cited hostnames permit commercial republication. |
| **TOTALS** | **49 (100.0%)** | **170 (100.0%)** | **100% of cited sources are Dimension 6 Restricted.** |

#### B. Cited Hostnames and Sources by Final Source Decision

| Final Source Decision | Distinct Cited Hostnames (Count & %) | Cited Source Records (Count & %) | Detailed Breakdown of Sources |
|---|:---:|:---:|---|
| `approved_manual_only` | 47 (95.9%) | 150 (88.2%) | 133 Official Vendor + 7 Adoption Signals + 10 Buyer-Pain Signals |
| `permission_required` | 2 (4.1%) | 20 (11.8%) | 12 `www.reddit.com` + 8 `github.com` |
| `prohibited` | 0 (0.0%) | 0 (0.0%) | Zero sources cited from prohibited directory hostnames. |
| `unknown` | 0 (0.0%) | 0 (0.0%) | Zero sources cited from unassessed hostnames. |
| **TOTALS** | **49 (100.0%)** | **170 (100.0%)** | **170 total cited source records.** |

#### C. Full Enumeration of the 20 Sources with Decision `permission_required`
- **`www.reddit.com` (Row 18 in register, Category: Buyer-Pain Signals):**
  - Dimension 6: `Restricted`
  - Final Source Decision: `permission_required`
  - Cited by **12 source records** in `data/research/buyer-pain-pilot/evidence_sources.json` (`src_reddit_freshsales_limits`, `src_reddit_clay_pricing`, `src_reddit_instantly_warmup`, etc.).
- **`github.com` (Row 16 in register, Category: Tech Limitations):**
  - Dimension 6: `Restricted`
  - Final Source Decision: `permission_required`
  - Cited by **8 source records** in `data/research/buyer-pain-pilot/evidence_sources.json` (`src_github_issues_mixpanel`, `src_github_posthog_selfhost`, etc.).
- **Subtotal:** 12 + 8 = **20 cited sources** across 2 distinct hostnames.

#### D. Full Enumeration of the 150 Sources with Decision `approved_manual_only`
- **42 Official Vendor Hostnames:** Account for all **133 official vendor source records** across Batches 1, 2, 3, and 5 (e.g. `www.zoho.com`, `docs.apollo.io`, `api.smartlead.ai`, `customer.io`, `www.make.com`, `posthog.com`, `www.hubspot.com`, `www.amplitude.com`).
- **3 Adoption Signals Hostnames:** Account for **7 source records** in `data/research/public-signals-pilot/evidence_sources.json` (`boards.greenhouse.io` [4 sources], `jobs.lever.co` [2 sources], `saasboomi.org` [1 source]).
- **2 Buyer-Pain Signals Hostnames:** Account for **10 source records** in `data/research/buyer-pain-pilot/evidence_sources.json` (`community.hubspot.com` [5 sources], `news.ycombinator.com` [5 sources]).
- **Subtotal:** 133 + 7 + 10 = **150 cited sources** across 47 distinct hostnames.
- **Grand Total:** 150 + 20 = **170 cited sources** across 47 + 2 = **49 distinct hostnames**.

---

### 3.3 The Core Governance Boundaries & Editorial Synthesis Policy

The audit re-enforces six fundamental governance rules:
1. **`approved_manual_only` is NOT republication permission:** It authorizes a human researcher to view a public webpage in a standard browser. It grants zero downstream distribution rights.
2. **`Factual Storage: Allowed` is NOT republication permission:** Capturing facts in internal JSON files for research does not grant permission to commercially republish those facts downstream.
3. **`Verified against source` is NOT republication permission:** Verification evaluates factual accuracy against cited source documentation; it does not alter copyright, trademark, or contractual boundaries.
4. **`Internal only` is an absolute publication block:** 100% of fact evidence records (523/523) are marked `publication_status: "Internal only"`. Under default-deny, they must never enter public API or UI responses.
5. **Editorial Synthesis Policy & Separation of Controls:**
   - Independently authored summaries are a project editorial requirement and a content-production control.
   - Paraphrasing, original wording, factual abstraction, or public web accessibility does **not** automatically establish legal permission, copyright clearance, or fair use.
   - The project maintains three completely distinct governance controls:
     1. *Editorial Transformation:* Internal standard ensuring descriptions are original GeekyGadgets analysis rather than raw copied excerpts.
     2. *Source Permission:* Host-level legal assessment recorded in `docs/SOURCE_REGISTER.md`.
     3. *Field-Level Publication Authorization:* Explicit affirmative decision in the publication clearance manifest.
   - This audit does not provide legal advice or assert legal conclusions.
6. **Product existence confers zero publication rights:** The presence of a vendor or product record in research directories does not imply that its attributes are cleared for publication.

---

## 4. Proposed Catalogue Field-Level Evidence & Publication Matrix

Every field proposed for the user-facing Software Catalogue (`/software`), Product Profile detail pages (`/software/[slug]`), and Comparison Engine (`/compare`) has been audited across all 20 profiled products.

The matrix classifies each field under the five canonical publication eligibility states defined in `docs/RESEARCH_DATA_DICTIONARY.md`:
- `approved_for_publication`: Documented affirmative source-specific clearance for commercial republication. (Currently 0 records).
- `internal_only`: Factual information, relational keys, internal metadata, or evidence restricted strictly to internal research storage.
- `permission_required`: Information awaiting source-specific commercial republication clearance or licence terms review.
- `restricted`: Information prohibited or restricted from downstream publication by contract or source terms.
- `unknown`: Publication eligibility is unassessed, indeterminate, or lacks necessary documented evidence. Under default-deny, `unknown` fields are strictly withheld from publication.

### 4.1 Vendor Entity Fields (`vendors.json`)

| Field Name | Description & Proposed Catalogue Use | Supporting Research Records | Direct Fact Evidence Coverage | Hostname Republication Status | Publication Status Under Documented Evidence | Technical Justification & Governance Action |
|---|---|---|:---:|:---:|:---:|---|
| `vendor_id` | Internal primary key (`ven_*`) | 20 records (Batches 1, 2, 3, 5) | None (Synthetic Key) | N/A | `internal_only` | Internal identifier; must be excluded from public API responses. |
| `vendor_name` | Corporate legal name | 20 records | 10/20 (Batches 1 & 2) | Restricted | `unknown` | Objective corporate fact. Sourced from vendor terms pages (`Restricted`). Unapproved; lacks documented publication clearance. |
| `website_url` / `official_website` | Corporate homepage URL | 20 records | None (Entity attribute) | Restricted | `unknown` | External reference link. Direct URL reference; lacks documented publication clearance. |
| `hq_country` / `headquarters_country` | Country of incorporation/HQ | 20 records | 9/20 (Batches 3 & 5) | Restricted | `unknown` | Objective corporate fact. Unapproved; lacks documented publication clearance. |
| `associated_legal_entities` | Corporate subsidiaries & roles | 20 records | 20/20 (All batches) | Restricted | `internal_only` | Detailed corporate ownership and jurisdictional contracting structures; internal research only. |
| `company_type` / `vendor_status` | Public/private status | 10 records (Batches 1 & 2 only) | None | Restricted | `internal_only` | Deprecated in Batches 3 & 5; restricted to internal research. |

### 4.2 Product Entity Fields (`products.json`)

| Field Name | Description & Proposed Catalogue Use | Supporting Research Records | Direct Fact Evidence Coverage | Hostname Republication Status | Publication Status Under Documented Evidence | Technical Justification & Governance Action |
|---|---|---|:---:|:---:|:---:|---|
| `product_id` | Internal primary key (`prod_*`) | 20 records (Batches 1, 2, 3, 5) | None (Synthetic Key) | N/A | `internal_only` | Internal identifier. Strictly excluded from public outputs. |
| `vendor_id` | Foreign key referencing vendor | 20 records | None (Foreign Key) | N/A | `internal_only` | Internal relational key. Resolved at build time. |
| `product_name` | Public trade name | 20 records | None (Entity attribute) | Restricted | `unknown` | Trademarks and trade names; objective factual reference requires independent editorial clearance under project attribution guidelines. Does not constitute legal advice. Currently unapproved (`unknown`). |
| `slug` | URL routing token | 20 records | None (Synthetic / Attribute) | N/A | `unknown` | Internal routing token. Synthetic generation does not confer public approval. Permitted only if product profile is explicitly cleared. |
| `primary_category` | Canonical GTM category slug | 20 records | None (Taxonomy) | N/A | `unknown` | Editorial taxonomy classification. Unapproved; lacks documented publication clearance. |
| `product_description` | Synthesized product overview | 20 records | 20/20 (100.0%) | Restricted | `unknown` | Sourced from official vendor pages. Must be verified as original editorial synthesis (not verbatim quotes) prior to clearance. Currently unapproved. |
| `primary_use_cases` | 1–5 core jobs-to-be-done | 20 records | 15/20 (75.0%) | Restricted | `unknown` | Sourced from official capabilities pages. Direct fact evidence exists for Batches 1, 3, 5; Batch 2 unlinked. Currently unapproved. |
| `target_customer_segments` | Target company scale / motion | 20 records | 10/20 (50.0%) | Restricted | `unknown` | Documented for Batches 1 & 2; Batches 3 & 5 unlinked. Currently unapproved. |
| `deployment_type` | Cloud / Self-hosted / Hybrid | 20 records | 5/20 (25.0%) | Restricted | `unknown` | Technical architecture fact. Direct evidence for Batch 1 only; Batches 2, 3, 5 unlinked. Currently unapproved. |
| `API_status` | Public API availability status | 20 records | 15/20 (75.0%) | Restricted | `unknown` | Interoperability fact. Direct fact evidence in Batches 1, 3, 5; Batch 2 unlinked. Currently unapproved. |
| `free_plan_status` | Perpetual free tier indicator | 20 records | 5/20 (25.0%) | Restricted | `unknown` | Derived from pricing plan records. Batch 1 direct evidence only. Currently unapproved. |
| `trial_status` | Self-serve trial terms | 20 records | 5/20 (25.0%) | Restricted | `unknown` | Derived from pricing/onboarding terms. Batch 1 direct evidence only. Currently unapproved. |

### 4.3 Pricing Plan Fields (`pricing_plans.json`)

| Field Name | Description & Proposed Catalogue Use | Supporting Research Records | Direct Fact Evidence Coverage | Hostname Republication Status | Publication Status Under Documented Evidence | Technical Justification & Governance Action |
|---|---|---|:---:|:---:|:---:|---|
| `pricing_id` | Internal primary key (`prc_*`) | 123 records | None (Synthetic Key) | N/A | `internal_only` | Internal identifier. Must be excluded from public outputs. |
| `plan_name` | Tier name (e.g. `Growth`) | 123 records | None (Entity attribute) | Restricted | `unknown` | Plan naming; currently unapproved. |
| `listed_price` | Monthly/annual listed amount | 123 records | 109/123 (88.6%) | Restricted | `unknown` | Factual pricing amounts in original currency (97 numeric, 20 null/quote, 6 require verification in Batch 1). Currently unapproved. |
| `currency` | Original listed currency (USD/INR) | 123 records | 109/123 | Restricted | `unknown` | Sourced from official pricing tables. No cross-currency conversions. Currently unapproved. |
| `billing_interval` | `Monthly` / `Annual` | 123 records | 109/123 | Restricted | `unknown` | Contract interval fact. Currently unapproved. |
| `billing_basis` | `per user/month`, `flat`, etc. | 123 records | 109/123 | Restricted | `unknown` | Pricing metric fact. Currently unapproved. |
| `minimum_seats` | Minimum seat floor | 123 records | 109/123 | Restricted | `unknown` | Contractual constraint. Currently unapproved. |
| `usage_limits` | Documented tier caps | 123 records | 109/123 | Restricted | `unknown` | Feature and volume limits. Currently unapproved. |
| `annual_commitment` | Mandatory annual contract flag | 123 records | 109/123 | Restricted | `unknown` | Commercial terms fact. Currently unapproved. |
| `tax_treatment` | Documented tax/GST inclusion | 123 records | 109/123 | Restricted | `unknown` | Sourced from pricing disclosures. Currently unapproved. |
| `pricing_status` | `Publicly listed` vs `Custom` | 123 records | 14/123 (Quote plans) | Restricted | `unknown` | Verification state attribute. Plans with `Requires verification` withheld. Currently unapproved. |
| `pricing_source` | Foreign key referencing source | 123 records | 123/123 (100.0%) | Restricted | `internal_only` | Internal source ID link. Must be excluded from public payloads. |
| `verification_date` | Date price was audited | 123 records | 123/123 (100.0%) | Restricted | `unknown` | Audit metadata field; publishable only under independent field-level authorization. |

### 4.4 Integration Fields (`integrations.json`)

| Field Name | Description & Proposed Catalogue Use | Supporting Research Records | Direct Fact Evidence Coverage | Hostname Republication Status | Publication Status Under Documented Evidence | Technical Justification & Governance Action |
|---|---|---|:---:|:---:|:---:|---|
| `integration_id` | Internal primary key (`int_*`) | 78 records | None (Synthetic Key) | N/A | `internal_only` | Internal identifier. Must be excluded from public outputs. |
| `target_name` / `target_system` | Target system or integration name | 78 records | None (Entity attribute) | Restricted | `unknown` | Interoperability target name. In Batch 1, maps broad target systems; in Batches 2, 3, 5 maps product/service. Currently unapproved. |
| `target_product_name` | Integrated product trade name | 59 records (Batches 2, 3, 5) | None (Entity attribute) | Restricted | `unknown` | Integrated software product name. Absent in Batch 1 (nullable). Currently unapproved. |
| `integration_type` | `Native integration`, `Webhook`, etc. | 78 records | 25/78 (32.1%) | Restricted | `unknown` | Technical mechanism fact. Sourced from documentation. Currently unapproved. |
| `data_flow_direction` | `Inbound` / `Outbound` / `Bi-directional` | 78 records | 53/78 (67.9%) | Restricted | `unknown` | Technical data flow fact. Sourced from documentation. Currently unapproved. |
| `trigger_model` | `Event` / `Polling` / `Scheduled` / `Mixed` | 59 records (Batches 2, 3, 5) | None (Entity attribute) | Restricted | `unknown` | Execution trigger fact. Absent in Batch 1 (`null`). Batches 2, 3, 5 contain 5 verified `"Unknown"` records. Currently unapproved. |
| `plan_dependency` | Required tier for integration | 78 records | None (Entity attribute) | Restricted | `unknown` | Commercial tier requirement. Currently unapproved. |
| `verification_status` | `Verified` / `Vendor-claimed` | 78 records | 78/78 (100.0%) | Restricted | `unknown` | Audit status attribute; requires independent metadata authorization. |
| `API_documentation_url` | Link to official developer docs | 59 records (Batches 2, 3, 5) | None (Entity attribute) | Restricted | `unknown` | Direct reference link. Absent in Batch 1 (`null`). Currently unapproved. |
| `evidence_reference` | Link to fact evidence record | 78 records | 78/78 (100.0%) | Restricted | `internal_only` | Internal evidence reference. Must be stripped by sanitizer. |

### 4.5 India Suitability Fields (`india_suitability.json`)

| Field Name | Description & Proposed Catalogue Use | Supporting Research Records | Direct Fact Evidence Coverage | Hostname Republication Status | Publication Status Under Documented Evidence | Technical Justification & Governance Action |
|---|---|---|:---:|:---:|:---:|---|
| `suitability_id` | Primary key (`ind_*`) | 20 records | None (Synthetic Key) | N/A | `internal_only` | Internal identifier. Must be excluded from public outputs. |
| `legal_contracting_entity` | Contracting corporate entity | 20 records | 20/20 (100.0%) | Restricted | `unknown` | Sourced from Terms of Service (`Restricted` hostnames). Currently unapproved. |
| `INR_billing_status` | Domestic INR pricing indicator | 20 records | 20/20 (100.0%) | Restricted | `unknown` | Sourced from pricing pages. Currently unapproved. |
| `GST_invoice_status` | GST tax invoice availability | 20 records | 20/20 (100.0%) | Restricted | `unknown` | Sourced from billing documentation. Currently unapproved. |
| `support_region` | Customer support geography | 20 records | 20/20 (100.0%) | Restricted | `unknown` | Sourced from support documentation. Currently unapproved. |
| `support_hours` | Operating hours & timezones | 20 records | 20/20 (100.0%) | Restricted | `unknown` | Sourced from support terms. Currently unapproved. |
| `India_data_coverage` | Local B2B data depth | 20 records | 20/20 (100.0%) | Restricted | `unknown` | Qualitative assessment. Currently unapproved. |
| `data_residency_options` | In-country data center availability | 20 records | 20/20 (100.0%) | Restricted | `unknown` | Infrastructure compliance fact. Currently unapproved. |
| `local_availability` | Overall market presence | 20 records | 20/20 (100.0%) | Restricted | `unknown` | Sourced from corporate contact pages. Currently unapproved. |
| `evidence_references` | Array of 8 fact evidence IDs | 20 records | 160 references total | Restricted | `internal_only` | Internal evidence IDs. Strictly excluded from public outputs. |

### 4.6 Strict Exclusions (Always `internal_only` or `restricted`)

| Internal Research Entity / Field | Record Count | Assigned State | Rationale for Absolute Public Exclusion |
|---|:---:|:---:|---|
| **`candidate_id` (Candidate Tracking ID)** | 20 records (Batches 3 & 5) | `internal_only` | Internal research cohort identifier. Must never appear in public catalogue types or output. |
| **Fact Evidence Records (`fact_evidence.json`)** | 523 records | `internal_only` | 100% marked `publication_status: "Internal only"`. Contains raw researcher audit trails. |
| **Evidence Excerpts (`evidence_excerpt`)** | 523 records | `restricted` | Verbatim quotations from proprietary vendor websites and legal terms. Extreme copyright risk. |
| **Researcher Notes (`notes`)** | 523 records | `internal_only` | Private methodology commentary, internal flags, and operational caveats. |
| **Source Section Headings (`source_section`)** | 139 records (Batch 5) | `internal_only` | Internal anchor references and page-level heading trails. |
| **Evidence Sources Details (`evidence_sources.json`)** | 170 records | `internal_only` | Internal source cataloguing IDs and researcher access metadata. |
| **Public Adoption Signals Pilot Records** | 8 signals | `internal_only` | 100% marked `Internal only`. Sourced from job postings and case studies; excluded from MVP. |
| **Buyer-Pain Signals Pilot Records** | 30 signals | `internal_only` | 100% marked `Internal only`. Sourced from Reddit/GitHub user threads; excluded from MVP. |
| **Recurrence Clusters** | 5 clusters | `internal_only` | Internal analytical synthesis of buyer pain; excluded from public catalogue MVP. |
| **Unapproved / Held Candidates (10 products)** | 10 candidates | `restricted` | Zero research records exist; strictly prohibited from catalogue rendering. |

---

## 5. Schema Drift & Field Mapping Findings

The technical audit identified significant property name variations and optional field patterns across historical research batches that the Phase 3B sanitizer must normalize:

```
┌────────────────────────────────────────────────────────────────────────┐
│                   SCHEMA DRIFT ACROSS RESEARCH BATCHES                 │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│   Batches 1 & 2 (v1.4.0)          Batches 3 & 5 (v1.5.3 / v1.5.4)      │
│   ──────────────────────          ───────────────────────────────      │
│   vendors.json:                   vendors.json:                        │
│   - official_website       ───►   - website_url                        │
│   - headquarters_country   ───►   - hq_country                         │
│   - company_type (deprecated)     - candidate_id (internal metadata)   │
│   - vendor_status (deprecated)    - slug (internal routing token)      │
│                                                                        │
│   pricing_plans.json:             pricing_plans.json:                  │
│   - documented_limits      ───►   - usage_limits                       │
│                                                                        │
│   integrations.json:              integrations.json:                   │
│   - target_system          ───►   - target_product_or_service          │
│   - (missing trigger_model)───►   - trigger_model                      │
│   - (missing data_flow)    ───►   - data_flow_direction                │
│   - (missing API_doc_url)  ───►   - API_documentation_url              │
│                                                                        │
│   fact_evidence.json:             fact_evidence.json:                  │
│   - (missing reviewer_stat)───►   - reviewer_status                    │
│   - (missing evidence_type)───►   - evidence_type                      │
│   - (missing source_sect)  ───►   - source_section (Batch 5 only)      │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

### 5.1 Vendor Entity Normalization Rules
1. `website_url`: Maps from `row.website_url ?? row.official_website`.
2. `hq_country`: Maps from `row.hq_country ?? row.headquarters_country`.
3. `slug`: For Batches 1 & 2, vendor slugs exist only in internal routing context. Algorithmic derivation of a slug does **not** imply or grant publication approval. Both the vendor entity and its public slug require explicit approval in the publication clearance manifest.
4. `candidate_id`: Internal research tracking metadata. It must never appear in public catalogue types or serialized output, must not be retained as a null placeholder, must be excluded by the public-field allowlist, and must be tested in leakage prevention.
5. `company_type`, `vendor_status`, `source_reference`: Discarded during public sanitization.

### 5.2 Product Entity Normalization Rules
1. `candidate_id`: Internal research tracking metadata. Excluded from all public types and serialized JSON payloads; must not be retained as a null placeholder.
2. `primary_use_cases`: Ensure array of strings (`string[]`).
3. `target_customer_segments`: Ensure array of strings (`string[]`).
4. `slug`: In Batches 1, 2, 3, and 5, product slugs exist as schema attributes. However, having a slug attribute does not confer public publication rights. A product and its slug are published only when explicitly cleared in the clearance manifest.

### 5.3 Pricing Plan Normalization Rules
1. `usage_limits`: Maps from `row.usage_limits ?? row.documented_limits ?? []`.
2. `listed_price`: Preserves `number | null`. Ensure quote-based tiers remain `null`. Plans with `pricing_status: "Requires verification"` must be withheld until verified.
3. `currency`: Preserves listed currency string (`USD`, `INR`, etc.). Never convert.
4. `pricing_source`: Discarded from public output.

### 5.4 Integration Normalization Rules (Comprehensive Batch Comparison)

Direct schema inspection of `integrations.json` across all four cohorts reveals structural and semantic differences that must be handled deterministically without masking missing facts:

| Target Canonical Field | Source Field (Batch 1) | Source Field (Batches 2, 3, 5) | Semantic Equivalence Verified? | Normalization Rule & Missing Value Handling |
|---|---|---|:---:|---|
| `target_name` | `target_system` | `target_product_or_service` | **Verified** | Maps from `row.target_product_or_service ?? row.target_system`. Represents the broad integration target name. |
| `target_product_name` | `target_system` (ambiguous) | `target_product_name` | **Partial** | In Batches 2, 3, 5, `target_product_name` is 100% identical to `target_product_or_service`. In Batch 1, `target_system` includes non-product endpoint descriptors (e.g. `HTTP Webhook Endpoints`, `Freshsales REST API`). For Batch 1, `target_product_name` must be set to `null` unless the integration type is native/connector to a named software product. |
| `data_flow_direction` | `directionality` | `data_flow_direction` & `directionality` | **Verified** | In Batches 2, 3, 5, `directionality` and `data_flow_direction` are 100% identical. In Batch 1, `directionality` maps directly to canonical `data_flow_direction` (`Inbound`, `Outbound`, `Bi-directional`). |
| `trigger_model` | *(Absent)* | `trigger_model` | **Incompatible** | In Batches 2, 3, 5, `trigger_model` contains researched values: `Mixed` (27), `Event` (19), `Scheduled` (5), `Polling` (2), `Manual` (1), and verified `Unknown` (5). In Batch 1, the field is unrecorded. **Rule:** For Batch 1, the field must be normalized as `null`. Missing values must **never** be defaulted to `"Unknown"`, which would falsely mask unresearched data as a verified research finding. |
| `api_documentation_url` | *(Absent)* | `API_documentation_url` | **Incompatible** | Present in Batches 2, 3, 5; absent in Batch 1. **Rule:** Normalized as `string | null`. For Batch 1, maps strictly to `null`. |
| `integration_type` | `integration_type` | `integration_type` | **Verified** | Present across all batches (`Native integration`, `Webhook trigger / Action`, `Third-party connector / App`, `Direct API connection`). |
| `plan_dependency` | `plan_dependency` | `plan_dependency` | **Verified** | Present across all batches. |
| `verification_status` | `verification_status` | `verification_status` | **Verified** | Present across all batches (`Verified` across 78/78 records). |
| `evidence_reference` | `evidence_reference` | `evidence_reference` | **Internal** | Stripped from public payloads by the sanitizer. |

---

## 6. Unresolved Permission Gaps & Implementation Blockers

The audit reveals five explicit technical and governance blockers that prevent immediate catalogue rendering:

### Blocker 1: Zero Affirmative Commercial Republication Clearances
- **Finding:** In `docs/SOURCE_REGISTER.md`, 0 out of 78 hostnames have `Commercial Republication: Allowed`. 100% of cited sources (170 sources across 49 hostnames) possess `Dimension 6: Restricted` status. The 150 / 20 split reflects the register's Final Source Decision (`approved_manual_only` vs `permission_required`), not commercial republication rights.
- **Impact:** Under strict default-deny rules, no factual claim supported solely by a `Restricted` source can be published without an independent, affirmative governance clearance decision.
- **Resolution Path:** The project must adopt an explicit field-level publication clearance registry (`src/config/catalogue_governance.json` or `src/config/catalogue_allowlist.ts`) that documents affirmative clearance decisions for factual metadata.

### Blocker 2: 100% Internal-Only Fact Evidence Status
- **Finding:** All 523 fact evidence records have `publication_status: "Internal only"`.
- **Impact:** Any sanitizer that checks `fact_evidence.publication_status === "approved_for_publication"` will reject every claim, resulting in an empty catalogue.
- **Resolution Path:** The sanitizer must decouple entity-level public models from raw fact evidence records. Factual product attributes must be validated against allowlisted schemas, while internal evidence records and excerpts are completely stripped from build payloads.

### Blocker 3: Lack of Independent Metadata Authorization
- **Finding:** An underlying fact being verified does not automatically authorize the public release of its verification timestamp, researcher review status, or confidence rating.
- **Impact:** Exposing internal researcher confidence tiers without explicit approval violates Section 7.3 of the Architecture Audit.
- **Resolution Path:** Metadata fields (`verification_date`, `reviewer_status`, `confidence`) must require their own explicit, independent authorization flags in the clearance manifest. If only the fact is cleared, audit metadata must be stripped.

### Blocker 4: Incomplete Fact Evidence Coverage for Product Fields
- **Finding:** In Batch 2, `primary_use_cases`, `API_status`, `deployment_type`, and `trial_status` lack dedicated records in `fact_evidence.json` (they exist only as unlinked attributes in `products.json`). Moreover, 275 records lack reviewer status, 22 are `Unable to verify`, and 12 are `Partially supported`.
- **Impact:** A naive sanitizer requiring every product field to have a matching `Verified against source` record would discard these attributes for Zoho CRM, Apollo.io, Smartlead, Customer.io, and Make.
- **Resolution Path:** The sanitizer must distinguish between:
  1. *Entity-level factual attributes* declared in `products.json` and validated by batch regression suites.
  2. *Claim-level evidence records* in `fact_evidence.json` used for internal verification audit trails.

### Blocker 5: Absence of Automated Artifact Scanning in CI
- **Finding:** While unit tests verify TypeScript objects, no automated build step currently asserts that `.next/static/` chunks and RSC payloads contain zero internal evidence keys (`evidence_excerpt`, `notes`, `source_section`, `candidate_id`).
- **Impact:** Potential data leakage could occur silently in production bundles.
- **Resolution Path:** Phase 3B must implement the 7 mandatory security acceptance gates as automated CI test suites.

---

## 7. Phase 3B Technical & Sanitizer Design Recommendations

Based on the audit findings, the Phase 3B implementation must adhere to the following architectural design:

```
┌────────────────────────────────────────────────────────────────────────┐
│                   PHASE 3B SANITIZER ARCHITECTURE                      │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│   CANONICAL RESEARCH DATA (Private / Git)                              │
│   data/research/batch-{1,2,3,5}/*.json                                 │
│   (Raw Excerpts, Internal Notes, Source Section Anchors, Candidate ID) │
│                            │                                           │
│                            ▼                                           │
│   GOVERNANCE CLEARANCE CONFIGURATION (Version-Controlled Manifest)      │
│   src/config/catalogue_governance.json (or catalogue_allowlist.ts)     │
│   - Explicitly cleared product entities & slugs                        │
│   - Explicitly approved field names per entity                         │
│   - Independent metadata field authorizations (dates, reviewer, conf)  │
│                            │                                           │
│                            ▼                                           │
│   BUILD-TIME SANITIZER SCRIPT                                          │
│   scripts/build_catalogue_dataset.ts                                   │
│   1. Validates 100% referential integrity                              │
│   2. Normalizes historical batch schema drift                          │
│   3. Strips internal keys: evidence_excerpt, notes, source_section,    │
│      pricing_source, evidence_references, candidate_id                 │
│   4. Evaluates manifest:                                               │
│      - If manifest is malformed -> FATAL BUILD FAILURE (exit code 1)   │
│      - If manifest contains 0 approved entities -> VALID EMPTY OUTPUT  │
│   5. Applies default-deny filter against governance clearance          │
│                            │                                           │
│                            ▼                                           │
│   SANITIZED PUBLIC DATASETS (Build Output)                             │
│   src/data/catalogue/                                                  │
│   - products.json       - vendors.json                                 │
│   - pricing.json        - integrations.json                            │
│   - india_suitability.json                                             │
│                            │                                           │
│                            ▼                                           │
│   7 MANDATORY SECURITY ACCEPTANCE GATES (CI Release Blockers)          │
│   - Sanitizer allowlist tests                                          │
│   - Rejection tests for internal_only / restricted / unknown states    │
│   - Missing source reference tests                                     │
│   - Leakage prevention tests (JSON, HTML, RSC, JS)                     │
│   - Production artifact scans (.next/)                                 │
│   - Sentinel string tests                                              │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

### Recommendation 1: Separate Governance Clearances from Research Data
- Store field-level publication decisions in a dedicated, version-controlled configuration file: `src/config/catalogue_governance.json` (or `src/config/catalogue_allowlist.ts`).
- Research datasets (`data/research/`) must remain the immutable, internal record of research facts and must **never** be edited to force artificial publication flags.

### Recommendation 2: Deterministic Partial-Entity Handling & Build Failures
The sanitizer must enforce deterministic handling for partially cleared entities and manifest evaluations:
1. **Mandatory Product Field Clearance Rule:**
   - A product is publishable only when the product entity and every mandatory public field (`name`, `slug`, `category`, `description`) are affirmatively cleared in the governance manifest.
   - If any mandatory field lacks affirmative clearance, the sanitizer must exclude the entire product and all its dependent child records (all pricing plans, all integrations, and its India suitability evaluation). Partial products must never be published.
2. **Independent Child Record Evaluation:**
   - Child records (pricing plans, integrations) are evaluated independently only after the parent product passes mandatory-field clearance.
   - An approved product with 5 pricing plans where only 3 are cleared will output only the 3 cleared plans. If 0 plans are cleared, the product renders with `pricing_plans: []` and an explicit note that pricing requires verification.
3. **Valid Empty Catalogue vs. Malformed-Manifest Build Failure:**
   - *Valid Empty Output:* When the clearance manifest is structurally valid and well-formed, but contains zero cleared products (or all candidate entities have unapproved mandatory fields), the sanitizer executes successfully and outputs valid, empty collections (`[]` or `{ products: [] }`). The build succeeds, and the frontend catalogue UI renders an intentional, accessible empty state (e.g. "No software products currently published in the catalogue").
   - *Malformed-Manifest Failure:* If the clearance manifest contains syntax errors, fails schema validation, references non-existent entity IDs, contains contradictory instructions, or violates integrity constraints, the sanitizer MUST fail the build loudly (throwing a fatal error and exiting with code 1). CI will block deployment.

### Recommendation 3: Join Resolution Order in Build-Time Sanitizer
The sanitizer (`scripts/build_catalogue_dataset.ts`) must execute in five deterministic stages:
1. **Load & Validate:** Load all batch files; assert 100% foreign key validity and zero broken references.
2. **Schema Normalization:** Apply the property mapping rules from Section 5 to unify historical batch schemas.
3. **Manifest Validation:** Validate the governance clearance manifest schema. Fail the build if malformed.
4. **Allowlist Filtering (Default-Deny):** For each entity, evaluate whether it and its specific fields are explicitly approved in the governance configuration. Any entity or field not listed is dropped.
5. **Leakage Scrubbing:** Explicitly delete all internal keys (`evidence_excerpt`, `notes`, `source_section`, `pricing_source`, `evidence_references`, `candidate_id`).

### Recommendation 4: Deterministic Field-Level Multi-Source Evidence Permission Rule
When evaluating supporting sources for any public field:
- Each candidate public field must resolve to one or more explicit evidence references (`evidence_reference` or `pricing_source`).
- Every cited reference must resolve to a canonical source record in `evidence_sources.json` and its exact registered hostname in `docs/SOURCE_REGISTER.md`.
- The source's permission state must be verified directly against the Source Register's Dimension 6 determination.
- If a field is supported by multiple sources, a separately cleared source may support the field **only if it independently supports the exact field value**.
- A source that does not support the exact field value cannot override a `Restricted` or `Prohibited` supporting source. The presence of a cleared source elsewhere on the entity (e.g. for a different field or description) does **not** confer clearance to other fields.
- If source attribution is ambiguous, source permission is `Unknown`, or no independently supporting cleared source exists, the field must be withheld under default-deny.

### Recommendation 5: Exclusion of `candidate_id` and Internal Metadata from Public Output
- `candidate_id` must never appear in public domain types, API responses, or serialized JSON payloads in `src/data/catalogue/`.
- It must not be retained as a null placeholder in public structures.
- Automated CI leakage tests must assert that `candidate_id` is absent from all public JSON and client bundles.

### Recommendation 6: Independent Authorization for Metadata
- Verification dates, reviewer status (`Verified against source`), and confidence ratings (`High`/`Medium`) must not be bundled with factual values.
- The governance configuration must explicitly authorize `publish_verification_date: true`, `publish_reviewer_status: true`, and `publish_confidence_rating: true`. If false, these metadata fields are omitted from public JSON even if the underlying fact is cleared.

### Recommendation 7: Mandatory Release Blocker Test Gates (Phase 3B)
Phase 3B must implement automated test suites enforcing all seven security gates:
1. `test_sanitizer_allowlist.test.ts`: Asserts that only allowlisted keys exist in `src/data/catalogue/*.json`.
2. `test_rejection_states.test.ts`: Asserts that `internal_only`, `restricted`, and `unknown` records fail build-time inclusion.
3. `test_missing_source_refs.test.ts`: Asserts that facts without valid source IDs are rejected.
4. `test_republication_permissions.test.ts`: Asserts that data from prohibited hostnames is excluded.
5. `test_leakage_prevention.test.ts`: Asserts that `evidence_excerpt`, `notes`, `source_section`, and `candidate_id` do not appear in public data files.
6. `test_production_artifact_scans.test.ts`: Post-build scan inspecting `.next/` bundles for internal keys.
7. `test_sentinel_strings.test.ts`: Injects test fixture tokens into internal fields and proves they never appear in build outputs.

---

## 8. Recommended Next Implementation Task

With this remediated preflight audit complete, the immediate next implementation task is:

**Phase 3B: Data Sanitization, Normalization, Security Gates and Domain Typing**
1. Define canonical TypeScript domain interfaces in `src/types/catalogue.ts`.
2. Create the governance clearance configuration in `src/config/catalogue_allowlist.ts`.
3. Implement the build-time sanitization script `scripts/build_catalogue_dataset.ts`.
4. Output normalized, sanitized JSON to `src/data/catalogue/`.
5. Implement the seven mandatory security acceptance gates as Vitest test suites.
6. Implement typed catalogue data access functions in `src/lib/data/catalogue.ts`.
7. Add root `src/app/error.tsx` and `src/app/loading.tsx`.
8. Verify all 235 regression tests, Vitest suites, typecheck, and production build pass with zero warnings.
