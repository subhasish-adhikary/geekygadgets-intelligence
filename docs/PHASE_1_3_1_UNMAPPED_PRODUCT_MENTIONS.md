# Phase 1.3.1: Unmapped Product Mentions Report

**Milestone:** Phase 1.3.1 Public Technology Adoption Signals Pilot  
**Repository:** `subhasish-adhikary/geekygadgets-intelligence`  
**Branch:** `research/phase-1.3.1-public-adoption-signals`  
**Date:** 14 November 2026  
**Status:** Canonical Governance & Research Boundary Documentation  
**Publication Status:** Strictly `Internal only`  

---

## 1. Executive Summary & Purpose

During the Phase 1.3.1 Public Technology Adoption Signals Pilot, several prominent B2B software products and developer platforms appeared in public hiring requirements and ecosystem retrospectives that reside outside the current 30-product candidate universe established in `docs/PHASE_1_2_PRODUCT_UNIVERSE.md`.

In strict adherence to research governance:
1. **No product records were created** for any unmapped product in `products.json` or `pricing_plans.json`.
2. **No unverified integrations or deployment claims were asserted.**
3. High-frequency ecosystem mentions are documented in this register to provide an audit trail for future candidate universe expansions (e.g. Phase 2 review) while preserving the integrity of the active 30-product research cohort.

---

## 2. Product-by-Product Analysis

### 2.1 Salesforce

- **Vendor:** Salesforce, Inc. (San Francisco, CA, USA)
- **Suggested Canonical Category:** `CRM and Revenue Operations` (with capabilities spanning Sales, Service, and Platform)
- **Status in 30-Product Universe:** **Excluded / Outside Candidate Cohort**. Salesforce is recognized as an enterprise market incumbent, but was deliberately excluded from the initial 30-product universe in Phase 1.2.1 to prioritize accessible, self-serve, mid-market GTM solutions.
- **Why No Product Record Was Created:** Creating a formal product record requires completing full source assessment (Phase 1.2.2), plan-level pricing capture (40+ enterprise tiers and add-ons), eight-dimension India suitability analysis, and native integration mapping. Introducing an unassessed enterprise incumbent without structured research violates dataset governance.

#### Observational Context in Pilot:
Salesforce was observed across two distinct organizations in Bengaluru, reflecting fundamentally different operational contexts:

1. **Neuron7.ai (`sig_neuron7_salesforce_001`):**
   - **Source:** Lever posting for Solution Architect in Bengaluru (`https://jobs.lever.co/neuron7/334c2ee0-2d8a-4c35-a65b-31b7f1c74fc4`).
   - **What the Source Explicitly Establishes:** Neuron7 requires a Solution Architect with hands-on architectural and configuration experience in **Salesforce Service Cloud** and **Salesforce Field Service** to design AI-driven service intelligence integrations for enterprise clients.
   - **What the Source Does NOT Establish:** It does **not** prove that Neuron7 utilizes Salesforce Sales Cloud or CRM internally for its own back-office sales operations. The requirement is explicitly tied to client-facing solution delivery and external system integrations.

2. **Glean Technologies (`sig_glean_salesforce_001`):**
   - **Source:** Greenhouse posting for Salesforce Developer in Bangalore (`https://boards.greenhouse.io/glean/jobs/4392812005`).
   - **What the Source Explicitly Establishes:** Glean is recruiting a Salesforce Developer in Bangalore to design, develop, and scale Glean's internal Salesforce instance, writing Apex, Lightning Web Components (LWC), and Salesforce Flows across quote-to-cash and GTM operations.
   - **What the Source Does NOT Establish:** It reflects a hiring requirement for platform engineering; it does **not** constitute an independent audit of Glean's active enterprise contract tier, seat count, or deployed add-on modules.

---

### 2.2 Airtable

- **Vendor:** Formagrid Inc. dba Airtable (San Francisco, CA, USA)
- **Suggested Canonical Category:** `CRM and Revenue Operations` (Operational capability: No-Code Relational Database / Lightweight CRM)
- **Status in 30-Product Universe:** **Excluded / Outside Candidate Cohort**. Airtable was classified in Phase 1.2.1 as a horizontal no-code relational database rather than a specialized, purpose-built GTM software tool.
- **Why No Product Record Was Created:** Full product profiling would require pricing plan documentation, API evaluation, and India contracting analysis that were not scoped for Batch 1.

#### Observational Context in Pilot:
1. **DemandWork (`sig_demandwork_airtable_001`):**
   - **Source:** SaaSBoomi Build Guide (`https://saasboomi.org/saas/build/how-we-got-almost-got-every-tool-of-our-saas-stock-free/`, dated `2024-02-12`).
   - **What the Source Explicitly Establishes:** A published SaaSBoomi account of a DemandWork-labelled early-stage startup stack describing the team's historical use of Airtable under community partner perks to manage initial customer interactions and CRM workflows without enterprise CRM licensing overhead.
   - **What the Source Does NOT Establish:**
     - The publisher's website (`saasboomi.org`) is **not** DemandWork's website; `organisation_website` remains `null`.
     - The source does **not** independently authenticate the retrospective or establish DemandWork's corporate registration, operating location, or current continuity; confidence is maintained as `Medium`.
     - The author's co-founder affiliation with OSlash introduces author-affiliation ambiguity; it does **not** establish that the documented stack belonged to OSlash, nor does it warrant an unqualified claim that it is an independently authenticated first-party corporate retrospective. DemandWork and OSlash are treated as distinct entities.
     - It represents a historical point-in-time reflection from early-stage bootstrapping, not verified active enterprise deployment.

---

### 2.3 Segment (Twilio)

- **Vendor:** Twilio Inc. (San Francisco, CA, USA)
- **Suggested Canonical Category:** Customer Data Platform (CDP) / Event Infrastructure (Cross-cutting: `Analytics and Attribution`)
- **Status in 30-Product Universe:** **Excluded / Outside Candidate Cohort**. CDPs and raw event routing middleware were deferred during Phase 1.2.1 taxonomy scoping to maintain focus on the six primary GTM application categories.
- **Why No Product Record Was Created:** No official source assessment has been conducted for `segment.com` or Twilio documentation, and no verified direct integration claim exists within the pilot cohort.

#### Observational Context in Pilot:
1. **DemandWork / SaaSBoomi Account:**
   - **Source:** SaaSBoomi Build Guide (`https://saasboomi.org/saas/build/how-we-got-almost-got-every-tool-of-our-saas-stock-free/`, dated `2024-02-12`).
   - **What the Source Explicitly Establishes:** Segment is mentioned alongside AWS and Microsoft Azure in a narrative describing startup credit acquisition programs that provided heavy discounts or free allowances to early-stage teams.
   - **What the Source Does NOT Establish:**
     - It does **not** establish a verified production event pipeline deployment or technical integration architecture.
     - It does **not** establish active tracking schemas, API volume, or continued post-credit commercial deployment.
     - Consequently, Segment is **not** recorded as an adoption signal in `public_technology_signals.json`; it is catalogued solely in this unmapped mentions report as a startup ecosystem reference.

---

## 3. Governance Summary & Review Protocol

| Product Mention | Pilot Record Status | Reason for Omission from Core Dataset | Recommended Phase 2 Action |
|---|---|---|---|
| **Salesforce** | Documented as 2 hiring signals (`sig_neuron7_salesforce_001`, `sig_glean_salesforce_001`) | Not in 30-product candidate universe; complex multi-cloud enterprise incumbent. | Review for Phase 2 "Enterprise CRM & Platform Incumbents" cohort. |
| **Airtable** | Documented as 1 implementation reference (`sig_demandwork_airtable_001`) | Horizontal no-code database; DemandWork India location unestablished; author-affiliation ambiguity noted. | Evaluate under future "No-Code Operations & Internal Tools" expansion. |
| **Segment (Twilio)** | Catalogued in this report only (0 signal records) | Startup program mention only; lacks technical deployment or architecture evidence. | Defer until Customer Data Platforms (CDP) category is formally scoped. |

---

## 4. Related Documentation

- [`docs/PHASE_1_3_1_PUBLIC_ADOPTION_SIGNAL_PILOT.md`](./PHASE_1_3_1_PUBLIC_ADOPTION_SIGNAL_PILOT.md): Main Phase 1.3.1 Pilot Research Report.
- [`docs/RESEARCH_DATA_DICTIONARY.md`](./RESEARCH_DATA_DICTIONARY.md): Canonical Schema & Taxonomy Specification.
- [`docs/PHASE_1_2_PRODUCT_UNIVERSE.md`](./PHASE_1_2_PRODUCT_UNIVERSE.md): 30-Product Candidate Cohort.
- [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md): Assessed Hostnames & Permission Matrix.

