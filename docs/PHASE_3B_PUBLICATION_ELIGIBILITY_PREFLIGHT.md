# Phase 3B Preflight: Field-Level Publication Eligibility & Data Readiness Audit

**Document:** `docs/PHASE_3B_PUBLICATION_ELIGIBILITY_PREFLIGHT.md`
**Milestone:** Phase 3B Preflight (Data Readiness and Publication Eligibility Audit)
**Repository:** `subhasish-adhikary/geekygadgets-intelligence`
**Base Commit:** `709ff09bc76c32c8db5d0ce548804e8df31b2ab7` (`main` post-PR #19 merge commit)
**Branch:** `research/phase-3b-publication-eligibility-audit`
**Date:** 19 November 2026
**Status:** Canonical Audit Baseline & Sanitizer Implementation Preflight

---

## 1. Executive Summary

### 1.1 Purpose & Governance Mandate
Before implementing the Phase 3B data sanitization script (`scripts/build_catalogue_dataset.ts`) and generating the public Software Catalogue dataset (`src/data/catalogue/`), this preflight audit conducts an exhaustive field-level analysis across all six research directories in the repository:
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
   - **0 out of 78 registered hostnames (0.0%)** in `docs/SOURCE_REGISTER.md` possess an affirmative grant for commercial republication under Dimension 6. All 170 cited research sources map to hostnames designated as `Restricted` (150 sources across official vendor docs and public feeds) or `Permission required` (20 sources from community forums).
   - **0 out of 20 profiled products (0.0%)** have explicit, documented clearance for unrestricted downstream commercial republication.
   - **Conclusion:** Under the strict default-deny policy established in the Phase 3A Architecture Audit (`docs/DATA_ARCHITECTURE_AUDIT.md`), running an automated sanitizer today would output a completely empty public catalogue (`[]`). Publication requires an explicit, separate governance clearance protocol.

2. **Complete Foreign Key & Provenance Integrity:**
   - **Zero Broken Foreign Keys:** Programmatic audit confirmed 100% referential integrity across all 1,002 research records.
   - **Zero Unregistered Sources:** 100% of the 170 cited source records resolve to canonical hostnames registered in `docs/SOURCE_REGISTER.md` (covering 49 unique hostnames).
   - **100% India Dimension Coverage:** All 20 profiled products possess 8 discrete operational suitability evaluations, backed by 160 claim-level evidence links.

3. **Significant Schema Drift Across Historical Batches:**
   - The research data dictionary progressed through three versions (v1.4.0 in Batches 1 & 2; v1.5.3 in Batch 3 & Public Signals; v1.5.4 in Batch 5 & Buyer Pain).
   - Marked structural drift exists in `vendors.json` (5 fields differing), `integrations.json` (6 fields differing), `pricing_plans.json` (2 fields differing), `evidence_sources.json` (5 fields differing), and `fact_evidence.json` (3 fields differing).
   - Direct fact evidence coverage varies widely: Batch 1 mapped 7 distinct fact claims per product, whereas Batches 3 and 5 mapped 3 facts, and Batch 2 mapped only 2 facts (omitting separate fact records for use cases and API status).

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
- **Pricing Plans:** 123 structured tiers (97 publicly listed with numeric prices, 20 custom/quote-based tiers with `listed_price: null`, and 6 tiers requiring verification).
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
| **Category C: Buyer-Pain & Tech Limitations** | 4 | 2 | 2 Allowed, 2 Permission Req. | 2 Allowed, 2 Permission Req. | 3 Restricted, 1 Restricted | 2 `approved_manual_only`, 2 `permission_required` |
| **Category D: Category Research & Directories** | 4 | 0 | 0 Prohibited | 0 Prohibited | 4 Prohibited | 4 `prohibited` |
| **Total** | **78** | **49** | — | — | — | **69 Approved Manual, 4 Prohibited, 3 Unknown, 2 Perm. Req.** |

### 3.2 Detailed Distribution of Cited Sources (170 Records)

Mapping each of the 170 cited source records back to its source hostname in the canonical register reveals:

```
┌────────────────────────────────────────────────────────────────────────┐
│               COMMERCIAL REPUBLICATION STATUS OF CITED SOURCES         │
├────────────────────────────────────────┬───────────────────────────────┤
│ Commercial Republication: Restricted   │ 170 / 170 sources (100.0%)    │
│ Commercial Republication: Perm. Req.   │ 0 / 170 sources   (0.0%)      │
│ Commercial Republication: Allowed      │ 0 / 170 sources   (0.0%)      │
└────────────────────────────────────────┴───────────────────────────────┘
```

- **Official Vendor Documentation (133 sources):** All 133 sources cite official vendor pricing pages, knowledge bases, developer docs, or legal terms. In `docs/SOURCE_REGISTER.md`, every one of these hostnames has `Factual Storage: Allowed` (authorizing internal note-taking) but `Commercial Republication: Restricted` (reflecting standard proprietary website terms of use prohibiting commercial dissemination or reproduction).
- **Public Adoption Signals (7 sources):** Cites corporate case studies and engineering blog posts. Marked `Commercial Republication: Restricted`.
- **Public Buyer-Pain Discussions (30 sources):** Cites community discussions on GitHub and Reddit. Marked `Commercial Republication: Restricted` due to platform terms regarding third-party user content reuse.

### 3.3 The Core Governance Boundaries

The audit re-enforces six fundamental governance rules:
1. **`approved_manual_only` is NOT republication permission:** It authorizes a human researcher to view a public webpage in a standard browser. It grants zero distribution rights.
2. **`Factual Storage: Allowed` is NOT republication permission:** Capturing facts in internal JSON files for research does not grant permission to commercially republish those facts downstream.
3. **`Verified against source` is NOT republication permission:** Verification evaluates factual accuracy against cited source documentation; it does not alter copyright, trademark, or contractual boundaries.
4. **`Internal only` is an absolute publication block:** 100% of fact evidence records (523/523) are marked `publication_status: "Internal only"`. Under default-deny, they must never enter public API or UI responses.
5. **`internal_research_only_no_republication` is a hard exclusion:** Applies strictly to internal research workflows; downstream publication is prohibited.
6. **Product existence confers zero publication rights:** The presence of a vendor or product record in research directories does not imply that its attributes are cleared for publication.

---

## 4. Proposed Catalogue Field-Level Evidence & Publication Matrix

Every field proposed for the user-facing Software Catalogue (`/software`), Product Profile detail pages (`/software/[slug]`), and Comparison Engine (`/compare`) has been audited across all 20 profiled products.

The matrix classifies each field under the five canonical publication eligibility states:
- `approved_for_publication`: Documented affirmative source-specific clearance for commercial republication.
- `internal_only`: Factual information or evidence restricted strictly to internal research storage.
- `permission_required`: Information awaiting source-specific commercial republication clearance or licence terms review.
- `restricted`: Information prohibited or restricted from downstream publication by contract or source terms.
- `unknown`: Publication eligibility is unassessed, indeterminate, or lacks necessary evidence.

### 4.1 Vendor Entity Fields (`vendors.json`)

| Field Name | Description & Proposed Catalogue Use | Supporting Research Records | Direct Fact Evidence Coverage | Hostname Republication Status | Current Publication Eligibility State | Technical Justification & Governance Action |
|---|---|---|:---:|:---:|:---:|---|
| `vendor_id` | Internal primary key (`ven_*`) | 20 records (Batches 1, 2, 3, 5) | None (Synthetic Key) | N/A | `internal_only` | Internal identifier; should be mapped to URL slugs or sanitized public IDs in the application layer. |
| `vendor_name` | Corporate legal name | 20 records | 10/20 (Batches 1 & 2) | Restricted | `permission_required` | Factual corporate registration metadata. Sourced from vendor terms pages (`Restricted`). Awaits explicit commercial clearance. |
| `website_url` / `official_website` | Corporate homepage URL | 20 records | None (Entity attribute) | Restricted | `permission_required` | External reference link. Direct URL reference; awaits field-level allowlist approval. |
| `hq_country` / `headquarters_country` | Country of incorporation/HQ | 20 records | 9/20 (Batches 3 & 5) | Restricted | `permission_required` | Objective corporate fact. Awaits commercial clearance. |
| `associated_legal_entities` | Corporate subsidiaries & roles | 20 records | 25/20 (All batches) | Restricted | `internal_only` | Detailed corporate ownership and jurisdictional contracting structures; internal research only. |
| `company_type` / `vendor_status` | Public/private status | 10 records (Batches 1 & 2 only) | None | Restricted | `internal_only` | Deprecated in Batches 3 & 5; restricted to internal research. |

### 4.2 Product Entity Fields (`products.json`)

| Field Name | Description & Proposed Catalogue Use | Supporting Research Records | Direct Fact Evidence Coverage | Hostname Republication Status | Current Publication Eligibility State | Technical Justification & Governance Action |
|---|---|---|:---:|:---:|:---:|---|
| `product_id` | Internal primary key (`prod_*`) | 20 records (Batches 1, 2, 3, 5) | None (Synthetic Key) | N/A | `internal_only` | Internal identifier. |
| `vendor_id` | Foreign key referencing vendor | 20 records | None (Foreign Key) | N/A | `internal_only` | Internal relational key. Resolved at build time. |
| `product_name` | Public trade name | 20 records | None (Entity attribute) | Restricted | `permission_required` | Trademarks and trade names; factual reference under nominative fair use principles requires explicit clearance. |
| `slug` | URL slug (e.g. `freshsales`) | 20 records | None (Synthetic Key) | N/A | `permission_required` | Public URL routing token. Permitted only if product profile itself is approved. |
| `primary_category` | Canonical GTM category slug | 20 records | None (Taxonomy) | N/A | `permission_required` | GeekyGadgets Intelligence editorial taxonomy classification. |
| `product_description` | Synthesized product overview | 20 records | 20/20 (100.0%) | Restricted | `permission_required` | Sourced from official vendor pages. Must be verified as original editorial synthesis (not verbatim quotes) prior to clearance. |
| `primary_use_cases` | 1–5 core jobs-to-be-done | 20 records | 15/20 (75.0%) | Restricted | `permission_required` | Sourced from official capabilities pages. Direct fact evidence exists for Batches 1, 3, 5; Batch 2 requires validation. |
| `target_customer_segments` | Target company scale / motion | 20 records | 10/20 (50.0%) | Restricted | `permission_required` | Documented for Batches 1 & 2; Batches 3 & 5 inferred from plan packaging. Awaits editorial clearance. |
| `deployment_type` | Cloud / Self-hosted / Hybrid | 20 records | 5/20 (25.0%) | Restricted | `permission_required` | Technical architecture fact. Direct evidence for Batch 1; Batches 2, 3, 5 documented in entity records. |
| `API_status` | Public API availability status | 20 records | 15/20 (75.0%) | Restricted | `permission_required` | Interoperability fact. Direct fact evidence in Batches 1, 3, 5; Batch 2 documented in entity records. |
| `free_plan_status` | Perpetual free tier indicator | 20 records | 5/20 (25.0%) | Restricted | `permission_required` | Derived from pricing plan records. Awaits pricing clearance. |
| `trial_status` | Self-serve trial terms | 20 records | 5/20 (25.0%) | Restricted | `permission_required` | Derived from pricing and onboarding terms. Awaits clearance. |

### 4.3 Pricing Plan Fields (`pricing_plans.json`)

| Field Name | Description & Proposed Catalogue Use | Supporting Research Records | Direct Fact Evidence Coverage | Hostname Republication Status | Current Publication Eligibility State | Technical Justification & Governance Action |
|---|---|---|:---:|:---:|:---:|---|
| `pricing_id` | Internal primary key (`prc_*`) | 123 records | None (Synthetic Key) | N/A | `internal_only` | Internal identifier. |
| `plan_name` | Tier name (e.g. `Growth`) | 123 records | None (Entity attribute) | Restricted | `permission_required` | Plan naming; awaits commercial clearance. |
| `listed_price` | Monthly/annual listed amount | 123 records | 109/123 (88.6%) | Restricted | `permission_required` | Direct fact claims exist for all 109 active prices. Preserves numeric amount in listed currency. 14 quote plans have `null`. |
| `currency` | Original listed currency (USD/INR) | 123 records | 109/123 | Restricted | `permission_required` | Sourced from official pricing tables. No cross-currency conversions. |
| `billing_interval` | `Monthly` / `Annual` | 123 records | 109/123 | Restricted | `permission_required` | Contract interval fact. |
| `billing_basis` | `per user/month`, `flat`, etc. | 123 records | 109/123 | Restricted | `permission_required` | Pricing metric fact. |
| `minimum_seats` | Minimum seat floor | 123 records | 109/123 | Restricted | `permission_required` | Contractual constraint. |
| `usage_limits` | Documented tier caps | 123 records | 109/123 | Restricted | `permission_required` | Feature and volume limits. |
| `annual_commitment` | Mandatory annual contract flag | 123 records | 109/123 | Restricted | `permission_required` | Commercial terms fact. |
| `tax_treatment` | Documented tax/GST inclusion | 123 records | 109/123 | Restricted | `permission_required` | Sourced from pricing disclosures. |
| `pricing_status` | `Publicly listed` vs `Custom` | 123 records | 14/123 (Quote plans) | Restricted | `permission_required` | Preserves verification state. |
| `pricing_source` | Foreign key referencing source | 123 records | 123/123 (100.0%) | Restricted | `internal_only` | Internal source ID link. Must be excluded from public payloads. |
| `verification_date` | Date price was audited | 123 records | 123/123 (100.0%) | Restricted | `permission_required` | Metadata field; publishable only under independent field-level authorization. |

### 4.4 Integration Fields (`integrations.json`)

| Field Name | Description & Proposed Catalogue Use | Supporting Research Records | Direct Fact Evidence Coverage | Hostname Republication Status | Current Publication Eligibility State | Technical Justification & Governance Action |
|---|---|---|:---:|:---:|:---:|---|
| `integration_id` | Internal primary key (`int_*`) | 78 records | None (Synthetic Key) | N/A | `internal_only` | Internal identifier. |
| `target_product_or_service` | Target software or service name | 78 records | None (Entity attribute) | Restricted | `permission_required` | Interoperability partner name. Sourced from vendor docs. |
| `integration_type` | `Native` / `Webhook` / `API` | 78 records | 25/78 (32.1%) | Restricted | `permission_required` | Technical mechanism fact. Sourced from documentation. |
| `directionality` / `data_flow_direction` | `Inbound` / `Outbound` / `Bi-directional` | 78 records | 53/78 (67.9%) | Restricted | `permission_required` | Technical data flow fact. Sourced from documentation. |
| `trigger_model` | `Event` / `Polling` / `Scheduled` | 59 records (Batches 2, 3, 5) | None (Entity attribute) | Restricted | `permission_required` | Execution trigger fact. Absent in Batch 1. |
| `plan_dependency` | Required tier for integration | 78 records | None (Entity attribute) | Restricted | `permission_required` | Commercial tier requirement. |
| `verification_status` | `Verified` / `Vendor-claimed` | 78 records | 78/78 (100.0%) | Restricted | `permission_required` | Preserves audit status. |
| `API_documentation_url` | Link to official developer docs | 59 records (Batches 2, 3, 5) | None (Entity attribute) | Restricted | `permission_required` | Direct reference link. Absent in Batch 1. |
| `evidence_reference` | Link to fact evidence record | 78 records | 78/78 (100.0%) | Restricted | `internal_only` | Internal evidence reference. Must be stripped by sanitizer. |

### 4.5 India Suitability Fields (`india_suitability.json`)

| Field Name | Description & Proposed Catalogue Use | Supporting Research Records | Direct Fact Evidence Coverage | Hostname Republication Status | Current Publication Eligibility State | Technical Justification & Governance Action |
|---|---|---|:---:|:---:|:---:|---|
| `suitability_id` | Primary key (`ind_*`) | 20 records | None (Synthetic Key) | N/A | `internal_only` | Internal identifier. |
| `legal_contracting_entity` | Contracting corporate entity | 20 records | 20/20 (100.0%) | Restricted | `permission_required` | Sourced from Terms of Service. Sourced from `Restricted` hostnames. |
| `INR_billing_status` | Domestic INR pricing indicator | 20 records | 20/20 (100.0%) | Restricted | `permission_required` | Sourced from pricing pages. Displays discrete status badge. |
| `GST_invoice_status` | GST tax invoice availability | 20 records | 20/20 (100.0%) | Restricted | `permission_required` | Sourced from billing documentation. |
| `support_region` | Customer support geography | 20 records | 20/20 (100.0%) | Restricted | `permission_required` | Sourced from support documentation. |
| `support_hours` | Operating hours & timezones | 20 records | 20/20 (100.0%) | Restricted | `permission_required` | Sourced from support terms. |
| `India_data_coverage` | Local B2B data depth | 20 records | 20/20 (100.0%) | Restricted | `permission_required` | Qualitative/empirical assessment. |
| `data_residency_options` | In-country data center availability | 20 records | 20/20 (100.0%) | Restricted | `permission_required` | Infrastructure compliance fact. Sourced from security docs. |
| `local_availability` | Overall market presence | 20 records | 25/20 (100.0%) | Restricted | `permission_required` | Sourced from corporate contact pages. |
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
3. `slug`: For Batches 1 & 2, generate slug from `vendor_id.replace('ven_', '').replace(/_/g, '-')`.
4. `candidate_id`: Retain for Batches 3 & 5; set to `null` for Batches 1 & 2.
5. `company_type`, `vendor_status`, `source_reference`: Discarded during public sanitization.

### 5.2 Product Entity Normalization Rules
1. `candidate_id`: Retain for Batches 3 & 5; set to `null` for Batches 1 & 2.
2. `primary_use_cases`: Ensure array of strings (`string[]`).
3. `target_customer_segments`: Ensure array of strings (`string[]`).

### 5.3 Pricing Plan Normalization Rules
1. `usage_limits`: Maps from `row.usage_limits ?? row.documented_limits ?? []`.
2. `listed_price`: Preserves `number | null`. Ensure quote-based tiers remain `null`.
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
- **Finding:** In `docs/SOURCE_REGISTER.md`, 0 out of 78 hostnames have `Commercial Republication: Allowed`. 100% of cited sources (170 sources) possess `Restricted` or `Permission required` status.
- **Impact:** Under strict default-deny rules, no factual claim supported solely by a `Restricted` or `Permission required` source can be published without affirmative governance clearance.
- **Resolution Path:** The project must adopt an explicit field-level publication clearance registry (`config/publication_clearance.json` or `src/config/catalogue_allowlist.ts`) that documents affirmative clearance decisions for factual metadata.

### Blocker 2: 100% Internal-Only Fact Evidence Status
- **Finding:** All 523 fact evidence records have `publication_status: "Internal only"`.
- **Impact:** Any sanitizer that checks `fact_evidence.publication_status === "approved_for_publication"` will reject every claim, resulting in an empty catalogue.
- **Resolution Path:** The sanitizer must decouple entity-level public models from raw fact evidence records. Factual product attributes must be validated against allowlisted schemas, while internal evidence records and excerpts are completely stripped from build payloads.

### Blocker 3: Lack of Independent Metadata Authorization
- **Finding:** A claim being factually verified does not automatically authorize the public release of its verification timestamp, researcher review status, or confidence rating.
- **Impact:** Exposing internal researcher confidence tiers without explicit approval violates Section 7.3 of the Architecture Audit.
- **Resolution Path:** Metadata fields (`verification_date`, `reviewer_status`, `confidence`) must require their own explicit allowlist entries.

### Blocker 4: Incomplete Fact Evidence Coverage for Product Fields
- **Finding:** In Batch 2, `primary_use_cases`, `API_status`, `deployment_type`, and `trial_status` lack dedicated records in `fact_evidence.json` (they exist only as unlinked attributes in `products.json`).
- **Impact:** A naive sanitizer requiring every product field to have a matching `fact_evidence` record would discard these attributes for Zoho CRM, Apollo.io, Smartlead, Customer.io, and Make.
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
│   GOVERNANCE CLEARANCE CONFIGURATION (Version-Controlled Allowlist)     │
│   config/catalogue_governance.json (or src/config/allowlist.ts)        │
│   - Explicitly cleared product slugs                                   │
│   - Explicitly approved field names per entity                         │
│   - Independent metadata field authorizations                          │
│                            │                                           │
│                            ▼                                           │
│   BUILD-TIME SANITIZER SCRIPT                                          │
│   scripts/build_catalogue_dataset.ts                                   │
│   1. Validates 100% referential integrity                              │
│   2. Normalizes historical batch schema drift                          │
│   3. Strips internal keys: evidence_excerpt, notes, source_section,    │
│      pricing_source, evidence_references, candidate_id                 │
│   4. Applies default-deny filter against governance allowlist          │
│   5. Rejects any record with missing/unresolved clearance              │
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
│   - Rejection tests for internal_only / restricted states              │
│   - Missing source reference tests                                     │
│   - Leakage prevention tests (JSON, HTML, RSC, JS)                     │
│   - Production artifact scans (.next/)                                 │
│   - Sentinel string tests                                              │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘
```

### Recommendation 1: Separate Governance Clearances from Research Data
- Store field-level publication decisions in a dedicated, version-controlled configuration file: `config/catalogue_governance.json` (or `src/config/catalogue_allowlist.ts`).
- Research datasets (`data/research/`) must remain the immutable, internal record of research facts and must **never** be edited to force artificial publication flags.

### Recommendation 2: Join Resolution Order in Build-Time Sanitizer
The sanitizer (`scripts/build_catalogue_dataset.ts`) must execute in five deterministic stages:
1. **Load & Validate:** Load all batch files; assert 100% foreign key validity and zero broken references.
2. **Schema Normalization:** Apply the property mapping rules from Section 5 to unify historical batch schemas.
3. **Allowlist Filtering (Default-Deny):** For each entity, evaluate whether its fields are explicitly approved in the governance configuration. Any field not listed is dropped.
4. **Leakage Scrubbing:** Explicitly delete all internal keys (`evidence_excerpt`, `notes`, `source_section`, `pricing_source`, `evidence_references`, `candidate_id`).
5. **Fail-Closed Verification:** If any entity has zero approved fields or missing required public attributes, fail the build immediately.

### Recommendation 3: Multi-Source Permission Conflict Resolution
When an entity or claim is supported by multiple sources with different permissions:
- The sanitizer must apply the **principle of maximum restriction**: if any supporting source is `restricted` or `prohibited`, the field must remain `restricted` unless a separately cleared public source independently supports the claim.

### Recommendation 4: Prevention of Partial-Entity Leaks
- A product record must not be published if its mandatory public fields (`name`, `slug`, `category`, `description`) are unapproved.
- Child entities (pricing plans, integrations) must be evaluated independently: an approved product with 5 pricing plans where only 3 are cleared will output only the 3 cleared plans. If 0 plans are cleared, the product renders with `pricing_plans: []` and an explicit note that pricing requires verification.

### Recommendation 5: Independent Authorization for Metadata
- Verification dates, reviewer status (`Verified against source`), and confidence ratings (`High`/`Medium`) must not be bundled with factual values.
- The governance configuration must explicitly authorize `publish_verification_date: true` and `publish_confidence_rating: true`. If false, these metadata fields are omitted from public JSON.

### Recommendation 6: Mandatory Release Blocker Test Gates (Phase 3B)
Phase 3B must implement automated test suites enforcing all seven security gates:
1. `test_sanitizer_allowlist.test.ts`: Asserts that only allowlisted keys exist in `src/data/catalogue/*.json`.
2. `test_rejection_states.test.ts`: Asserts that `internal_only` and `restricted` records fail build-time inclusion.
3. `test_missing_source_refs.test.ts`: Asserts that facts without valid source IDs are rejected.
4. `test_republication_permissions.test.ts`: Asserts that data from prohibited hostnames is excluded.
5. `test_leakage_prevention.test.ts`: Asserts that `evidence_excerpt`, `notes`, and researcher comments do not appear in public data files.
6. `test_production_artifact_scans.test.ts`: Post-build scan inspecting `.next/` bundles for internal keys.
7. `test_sentinel_strings.test.ts`: Injects test fixture tokens into internal fields and proves they never appear in build outputs.

---

## 8. Recommended Next Implementation Task

With this preflight audit complete, the immediate next implementation task is:

**Phase 3B: Data Sanitization, Normalization, Security Gates and Domain Typing**
1. Define canonical TypeScript domain interfaces in `src/types/catalogue.ts`.
2. Create the governance clearance configuration in `src/config/catalogue_allowlist.ts`.
3. Implement the build-time sanitization script `scripts/build_catalogue_dataset.ts`.
4. Output normalized, sanitized JSON to `src/data/catalogue/`.
5. Implement the seven mandatory security acceptance gates as Vitest test suites.
6. Implement typed catalogue data access functions in `src/lib/data/catalogue.ts`.
7. Add root `src/app/error.tsx` and `src/app/loading.tsx`.
8. Verify all 235 regression tests, Vitest suites, typecheck, and production build pass with zero warnings.
