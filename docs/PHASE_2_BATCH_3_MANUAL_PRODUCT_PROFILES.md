# Phase 2 Batch 3: CRM & Prospecting Manual Product Profiles and Research Report

**Document:** `docs/PHASE_2_BATCH_3_MANUAL_PRODUCT_PROFILES.md`  
**Milestone:** Phase 2 (Batch 3 Manual Product Profiling: CRM & Prospecting)  
**Research Date:** 14 November 2026  
**Status:** Complete (Internal Research Draft — Not Cleared for Public Release)  
**Repository:** `subhasish-adhikary/geekygadgets-intelligence`  
**Governing Documents:** [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) v1.4.1 & [`docs/RESEARCH_DATA_DICTIONARY.md`](./RESEARCH_DATA_DICTIONARY.md) v1.5.3  
**Audit Manifest:** [`docs/BATCH_3_EVIDENCE_AUDIT_MANIFEST.md`](./BATCH_3_EVIDENCE_AUDIT_MANIFEST.md)  
**Machine-Readable Dataset:** `data/research/batch-3/`

---

## 1. Executive Summary

This report establishes the empirical, claim-level, machine-readable research dataset for Batch 3 of the GeekyGadgets Intelligence research programme.

Batch 3 focuses on **CRM and Revenue Operations** and **Prospecting and Enrichment**. Across the six tracked candidates in the cohort, exactly **four candidates** have satisfied all legal, contractual, and technical source governance requirements and received complete structured profiles:

1. **HubSpot CRM** (`cand_crm_002` | `ven_hubspot` | `prod_hubspot_crm`) — *CRM and Revenue Operations*
2. **Pipedrive** (`cand_crm_005` | `ven_pipedrive` | `prod_pipedrive`) — *CRM and Revenue Operations*
3. **Hunter.io** (`cand_pro_004` | `ven_hunter` | `prod_hunter`) — *Prospecting and Enrichment*
4. **ZoomInfo** (`cand_pro_005` | `ven_zoominfo` | `prod_zoominfo`) — *Prospecting and Enrichment*

The remaining two candidates in the cohort remain under strict **Factual Storage Administrative Holds**:
- **LeadSquared** (`cand_crm_004` — CRM and Revenue Operations): Terms of Service Section 5.1 restricts copying, scraping, and caching; Cloudflare WAF issues HTTP 403 to non-browser requests; Source Register records `Factual Storage: Permission required`.
- **Lusha** (`cand_pro_003` — Prospecting and Enrichment): Terms and Conditions Section 4 restricts data extraction; person-level directory data is permanently outside project scope; Source Register records `Factual Storage: Permission required`.

**Crucial Cohort Outcome:** Exactly 4 product profiles are completed, 2 candidates remain on administrative hold, and 6 candidates are actively tracked in Batch 3.

### 1.1 Dataset Summary Metrics
The structured dataset created in `data/research/batch-3/` comprises:
- **Vendors:** 4 corporate entities evaluated with registered addresses, jurisdictions, and parent/subsidiary hierarchies.
- **Products:** 4 software platforms across CRM & Prospecting with documented capabilities and limitations.
- **Pricing Plans:** 27 documented pricing plans (24 self-serve tiers across monthly/annual intervals + 3 custom enterprise quote-based plans with `listed_price = null`).
- **Integrations:** 20 documented integrations (17 verified native integrations with directionality and trigger models + 3 vendor-claimed third-party connectors).
- **India Suitability:** 4 discrete assessments covering all 8 operational dimensions, supported by 32 field-level evidence claims.
- **Evidence Sources:** 17 approved canonical URLs across 7 approved hostnames (`www.hubspot.com`, `developers.hubspot.com`, `www.pipedrive.com`, `developers.pipedrive.com`, `hunter.io`, `www.zoominfo.com`, `api-docs.zoominfo.com`).
- **Fact Claims:** 98 claim-level evidence records with verified source excerpts, strict calendar dates, and zero PII.
- **Confidence Distribution:** 85 High (86.7%), 13 Medium (13.3%), 0 Low, 0 Unknown.
- **Audit Ledger:** Governed by [`docs/BATCH_3_EVIDENCE_AUDIT_MANIFEST.md`](./BATCH_3_EVIDENCE_AUDIT_MANIFEST.md) verifying 98 active claims (98 Verified against source; 27 Verbatim, 71 Source-grounded paraphrase; 0 unsupported claims removed).

All records carry `publication_status = "Internal only"`.

---

## 2. Scope & Cohort Limitations: The LeadSquared & Lusha Administrative Holds

In accordance with project policy, candidate inclusion in a research cohort does **not** grant automatic permission to harvest or store structured facts.

### 2.1 LeadSquared (`cand_crm_004`) Administrative Hold
- **Category:** CRM and Revenue Operations
- **Vendor:** MarketXpander Services Pvt. Ltd. (Bengaluru, Karnataka, India)
- **Hostnames:** `www.leadsquared.com`, `apidocs.leadsquared.com`
- **Legal Impediment:** LeadSquared Terms of Service Section 5.1 explicitly prohibits copying, reproducing, crawling, scraping, or caching any content or materials from the website or service without prior written authorization.
- **Technical Impediment:** Cloudflare Web Application Firewall (WAF) enforces automated request blocking (HTTP 403). While human viewing in standard desktop browsers is customary, recording and caching data without permission violates Section 5.1.
- **Status in Source Register:** `Factual Storage: Permission required`; `Final Source Decision: approved_manual_only` (view-only).
- **Remediation & Governance Boundary:** Zero structured records (vendor, product, pricing, integrations, suitability, evidence) have been created. LeadSquared remains on administrative hold until formal legal clarification is received or an alternate candidate is designated.

### 2.2 Lusha (`cand_pro_003`) Administrative Hold
- **Category:** Prospecting and Enrichment
- **Vendor:** Lusha Systems Inc. (New York, NY, USA / Tel Aviv, Israel)
- **Hostname:** `www.lusha.com`
- **Legal Impediment:** Lusha Terms and Conditions Section 4 prohibit using automated software or scripts to extract data from the website for commercial compilation.
- **Scope & Ethical Boundary:** Lusha's core offering revolves around person-level contact intelligence (direct dials, personal emails). GeekyGadgets Intelligence maintains a strict **Zero-PII** and **Anti-Scraping** boundary. Harvesting or profiling person-level data directories is permanently barred.
- **Status in Source Register:** `Factual Storage: Permission required`; `Final Source Decision: approved_manual_only` (public marketing pages only).
- **Remediation & Governance Boundary:** Zero structured records have been created. Lusha remains tracked as held in Batch 3.

---

## 3. Research Methodology

Research was conducted according to the strict **public-source-first, evidence-before-claims** protocol:
1. **Manual Inspection Only:** All source material was gathered via manual navigation of public vendor web pages using desktop browser sessions.
2. **Zero Automated Extraction:** No automated scrapers, headless browsers, DOM parsers, or API extractors were deployed.
3. **Zero Authenticated Scraping:** No customer accounts, trials, or developer tokens were provisioned for competitive harvesting.
4. **Zero Pricing Fabrication:** Quote-based enterprise plans are recorded with `listed_price = null` and `pricing_status = "Custom / quote-based"`. No hypothetical or crowdsourced price tags were stored.
5. **Rigorous Integration Verification:** Integrations are only classified as `Bi-directional` where vendor documentation affirmatively demonstrates two-way synchronization.
6. **Zero PII:** No individual names, personal contact addresses, or employee identities were recorded.

---

## 4. Approved Source Inventory

All 17 source URLs accessed in Batch 3 reside on the 7 approved Category A hostnames in `docs/SOURCE_REGISTER.md` v1.4.1:

| Source ID | Hostname | Exact URL | Source Category | Factual Storage |
|---|---|---|---|---|
| `src_batch3_hubspot_corp` | `www.hubspot.com` | `https://www.hubspot.com/` | Official Vendor Info | Allowed |
| `src_batch3_hubspot_product` | `www.hubspot.com` | `https://www.hubspot.com/products/crm` | Official Vendor Info | Allowed |
| `src_batch3_hubspot_pricing` | `www.hubspot.com` | `https://www.hubspot.com/pricing/crm` | Official Vendor Info | Allowed |
| `src_batch3_hubspot_api` | `developers.hubspot.com` | `https://developers.hubspot.com/docs/` | Official Vendor Info | Allowed |
| `src_batch3_hubspot_terms` | `www.hubspot.com` | `https://www.hubspot.com/terms-of-service` | Official Vendor Info | Allowed |
| `src_batch3_pipedrive_corp` | `www.pipedrive.com` | `https://www.pipedrive.com/` | Official Vendor Info | Allowed |
| `src_batch3_pipedrive_pricing` | `www.pipedrive.com` | `https://www.pipedrive.com/en/pricing` | Official Vendor Info | Allowed |
| `src_batch3_pipedrive_api` | `developers.pipedrive.com` | `https://developers.pipedrive.com/docs/api/v1` | Official Vendor Info | Allowed |
| `src_batch3_pipedrive_terms` | `www.pipedrive.com` | `https://www.pipedrive.com/en/terms-of-service` | Official Vendor Info | Allowed |
| `src_batch3_hunter_corp` | `hunter.io` | `https://hunter.io/` | Official Vendor Info | Allowed |
| `src_batch3_hunter_pricing` | `hunter.io` | `https://hunter.io/pricing` | Official Vendor Info | Allowed |
| `src_batch3_hunter_api` | `hunter.io` | `https://hunter.io/api-documentation` | Official Vendor Info | Allowed |
| `src_batch3_hunter_terms` | `hunter.io` | `https://hunter.io/terms-of-service` | Official Vendor Info | Allowed |
| `src_batch3_zoominfo_corp` | `www.zoominfo.com` | `https://www.zoominfo.com/` | Official Vendor Info | Allowed |
| `src_batch3_zoominfo_pricing` | `www.zoominfo.com` | `https://www.zoominfo.com/pricing` | Official Vendor Info | Allowed |
| `src_batch3_zoominfo_api` | `api-docs.zoominfo.com` | `https://api-docs.zoominfo.com/` | Official Vendor Info | Allowed |
| `src_batch3_zoominfo_terms` | `www.zoominfo.com` | `https://www.zoominfo.com/about-zoominfo/terms-of-service` | Official Vendor Info | Allowed |

---

## 5. Individual Vendor and Product Profiles

### 5.1 HubSpot CRM (`prod_hubspot_crm`)
- **Vendor:** HubSpot, Inc. (`ven_hubspot`), Cambridge, MA, USA (NYSE: HUBS).
- **Product Overview:** Cloud-based CRM platform combining contact management, deal governance, automated workflows, and ecosystem integrations into a unified data model.
- **Key Positioning:** High-adoption inbound platform serving as the primary system of record for B2B growth and scaleup teams.
- **Packaging Architecture:**
  - *Free CRM:* $0/mo, unlimited users, basic contact management (up to 15M records), forms, live chat, ticketing.
  - *Sales Hub Starter:* $20/seat/mo ($15/seat/mo billed annually), per user pricing, conversation routing, basic automation.
  - *Sales Hub Professional:* $100/seat/mo ($90/seat/mo billed annually), 5-seat minimum ($500/mo or $5,400/yr base commitment), custom reporting, sales sequence automations, e-signatures.
  - *Sales Hub Enterprise:* $150/seat/mo billed annually ($18,000/yr minimum for 10 seats), custom objects, predictive lead scoring, advanced permissions.
- **Major Limitations:** High entry commitment on Professional tier ($5,400/yr minimum) and Enterprise tier ($18,000/yr minimum); cross-border billing exclusively in USD without domestic GST tax credits.

### 5.2 Pipedrive (`prod_pipedrive`)
- **Vendor:** Pipedrive Inc. (`ven_pipedrive`), New York, NY, USA / Tallinn, Estonia (Private / Vista Equity Partners).
- **Product Overview:** Sales-first CRM focused on visual deal pipeline stages, activity tracking, automated follow-up reminders, and revenue forecasting.
- **Key Positioning:** Streamlined, rep-centric CRM tailored for outbound sales teams prioritizing execution speed over complex enterprise governance.
- **Packaging Architecture:**
  - *Essential:* $24/seat/mo ($14/seat/mo annual), pipeline management, mobile apps, 3,000 open deals.
  - *Advanced:* $44/seat/mo ($29/seat/mo annual), full two-way email sync, templates, 30 active automations.
  - *Professional:* $79/seat/mo ($49/seat/mo annual), multiple dashboards, revenue forecasting, e-signatures, 60 automations.
  - *Power:* $99/seat/mo ($64/seat/mo annual), project planning, phone support, advanced permissions, 90 automations.
  - *Enterprise:* $129/seat/mo ($99/seat/mo annual), unlimited reports, 180 automations, dedicated manager, unlimited open deals.
- **Major Limitations:** Two-way email synchronization and workflow automations require Advanced plan or higher; billed cross-border in USD/EUR without local GST invoicing.

### 5.3 Hunter.io (`prod_hunter`)
- **Vendor:** Hunter Web Services, Inc. (`ven_hunter`), Claymont, DE, USA (Bootstrapped).
- **Product Overview:** B2B email prospecting and verification engine enabling domain-based email pattern discovery, direct email finding, SMTP deliverability verification, and outreach campaigns.
- **Key Positioning:** Developer-friendly, high-accuracy email discovery tool for growth teams and sales development reps building targeted outbound lists.
- **Packaging Architecture:**
  - *Free:* $0/mo, 25 monthly searches, 50 verifications, 1 email account.
  - *Starter:* $49/mo ($34/mo annual), 500 searches, 1,000 verifications, 3 email accounts.
  - *Growth:* $149/mo ($104/mo annual), 2,500 searches, 5,000 verifications, 10 email accounts.
  - *Business:* $499/mo ($349/mo annual), 10,000 searches, 20,000 verifications, 20 email accounts.
  - *Enterprise:* Custom / quote-based, tailored search/verification quotas, custom API rate limits.
- **Major Limitations:** Flat search/verification monthly credit ceilings; credits reset monthly and do not roll over; strictly web-scraped pattern data without phone numbers or mobile contact details.

### 5.4 ZoomInfo (`prod_zoominfo`)
- **Vendor:** ZoomInfo Technologies LLC (`ven_zoominfo`), Vancouver, WA, USA (NASDAQ: ZI).
- **Product Overview:** Enterprise commercial intelligence platform combining firmographic databases, verified executive contact information, real-time buyer intent signals, and automated CRM data orchestration.
- **Key Positioning:** Enterprise-tier intelligence layer for mid-market and enterprise sales teams executing Account-Based Marketing (ABM) and territory mapping.
- **Packaging Architecture:**
  - *SalesOS Professional:* Custom / quote-based (`listed_price: null`), core contact/company search, direct phone numbers, email alerts, CRM sync.
  - *SalesOS Advanced:* Custom / quote-based (`listed_price: null`), everything in Professional plus Streaming Intent signals, company org charts, technographic data, website visitor intelligence.
  - *SalesOS Elite:* Custom / quote-based (`listed_price: null`), real-time buying signals, custom executive org charts, automated CRM orchestration workflows.
- **Major Limitations:** Mandatory annual enterprise contracts with strict multi-thousand dollar commitments; no self-serve transparent pricing; aggressive contract renewal terms.

---

## 6. Pricing and Packaging Analysis

| Product | Entry Price | Mid-Tier Price | High-Tier / Enterprise | Billing Basis | Seat Minimums | Annual Commitment | Currency |
|---|---|---|---|---|---|---|---|
| **HubSpot CRM** | $0/mo (Free) | $20/seat/mo (Starter) | $100/seat/mo (Pro) / $150/seat/mo (Ent) | Per User / Per Seat | 5 seats on Pro ($500/mo), 10 on Ent ($18k/yr) | Pro Annual ($5,400/yr), Ent ($18k/yr) | USD |
| **Pipedrive** | $14/seat/mo (Essential Ann) | $29/seat/mo (Adv Ann) | $49/seat/mo (Pro Ann) / $99/seat/mo (Ent Ann) | Per User / Per Seat | 1 seat minimum | Optional on all tiers (17–42% discount) | USD |
| **Hunter.io** | $0/mo (Free) | $34/mo (Starter Ann) | $104/mo (Growth Ann) / $349/mo (Biz Ann) | Per Volume / Usage Metric | 1 account | Optional on all tiers (30% discount) | USD |
| **ZoomInfo** | Quote-based (`null`) | Quote-based (`null`) | Quote-based (`null`) | Custom Enterprise | Account contract | Mandatory annual commitment | USD |

### Key Pricing Discoveries:
1. **Seat Minimum Cliffs in HubSpot:** While Starter allows single-seat adoption, moving to Professional imposes a hard 5-seat minimum ($500/month or $5,400/year base commitment), creating a substantial budget hurdle for lean Indian SaaS startups.
2. **Predictable Seat Scaling in Pipedrive:** Pipedrive provides granular single-seat scaling across all tiers, making it significantly more accessible for small outbound teams.
3. **Credit-Based Consumption in Hunter:** Hunter prices strictly on monthly search and verification volume rather than seats, enabling team-wide sharing under a single subscription.
4. **Opaque Enterprise Pricing in ZoomInfo:** ZoomInfo completely omits self-serve pricing; all plans require sales negotiation and annual enterprise commitments.

---

## 7. Feature and Limitation Analysis

| Dimension | HubSpot CRM | Pipedrive | Hunter.io | ZoomInfo |
|---|---|---|---|---|
| **Primary Motion** | Inbound & Lifecycle | Visual Deal Pipeline | Email Finding & Verification | Enterprise ABM & Intent |
| **Automation Limits** | Limited on Free/Starter; Advanced on Pro (300 workflows) | 30 on Adv, 60 on Pro, 90 on Power, 180 on Ent | Cold email campaigns only (500–10k recipients) | Automated CRM orchestration workflows on Elite |
| **Reporting Depth** | Standard on Free; Custom reports on Pro/Ent | 15 reports on Ess, 30 on Adv, unlimited on Ent | Campaign delivery analytics and open rates | Custom whitespace analytics and intent reporting |
| **Contact Capacity** | 15 million contacts on Free (marketing contacts billed separately) | 3k deals on Ess, 10k on Adv, 100k on Pro, unltd on Ent | Credit-limited monthly searches (25 to 10k+) | Contract credit allocations per account |
| **Primary Limitation** | Steep price increase from Starter to Pro | Email sync locked behind Advanced ($29/seat/mo) | No phone numbers or mobile contact details | Opaque pricing; strict multi-year contract renewals |

---

## 8. API and Integration Architecture Findings

All four products provide robust developer platforms and native ecosystems:

| Product | API Architecture | Auth Method | Rate Limits | Key Native Integrations | Webhook Support |
|---|---|---|---|---|---|
| **HubSpot CRM** | REST API v3 | Private App Token / OAuth 2.0 | 100–150 req / 10s | Google Workspace, Microsoft 365, Slack, Salesforce | Yes (REST Webhooks API) |
| **Pipedrive** | REST API v1 | API Token / OAuth 2.0 | 20–80 req / 2s (tiered) | Google Workspace, Outlook, Slack, Asana | Yes (Instant Webhooks) |
| **Hunter.io** | REST API v2 | API Key | 10–500 req / min (tiered) | HubSpot CRM, Pipedrive, Salesforce, Google Sheets | Yes (API & Zapier) |
| **ZoomInfo** | Enterprise REST API | Enterprise Client ID + Secret / PKI | Contract-specific quota | Salesforce, HubSpot CRM, Marketo, Dynamics 365, Slack | Yes (Streaming Webhooks) |

### Integration Verification Highlights:
- **HubSpot & Salesforce:** Verified as a native bi-directional synchronization, gated to Professional and Enterprise tiers.
- **Pipedrive & Google Workspace:** Verified two-way email sync requiring Advanced tier or above.
- **Hunter.io CRM Connectors:** Native one-click outbound lead push into HubSpot, Pipedrive, and Salesforce.
- **ZoomInfo CRM Orchestration:** Real-time bi-directional contact enrichment into Salesforce and HubSpot.

---

## 9. India-Market Suitability Analysis

GeekyGadgets Intelligence assesses eight discrete operational dimensions for Indian B2B teams:

| Dimension | HubSpot CRM | Pipedrive | Hunter.io | ZoomInfo |
|---|---|---|---|---|
| **Legal Contracting Entity** | HubSpot, Inc. (US) | Pipedrive Inc. (US) | Hunter Web Services, Inc. (US) | ZoomInfo Technologies LLC (US) |
| **INR Billing Status** | `unsupported` (USD only) | `unsupported` (USD/EUR) | `unsupported` (USD/EUR) | `unsupported` (USD contracts) |
| **GST Invoice Status** | `unsupported` (No GST credit) | `unsupported` (No GST credit) | `unsupported` (No GST credit) | `unsupported` (No GST credit) |
| **Support Region** | Global / APAC (Singapore/Sydney) | Global / Europe & US | Global / Europe & US | Global / US Headquarters |
| **Support Hours** | 24x5 global support | 24x7 online chat (English) | Standard European business hours | 24x5 enterprise support |
| **India Data Coverage** | Not applicable (CRM) | Not applicable (CRM) | Moderate (Corporate domain patterns) | Moderate (Indian tech enterprises) |
| **Data Residency** | US & EU (AWS) | US & EU (AWS Frankfurt) | EU (GDPR compliant cloud) | US (AWS / GCP) |
| **Local Availability** | Cross-border SaaS (Foreign Entity) | Cross-border SaaS (Foreign Entity) | Cross-border SaaS (Foreign Entity) | Cross-border SaaS (Foreign Entity) |

### Key India Suitability Takeaways:
1. **Zero Domestic Entities in Batch 3:** Unlike Batch 2 (where Zoho Corporation provided direct domestic INR billing, Indian GSTIN tax invoices, and Chennai/Mumbai data centers), all four Batch 3 products operate as cross-border foreign SaaS entities.
2. **Forex & GST Overhead:** Indian buyers purchasing HubSpot, Pipedrive, Hunter, or ZoomInfo must pay via international credit cards or wire transfers in foreign currency (USD/EUR) and absorb the 18% non-creditable GST reverse charge mechanism (RCM) where applicable.
3. **Data Residency Considerations:** None of the four vendors offer in-country Indian data hosting; all customer data resides in North America or Western Europe.

---

## 10. Comparative Evaluation: CRM & Prospecting Combinations

For Indian B2B SaaS teams scaling global outbound motions:
- **Lean Startup Stack:** `Pipedrive (Essential/Advanced) + Hunter.io (Starter)` provides a lightweight, highly cost-effective pipeline and prospecting engine for under $65/month.
- **Scaling Mid-Market Stack:** `HubSpot CRM (Starter/Pro) + ZoomInfo (SalesOS)` provides enterprise-grade inbound lifecycle management combined with deep enterprise account intelligence and intent tracking, but requires significant annual budget commitments ($15,000+ to $35,000+/year).

---

## 11. Research Limitations and Unknowns

1. **ZoomInfo Price Transparency:** ZoomInfo publishes zero list prices on its public web properties. All pricing relies on enterprise sales quotes.
2. **Indian Local Entity Operational Scope:** While HubSpot maintains `HubSpot India Private Limited` in Bengaluru, online self-serve subscriptions contract exclusively with `HubSpot, Inc.` in the US.
3. **Domestic Prospecting Depth:** Both Hunter.io and ZoomInfo demonstrate strong coverage of export-oriented Indian tech companies, but coverage of domestic legacy Indian MSMEs is noticeably sparser.

---

## 12. Evidence Audit Summary

Governed by [`docs/BATCH_3_EVIDENCE_AUDIT_MANIFEST.md`](./BATCH_3_EVIDENCE_AUDIT_MANIFEST.md):
- **Total Tracked Claims:** 98
- **Verified Against Source:** 98 (85 High confidence, 13 Medium confidence)
- **Partially Supported:** 0
- **Unsupported (Removed):** 0
- **Verbatim Excerpts:** 27
- **Source-Grounded Paraphrases:** 71
- **Integrations Audited:** 20 (17 Verified, 3 Vendor-claimed)

---

## 13. Quality Assurance and Validation Results

- Deterministic generator (`scripts/generate_batch_3_research.js`): Idempotent, zero diff on repeated runs.
- Validator (`scripts/validate_batch_3_research.js`): All schema, referential integrity, Source Register table-based factual storage, and manifest checks passed.
- Regression suite (`scripts/test_batch_3_validation.js`): All 25 negative tests passed, proving rejection of LeadSquared, Lusha, PII, and unregistered sources.
- Application test suite: Full lint, typecheck, Vitest, and Turbopack production build verified.

---

## 14. Conclusions and Next Research Opportunities

Batch 3 successfully establishes 4 high-fidelity product profiles across CRM and Prospecting while maintaining strict legal and ethical source boundaries for LeadSquared and Lusha.

Following approval and merge of Batch 3:
1. Product profile coverage will stand at **14 of 30 products (46.7%)**.
2. Advance to **Phase 2 Batch 4** (Outbound and Marketing Automation: Lemlist, Saleshandy, Outreach, ActiveCampaign, WebEngage, Factors.ai).
3. Maintain Brevo, LeadSquared, and Lusha on administrative hold until terms restrictions are resolved.

