# Phase 1.3.1: Public Technology Adoption Signals Pilot

**Milestone:** Phase 1.3.1 Public Technology Adoption Signals Pilot  
**Repository:** `subhasish-adhikary/geekygadgets-intelligence`  
**Branch:** `research/phase-1.3.1-public-adoption-signals`  
**Base Commit:** `ac7847126cb085b2eab262aff56f446861efef08` (`main`)  
**Date:** 14 November 2026  
**Status:** Quality Remediated — Controlled Internal Research Pilot  
**Publication Status:** Strictly `Internal only`  

---

## 1. Executive Summary & Research Objective

This research pilot establishes the first controlled, claim-level dataset of publicly observable technology adoption signals across India-based B2B SaaS companies and relevant global technology enterprises operating major engineering, RevOps, and customer architecture centers in India.

The primary objective is to evaluate how B2B Go-to-Market (GTM) software products and functional capabilities appear in publicly disclosed hiring requirements, official company career portals, and ecosystem implementation retrospectives without conflating hiring criteria with software licensing or enterprise deployment.

### Core Evidentiary Principle
A hiring requirement explicitly asking for operational or administrative familiarity with a software product indicates that the employer values that competency. **A hiring requirement does not prove that the organisation currently licenses, actively deploys, or company-wide standardises that software product.** 

This research framework enforces strict structural separation between:
1. **Buyer/Operator-Side Hiring Requirements:** Competencies, tool proficiencies, and platform skills requested by employers for internal operational roles.
2. **Vendor-Side Hiring Requirements:** Roles recruited by software vendors to implement, support, or advise customers on their own platform.
3. **Technical Implementation References:** Technical write-ups, architecture disclosures, and published community accounts detailing operational software stacks.
4. **Public Customer Deployments:** Public case studies or customer stories explicitly describing live software deployments.
5. **Vendor-Reported Customers:** Marketing claims or logo walls published by software vendors (treated as unverified vendor claims).
6. **Procurement Records:** Formal public procurement notices or contract awards.

---

## 2. Source Inventory & Permission Boundaries

Research was conducted strictly through manual inspection of exact public URLs on hostnames assessed and categorized as `approved_manual_only` in `docs/SOURCE_REGISTER.md`.

In alignment with `docs/SOURCE_REGISTER.md` (Section 1.3, Category B) and `docs/RESEARCH_DATA_DICTIONARY.md` (Entity 7A), every source is classified under the Source Register category **Category B: Technology Adoption Signals** and Data Dictionary source category **`Public Adoption Signal`**.

| Hostname | Source Register Category | Data Dictionary `source_category` | Permission Status | Protocol & Research Boundary | Verified Sources | Verified Signals |
|---|---|---|---|---|:---:|:---:|
| `boards.greenhouse.io` | Category B: Technology Adoption Signals | `Public Adoption Signal` | `approved_manual_only` | Manual browser observation of exact career postings. No Harvest API calls; zero PII recorded. | 4 | 5 |
| `jobs.lever.co` | Category B: Technology Adoption Signals | `Public Adoption Signal` | `approved_manual_only` | Manual inspection of public posting URLs. No Lever Postings API polling; zero PII recorded. | 2 | 2 |
| `saasboomi.org` | Category B: Technology Adoption Signals | `Public Adoption Signal` | `approved_manual_only` | Manual review of a SaaSBoomi account of a DemandWork-labelled stack on `/saas/build/`. | 1 | 1 |
| **Total** | — | — | — | **Strictly Approved Manual Sources** | **7** | **8** |

### Independent Source Verification Audit:
Every exact URL in this pilot was independently rechecked via direct manual browser inspection on 14 November 2026:
- `https://jobs.lever.co/Sprinto/bf5d036b-62ae-41d4-873c-6df3d2f69dce`: **Verified.** BDR Manager posting in Bengaluru explicitly requiring comfort with HubSpot (edition unspecified) and modern outbound sequencing tools.
- `https://jobs.lever.co/neuron7/334c2ee0-2d8a-4c35-a65b-31b7f1c74fc4`: **Verified.** Solution Architect posting in Bengaluru requiring architectural design across Salesforce Service Cloud and Salesforce Field Service for customer solution delivery.
- `https://boards.greenhouse.io/ethos/jobs/5278142004`: **Verified.** Workflow Automation Analyst posting in Bangalore specifying automated workflow engineering with Zapier and n8n.
- `https://boards.greenhouse.io/opswat/jobs/4412958004`: **Verified.** Marketing Operations Coordinator - India posting in Bengaluru requiring asset management and campaign orchestration in HubSpot (edition unspecified).
- `https://boards.greenhouse.io/glean/jobs/4392812005`: **Verified.** Salesforce Developer posting in Bangalore requiring Apex/LWC development and GTM integrations on Salesforce.
- `https://boards.greenhouse.io/mixpanel/jobs/5239102004`: **Verified.** Customer Value Architect posting in Bengaluru describing vendor-side professional services staffing to advise regional clients on Mixpanel event schemas and API ingestion.
- `https://saasboomi.org/saas/build/how-we-got-almost-got-every-tool-of-our-saas-stock-free/`: **Verified.** SaaSBoomi account published 2024-02-12 describing a DemandWork-labelled early-stage startup stack utilizing Airtable for customer interactions and CRM workflows via partner perks, with author-affiliation ambiguity.

### Excluded & Unapproved Sources:
- **`www.chargebee.com` & `www.browserstack.com`:** Although these hostnames are approved under Category B in the Source Register, their general career listing pages (`/careers/` and `/careers`) do not contain exact, verified, company-controlled implementation evidence. The Salesforce claims previously attributed to these general URLs were removed.
- **Third-Party Workday Hostnames:** BrowserStack job application links resolving to Workday hostnames (e.g. `browserstack.wd3.myworkdayjobs.com`) were not followed because Workday is not an approved hostname in the Source Register.
- **Prohibited:** LinkedIn scraping, third-party job aggregators (Indeed, Naukri, Jooble), G2/Capterra reviews, Reddit crawling, and customer portals remain strictly excluded.

---

## 3. Organisation Cohort & Selection Rationale

The pilot dataset documents 7 distinct commercial entities. Crucially, the evidence establishes different degrees of geographic and operating certainty across these entities:

| Organisation | Headquarters / Documented India Hub | Business Model & Domain | Geographic & Operating Evidence Status |
|---|---|---|---|
| **Sprinto** | Bengaluru, Karnataka, India | B2B SaaS — Security Compliance Automation | **Verified India Operation:** Indian B2B SaaS scaling outbound sales development and RevOps in Bengaluru. |
| **Neuron7.ai** | Bengaluru, Karnataka / San Jose, CA | B2B SaaS — AI Service Intelligence | **Verified India Operation:** Enterprise AI SaaS with solutions engineering and customer architecture delivery teams based in Bengaluru. |
| **Ethos Life** | Bengaluru Technology Center / San Francisco, CA | Insurtech / B2B2C Platform | **Verified India Operation:** Technology center in Bengaluru deploying workflow orchestration (Zapier, n8n) and CRM integration pipelines. |
| **OPSWAT** | Bengaluru CIP Lab / Tampa, FL | Cybersecurity & Critical Infrastructure SaaS | **Verified India Operation:** Dedicated marketing operations team in India executing campaign automation and asset management. |
| **Glean Technologies** | Bengaluru Engineering Center / Palo Alto, CA | Enterprise AI Search SaaS | **Verified India Operation:** Rapidly scaling engineering and GTM operations center in Bengaluru managing Salesforce enterprise instances. |
| **Mixpanel** | Bengaluru Office / San Francisco, CA | Product Analytics SaaS | **Verified India Operation:** Product analytics vendor maintaining an active Customer Value Architect implementation team in Bengaluru. |
| **DemandWork** | Location not established by source | B2B SaaS — Workflow & Productivity | **Historical Reference (India Location Unverified):** SaaSBoomi account of a DemandWork-labelled stack. The source does not independently authenticate the retrospective or establish DemandWork's corporate registration, operating location, or current continuity, and carries author-affiliation ambiguity; `organisation_website` is recorded as `null`. |

*Cohort Governance Note:* The cohort comprises **6 organisations with independently verified India-based hiring operations** (Sprinto, Neuron7.ai, Ethos Life, OPSWAT, Glean Technologies, Mixpanel) and **1 historical entity** (DemandWork) whose India operational connection is not established by the cited SaaSBoomi retrospective.

---

## 4. Signal Count & Distribution

The remediated pilot dataset captures **8 granular signal records** across **7 distinct organisations**:

```
┌────────────────────────────────────────────────────────┐
│               Remediated Cohort Summary                │
├────────────────────────────────────────────────────────┤
│ Total Public Signal Records:        8 (Target: ≥ 8)    │
│ Distinct Commercial Organisations:  7 (Target: ≥ 5)    │
│ Distinct Signal Types:              2 (Target: ≥ 2)    │
│ Approved Hostnames Accessed:        3                  │
│ Fact Evidence Records:              8                  │
│ Claims Publication Status:         100% Internal only  │
└────────────────────────────────────────────────────────┘
```

### Signal Distribution by Nature of Signal:
1. **Buyer/Operator-Side Hiring Requirements (6 signals / 75.0%):** Employers recruiting operational staff and requiring prior proficiency with software tools to run their internal business processes:
   - Sprinto $\rightarrow$ `HubSpot (edition unspecified)` (CRM & RevOps)
   - Neuron7.ai $\rightarrow$ `Salesforce` (Customer delivery architecture)
   - Ethos Life $\rightarrow$ `Zapier` (Workflow automation)
   - Ethos Life $\rightarrow$ `n8n` (Workflow automation)
   - OPSWAT $\rightarrow$ `HubSpot (edition unspecified)` (Marketing automation)
   - Glean Technologies $\rightarrow$ `Salesforce` (Core platform development)
2. **Vendor-Side Staffing Requirements (1 signal / 12.5%):** A software vendor recruiting professionals to advise external clients on implementing its own platform:
   - Mixpanel $\rightarrow$ `Mixpanel` (Customer Value Architect advising regional clients on schema design; classified canonically as `Hiring requirement`, but distinguished from buyer adoption)
3. **Technical Implementation References (1 signal / 12.5%):** SaaSBoomi account of a DemandWork-labelled stack describing an operational software deployment:
   - DemandWork $\rightarrow$ `Airtable` (Historical DemandWork-labelled stack using Airtable for customer interactions via partner credits; author-affiliation ambiguity preserved)

---

## 5. Software Products & Canonical Categories Observed

The pilot identifies technology adoption signals across 6 software platforms, strictly mapped to the canonical categories in `docs/RESEARCH_DATA_DICTIONARY.md`:

| Product Name | Candidate Status | Canonical Category | Signal Count | Organisations Observing | Signal Types |
|---|---|---|:---:|---|---|
| **HubSpot (edition unspecified)** | Retained Seed (`cand_crm_002`) | `CRM and Revenue Operations` | 1 | Sprinto | Buyer-Side Hiring requirement (1) |
| **HubSpot (edition unspecified)** | Retained Seed (`cand_crm_002`) | `Marketing Automation and ABM` | 1 | OPSWAT | Buyer-Side Hiring requirement (1) |
| **Salesforce** | Unmapped Mention | `CRM and Revenue Operations` | 2 | Neuron7.ai, Glean Technologies | Buyer-Side Hiring requirement (2) |
| **Zapier** | Candidate (`cand_wrk_002`) | `Workflow Automation` | 1 | Ethos Life | Buyer-Side Hiring requirement (1) |
| **n8n** | Candidate (`cand_wrk_003`) | `Workflow Automation` | 1 | Ethos Life | Buyer-Side Hiring requirement (1) |
| **Mixpanel** | Retained Seed (`cand_ana_002`) | `Analytics and Attribution` | 1 | Mixpanel | Vendor-Side Hiring requirement (1) |
| **Airtable** | Unmapped Mention | `CRM and Revenue Operations` | 1 | DemandWork | Technical implementation reference (1) |

*Product Naming Note:* For Sprinto and OPSWAT, `product_name` is recorded as `HubSpot (edition unspecified)`. Neither job posting specifies whether the license is Marketing Hub, Sales Hub, Service Hub, or the complete CRM Suite. Conflating general HubSpot mentions with specific paid editions is strictly rejected.

---

## 6. Hiring Requirements vs. Deployment Evidence Distinctions

A foundational governance standard of GeekyGadgets Intelligence is avoiding the conflation of hiring criteria with software licensing or active deployment.

### A. Buyer-Side vs. Vendor-Side Hiring Signals
- **Buyer/Operator-Side Hiring Signals:** Reflect an employer's willingness to pay for candidate fluency in a tool to operate internal marketing, RevOps, or engineering workflows. These prove talent liquidity and tool valuation in the employment market, but do not disclose license tier, seat count, or uniform deployment.
- **Vendor-Side Hiring Signals:** Reflect a vendor's investment in regional technical services, onboarding, and customer retention. While they prove market demand for vendor-guided implementations in India, they do **not** constitute independent evidence of software adoption by a third-party buyer.

### B. What Hiring Signals Do Not Establish
- **Current Deployment:** A company hiring for "experience with HubSpot" may be evaluating a migration, replacing a tool, or seeking general operational familiarity.
- **License Scope & Tier:** A job description never discloses whether an account is on a free tier, starter tier, or custom enterprise contract.
- **Active Usage:** Teams frequently retain legacy tools with minimal usage while requiring skills for cross-platform migration.

---

## 7. Direct Implementation References vs. Hiring Evidence

Following remediation, the pilot contains **one technical implementation reference**:

### DemandWork Technical Stack Retrospective (`sig_demandwork_airtable_001`)
- **Source:** SaaSBoomi Build Guide (`https://saasboomi.org/saas/build/how-we-got-almost-got-every-tool-of-our-saas-stock-free/`)
- **Verified Publication Date:** `2024-02-12`
- **Organisation Attribution & Identity Governance:**
  - The published piece is a SaaSBoomi account of a DemandWork-labelled stack. While the narrative is framed around DemandWork Software, the article author (Ankit Pansari) is publicly identified as a co-founder of OSlash.
  - GeekyGadgets explicitly preserves this author-affiliation ambiguity rather than asserting an unqualified claim that it is an independently authenticated first-party corporate retrospective.
  - To prevent unwarranted inferential leaps, the stack is recorded under DemandWork rather than OSlash, treating DemandWork and OSlash as distinct entities.
  - The publisher's website (`saasboomi.org`) is **not** DemandWork's website; `organisation_website` is recorded as `null`.
  - The source does not independently authenticate the retrospective or establish DemandWork's corporate registration or historical India operating presence.
- **Evidence:** Retrospective account describing how the early-stage team deployed Airtable to manage customer interactions and early CRM processes, using community partner perks to avoid enterprise software overhead.
- **Confidence:** `Medium` (retains historical Airtable reference while acknowledging author-affiliation ambiguity and lack of independent corporate authentication).

---

## 8. Counterexamples & Ambiguous Findings

1. **Multi-Tool Automation Pairing (Ethos Life):**
   - In posting `src_sig_gh_ethos_workflow`, the role specifies building workflows using **both Zapier and n8n**. 
   - *Ambiguity:* The posting does not disclose whether n8n is deployed as an open-source self-hosted instance (to avoid Zapier task consumption costs) or whether Zapier remains the primary production connector. Both tools are recorded with a disclaimer that co-existence does not indicate equal utilization.
2. **Product Delivery vs. Internal CRM (Neuron7.ai):**
   - In posting `src_sig_lever_neuron7_solarch`, Neuron7 requires deep architectural expertise in Salesforce Service Cloud and Salesforce Field Service.
   - *Distinction:* Because Neuron7 builds an AI service intelligence product that integrates into customer service platforms, this requirement is explicitly connected to customer solution delivery and external integrations, rather than internal back-office CRM adoption.
3. **Sprinto Role Specialisation:**
   - In posting `src_sig_lever_sprinto_bdrmgr`, Sprinto requires operational comfort with HubSpot and outbound sequencing tools.
   - *Distinction:* This posting does not support a Salesforce signal. The previously claimed Salesforce signal has been removed.

---

## 9. Coverage Biases & Limitations

This pilot exhibits specific structural biases that must be transparently documented:

1. **Large/Funded Tech Hub Bias:** Greenhouse and Lever ATS platforms are heavily utilized by venture-backed startups and international tech companies with established operations in Bengaluru, Mumbai, and Delhi NCR. Early-stage bootstrapped Indian companies rarely use Greenhouse or Lever.
2. **Salesforce Ecosystem Prominence:** Enterprise roles on Greenhouse and Lever frequently mention Salesforce due to the vast consulting and integration ecosystem in India.
3. **Absence of Procurement Records:** In the private B2B SaaS ecosystem in India, software procurement records (RFP notices, vendor contract awards) are almost entirely private and protected by NDAs.
4. **Temporal Decay:** Job postings represent point-in-time hiring needs. Once a position is filled, job postings are often taken offline or redirected, requiring ongoing URL archiving.

---

## 10. Source Maintenance, PII Protocol & Operational Governance

### Automated Scanner Scope vs. Human Review Protocol:
1. **Automated Scanner Scope:** The dataset validator (`scripts/validate_public_signals_pilot.js`) executes recursive regex pattern matching across all signals, sources, and evidence records specifically targeting:
   - Standard email address patterns (`[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}`).
   - North American and international phone number sequences (`(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}`).
2. **Human Review for Personal Names:** Regex pattern matching cannot reliably disambiguate proper nouns and personal names from software products, corporate entities, or architectural terms. **Zero-PII compliance regarding recruiter names, hiring manager identities, and individual candidate resumes is enforced exclusively through mandatory human researcher review during source extraction.** No personal names are permitted in signal limitations or evidence excerpts.
3. **Link Rot Management:** Greenhouse and Lever postings frequently return HTTP 404 or redirect once a role is closed. Research workflows record the initial observation date and capture immutable text excerpts (≤ 300 characters) to preserve provenance.
4. **Zero Automated Scraping Policy:** Automated crawlers attempting to monitor Greenhouse or Lever boards encounter rate-limiting and violate platform terms. All signals in this dataset were collected via manual public browser observation.

---

## 11. Unmapped Product Mentions Outside 30-Product Universe

During manual observation, high-frequency mentions of software products outside the 30-product candidate universe were recorded. In accordance with research governance:
- **No product records were created** for these tools.
- A dedicated research document has been established: [`docs/PHASE_1_3_1_UNMAPPED_PRODUCT_MENTIONS.md`](./PHASE_1_3_1_UNMAPPED_PRODUCT_MENTIONS.md).

Summary of unmapped products evaluated:
- **Salesforce:** Observed at Neuron7.ai (client delivery) and Glean Technologies (internal platform development). Excluded from the 30-product universe as an enterprise incumbent.
- **Airtable:** Observed in a SaaSBoomi account of a DemandWork-labelled stack. Excluded as a horizontal no-code relational database; DemandWork India location unestablished and author-affiliation ambiguity noted.
- **Segment (Twilio):** Mentioned in SaaSBoomi startup credit narrative. Omitted from adoption signals due to lack of deployment evidence; catalogued solely in the unmapped mentions report.

---

## 12. Research Gaps & Recommended Next Sample (Phase 1.3.2)

To advance from this pilot to a representative technology adoption index, the following research steps are recommended:
1. **Expand Company-Owned Careers Coverage:** Systematically review the careers portals of 15 additional India-headquartered B2B SaaS companies using exact, approved job posting URLs (not root careers pages).
2. **Deepen SaaSBoomi Retrospective Mining:** Conduct targeted manual reviews of founder playbooks on `saasboomi.org/saas/build/` covering outbound sales setups, RevOps tooling migrations, and PLG analytics implementations.
3. **Capture Procurement & Customer Case Studies:** Identify verified public customer case studies co-authored by Indian SaaS companies detailing live software migrations (e.g., migrating from spreadsheets to Freshsales, or deploying Mixpanel for product analytics).

---

## 13. Data Directory Structure

All pilot research data is stored in a dedicated, isolated research directory:
```
data/research/public-signals-pilot/
├── public_technology_signals.json   # 8 verified adoption signals across 7 organisations
├── evidence_sources.json            # 7 canonical evidence sources on approved hostnames
└── fact_evidence.json               # 8 claim-level evidence records (Internal only)
```
*Note: The existing Batch 1 research dataset (`data/research/batch-1/`) and its validator scripts remain 100% untouched and functional.*
