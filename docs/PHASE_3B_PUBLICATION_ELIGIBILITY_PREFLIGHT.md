# Phase 3B Preflight: Field-Level Publication Eligibility & Data Readiness Audit

**Document:** `docs/PHASE_3B_PUBLICATION_ELIGIBILITY_PREFLIGHT.md`
**Milestone:** Phase 3B Preflight (Data Readiness and Publication Eligibility Remediation)
**Repository:** `subhasish-adhikary/geekygadgets-intelligence`
**Base Commit:** `709ff09bc76c32c8db5d0ce548804e8df31b2ab7` (`main` post-PR #19 merge commit)
**Branch:** `research/phase-3b-publication-eligibility-audit`
**Date:** 19 November 2026
**Status:** Canonical Audit Baseline & Sanitizer Implementation Preflight (Remediated)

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
   - **Operational Impact:** Under the strict default-deny policy established in the Phase 3A Architecture Audit (`docs/DATA_ARCHITECTURE_AUDIT.md`), running an automated sanitizer today against a valid clearance manifest containing zero approved entries would output a completely empty public catalogue (`[]`). The application UI must handle this valid empty state gracefully.

2. **Reconciliation of Source Register Decisions vs. Cited Research Sources:**
   - **Master Register Scope (78 Registered Hostnames):**
     - *Dimension 6 (Commercial Republication):* 59 Restricted, 12 Permission required, 4 Prohibited, 3 Unknown, 0 Allowed.
     - *Final Master Decision:* 69 `approved_manual_only`, 4 `prohibited`, 3 `unknown`, 2 `permission_required`.
   - **Research Corpus Scope (49 Unique Cited Hostnames across 170 Cited Sources):**
     - *Dimension 6 (Commercial Republication):* Exactly 49 out of 49 cited hostnames (100.0%)—and all 170 cited source records (100.0%)—are classified as `Restricted`. Zero cited sources or hostnames have `Allowed` or `Permission required` on the Commercial Republication dimension.
     - *Final Source Decision:* 47 cited hostnames (accounting for 150 cited sources) have the decision `approved_manual_only`. Exactly 2 cited hostnames (accounting for 20 cited sources) have the decision `permission_required` (`github.com` with 8 sources and `www.reddit.com` with 12 sources).
   - *Crucial Distinction:* The 150 / 20 source breakdown reflects the Source Register's **Final Source Decision** (`approved_manual_only` vs `permission_required`), not the Commercial Republication dimension (where 100% of cited sources are `Restricted`).

3. **Separation of Four Permission and Governance Layers:**
   The audit strictly separates four distinct conceptual layers that must all be satisfied before public display:
   - *Layer 1: Source Permission (Hostname Level):* Terms and conditions of the originating website.
   - *Layer 2: Factual Provenance (Record Level):* Verifiability of the raw recorded fact against cited primary documentation.
   - *Layer 3: Editorial Synthesis (Content Level):* Transformation of raw vendor descriptions into independently authored, fair-use factual summaries.
   - *Layer 4: Explicit Field-Level Publication Authorization (Governance Level):* An affirmative decision in an independent publication clearance manifest approving a specific field of a specific entity for public display.
   Fulfilling Layers 1, 2, or 3 does **not** grant publication clearance. Only Layer 4 establishes publication eligibility.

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

### 3.1 Master Register Status vs. Cited Research Sources

The canonical Master Source Hostname Registry evaluates 78 unique hostnames. The research datasets cite sources across 49 unique hostnames:

| Source Category | Hostnames in Register | Hostnames Cited in Data | Dimension 1: Manual Viewing | Dimension 5: Factual Storage | Dimension 6: Commercial Republication | Final Master Decision |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| **Category A: Official Vendor Info** | 65 | 45 | 62 Allowed, 3 Unknown | 62 Allowed, 3 Unknown | 50 Restricted, 12 Permission Required, 3 Unknown | 62 `approved_manual_only`, 3 `unknown` |
| **Category B: Technology Adoption Signals** | 5 | 2 | 5 Allowed | 5 Allowed | 5 Restricted | 5 `approved_manual_only` |
| **Category C: Buyer-Pain & Tech Limitations** | 4 | 2 | 2 Allowed, 2 Permission Req. | 2 Allowed, 2 Permission Req. | 4 Restricted | 2 `approved_manual_only`, 2 `permission_required` |
| **Category D: Category Research & Directories** | 4 | 0 | 0 Prohibited | 0 Prohibited | 4 Prohibited | 4 `prohibited` |
| **Total** | **78** | **49** | — | — | — | **69 Approved Manual, 4 Prohibited, 3 Unknown, 2 Perm. Req.** |

### 3.2 Detailed Distribution of Cited Sources (170 Records)

Mapping each of the 170 cited source records back to its source hostname in the canonical register reveals:

```
┌────────────────────────────────────────────────────────────────────────┐
│               COMMERCIAL REPUBLICATION STATUS OF CITED SOURCES         │
├────────────────────────────────────────┬───────────────────────────────┤
│ Dimension 6: Restricted                │ 170 / 170 sources (100.0%)    │
│ Dimension 6: Permission Required       │ 0 / 170 sources   (0.0%)      │
│ Dimension 6: Prohibited                │ 0 / 170 sources   (0.0%)      │
│ Dimension 6: Unknown                   │ 0 / 170 sources   (0.0%)      │
│ Dimension 6: Allowed                   │ 0 / 170 sources   (0.0%)      │
├────────────────────────────────────────┼───────────────────────────────┤
│               FINAL SOURCE DECISION OF CITED SOURCES                   │
├────────────────────────────────────────┼───────────────────────────────┤
│ Decision: approved_manual_only         │ 150 / 170 sources (88.2%)     │
│ Decision: permission_required          │ 20 / 170 sources  (11.8%)     │
│ Decision: prohibited                   │ 0 / 170 sources   (0.0%)      │
│ Decision: unknown                      │ 0 / 170 sources   (0.0%)      │
└────────────────────────────────────────┴───────────────────────────────┘
```

- **Commercial Republication Dimension:** All 49 cited hostnames—and therefore all 170 cited sources—are classified as `Restricted` on Dimension 6. Not a single cited source originates from a hostname granting commercial republication rights.
- **Final Source Decision Breakdown:**
  - 150 sources map to 47 hostnames with final decision `approved_manual_only` (e.g. `www.zoho.com`, `docs.apollo.io`, `posthog.com`).
  - 20 sources map to 2 hostnames with final decision `permission_required`: `github.com` (8 sources) and `www.reddit.com` (12 sources).

### 3.3 The Core Governance Boundaries

The audit re-enforces six fundamental governance rules:
1. **`approved_manual_only` is NOT republication permission:** It authorizes a human researcher to view a public webpage in a standard browser. It grants zero downstream distribution rights.
2. **`Factual Storage: Allowed` is NOT republication permission:** Capturing facts in internal JSON files for research does not grant permission to commercially republish those facts downstream.
3. **`Verified against source` is NOT republication permission:** Verification evaluates factual accuracy against cited source documentation; it does not alter copyright, trademark, or contractual boundaries.
4. **`Internal only` is an absolute publication block:** 100% of fact evidence records (523/523) are marked `publication_status: "Internal only"`. Under default-deny, they must never enter public API or UI responses.
5. **`internal_research_only_no_republication` is a hard exclusion:** Applies strictly to internal research workflows; downstream publication is prohibited.
6. **Product existence confers zero publication rights:** The presence of a vendor or product record in research directories does not imply that its attributes are cleared for publication.

---

## 4. Proposed Catalogue Field-Level Evidence & Publication Matrix

Every field proposed for the user-facing Software Catalogue (`/software`), Product Profile detail pages (`/software/[slug]`), and Comparison Engine (`/compare`) has been audited across all 20 profiled products.

The matrix classifies each field under the five canonical publication eligibility states defined in `docs/RESEARCH_DATA_DICTIONARY.md`:
- `approved_for_publication`: Documented affirmative source-specific clearance for commercial republication. (Currently 0 records).
- `internal_only`: Factual information, relational keys, or evidence restricted strictly to internal research storage.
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
| `product_name` | Public trade name | 20 records | None (Entity attribute) | Restricted | `unknown` | Trademarks and trade names; requires independent factual clearance under nominative fair use principles. Currently unapproved. |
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
| `pricing_status` | `Publicly listed` vs `Custom` | 123 records | 14/123 (Quote plans) | Restricted | `unknown` | Verification state attribute. Currently unapproved. |
| `pricing_source` | Foreign key referencing source | 123 records | 123/123 (100.0%) | Restricted | `internal_only` | Internal source ID link. Must be excluded from public payloads. |
| `verification_date` | Date price was audited | 123 records | 123/123 (100.0%) | Restricted | `unknown` | Audit metadata field; publishable only under independent field-level authorization. |

### 4.4 Integration Fields (`integrations.json`)

| Field Name | Description & Proposed Catalogue Use | Supporting Research Records | Direct Fact Evidence Coverage | Hostname Republication Status | Publication Status Under Documented Evidence | Technical Justification & Governance Action |
|---|---|---|:---:|:---:|:---:|---|
| `integration_id` | Internal primary key (`int_*`) | 78 records | None (Synthetic Key) | N/A | `internal_only` | Internal identifier. Must be excluded from public outputs. |
| `target_product_or_service` | Target software or service name | 78 records | None (Entity attribute) | Restricted | `unknown` | Interoperability partner name. Sourced from vendor docs. Currently unapproved. |
| `integration_type` | `Native` / `Webhook` / `API` | 78 records | 25/78 (32.1%) | Restricted | `unknown` | Technical mechanism fact. Sourced from documentation. Currently unapproved. |
| `directionality` / `data_flow_direction` | `Inbound` / `Outbound` / `Bi-directional` | 78 records | 53/78 (67.9%) | Restricted | `unknown` | Technical data flow fact. Sourced from documentation. Currently unapproved. |
| `trigger_model` | `Event` / `Polling` / `Scheduled` | 59 records (Batches 2, 3, 5) | None (Entity attribute) | Restricted | `unknown` | Execution trigger fact. Absent in Batch 1. Currently unapproved. |
| `plan_dependency` | Required tier for integration | 78 records | None (Entity attribute) | Restricted | `unknown` | Commercial tier requirement. Currently unapproved. |
| `verification_status` | `Verified` / `Vendor-claimed` | 78 records | 78/78 (100.0%) | Restricted | `unknown` | Audit status attribute; requires independent metadata authorization. |
| `API_documentation_url` | Link to official developer docs | 59 records (Batches 2, 3, 5) | None (Entity attribute) | Restricted | `unknown` | Direct reference link. Absent in Batch 1. Currently unapproved. |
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

The technical audit identified significant property name variations and optional field patterns across the historical research batches that the Phase 3B sanitizer must normalize:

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
│   - company_type (deprecated)     - candidate_id (added)               │
│   - vendor_status (deprecated)    - slug (added)                       │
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
4. `candidate_id`: Retain for Batches 3 & 5; set to `null` for Batches 1 & 2.
5. `company_type`, `vendor_status`, `source_reference`: Discarded during public sanitization.

### 5.2 Product Entity Normalization Rules
1. `candidate_id`: Retain for Batches 3 & 5; set to `null` for Batches 1 & 2.
2. `primary_use_cases`: Ensure array of strings (`string[]`).
3. `target_customer_segments`: Ensure array of strings (`string[]`).
4. `slug`: In Batches 1, 2, 3, and 5, product slugs exist as schema attributes. However, having a slug attribute does not confer public publication rights. A product and its slug are published only when explicitly cleared in the clearance manifest.

### 5.3 Pricing Plan Normalization Rules
1. `usage_limits`: Maps from `row.usage_limits ?? row.documented_limits ?? []`.
2. `listed_price`: Preserves `number | null`. Ensure quote-based tiers remain `null`. Plans with `pricing_status: "Requires verification"` must be withheld until verified.
3. `currency`: Preserves listed currency string (`USD`, `INR`, etc.). Never convert.
4. `pricing_source`: Discarded from public output.

### 5.4 Integration Normalization Rules
1. `target_product_or_service`: Maps from `row.target_product_or_service ?? row.target_system`.
2. `target_product_name`: Maps from `row.target_product_name ?? row.target_system`.
3. `trigger_model`: Maps from `row.trigger_model ?? "Unknown"`.
4. `data_flow_direction`: Maps from `row.data_flow_direction ?? row.directionality`.
5. `API_documentation_url`: Maps from `row.API_documentation_url ?? null`.
6. `evidence_reference`: Discarded from public output.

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
- **Finding:** While unit tests verify TypeScript objects, no automated build step currently asserts that `.next/static/` chunks and RSC payloads contain zero internal evidence keys (`evidence_excerpt`, `notes`, `source_section`).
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
│   (Raw Excerpts, Internal Notes, Source Section Anchors)               │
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

### Recommendation 2: Distinguish Valid Empty Catalogue from Malformed-Manifest Failure
The sanitizer must sharply distinguish between two operational outcomes:
1. **Valid Empty Catalogue Output (Expected Default-Deny State):**
   - When the clearance manifest is structurally valid and well-formed, but contains zero cleared products (or all candidate entities have unapproved mandatory fields), the sanitizer executes successfully and outputs valid, empty collections (`[]` or `{ products: [] }`).
   - The build succeeds without error.
   - The frontend catalogue UI components must handle an empty array gracefully, displaying an intentional, accessible empty state (e.g. "No software products currently published in the catalogue").
2. **Malformed-Manifest Build Failure (Fatal Configuration Error):**
   - If the clearance manifest is invalid JSON, fails schema validation, references non-existent entity IDs, contains unparseable metadata, or violates integrity constraints, the sanitizer MUST fail the build loudly (throwing a fatal error and exiting with code 1).
   - CI will block deployment.

### Recommendation 3: Join Resolution Order in Build-Time Sanitizer
The sanitizer (`scripts/build_catalogue_dataset.ts`) must execute in five deterministic stages:
1. **Load & Validate:** Load all batch files; assert 100% foreign key validity and zero broken references.
2. **Schema Normalization:** Apply the property mapping rules from Section 5 to unify historical batch schemas.
3. **Manifest Validation:** Validate the governance clearance manifest schema. Fail the build if malformed.
4. **Allowlist Filtering (Default-Deny):** For each entity, evaluate whether it and its specific fields are explicitly approved in the governance configuration. Any entity or field not listed is dropped.
5. **Leakage Scrubbing:** Explicitly delete all internal keys (`evidence_excerpt`, `notes`, `source_section`, `pricing_source`, `evidence_references`, `candidate_id`).

### Recommendation 4: Multi-Source Permission Conflict Resolution
When an entity or claim is supported by multiple sources with different permissions:
- The sanitizer must apply the **principle of maximum restriction**: if any supporting source is `restricted` or `prohibited`, the field must remain `restricted` / `unknown` unless a separately cleared public source independently supports the claim.

### Recommendation 5: Prevention of Partial-Entity Leaks & Synthetic Slugs
- A product record must not be published if its mandatory public fields (`name`, `slug`, `category`, `description`) are unapproved.
- Generating a synthetic slug does **not** imply publication approval. Both the entity and its public slug must be explicitly cleared in the clearance manifest.
- Child entities (pricing plans, integrations) must be evaluated independently: an approved product with 5 pricing plans where only 3 are cleared will output only the 3 cleared plans. If 0 plans are cleared, the product renders with `pricing_plans: []` and an explicit note that pricing requires verification.

### Recommendation 6: Independent Authorization for Metadata
- Verification dates, reviewer status (`Verified against source`), and confidence ratings (`High`/`Medium`) must not be bundled with factual values.
- The governance configuration must explicitly authorize `publish_verification_date: true`, `publish_reviewer_status: true`, and `publish_confidence_rating: true`. If false, these metadata fields are omitted from public JSON even if the underlying fact is cleared.

### Recommendation 7: Mandatory Release Blocker Test Gates (Phase 3B)
Phase 3B must implement automated test suites enforcing all seven security gates:
1. `test_sanitizer_allowlist.test.ts`: Asserts that only allowlisted keys exist in `src/data/catalogue/*.json`.
2. `test_rejection_states.test.ts`: Asserts that `internal_only`, `restricted`, and `unknown` records fail build-time inclusion.
3. `test_missing_source_refs.test.ts`: Asserts that facts without valid source IDs are rejected.
4. `test_republication_permissions.test.ts`: Asserts that data from prohibited hostnames is excluded.
5. `test_leakage_prevention.test.ts`: Asserts that `evidence_excerpt`, `notes`, and researcher comments do not appear in public data files.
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
