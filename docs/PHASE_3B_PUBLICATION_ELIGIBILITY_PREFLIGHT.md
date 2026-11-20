# Phase 3B Preflight: Field-Level Publication Eligibility & Data Readiness Audit

**Document:** `docs/PHASE_3B_PUBLICATION_ELIGIBILITY_PREFLIGHT.md`
**Milestone:** Phase 3B Preflight (Data Readiness and Publication Eligibility Final Reconciliation)
**Repository:** `subhasish-adhikary/geekygadgets-intelligence`
**Base Commit:** `709ff09bc76c32c8db5d0ce548804e8df31b2ab7` (`main` post-PR #19 merge commit)
**Branch:** `research/phase-3b-publication-eligibility-audit`
**Date:** 20 November 2026
**Status:** Canonical Preflight Audit Baseline (Fully Reconciled)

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

2. **Reconciliation of Research Inventory (992 Core Records vs. 997 / 1,002 Aggregates):**
   - **Core Research Records:** The six research directories contain exactly **992 core records** across 34 tabular JSON files.
   - **Analytical Recurrence Clusters:** In addition to the 992 core records, `data/research/buyer-pain-pilot/recurrence_clusters.json` contains **5 analytical recurrence cluster themes** (grouping 25 buyer-pain signals) and 5 unclustered observation structures.
   - **Inventory Derivation:**
     - Primary Tabular Corpus: Exactly **992 core records** (Batch 1: 253 + Batch 2: 242 + Batch 3: 125 + Batch 5: 259 + Public Signals: 23 + Buyer Pain: 90 = 992).
     - Full Analytical Corpus: **997 records** (992 core records + 5 analytical recurrence cluster entities).
     - The previous 1,002 aggregate figure combined 992 core records + 5 cluster themes + 5 unclustered signal structures (992 + 10 = 1,002). To eliminate mathematical discrepancies where table rows and columns sum to 992, the canonical primary record denominator is established as **992 core records**, with the 5 analytical clusters accounted for separately.

3. **Reconciliation of Source Register Hostnames (76 Profiles vs. 78 Total Hostnames):**
   - **Register Architecture:** `docs/SOURCE_REGISTER.md` defines 76 detailed hostname profile sections (63 Category A, 5 Category B, 4 Category C, 4 Category D) and 2 approved subdomain mappings (`docs.apollo.io` → `www.apollo.io` and `api.smartlead.ai` → `www.smartlead.ai` in Section 1.4). Together, these form the **78 registered hostnames** in Section 6.
   - **Internal Text Discrepancy Disclosed:** The Source Register's Section 1.3 summary cites 65 Category A hostnames, while its Section 2 heading states 64, and its detailed profile subheadings number 63. The two subdomain mappings reconcile this difference (63 detailed profiles + 2 subdomains = 65 Category A hostnames).
   - **Commercial Republication (Dimension 6):**
     - Across the 76 detailed profiles: 57 Restricted, 12 Permission required, 4 Prohibited, 3 Unknown, 0 Allowed.
     - The two mapped subdomains (`docs.apollo.io` and `api.smartlead.ai`) map to parent hostnames (`www.apollo.io` [Profile 2.2] and `www.smartlead.ai` [Profile 2.3]) that are both explicitly `Restricted` on Dimension 6. In Section 6 (Rows 3 and 5), both subdomains are explicitly tabulated as `Restricted`, bringing the Section 6 total to **59 Restricted** across all 78 registered hostnames.
   - **Research Corpus Scope (49 Distinct Cited Hostnames across 170 Cited Sources):**
     - *Dimension 6 (Commercial Republication):* Exactly 49 out of 49 cited hostnames (100.0%)—and all 170 cited source records (100.0%)—are classified as `Restricted`. Zero cited sources or hostnames have `Allowed` or `Permission required` on Dimension 6.
     - *Final Source Decision Breakdown:* 47 cited hostnames (150 sources) have the decision `approved_manual_only`. Exactly 2 cited hostnames (20 sources) have the decision `permission_required` (`github.com` [8 sources] and `www.reddit.com` [12 sources]).
   - *Crucial Distinction:* The 150 / 20 source breakdown reflects the Source Register's **Final Source Decision**, not the Commercial Republication dimension (where 100% of cited sources are `Restricted`).

4. **Separation of Four Permission and Governance Layers:**
   The audit strictly separates four distinct conceptual layers that must all be satisfied before public display:
   - *Layer 1: Source Permission (Hostname Level):* Evaluated in `docs/SOURCE_REGISTER.md`. Terms and conditions of the originating website.
   - *Layer 2: Factual Provenance (Record Level):* Sourced in `evidence_sources.json` and `fact_evidence.json`. Verifiability of the raw recorded fact against cited primary documentation.
   - *Layer 3: Editorial Synthesis (Content Level):* Transformation of raw vendor descriptions into independently authored factual summaries. This is an internal content-production control; it does not confer legal authorization or override source terms.
   - *Layer 4: Explicit Field-Level Publication Authorization (Governance Level):* An affirmative decision in an independent publication clearance manifest approving a specific field of a specific entity for public display.
   *Rule:* Fulfilling Layers 1, 2, or 3 does **not** grant publication clearance. Only Layer 4 establishes publication eligibility.

5. **Accurate Fact Verification and Reviewer Status Distribution:**
   - Direct evidence records must not be conflated with verified facts.
   - Of the 523 fact evidence records, only **176 records (33.7%)** are marked `reviewer_status: "Verified against source"` (68 in Batch 3, 108 in Batch 5).
   - **12 records (2.3%)** are marked `reviewer_status: "Partially supported"` (3 in Batch 3, 9 in Batch 5).
   - **22 records (4.2%)** are explicitly marked `reviewer_status: "Unable to verify"` (all 22 in Batch 5).
   - **275 records (52.6%)** (all 150 records in Batch 1 and all 125 records in Batch 2) lack a `reviewer_status` field entirely (`None` / unassessed by the dual-reviewer verification protocol).
   - **38 records (7.3%)** (8 public signals, 30 buyer pain) represent exploratory pilot observations without dual-reviewer governance metadata.

6. **Complete Referential Integrity Across Verified Relationships:**
   - Programmatic audit confirmed 100% referential integrity across all core entity relationships:
     - `products.vendor_id` → `vendors.vendor_id`: 20/20 valid (100.0%)
     - `pricing_plans.product_id` → `products.product_id`: 123/123 valid (100.0%)
     - `pricing_plans.pricing_source` → `evidence_sources.exact_source_url`: 123/123 resolved (100.0%)
     - `integrations.product_id` → `products.product_id`: 78/78 valid (100.0%)
     - `integrations.evidence_reference` → `fact_evidence.evidence_id`: 78/78 valid (100.0%)
     - `india_suitability.product_id` → `products.product_id`: 20/20 valid (100.0%)
     - `india_suitability.evidence_references` → `fact_evidence.evidence_id`: 160/160 valid (100.0%)
     - `fact_evidence.source_id` → `evidence_sources.source_id`: 523/523 valid (100.0%)
     - `evidence_sources.hostname` → `docs/SOURCE_REGISTER.md`: 170/170 resolved across 49 distinct hostnames (100.0%)

7. **Complete Exclusion of Internal Tracking Metadata (`candidate_id`):**
   - `candidate_id` is internal research tracking metadata introduced in Batch 3.
   - It must never appear in public catalogue types or serialized output, must not be retained as a null placeholder, must be excluded by the public-field allowlist, and must be verified as absent by automated leakage prevention tests.

8. **Deterministic Partial-Entity Handling & Valid Empty Catalogue:**
   - A product is publishable only when the product entity and every mandatory public field (`name`, `slug`, `category`, `description`) are affirmatively cleared. If any mandatory field is missing clearance, the entire product and its dependent public records (pricing, integrations, India suitability) are completely excluded.
   - Child records (pricing plans, integrations) are evaluated independently only after the parent product passes mandatory-field clearance.
   - A valid manifest clearing 0 products outputs a valid empty catalogue (`[]`) with a successful build. In contrast, a malformed manifest (syntax error, schema violation, non-existent entity IDs, or contradictory rules) causes the build to fail with a non-zero exit code.

---

## 2. Research Data Inventory & Reconciliation

### 2.1 Complete File-by-File Enumeration of All 35 Tracked Research Files

An exhaustive programmatic inventory across all tracked JSON files under `data/research/` establishes the exact file paths, entity types, and record counts:

| File Path | Entity Type / Contents | Schema Structure | Record Count |
|---|---|---|:---:|
| `data/research/batch-1/vendors.json` | Vendor corporate identities | Array of objects | 5 |
| `data/research/batch-1/products.json` | Software product profiles | Array of objects | 5 |
| `data/research/batch-1/pricing_plans.json` | Tiered pricing structures | Array of objects | 44 |
| `data/research/batch-1/integrations.json` | Bilateral integration records | Array of objects | 19 |
| `data/research/batch-1/india_suitability.json` | Operational compliance profiles | Array of objects | 5 |
| `data/research/batch-1/evidence_sources.json` | Cited primary documentation URLs | Array of objects | 25 |
| `data/research/batch-1/fact_evidence.json` | Claim-level audit records | Array of objects | 150 |
| **Batch 1 Subtotal** | **Manual Profiles Cohort 1 (PR #9)** | | **253** |
| `data/research/batch-2/vendors.json` | Vendor corporate identities | Array of objects | 5 |
| `data/research/batch-2/products.json` | Software product profiles | Array of objects | 5 |
| `data/research/batch-2/pricing_plans.json` | Tiered pricing structures | Array of objects | 35 |
| `data/research/batch-2/integrations.json` | Bilateral integration records | Array of objects | 23 |
| `data/research/batch-2/india_suitability.json` | Operational compliance profiles | Array of objects | 5 |
| `data/research/batch-2/evidence_sources.json` | Cited primary documentation URLs | Array of objects | 44 |
| `data/research/batch-2/fact_evidence.json` | Claim-level audit records | Array of objects | 125 |
| **Batch 2 Subtotal** | **Manual Profiles Cohort 2 (PR #12)** | | **242** |
| `data/research/batch-3/vendors.json` | Vendor corporate identities | Array of objects | 3 |
| `data/research/batch-3/products.json` | Software product profiles | Array of objects | 3 |
| `data/research/batch-3/pricing_plans.json` | Tiered pricing structures | Array of objects | 17 |
| `data/research/batch-3/integrations.json` | Bilateral integration records | Array of objects | 15 |
| `data/research/batch-3/india_suitability.json` | Operational compliance profiles | Array of objects | 3 |
| `data/research/batch-3/evidence_sources.json` | Cited primary documentation URLs | Array of objects | 13 |
| `data/research/batch-3/fact_evidence.json` | Claim-level audit records | Array of objects | 71 |
| **Batch 3 Subtotal** | **Manual Profiles Cohort 3 (PR #14)** | | **125** |
| `data/research/batch-5/vendors.json` | Vendor corporate identities | Array of objects | 7 |
| `data/research/batch-5/products.json` | Software product profiles | Array of objects | 7 |
| `data/research/batch-5/pricing_plans.json` | Tiered pricing structures | Array of objects | 27 |
| `data/research/batch-5/integrations.json` | Bilateral integration records | Array of objects | 21 |
| `data/research/batch-5/india_suitability.json` | Operational compliance profiles | Array of objects | 7 |
| `data/research/batch-5/evidence_sources.json` | Cited primary documentation URLs | Array of objects | 51 |
| `data/research/batch-5/fact_evidence.json` | Claim-level audit records | Array of objects | 139 |
| **Batch 5 Subtotal** | **Manual Profiles Cohort 5 (PR #17)** | | **259** |
| `data/research/public-signals-pilot/public_technology_signals.json` | Technology adoption signals | Array of objects | 8 |
| `data/research/public-signals-pilot/evidence_sources.json` | Cited primary documentation URLs | Array of objects | 7 |
| `data/research/public-signals-pilot/fact_evidence.json` | Claim-level audit records | Array of objects | 8 |
| **Public Signals Pilot Subtotal** | **Technology Signals Pilot (PR #10)** | | **23** |
| `data/research/buyer-pain-pilot/buyer_pain_signals.json` | Public buyer-pain signals | Array of objects | 30 |
| `data/research/buyer-pain-pilot/evidence_sources.json` | Cited primary discussion threads | Array of objects | 30 |
| `data/research/buyer-pain-pilot/fact_evidence.json` | Claim-level audit records | Array of objects | 30 |
| **Buyer-Pain Pilot Primary Subtotal** | **Buyer-Pain Pilot (PR #11)** | | **90** |
| **TOTAL CORE RESEARCH RECORDS** | **34 Tabular Array Files** | | **992** |
| `data/research/buyer-pain-pilot/recurrence_clusters.json` | Secondary analytical recurrence clusters | Key-value dictionary | 5 clusters + 5 unclustered structures |
| **TOTAL RESEARCH ARTIFACTS** | **35 Total Research JSON Files** | | **997 (992 core + 5 clusters)** |

---

### 2.2 Reconciled Research Dataset Summary

The table below reconciles row totals, column totals, and the canonical grand total across all core entity types:

| Research Directory | Milestone / Cohort | Vendors | Products | Pricing Plans | Integrations | India Suitability | Evidence Sources | Fact Evidence | Adoption Signals | Buyer-Pain Signals | Cohort Total |
|---|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| `data/research/batch-1/` | Batch 1 Manual Profiles (PR #9) | 5 | 5 | 44 | 19 | 5 | 25 | 150 | — | — | **253** |
| `data/research/batch-2/` | Batch 2 Manual Profiles (PR #12) | 5 | 5 | 35 | 23 | 5 | 44 | 125 | — | — | **242** |
| `data/research/batch-3/` | Batch 3 Manual Profiles (PR #14) | 3 | 3 | 17 | 15 | 3 | 13 | 71 | — | — | **125** |
| `data/research/batch-5/` | Batch 5 Manual Profiles (PR #17) | 7 | 7 | 27 | 21 | 7 | 51 | 139 | — | — | **259** |
| `data/research/public-signals-pilot/` | Public Adoption Signals (PR #10) | — | — | — | — | — | 7 | 8 | 8 | — | **23** |
| `data/research/buyer-pain-pilot/` | Buyer-Pain Signals Pilot (PR #11) | — | — | — | — | — | 30 | 30 | — | 30 | **90** |
| **CORE DATASET TOTALS** | **Canonical Record Foundation** | **20** | **20** | **123** | **78** | **20** | **170** | **523** | **8** | **30** | **992** |

*Reconciliation Methodology & Derivation Notes:*
1. **Row Total Verification:** 253 + 242 + 125 + 259 + 23 + 90 = **992 core records**.
2. **Column Total Verification:** 20 (Vendors) + 20 (Products) + 123 (Pricing Plans) + 78 (Integrations) + 20 (India Suitability) + 170 (Evidence Sources) + 523 (Fact Evidence) + 8 (Adoption Signals) + 30 (Buyer-Pain Signals) = **992 core records**.
3. **Recurrence Clusters Accounting:** `data/research/buyer-pain-pilot/recurrence_clusters.json` is a distinct secondary synthesis file containing:
   - `themes`: 5 recurrence cluster entities grouping 25 buyer-pain signals.
   - `unclustered_observations`: 5 unclustered signal structures.
   - `summary`: metadata dictionary.
4. **Resolution of the Historical 1,002 Figure:** The 1,002 figure in prior draft reports arose from adding 992 core records across 34 primary array files + 5 distinct recurrence cluster entities + 5 unclustered observation entries referencing existing buyer-pain signal records = 1,002. The canonical primary record denominator is formally established as **992 core records across 34 primary array files**, and **997 distinct records/entities** when including recurrence clusters.

---

### 2.3 Reconciliation with Phase 3A Architecture Audit
The core entity-type counts match the figures established in `docs/DATA_ARCHITECTURE_AUDIT.md`, while the historical aggregate used a different counting unit:
- **Core Primary Records:** 992 records across 34 primary array files.
- **Distinct Recurrence Clusters:** 5 distinct recurrence cluster entities in `recurrence_clusters.json`.
- **Unclustered Observation References:** 5 unclustered observation entries that reference existing buyer-pain signal records.
- **Total Entities / Records:** 997 distinct records/entities when including recurrence clusters.
- **Phase 3A Aggregate Derivation:** The Phase 3A aggregate of 1,002 counted the five unclustered reference entries separately (992 core records + 5 cluster entities + 5 unclustered reference entries = 1,002).

The core entity-type counts match with zero deviations:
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

An independent, row-by-row enumeration of all registered hostnames in `docs/SOURCE_REGISTER.md` reveals an internal structural distinction:
- **76 Detailed Hostname Profiles:** Sections 2 through 5 contain 76 detailed profile sections (63 Category A, 5 Category B, 4 Category C, 4 Category D).
- **2 Approved Subdomain Mappings:** Section 1.4 defines two approved subdomain mappings (`docs.apollo.io` → `www.apollo.io` and `api.smartlead.ai` → `www.smartlead.ai`).
- **78 Section 6 Registered Records:** Section 6 combines the 76 profile hostnames and the 2 mapped subdomains into 78 sequentially numbered records.
- **Internal Text Discrepancy Disclosed:** The Source Register's Section 1.3 summary cites 65 Category A hostnames, while its Section 2 heading states 64, and its detailed profile subheadings count 63. The two subdomain mappings reconcile this difference (63 detailed profiles + 2 subdomains = 65 Category A hostnames in Section 6).

#### A1. Dimension 6 (Commercial Republication) Breakdown — 76 Detailed Hostname Profiles Only

| Category Name | Restricted | Permission Required | Prohibited | Unknown | Allowed | Category Total |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| **Official Vendor** (Section 2, Profiles 2.1–2.63) | 48 | 12 | 0 | 3 | 0 | **63** |
| **Adoption Signals** (Section 3, Profiles 3.1–3.5) | 5 | 0 | 0 | 0 | 0 | **5** |
| **Buyer-Pain Signals** (Section 4, Profiles 4.1–4.3) | 3 | 0 | 0 | 0 | 0 | **3** |
| **Tech Limitations** (Section 4, Profile 4.4: `github.com`) | 1 | 0 | 0 | 0 | 0 | **1** |
| **Category Directory** (Section 5, Profiles 5.1–5.4) | 0 | 0 | 4 | 0 | 0 | **4** |
| **DETAILED PROFILE TOTALS** | **57** | **12** | **4** | **3** | **0** | **76** |

#### A2. Subdomain Mapping Inheritance & Section 6 Reconciled Totals (78 Hostnames)
The two approved subdomain mappings defined in Section 1.4 map to parent profiles with the following Dimension 6 statuses:
- `docs.apollo.io`: Mapped to `www.apollo.io` (Profile 2.2). Parent Profile 2.2 explicitly records Dimension 6 as **`Restricted`**. Section 6 (Row 3) explicitly tabulates `docs.apollo.io` as **`Restricted`**.
- `api.smartlead.ai`: Mapped to `www.smartlead.ai` (Profile 2.3). Parent Profile 2.3 explicitly records Dimension 6 as **`Restricted`**. Section 6 (Row 5) explicitly tabulates `api.smartlead.ai` as **`Restricted`**.
- **Inheritance Rule:** Section 1.4 establishes deterministic subdomain mappings under parent vendor governance. Because both parent profiles and Section 6 explicitly document Dimension 6 as `Restricted`, both subdomains inherit `Restricted` status.
- Adding the 2 mapped subdomains (2 Restricted) to the 76 detailed profiles (57 Restricted) yields the complete 78-hostname Section 6 distribution:

| Category Name | Restricted | Permission Required | Prohibited | Unknown | Allowed | Category Total |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| **Official Vendor** (Rows 1–9, 23–78) | 50 | 12 | 0 | 3 | 0 | **65** |
| **Adoption Signals** (Rows 10–14) | 5 | 0 | 0 | 0 | 0 | **5** |
| **Buyer-Pain Signals** (Rows 15, 17, 18) | 3 | 0 | 0 | 0 | 0 | **3** |
| **Tech Limitations** (Row 16: `github.com`) | 1 | 0 | 0 | 0 | 0 | **1** |
| **Category Directory** (Rows 19–22) | 0 | 0 | 4 | 0 | 0 | **4** |
| **REGISTER SECTION 6 TOTALS** | **59** | **12** | **4** | **3** | **0** | **78** |

*(Note: Under strict non-inheritance where subdomains are excluded from profile counts, the total is 57 Restricted across 76 profiles with 2 mapped subdomains categorized separately; in Section 6, the combined total is 59 Restricted across 78 registered records. Zero hostnames allow commercial republication).*

#### B. Final Source Decision Reconciliation by Category (78 Hostnames)

| Category Name | `approved_manual_only` | `permission_required` | `prohibited` | `unknown` | Category Total |
|---|:---:|:---:|:---:|:---:|:---:|
| **Official Vendor** (63 profiles + 2 subdomains) | 62 | 0 | 0 | 3 | **65** |
| **Adoption Signals** (5 profiles) | 5 | 0 | 0 | 0 | **5** |
| **Buyer-Pain Signals** (3 profiles) | 2 | 1 | 0 | 0 | **3** |
| **Tech Limitations** (1 profile: `github.com`) | 0 | 1 | 0 | 0 | **1** |
| **Category Directory** (4 profiles) | 0 | 0 | 4 | 0 | **4** |
| **REGISTER SECTION 6 TOTALS** | **69** | **2** | **4** | **3** | **78** |

*Calculation Notes:*
- Detailed Profiles subtotal for `approved_manual_only`: 60 (Official Vendor) + 5 (Adoption) + 2 (Buyer Pain) = 67 hostnames.
- Mapped Subdomains: Section 1.4 explicitly designates both `docs.apollo.io` and `api.smartlead.ai` as `approved_manual_only` (2 hostnames).
- Combined `approved_manual_only`: 67 + 2 = **69 hostnames**.
- The two hostnames with Final Decision `permission_required` are `www.reddit.com` (Row 18) and `github.com` (Row 16).
- The three hostnames with Final Decision `unknown` are Rows 76–78 in the register.
- The four hostnames with Final Decision `prohibited` are Rows 19–22 (`trustradius.com`, `g2.com`, `capterra.com`, `linkedin.com`).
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

---

### 3.3 Appendix: Comprehensive Enumeration of All 49 Distinct Cited Hostnames

Every cited source record across `evidence_sources.json` in all six research cohorts was extracted using standard URL parsing (`new URL(exact_source_url).hostname`). The table below enumerates all 49 distinct cited hostnames, their cited source record counts (summing exactly to 170), their Source Register classification, their Dimension 6 status, and their hostname registration type:

| # | Exact Hostname | Cited Records | Category | Final Source Decision | Dimension 6 (Commercial) | Hostname Type | Parent Hostname |
|---|---|:---:|---|---|---|---|---|
| 1 | `amplitude.com` | 3 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 2 | `api-docs.zoominfo.com` | 1 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 3 | `api.smartlead.ai` | 2 | Official Vendor | `approved_manual_only` | Restricted | Mapped Subdomain | `www.smartlead.ai` |
| 4 | `apps.make.com` | 5 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 5 | `boards.greenhouse.io` | 4 | Adoption Signals | `approved_manual_only` | Restricted | Detailed Profile | — |
| 6 | `community.hubspot.com` | 5 | Buyer-Pain Signals | `approved_manual_only` | Restricted | Detailed Profile | — |
| 7 | `customer.io` | 9 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 8 | `developer.freshsales.io` | 1 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 9 | `developer.instantly.ai` | 1 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 10 | `developers.clay.com` | 1 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 11 | `developers.hubspot.com` | 1 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 12 | `developers.pipedrive.com` | 1 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 13 | `docs.apollo.io` | 1 | Official Vendor | `approved_manual_only` | Restricted | Mapped Subdomain | `www.apollo.io` |
| 14 | `docs.mixpanel.com` | 1 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 15 | `docs.n8n.io` | 4 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 16 | `docs.pabbly.com` | 1 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 17 | `docs.workato.com` | 4 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 18 | `docs.zapier.com` | 1 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 19 | `github.com` | 8 | Tech Limitations | `permission_required` | Restricted | Detailed Profile | — |
| 20 | `help.june.so` | 6 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 21 | `help.zoho.com` | 2 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 22 | `helpcenter.smartlead.ai` | 1 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 23 | `instantly.ai` | 3 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 24 | `jobs.lever.co` | 2 | Adoption Signals | `approved_manual_only` | Restricted | Detailed Profile | — |
| 25 | `knowledge.apollo.io` | 3 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 26 | `legal.hubspot.com` | 2 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 27 | `mixpanel.com` | 3 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 28 | `n8n.io` | 3 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 29 | `news.ycombinator.com` | 5 | Buyer-Pain Signals | `approved_manual_only` | Restricted | Detailed Profile | — |
| 30 | `platform.zapier.com` | 1 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 31 | `plausible.io` | 6 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 32 | `posthog.com` | 9 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 33 | `saasboomi.org` | 1 | Adoption Signals | `approved_manual_only` | Restricted | Detailed Profile | — |
| 34 | `university.clay.com` | 1 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 35 | `www.amplitude.com` | 4 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 36 | `www.apollo.io` | 3 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 37 | `www.clay.com` | 5 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 38 | `www.freshworks.com` | 4 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 39 | `www.hubspot.com` | 2 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 40 | `www.june.so` | 1 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 41 | `www.make.com` | 4 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 42 | `www.pabbly.com` | 4 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 43 | `www.pipedrive.com` | 3 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 44 | `www.reddit.com` | 12 | Buyer-Pain Signals | `permission_required` | Restricted | Detailed Profile | — |
| 45 | `www.smartlead.ai` | 4 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 46 | `www.workato.com` | 3 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 47 | `www.zoho.com` | 10 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 48 | `www.zoominfo.com` | 3 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| 49 | `zapier.com` | 6 | Official Vendor | `approved_manual_only` | Restricted | Detailed Profile | — |
| **TOTALS** | **49 Distinct Hostnames** | **170** | — | **47 `manual`, 2 `perm_req`** | **49 Restricted (100%)** | **47 Profiles, 2 Subdomains** | — |

*Appendix Table Verification:*
- Exactly 49 distinct hostnames cited across all 170 source records.
- 100% of cited hostnames match URL-parsed hostnames from `exact_source_url` with zero discrepancies.
- Source records sum exactly to 170 (133 official vendor + 7 adoption signals + 22 buyer-pain signals + 8 tech limitations).
- Subdomains `docs.apollo.io` (1 record) and `api.smartlead.ai` (2 records) are explicitly identified as mapped subdomains under parent profiles `www.apollo.io` and `www.smartlead.ai`.

---

### 3.4 The Core Governance Boundaries & Editorial Synthesis Policy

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
| `pricing_source` | External source documentation URL | 123 records | 123/123 (100.0%) | Restricted | `internal_only` | Direct evidence URL resolving to registered sources. Excluded from public payloads. |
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
| `verification_status` | `verification_status` | `verification_status` | **Verified** | Present across all batches (78/78 records contain the field), but its value is not `Verified` on all 78: 71 `Verified` and 7 `Vendor-claimed` (Batch 1: 19 Verified; Batch 2: 18 Verified, 5 Vendor-claimed; Batch 3: 13 Verified, 2 Vendor-claimed; Batch 5: 21 Verified). Requires independent metadata authorization before public exposure. |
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
│   1. Validates 100% referential integrity across 992 core records      │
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
1. **Load & Validate:** Load all batch files; assert 100% foreign key validity and zero broken references across all 992 core records.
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

With this fully reconciled preflight audit complete, the immediate next implementation task is:

**Phase 3B: Data Sanitization, Normalization, Security Gates and Domain Typing**
1. Define canonical TypeScript domain interfaces in `src/types/catalogue.ts`.
2. Create the governance clearance configuration in `src/config/catalogue_allowlist.ts`.
3. Implement the build-time sanitization script `scripts/build_catalogue_dataset.ts`.
4. Output normalized, sanitized JSON to `src/data/catalogue/`.
5. Implement the seven mandatory security acceptance gates as Vitest test suites.
6. Implement typed catalogue data access functions in `src/lib/data/catalogue.ts`.
7. Add root `src/app/error.tsx` and `src/app/loading.tsx`.
8. Verify all 235 regression tests, Vitest suites, typecheck, and production build pass with zero warnings.
