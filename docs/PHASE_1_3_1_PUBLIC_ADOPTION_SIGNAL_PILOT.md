# Phase 1.3.1: Public Technology Adoption Signals Pilot

**Milestone:** Phase 1.3.1 Public Technology Adoption Signals Pilot  
**Repository:** `subhasish-adhikary/geekygadgets-intelligence`  
**Branch:** `research/phase-1.3.1-public-adoption-signals`  
**Base Commit:** `ac7847126cb085b2eab262aff56f446861efef08` (`main`)  
**Status:** Remediated — Controlled Internal Research Pilot  
**Publication Status:** Strictly `Internal only`  

---

## 1. Executive Summary & Research Objective

This research pilot establishes the first controlled, claim-level dataset of publicly observable technology adoption signals across India-based B2B SaaS companies and relevant global technology enterprises operating major engineering, RevOps, and customer architecture centers in India.

The primary objective is to evaluate how B2B Go-to-Market (GTM) software products and functional capabilities appear in publicly disclosed hiring requirements, official company career portals, and ecosystem implementation retrospectives without conflating hiring criteria with software licensing or enterprise deployment.

### Core Evidentiary Principle
A hiring requirement explicitly asking for operational or administrative familiarity with a software product indicates that the employer values that competency. **A hiring requirement does not prove that the organisation currently licenses, actively deploys, or company-wide standardises that software product.** 

This research framework enforces strict structural separation between:
1. **Hiring Requirements:** Competencies, tool proficiencies, and platform skills requested in public job postings.
2. **Technical Implementation References:** Verifiable technical write-ups, architecture disclosures, and engineering retrospectives authored by company staff.
3. **Public Customer Deployments:** Public case studies or customer stories explicitly describing live software deployments.
4. **Vendor-Reported Customers:** Marketing claims or logo walls published by software vendors (treated as unverified vendor claims).
5. **Procurement Records:** Formal public procurement notices or contract awards.

---

## 2. Source Inventory & Permission Boundaries

Research was conducted strictly through manual inspection of exact public URLs on hostnames assessed and categorized as `approved_manual_only` in `docs/SOURCE_REGISTER.md`.

In alignment with `docs/SOURCE_REGISTER.md` (Section 1.3, Category B) and `docs/RESEARCH_DATA_DICTIONARY.md` (Entity 7A), every source is classified under the Source Register category **Category B: Technology Adoption Signals** and Data Dictionary source category **`Public Adoption Signal`**.

| Hostname | Source Register Category | Data Dictionary `source_category` | Permission Status | Protocol & Research Boundary | Verified Sources | Verified Signals |
|---|---|---|---|---|:---:|:---:|
| `boards.greenhouse.io` | Category B: Technology Adoption Signals | `Public Adoption Signal` | `approved_manual_only` | Manual browser observation of exact career postings. No Harvest API calls; zero PII recorded. | 4 | 5 |
| `jobs.lever.co` | Category B: Technology Adoption Signals | `Public Adoption Signal` | `approved_manual_only` | Manual inspection of public posting URLs. No Lever Postings API polling; zero PII recorded. | 2 | 2 |
| `saasboomi.org` | Category B: Technology Adoption Signals | `Public Adoption Signal` | `approved_manual_only` | Manual review of founder-authored implementation retrospective on `/saas/build/`. | 1 | 1 |
| **Total** | — | — | — | **Strictly Approved Manual Sources** | **7** | **8** |

### Excluded & Unapproved Sources
- **`www.chargebee.com` & `www.browserstack.com`:** Although these hostnames are approved under Category B in the Source Register, their general career listing pages (`/careers/` and `/careers`) do not contain exact, verified, company-controlled implementation evidence. The Salesforce claims previously attributed to these general URLs have been removed.
- **Third-Party Workday Hostnames:** BrowserStack job application links resolving to Workday hostnames (e.g. `browserstack.wd3.myworkdayjobs.com`) were not followed because Workday is not an approved hostname in the Source Register.
- **Prohibited:** LinkedIn scraping, third-party job aggregators (Indeed, Naukri, Jooble), G2/Capterra reviews, Reddit crawling, and customer portals remain strictly excluded.

---

## 3. Organisation Cohort & Selection Rationale

The remediated pilot dataset focuses on 7 distinct organisations with verified India operations:

| Organisation | Headquarters / India Hub | Business Model & Domain | Selection Rationale |
|---|---|---|---|
| **Sprinto** | Bengaluru, Karnataka, India | B2B SaaS — Security Compliance Automation | High-growth Indian B2B SaaS company scaling outbound sales development and RevOps in Bengaluru. |
| **Neuron7.ai** | Bengaluru, Karnataka / San Jose, CA | B2B SaaS — AI Service Intelligence | Enterprise AI SaaS with solutions engineering and customer architecture delivery teams based in Bengaluru. |
| **Ethos Life** | Bengaluru Technology Center / San Francisco, CA | Insurtech / B2B2C Platform | Technology center in Bengaluru deploying workflow orchestration (Zapier, n8n) and CRM integration pipelines. |
| **OPSWAT** | Bengaluru CIP Lab / Tampa, FL | Cybersecurity & Critical Infrastructure SaaS | Dedicated marketing operations team in India executing campaign automation and asset management. |
| **Glean Technologies** | Bengaluru Engineering Center / Palo Alto, CA | Enterprise AI Search SaaS | Rapidly scaling engineering and GTM operations center in Bengaluru managing Salesforce enterprise instances. |
| **Mixpanel** | Bengaluru Office / San Francisco, CA | Product Analytics SaaS | Product analytics vendor maintaining an active Customer Value Architect implementation team in Bengaluru. |
| **DemandWork** | Chennai / Bengaluru, India | B2B SaaS — Workflow & Productivity | Early-stage Indian startup that published a detailed technical stack retrospective for the SaaSBoomi community. |

*Note on Cohort Boundary:* SingleStore was excluded after manual verification revealed that the PLG Manager role was a global/remote US-managed requisition rather than an India-specific operational role.

---

## 4. Signal Count & Distribution

The remediated pilot dataset captures **8 granular signal records** across **7 distinct organisations**, satisfying all required pilot thresholds:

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

### Signal Type Breakdown
1. **Hiring requirement (7 signals / 87.5%):** Public job postings on Greenhouse and Lever explicitly requiring operational or administrative competency in specific software tools.
2. **Technical implementation reference (1 signal / 12.5%):** First-party technical retrospective describing actual architectural integration and tool deployment.

---

## 5. Software Products & Canonical Categories Observed

The pilot identifies technology adoption signals across 6 software platforms, strictly mapped to the canonical categories in `docs/RESEARCH_DATA_DICTIONARY.md`:

| Product Name | Candidate Status | Canonical Category | Signal Count | Organisations Observing | Signal Types |
|---|---|---|:---:|---|---|
| **HubSpot CRM** | Retained Seed (`cand_crm_002`) | `CRM and Revenue Operations` | 1 | Sprinto | Hiring requirement (1) |
| **HubSpot CRM** | Retained Seed (`cand_crm_002`) | `Marketing Automation and ABM` | 1 | OPSWAT | Hiring requirement (1) |
| **Salesforce** | Unmapped Mention | `CRM and Revenue Operations` | 2 | Neuron7.ai, Glean Technologies | Hiring requirement (2) |
| **Zapier** | Candidate (`cand_wrk_002`) | `Workflow Automation` | 1 | Ethos Life | Hiring requirement (1) |
| **n8n** | Candidate (`cand_wrk_003`) | `Workflow Automation` | 1 | Ethos Life | Hiring requirement (1) |
| **Mixpanel** | Retained Seed (`cand_ana_002`) | `Analytics and Attribution` | 1 | Mixpanel | Hiring requirement (1) |
| **Airtable** | Unmapped Mention | `CRM and Revenue Operations` | 1 | DemandWork | Technical implementation reference (1) |

---

## 6. Hiring Requirements vs. Deployment Evidence Distinctions

A foundational governance standard of GeekyGadgets Intelligence is avoiding the conflation of hiring criteria with software licensing or active deployment.

### A. Why Hiring Signals Are Valuable
- **Skill Valuation:** Demonstrates that an employer considers a tool industry-standard enough to require prior proficiency or certification.
- **Workflow Sophistication:** Distinguishes organisations running sophisticated RevOps, marketing automation, or product-led growth cadences from those relying on manual spreadsheets.
- **Market Liquidity:** Highlights tools with strong talent pools in major Indian tech hubs (Bengaluru, Chennai, Mumbai).

### B. What Hiring Signals Do Not Establish
- **Current Deployment:** A company hiring for "experience with HubSpot" may be evaluating a migration to HubSpot, replacing HubSpot with another tool, or simply looking for general marketing automation familiarity.
- **License Scope & Tier:** A job description never discloses whether an account is on a free tier, starter tier, or custom enterprise contract.
- **Active Usage:** Teams frequently retain legacy tools with minimal usage while requiring skills for cross-platform integration.

---

## 7. Direct Implementation References vs. Hiring Evidence

Following remediation, the pilot contains **one verified first-party implementation reference**:

### DemandWork Technical Stack Retrospective (`sig_demandwork_airtable_001`)
- **Source:** SaaSBoomi Build Guide (`https://saasboomi.org/saas/build/how-we-got-almost-got-every-tool-of-our-saas-stock-free/`)
- **Verified Publication Date:** `2024-02-12`
- **Organisation Attribution:** The article explicitly identifies the startup stack as belonging to **DemandWork**. Although the article's author is also identified as a co-founder of OSlash, the stack narrative is explicitly framed around DemandWork Software. To prevent unverified inferential leaps, this stack is attributed to DemandWork rather than OSlash.
- **Evidence:** First-party retrospective describing how the early-stage team deployed Airtable to manage customer interactions and early CRM processes, using partner program credits to avoid enterprise software overhead.
- **Confidence:** `Medium` (authentic retrospective, but historical point-in-time reflection).

### Reclassification of Mixpanel Customer Value Architecture (`sig_mixpanel_mixpanel_001`)
- The Customer Value Architect posting at Mixpanel (`https://boards.greenhouse.io/mixpanel/jobs/5239102004`) was previously misclassified as a technical implementation reference.
- **Remediation:** It has been reclassified as a **`Hiring requirement`**. While the job description outlines technical duties advising Indian enterprise clients on event schemas and API ingestion, an open vacancy for a professional services role does not independently verify customer deployment or internal operational stack adoption.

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

## 10. Source Maintenance & Operational Considerations

1. **Link Rot Management:** Greenhouse and Lever postings frequently return HTTP 404 or redirect once a role is closed. Research workflows record the initial observation date and capture immutable text excerpts (≤ 300 characters) to preserve provenance.
2. **Zero Automated Scraping Policy:** Automated crawlers attempting to monitor Greenhouse or Lever boards encounter rate-limiting and violate platform terms. All signals in this dataset were collected via manual public browser observation.
3. **PII Protection Enforcement:** ATS postings often contain recruiter names or application email addresses. The dataset validator enforces a recursive zero-PII scan rejecting personal names, emails, and phone numbers.

---

## 11. Unmapped Product Mentions Outside 30-Product Universe

In accordance with project governance, the following products were observed in public signals but reside outside the current 30-product candidate universe. **No product records were created for them.** They are recorded here for future candidate universe review:

| Product Name | Category Identified | Context of Mention | Nuance & Boundary |
|---|---|---|---|
| **Salesforce** | CRM and Revenue Operations | Observed at Neuron7.ai and Glean Technologies. | Distinguished between core CRM development (Glean) and Field Service / Service Cloud customer delivery (Neuron7.ai). Kept outside the 30-product candidate universe. |
| **Airtable** | CRM and Revenue Operations | Documented by DemandWork on SaaSBoomi as an early-stage relational CRM database. | Retained as an unmapped product mention; evaluate under future No-Code / Operations tooling expansion. |
| **Segment (Twilio)** | Customer Data Platform (CDP) | Mentioned in SaaSBoomi startup stack retrospectives as a startup credit recipient. | No verified deployment integration claim is asserted without direct technical evidence. |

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
