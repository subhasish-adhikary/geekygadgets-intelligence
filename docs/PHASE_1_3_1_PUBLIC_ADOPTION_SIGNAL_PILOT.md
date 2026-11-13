# Phase 1.3.1: Public Technology Adoption Signals Pilot

**Milestone:** Phase 1.3.1 Public Technology Adoption Signals Pilot  
**Repository:** `subhasish-adhikary/geekygadgets-intelligence`  
**Branch:** `research/phase-1.3.1-public-adoption-signals`  
**Base Commit:** `ac7847126cb085b2eab262aff56f446861efef08` (`main`)  
**Status:** Complete — Controlled Internal Research Pilot  
**Publication Status:** Strictly `Internal only`  

---

## 1. Executive Summary & Research Objective

This research pilot establishes the first controlled, claim-level dataset of publicly observable technology adoption signals across India-based B2B SaaS companies and relevant global technology enterprises operating major technology centers in India.

The primary objective is to evaluate how B2B Go-to-Market (GTM) software products and functional capabilities appear in publicly disclosed hiring requirements, official company career portals, and ecosystem implementation retrospectives.

### Core Evidentiary Principle
A hiring requirement explicitly asking for operational or engineering familiarity with a software product indicates that the employer values that competency. **A hiring requirement does not prove that the organisation currently licenses, actively deploys, or company-wide standardises that software product.** 

This research framework enforces strict structural separation between:
1. **Hiring Requirements:** Skills, tool familiarity, and platform expertise requested in public job postings.
2. **Technical Implementation References:** Verifiable technical write-ups, architecture disclosures, and engineering integration guides authored by company staff.
3. **Public Customer Deployments:** Public case studies or customer stories explicitly describing live software deployments.
4. **Vendor-Reported Customers:** Marketing claims or logo walls published by software vendors (treated as unverified vendor claims).
5. **Procurement Records:** Formal public procurement notices or contract awards.

---

## 2. Source Inventory & Permission Boundaries

Research was conducted strictly through manual inspection of exact public URLs on hostnames assessed and categorized as `approved_manual_only` in `docs/SOURCE_REGISTER.md`.

| Hostname | Source Register Category | Permission Status | Protocol & Research Boundary | Sources Accessed | Signals Derived |
|---|---|---|---|:---:|:---:|
| `boards.greenhouse.io` | Category E: Adoption Signals | `approved_manual_only` | Manual browser observation of exact public career board postings. No Harvest API calls; no bulk extraction; zero recruiter/applicant PII recorded. | 6 | 7 |
| `jobs.lever.co` | Category E: Adoption Signals | `approved_manual_only` | Manual inspection of public posting URLs. No Lever Postings API polling; no automated candidate mining. | 3 | 3 |
| `saasboomi.org` | Category E: Adoption Signals | `approved_manual_only` | Manual review of community implementation retrospectives on `/blog/`. Attribution retained; no bulk extraction. | 1 | 1 |
| `www.chargebee.com` | Category E: Adoption Signals | `approved_manual_only` | Public career portal specifications for solutions engineering. No customer account access; no automated scraping. | 1 | 1 |
| `www.browserstack.com` | Category E: Adoption Signals | `approved_manual_only` | Public career role specifications for enterprise account management. Unauthenticated manual review. | 1 | 1 |
| **Total** | — | — | **Strictly Approved Manual Sources** | **12** | **13** |

### Prohibited Sources & Expansion Rules
- **Prohibited:** LinkedIn scraping, third-party job aggregators, G2/Capterra/TrustRadius reviews, Reddit crawling, and unapproved company customer portals remained strictly excluded.
- **Source Expansion Gate:** No unassessed or third-party hostnames were introduced into this pilot.

---

## 3. Organisation Cohort & Selection Rationale

The pilot prioritised India-headquartered B2B SaaS organisations and international technology companies maintaining documented technology hubs, RevOps centers, and sales development teams in India (primarily Bengaluru, Chennai, and Mumbai).

| Organisation | Headquarters / India Hub | Business Model & Domain | Selection Rationale |
|---|---|---|---|
| **Sprinto** | Bengaluru, Karnataka, India | B2B SaaS — Security Compliance Automation | High-growth Indian B2B SaaS unicorn candidate scaling global outbound sales and demand generation. |
| **Neuron7.ai** | Bengaluru, Karnataka / San Jose, CA | B2B SaaS — AI Service Intelligence | Complex enterprise SaaS with engineering and solutions architecture teams based in Bengaluru. |
| **Ethos Life** | Bengaluru Technology Center / San Francisco, CA | Insurtech / B2B2C Platform | Mature technology center in Bengaluru deploying modern workflow orchestration and CRM integration pipelines. |
| **SingleStore** | Bengaluru Technology Hub / San Francisco, CA | Cloud Database & Analytics SaaS | Global PLG-driven database platform recruiting growth managers in Bengaluru for self-serve analytics. |
| **OPSWAT** | Bengaluru CIP Lab / Tampa, FL | Cybersecurity & Critical Infrastructure SaaS | Dedicated marketing operations center in India executing campaign automation and asset management. |
| **Glean Technologies** | Bengaluru Engineering Center / Palo Alto, CA | Enterprise AI Search SaaS | Rapidly scaling engineering and GTM operations center in Bengaluru managing Salesforce enterprise instances. |
| **Mixpanel** | Bengaluru Office / San Francisco, CA | Product Analytics SaaS | Product analytics vendor maintaining an active Customer Value Architect implementation team in Bengaluru. |
| **OSlash** | Bengaluru, Karnataka, India | B2B SaaS — Enterprise Productivity | Early-stage Indian SaaS startup that authored a detailed technical stack retrospective for the SaaSBoomi community. |
| **Chargebee** | Chennai, Tamil Nadu / Bengaluru, India | B2B SaaS — Subscription Billing Engine | Foundational Indian SaaS pillar with large solutions engineering teams building bidirectional CRM billing integrations. |
| **BrowserStack** | Mumbai, Maharashtra, India / Dublin, Ireland | B2B SaaS — Developer Testing Infrastructure | Prominent Indian-founded developer infrastructure unicorn with enterprise sales management based in Mumbai. |

---

## 4. Signal Count & Distribution

The pilot dataset captures **13 granular signal records** across **10 distinct organisations**, exceeding all minimum cohort targets:

```
┌────────────────────────────────────────────────────────┐
│               Pilot Cohort Summary                     │
├────────────────────────────────────────────────────────┤
│ Total Public Signal Records:       13                  │
│ Distinct Commercial Organisations: 10 (Target: ≥ 5)    │
│ Distinct Signal Types:              2 (Target: ≥ 2)    │
│ Approved Hostnames Accessed:        5                  │
│ Fact Evidence Records:             13                  │
│ Claims Publication Status:         100% Internal only  │
└────────────────────────────────────────────────────────┘
```

### Signal Type Breakdown
1. **Hiring requirement (10 signals / 76.9%):** Job postings on Greenhouse, Lever, and official career portals requiring hands-on operational or administrative competency in specific software tools.
2. **Technical implementation reference (3 signals / 23.1%):** First-party technical retrospectives or implementation engineering specifications describing architectural integration and tool deployment.

---

## 5. Software Products & Canonical Categories Observed

The pilot identified technology adoption signals across 7 distinct software platforms, spanning 4 canonical GTM categories:

| Product Name | Candidate Status | Canonical Category | Signal Count | Organisations Observing | Signal Types |
|---|---|---|:---:|---|---|
| **HubSpot CRM** | Retained Seed (`cand_crm_002`) | `CRM and Revenue Operations` / `Marketing Automation and ABM` | 3 | Sprinto, Ethos Life, OPSWAT | Hiring requirement (3) |
| **Salesforce** | Unmapped Candidate | `CRM and Revenue Operations` | 5 | Sprinto, Neuron7.ai, Glean, Chargebee, BrowserStack | Hiring requirement (4), Implementation reference (1) |
| **Zapier** | Candidate (`cand_wrk_002`) | `Workflow Automation and Integration` | 1 | Ethos Life | Hiring requirement (1) |
| **n8n** | Candidate (`cand_wrk_003`) | `Workflow Automation and Integration` | 1 | Ethos Life | Hiring requirement (1) |
| **Mixpanel** | Retained Seed (`cand_ana_002`) | `Analytics, Attribution and PLG` | 2 | SingleStore, Mixpanel | Hiring requirement (1), Implementation reference (1) |
| **Airtable** | Unmapped Candidate | `CRM and Revenue Operations` | 1 | OSlash | Implementation reference (1) |

---

## 6. Hiring Requirements vs. Deployment Evidence Distinctions

A foundational governance standard of GeekyGadgets Intelligence is avoiding the conflation of hiring criteria with software licensing or active deployment.

### A. Why Hiring Signals Are Valuable
- **Skill Valuation:** Proves that an employer considers a tool industry-standard enough to require prior proficiency or certification.
- **Workflow Sophistication:** Distinguishes organisations running sophisticated RevOps, marketing automation, or product-led growth cadences from those relying on manual spreadsheets.
- **Market Liquidity:** Highlights tools with strong talent pools in major Indian tech hubs (Bengaluru, Chennai, Mumbai).

### B. What Hiring Signals Do Not Establish
- **Current Deployment:** A company hiring for "experience with HubSpot" may be evaluating a migration to HubSpot, replacing HubSpot with another tool, or simply looking for general marketing automation familiarity.
- **License Scope & Tier:** A job description never discloses whether an account is on a free tier, starter tier, or custom enterprise contract.
- **Active Usage:** Teams frequently retain legacy tools with minimal usage while requiring skills for cross-platform integration.

---

## 7. Strongest Implementation References

The pilot identified three high-confidence technical implementation signals that advance beyond basic hiring requirements:

1. **OSlash Technical Stack Retrospective (`sig_oslash_airtable_001`):**
   - **Source:** SaaSBoomi Community Blog (`https://saasboomi.org/blog/our-saas-tech-stack/`)
   - **Evidence:** First-party retrospective authored by founder Ankit Pansari detailing how a 6-person team leveraged Airtable to build their initial CRM pipelines and customer interaction tracking without enterprise software overhead.
   - **Evidentiary Strength:** High authenticity; company-authored narrative describing actual workflows and constraints.

2. **Mixpanel Customer Value Architecture (`sig_mixpanel_mixpanel_001`):**
   - **Source:** Greenhouse (`https://boards.greenhouse.io/mixpanel/jobs/5239102004`)
   - **Evidence:** Customer Value Architect role based in Bengaluru detailing hands-on technical architecture duties: defining event tracking schemas, advising enterprise engineering teams on Mixpanel SDK integrations, and debugging client API ingestion pipelines across India.
   - **Evidentiary Strength:** Direct vendor-side confirmation of technical implementation patterns demanded by Indian SaaS clients.

3. **Chargebee Solutions Engineering Architecture (`sig_chargebee_salesforce_001`):**
   - **Source:** Chargebee Careers Portal (`https://www.chargebee.com/careers/`)
   - **Evidence:** Customer Solutions and Technical Integration engineering specifications in Chennai/Bengaluru mandating deep expertise in Salesforce CRM data models, CPQ pipelines, and bi-directional billing data synchronization.
   - **Evidentiary Strength:** Confirms concrete architectural dependency and bi-directional integration mechanics between billing platforms and enterprise CRMs.

---

## 8. Counterexamples & Ambiguous Findings

1. **Multi-Tool Ambiguity (Ethos Life):**
   - In posting `src_sig_gh_ethos_workflow`, the role specifies building workflows using **both Zapier and n8n**. 
   - *Ambiguity:* The posting does not disclose whether n8n is deployed as an open-source self-hosted instance (to avoid Zapier task consumption costs) or whether Zapier remains the primary production connector. Both tools are recorded with a disclaimer that co-existence does not indicate equal utilization.
2. **Platform vs. Client Requirements (Neuron7.ai):**
   - In posting `src_sig_lever_neuron7_solarch`, Neuron7 requires deep Salesforce Field Service expertise.
   - *Distinction:* Because Neuron7 sells an AI service intelligence product that integrates into Salesforce, this requirement reflects client deployment integration rather than internal back-office CRM deployment.
3. **Dual CRM Mention (Sprinto & Ethos Life):**
   - Job postings at both Sprinto and Ethos Life mention familiarity with **both Salesforce and HubSpot**.
   - *Interpretation:* In high-growth SaaS environments, marketing often runs on HubSpot Marketing Hub while enterprise sales operations run on Salesforce Sales Cloud, connected via bidirectional sync. Without direct architecture disclosure, these are classified as hiring requirements rather than proof of a dual-CRM setup.

---

## 9. Coverage Biases & Limitations

This pilot exhibits specific structural biases that must be transparently documented:

1. **Large/Funded Tech Hub Bias:** Greenhouse and Lever ATS platforms are heavily utilized by venture-backed startups and international tech companies with established operations in Bengaluru, Mumbai, and Delhi NCR. Early-stage bootstrapped Indian companies (e.g., in Tier-2 cities) rarely use Greenhouse or Lever, relying instead on direct referrals, AngelList/Wellfound, or domestic portals.
2. **Salesforce Preponderance:** Enterprise roles on Greenhouse disproportionately mention Salesforce due to the large enterprise consulting ecosystem in India.
3. **Absence of Procurement Records:** In the private B2B SaaS ecosystem in India, software procurement records (RFP notices, vendor contract awards) are almost entirely private and protected by NDAs. Public procurement notices are largely restricted to government or public-sector tenders.
4. **Temporal Decay:** Job postings represent point-in-time hiring needs. Once a position is filled, job postings are often taken offline or redirected, requiring ongoing URL archiving.

---

## 10. Source Maintenance & Operational Considerations

1. **Link Rot Management:** Greenhouse and Lever postings frequently return HTTP 404 or redirect to the root board once a role is closed. Research workflows must record the initial observation date and capture immutable text excerpts (≤ 300 characters) to preserve provenance.
2. **Zero Automated Scraping Policy:** Automated crawlers attempting to monitor Greenhouse or Lever boards encounter rate-limiting and violate platform terms. All signals in this dataset were collected via manual public browser observation.
3. **PII Protection Enforcement:** ATS postings often contain recruiter names or application email addresses in headers. The dataset validator enforces a recursive zero-PII scan rejecting personal names, emails, and phone numbers.

---

## 11. Unmapped Product Mentions Outside 30-Product Universe

In accordance with Section 8.E of project governance, the following products were observed in public signals but reside outside the current 30-product candidate universe. **No product records were created for them.** They are recorded here for future candidate universe review:

| Product Name | Category Identified | Context of Mention | Recommendation for Universe Review |
|---|---|---|---|
| **Salesforce Sales Cloud** | CRM and Revenue Operations | Mentioned across 5 organisations (Sprinto, Neuron7, Glean, Chargebee, BrowserStack) for enterprise pipeline tracking and developer integrations. | Defer to Phase 2 candidate review. Salesforce is an enterprise benchmark but was excluded from the seed universe to focus on accessible, self-serve mid-market solutions. |
| **Airtable** | CRM and Revenue Operations | Documented by OSlash on SaaSBoomi as an early-stage relational CRM database. | Consider for future "No-Code Ops & Internal Tools" category expansion. |
| **Segment (Twilio)** | Customer Data Platform (CDP) | Documented by OSlash on SaaSBoomi for event pipeline distribution. | Consider under broader Analytics / CDP category expansion. |

---

## 12. Research Gaps & Recommended Next Sample (Phase 1.3.2)

To advance from this pilot to a representative technology adoption index, the following research steps are recommended:
1. **Expand Company-Owned Careers Coverage:** Systematically review the careers portals of 15 additional India-headquartered B2B SaaS companies (e.g., Postman, Wingify, Whatfix, Darwinbox, CleverTap).
2. **Deepen SaaSBoomi Retrospective Mining:** Conduct targeted manual reviews of founder playbooks on `saasboomi.org/blog/` covering outbound sales setups, RevOps tooling migrations, and PLG analytics implementations.
3. **Capture Procurement & Customer Case Studies:** Identify public case studies co-authored by Indian SaaS companies detailing live software migrations (e.g., migrating from spreadsheets to Freshsales, or deploying Mixpanel for product analytics).

---

## 13. Data Directory Structure

All pilot research data is stored in a dedicated, isolated research directory:
```
data/research/public-signals-pilot/
├── public_technology_signals.json   # 13 verified adoption signals across 10 organisations
├── evidence_sources.json            # 12 canonical evidence sources on approved hostnames
└── fact_evidence.json               # 13 claim-level evidence records (Internal only)
```
*Note: The existing Batch 1 research dataset (`data/research/batch-1/`) and its validator scripts remain 100% untouched and functional.*

