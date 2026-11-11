# Public Source Register & Data Permission Assessment

**Document:** `docs/SOURCE_REGISTER.md`  
**Phase:** Phase 1.1: Public-Source-First Research Foundation  
**Version:** 1.2.0 (Final Remediation)  
**Date Evaluated:** 11 November 2026  
**Status:** Draft for Review (PR Final Remediation)  
**Scope:** Legal, contractual, and technical evaluation of candidate public data source hostnames across official software vendors, technology adoption signals, buyer-pain discussions, and category research platforms.

---

## 1. Executive Summary & Source Governance Policy

GeekyGadgets Intelligence follows an **evidence-before-claims, public-source-first** methodology. This register establishes the operational permissions, technical collection methods, and legal/contractual constraints for candidate data sources.

### 1.1 Core Principles
1. **Public accessibility $\neq$ automated collection permission:** A permissive `robots.txt` does not grant a contractual licence to scrape, bulk-store, or commercially republish protected text or proprietary databases.
2. **Website Terms vs Product Terms:** Website terms of use and software subscription agreements are distinct. Product terms do not grant automated crawling rights on public marketing or documentation pages.
3. **API Access $\neq$ Scraping Permission:** An approved official API does not imply permission for general website scraping. Conversely, classifying a source as `approved_manual_only` does not imply that every form of automated API access is prohibited; a vendor may provide an authenticated API under dedicated developer terms while prohibiting automated scraping of its website.
4. **Strict exclusions enforced:** Automated scraping of LinkedIn, G2, Capterra, and search engine result pages (SERPs) is strictly prohibited. Bypassing CAPTCHAs, bot challenges, paywalls, or authentication barriers is barred.
5. **Claim-level evidence:** Facts must be attributed to primary sources with recorded verification dates and confidence tiers.
6. **Zero-PII Compliance:** No collection of personal email addresses, phone numbers, individual employee profiles, or applicant resumes.
7. **Documented Operational Assessment Disclaimer:** This Source Register represents a documented operational assessment of publicly available terms of service, robots.txt directives, technical controls, and industry practices to guide research and engineering operations. It does not constitute formal legal advice or third-party contractual indemnification.

### 1.2 Six-Dimension Permission Model
To prevent collapsing disparate permissions into a single approval, every source is evaluated across six distinct operational dimensions:
- **Manual Research:** Human inspection and factual note-taking via standard web browser.
- **Public API Access:** Programmatic query access via documented, official vendor API endpoints.
- **Automated Monitoring:** Lightweight HTTP HEAD/GET polling of specific URLs for change detection (e.g. hash diffing).
- **Automated Extraction:** Automated DOM parsing and bulk data scraping of web pages.
- **Factual Storage:** Storing factual data points (prices, features, dates) in the research repository.
- **Commercial Republication:** Publishing synthesized comparisons and research reports derived from factual findings.

Allowed dimension states: `Allowed`, `Restricted`, `Permission required`, `Prohibited`, `Unknown`, `Not applicable`.

### 1.3 Source Decision Taxonomy & Reconciled Inventory
Every evaluated source hostname receives one of five explicit determinations:
- `approved_automated`: Hostname explicitly permits rate-limited automated polling of public documentation under published terms and affirmative licences.
- `approved_manual_only`: Hostname is approved for human researcher inspection; automated scraping is contractually restricted, technically blocked, or operationally unsuited.
- `permission_required`: Source requires a commercial developer agreement, written consent, or authenticated API licence prior to automated querying.
- `prohibited`: Source explicitly prohibits data extraction in its Terms of Service, utilizes anti-bot challenges, or presents unacceptable legal/privacy risk.
- `unknown`: Terms or robots directives are ambiguous or unverified; default posture is to treat as restricted.

#### Reconciled Hostname Inventory (20 Unique Source Hostnames)
The assessed inventory comprises **20 unique source hostnames**:

| Category | Total Hostnames | `approved_automated` | `approved_manual_only` | `permission_required` | `prohibited` | `unknown` |
|---|---|---|---|---|---|---|
| **Category A: Official Vendor Info** | 7 | 0 | 7 | 0 | 0 | 0 |
| **Category B: Technology Adoption Signals** | 5 | 0 | 5 | 0 | 0 | 0 |
| **Category C: Buyer-Pain & Tech Limitations** | 4 | 0 | 2 | 2 (`github.com`, `reddit.com`) | 0 | 0 |
| **Category D: Category Research & Directories** | 4 | 0 | 0 | 0 | 4 (`g2`, `capterra`, `trustradius`, `linkedin`) | 0 |
| **Total** | **20** | **0** | **14** | **2** | **4** | **0** |

### 1.4 Approved Subdomain Mappings
To maintain deterministic hostname resolution without losing granular domain provenance or silently merging distinct hostnames into root domains, official documentation and API subdomains are explicitly registered in the mapping below:

| Subdomain Hostname | Parent Registered Hostname | Entity / Purpose | Operational Permission Status |
|---|---|---|---|
| `docs.apollo.io` | `www.apollo.io` | Official Apollo Developer Documentation Portal | `approved_manual_only` |
| `api.smartlead.ai` | `www.smartlead.ai` | Official Smartlead REST API Reference Portal | `approved_manual_only` |

**Deterministic Hostname Validation Rule:**
1. Parse every `exact_source_url` using a standard URL parser (e.g. `new URL(url).hostname`).
2. Extract the exact hostname.
3. Compare the extracted hostname against the 20 primary registered source hostnames or the explicitly approved subdomain mappings above.
4. Check the hostname's permission status.
5. Reject unregistered hostnames. Do not rely on substring matching or silent root-domain merging.

> [!IMPORTANT]
> **Operational Policy for Initial 30 Products:**  
> All profiling for the initial 30 software products will be conducted **100% manually** by human researchers. Zero automated web scraping or crawler infrastructure will be built or run during Phase 1.1.

---

## 2. Category A: Official Software & Vendor Information (7 Hostnames)

Official vendor hostnames provide primary, documented facts regarding positioning, feature capabilities, pricing tiers, API specifications, and regional billing.

### 2.1 `www.zoho.com`
- **Hostname:** `www.zoho.com`
- **Source Owner:** Zoho Corporation Private Limited (Chennai, India / Pleasanton, CA, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product Home: `https://www.zoho.com/crm/`
  - Pricing: `https://www.zoho.com/crm/zohocrm-pricing.html`
  - Support Plans: `https://www.zoho.com/crm/support-plans.html`
  - Developer & API Docs: `https://www.zoho.com/crm/developer/docs/api/v6/`
  - Security & Data Centers: `https://www.zoho.com/security.html`
  - Terms of Service: `https://www.zoho.com/terms.html`
  - Robots.txt: `https://www.zoho.com/robots.txt`
- **Terms of Service Analysis:** Section 4 of Zoho Terms of Service restricts automated access, querying, or crawling of Zoho services without authorization. Product terms and website terms protect proprietary assets.
- **Robots.txt Analysis:** Disallows account consoles, user trackers (`/unsubscribe*`), and internal paths. Allows marketing paths.
- **Access Controls:** Public pricing, support, and developer docs open. CRM app requires login.
- **Official API / Feed:** Official REST API v6 documentation (`docs/api/v6/`).
  - *Authentication:* Registered Developer OAuth 2.0 (Client ID + Secret).
  - *Permitted Purpose:* CRM data integration, customer workflow sync, and custom application development; data warehousing, competitive intelligence, or bulk scraping of vendor directories is prohibited.
  - *Rate Limits:* Rolling 24-hour credit limits based on edition (e.g. 5,000–50,000 credits/day).
  - *Contractual Conditions:* Zoho API Terms of Use.
- **Permission Matrix:**
  - *Manual Research:* `Allowed`
  - *Public API Access:* `Permission required` (Requires registered developer OAuth 2.0 token; does not permit website scraping)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited` by terms
  - *Factual Storage:* `Allowed` (Factual pricing, support tiers, and API schemas)
  - *Commercial Republication:* `Restricted` (Original editorial synthesis; no trademark/logo infringement)
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual research for pricing, support plans, and API limits. No automated scraping.

### 2.2 `www.apollo.io`
- **Hostname:** `www.apollo.io`
- **Source Owner:** ZenProspect, Inc. dba Apollo.io (San Francisco, CA, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product Home: `https://www.apollo.io/`
  - Pricing: `https://www.apollo.io/pricing`
  - Developer Docs: `https://docs.apollo.io/`
  - Terms of Service: `https://www.apollo.io/terms`
  - Robots.txt: `https://www.apollo.io/robots.txt`
- **Terms of Service Analysis:** Apollo terms explicitly forbid scraping, harvesting, or indexing any portion of its B2B contact database or service. Website terms restrict automated data extraction.
- **Robots.txt Analysis:** Disallows tracking parameters (`/*utm_`, `/*ref=`). Public marketing open.
- **Access Controls:** Public pricing and API documentation open. B2B lead search requires paid authentication.
- **Official API / Feed:** Official REST API available via API keys (`docs.apollo.io`) under commercial terms.
  - *Authentication:* API Key linked to an active paid subscription plan.
  - *Permitted Purpose:* In-app lead enrichment and contact verification for subscribers; harvesting, reselling, or public scraping of the B2B contact database is strictly prohibited.
  - *Rate Limits:* Monthly credit quotas tied to subscription tier.
  - *Contractual Conditions:* Apollo API Terms of Service.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Public plans, credit structure, and documentation)
  - *Public API Access:* `Permission required` (Requires paid API subscription; database harvesting barred)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Factual plan tiers, credit rules, limitations)
  - *Commercial Republication:* `Restricted` (Synthesized comparative analysis)
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual verification only. Automated extraction strictly prohibited to prevent harvesting of contact database.

### 2.3 `www.smartlead.ai`
- **Hostname:** `www.smartlead.ai` (canonical; `smartlead.ai` redirects here)
- **Source Owner:** 521 Products Pty Ltd trading as Smartlead / Smartlead.ai (Australia)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product Home: `https://www.smartlead.ai/`
  - Pricing: `https://www.smartlead.ai/pricing`
  - FAQ: `https://www.smartlead.ai/faq`
  - Developer & API Docs: `https://api.smartlead.ai/reference/`
  - Terms of Service: `https://www.smartlead.ai/new-terms-and-conditions`
  - Robots.txt: `https://www.smartlead.ai/robots.txt`
- **Terms of Service Analysis:** 521 Products Pty Ltd Terms & Conditions state that users must not "use bots or other automated tools to operate the Service other than automation integrations permitted by us." Website terms restrict unauthorized automated extraction.
- **Robots.txt Analysis:** Allows general crawling (`Allow: /`, `Allow: /?via=`) with `Content-Signal: ai-train=yes, search=yes`. Disallows search query variations (`Disallow: /*?*`).
- **Access Controls:** Public pricing, FAQ, and ReadMe API documentation open. App requires login.
- **Official API / Feed:** Public ReadMe-hosted REST API documentation (`api.smartlead.ai/reference/`).
  - *Authentication:* User API key generated from an active account.
  - *Permitted Purpose:* Managing cold outbound email campaigns, leads, mailboxes, and webhooks.
  - *Rate Limits:* ~10 requests per second.
  - *Contractual Conditions:* 521 Products Pty Ltd Terms & Conditions.
- **Permission Matrix:**
  - *Manual Research:* `Allowed`
  - *Public API Access:* `Permission required` (Requires active user account and API key; website scraping barred)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited` under website terms
  - *Factual Storage:* `Allowed` (Factual plan tiers, send quotas, lead limits)
  - *Commercial Republication:* `Restricted` (Original analysis)
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual review of pricing sliders, plan tiers, and ReadMe API reference.

### 2.4 `customer.io`
- **Hostname:** `customer.io`
- **Source Owner:** Peaberry Software, Inc. dba Customer.io (Portland, OR, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product Home: `https://customer.io/`
  - Pricing: `https://customer.io/pricing/`
  - Developer Docs: `https://customer.io/docs/api/`
  - Terms of Service: `https://customer.io/legal/terms-of-service/`
  - Case Studies: `https://customer.io/learn/case-studies/livestorm`
  - Robots.txt: `https://customer.io/robots.txt`
- **Terms of Service Analysis:** Customer.io Terms of Service govern platform usage; website terms prohibit unauthorized automated access, reproduction, or scraping of site assets.
- **Robots.txt Analysis:** Disallows app paths (`/api`, `/studio`). Public marketing and documentation open.
- **Access Controls:** Public pricing and docs open. CDP/App portal authenticated.
- **Official API / Feed:** Extensive public Track API and App API documentation (`customer.io/docs/api/`).
  - *Authentication:* Site ID + API Key (Track API) or Bearer Token (App API).
  - *Permitted Purpose:* Ingesting user behavioural events and managing campaigns/broadcasts.
  - *Rate Limits:* 100 req/s (Track API), 10 req/s (App API).
  - *Contractual Conditions:* Customer.io Terms of Service & API Policies.
- **Permission Matrix:**
  - *Manual Research:* `Allowed`
  - *Public API Access:* `Permission required` (Requires active workspace API credentials; does not grant website scraping rights)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Factual profile limits, tiers, SLAs)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual research of pricing tiers, case studies, and API documentation.

### 2.5 `www.make.com`
- **Hostname:** `www.make.com`
- **Source Owner:** Celonis SE / Make (Prague, Czech Republic / Munich, Germany / New York, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product Home: `https://www.make.com/en`
  - Pricing: `https://www.make.com/en/pricing`
  - API Documentation: `https://www.make.com/en/help/tools/make-api`
  - Terms of Service: `https://www.make.com/terms-and-conditions`
  - Robots.txt: `https://www.make.com/robots.txt`
- **Terms of Service Analysis:** Make separates its Master Services Agreement from its Website Terms of Use. The terms explicitly prohibit unauthorized web scraping, spidering, or extracting of website content.
- **Robots.txt & Technical Blocks:** While `robots.txt` allows `/`, **Make enforces active Cloudflare bot management (HTTP 403 Forbidden on automated non-browser requests)**.
- **Access Controls:** Public pricing and app directory open to standard web browsers.
- **Official API / Feed:** Make REST API for authenticated platform users.
  - *Authentication:* Personal API token generated from an active Make account.
  - *Permitted Purpose:* Programmatically triggering scenarios, checking execution logs, and managing team workspaces.
  - *Rate Limits:* Consumption capped by organization operations quota.
  - *Contractual Conditions:* Celonis / Make Terms of Use.
- **Permission Matrix:**
  - *Manual Research:* `Allowed`
  - *Public API Access:* `Permission required` (Platform API token required)
  - *Automated Monitoring:* `Prohibited` (Blocked by Cloudflare; violates terms)
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Factual credit tiers, interval rules, module features)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual research via standard web browser. Zero automated polling due to technical block and contractual restrictions.

### 2.6 `posthog.com`
- **Hostname:** `posthog.com`
- **Source Owner:** PostHog, Inc. (San Francisco, CA, USA / Distributed)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product Home: `https://posthog.com/`
  - Pricing: `https://posthog.com/pricing`
  - Billing Docs: `https://posthog.com/docs/billing/what-you-pay-for-per-event`
  - Event Docs: `https://posthog.com/docs/data/anonymous-vs-identified-events`
  - Data Residency: `https://posthog.com/docs/privacy/data-residency`
  - Developer & API Docs: `https://posthog.com/docs/api`
  - Engineering Blog: `https://posthog.com/blog/clickhouse-vs-postgres`
  - Terms of Service: `https://posthog.com/terms`
  - Robots.txt: `https://posthog.com/robots.txt`
- **Terms of Service & Permission Analysis:** PostHog Cloud Terms of Service (`posthog.com/terms`) govern customer usage of the PostHog Cloud software service. They do not constitute an affirmative licence to crawl PostHog's public marketing website, extract its pages, or republish its copyrighted material commercially. Furthermore, while PostHog's `robots.txt` permits web crawling (`Allow: /`), a permissive robots file does not grant an affirmative contractual or commercial license. Therefore, automated extraction of marketing/pricing pages without explicit permission is not approved.
- **Access Controls:** Documentation, pricing calculator, and blog are openly readable.
- **Official API / Feed:** Public REST API (`https://posthog.com/docs/api`) and open GitHub repository.
  - *Authentication:* Project API key (for event ingestion) or Personal API key (for querying insights, flags, cohorts).
  - *Permitted Purpose:* Product analytics event capture, querying trends, and feature flag management. An official API does not imply permission for general website scraping of marketing pages.
  - *Rate Limits:* Event ingestion: 480 requests/min; Query API: 120 requests/min.
  - *Contractual Conditions:* PostHog Cloud Terms of Service.
- **Permission Matrix:**
  - *Manual Research:* `Allowed`
  - *Public API Access:* `Restricted` (Requires authenticated API key; restricted to product analytics operations, not website scraping)
  - *Automated Monitoring:* `Restricted` (No affirmative commercial scraping license in Terms; robots.txt is permissive but not a contract)
  - *Automated Extraction:* `Permission required` (Cloud Terms apply to service; public site extraction requires affirmative permission)
  - *Factual Storage:* `Allowed` (Storing verified factual pricing rules and architecture)
  - *Commercial Republication:* `Restricted` (Attributed factual analysis only; no wholesale reproduction)
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual research for all product facts and pricing. Automated extraction is downgraded from prior classification.

### 2.7 `www.hubspot.com`
- **Hostname:** `www.hubspot.com`
- **Source Owner:** HubSpot, Inc. (Cambridge, MA, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product Home: `https://www.hubspot.com/products/crm`
  - Pricing: `https://www.hubspot.com/pricing/crm`
  - App Marketplace: `https://ecosystem.hubspot.com/marketplace/apps`
  - Developer Documentation: `https://developers.hubspot.com/docs/`
  - Terms of Service: `https://legal.hubspot.com/terms-of-service`
  - Robots.txt: `https://www.hubspot.com/robots.txt`
- **Terms of Service Analysis:** HubSpot Customer Terms of Service and Website Terms of Use prohibit using automated devices, spiders, or crawlers to harvest or copy directory or customer information.
- **Robots.txt Analysis:** Disallows trial flows, internal consoles, and dynamic query variations.
- **Access Controls:** Public pricing, app marketplace, and developer docs open.
- **Official API / Feed:** Developer platform (`developers.hubspot.com`).
  - *Authentication:* Private App Access Token or OAuth 2.0.
  - *Permitted Purpose:* CRM data synchronization, contact creation, and custom portal workflows.
  - *Rate Limits:* 100–150 requests per 10-second rolling window per app.
  - *Contractual Conditions:* HubSpot Developer Terms of Use.
- **Permission Matrix:**
  - *Manual Research:* `Allowed`
  - *Public API Access:* `Permission required` (Requires Private App developer token; directory harvesting barred)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Factual plan tiers, seat minimums, API scopes)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual research only. HubSpot pricing features dynamic bundles requiring human verification.

---

## 3. Category B: Public Technology Adoption Signals (5 Hostnames)

Public adoption signals capture documented hiring competencies, vendor customer stories, and engineering architecture references.

### 3.1 `boards.greenhouse.io`
- **Hostname:** `boards.greenhouse.io`
- **Source Owner:** Greenhouse Software, Inc. (New York, NY, USA)
- **Source Category:** Category B — Public Technology Adoption Signals (ATS Hosted Job Board)
- **Exact URLs:** `https://boards.greenhouse.io/<company_slug>/jobs/<job_id>`
- **Terms of Service Analysis:** Greenhouse Terms of Service forbid third-party scraping, job board scraping, or candidate/recruiter data harvesting.
- **Robots.txt Analysis:** Varies by tenant configuration; allows basic search engine indexing of job descriptions.
- **Access Controls:** Public job listings viewable without login.
- **Official API / Feed:** Greenhouse Harvest API exists for hiring companies; no public third-party scraping feed.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Direct inspection of specific job posting URL)
  - *Public API Access:* `Permission required` (Authorized hiring partner API only)
  - *Automated Monitoring:* `Prohibited`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Organization name and required tool competency only)
  - *Commercial Republication:* `Restricted` (Subject to limitations caveat)
- **Privacy & PII Risk:** **CRITICAL PII RISK.** Job postings may expose recruiter names, applicant instructions, or hiring manager details. Strict Zero-PII protocol: record only organization name, job title, source URL, and named software competency.
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual inspection of exact job posting URLs only. No bulk scraping.

### 3.2 `jobs.lever.co`
- **Hostname:** `jobs.lever.co`
- **Source Owner:** Lever, Inc. / Employ Inc. (San Francisco, CA, USA)
- **Source Category:** Category B — Public Technology Adoption Signals (ATS Hosted Job Board)
- **Exact URLs:** `https://jobs.lever.co/<company_slug>/<job_id>`
- **Terms of Service Analysis:** Lever's terms restrict scraping, automated extraction, and candidate mining.
- **Robots.txt Analysis:** Indexable by search engines; prohibits bulk scraper bots.
- **Access Controls:** Publicly accessible.
- **Official API / Feed:** Lever Postings API available for account owners.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Direct inspection of verified job posting URL)
  - *Public API Access:* `Permission required`
  - *Automated Monitoring:* `Prohibited`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Organization and tool competency only)
  - *Commercial Republication:* `Restricted`
- **Privacy & PII Risk:** **CRITICAL PII RISK.** Zero personal data collection enforced.
- **Final Source Decision:** `approved_manual_only`

### 3.3 `www.chargebee.com`
- **Hostname:** `www.chargebee.com`
- **Source Owner:** Chargebee Inc. (San Francisco, CA / Chennai, India)
- **Source Category:** Category B — Corporate Career Portal & Engineering Blog
- **Exact URLs:** `https://www.chargebee.com/careers/`
- **Terms of Service Analysis:** Standard corporate website terms restricting automated extraction.
- **Robots.txt Analysis:** Allows general marketing crawling; disallows internal demo/app routes.
- **Access Controls:** Public.
- **Official API / Feed:** N/A for careers.
- **Permission Matrix:**
  - *Manual Research:* `Allowed`
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Factual tool requirements)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`

### 3.4 `www.browserstack.com`
- **Hostname:** `www.browserstack.com`
- **Source Owner:** BrowserStack Inc. (Dublin, Ireland / Mumbai, India)
- **Source Category:** Category B — Corporate Career Portal & Engineering Blog
- **Exact URLs:** `https://www.browserstack.com/careers`
- **Terms of Service Analysis:** Website terms prohibit automated scraping.
- **Robots.txt Analysis:** Allows marketing pages; disallows customer testing sessions.
- **Access Controls:** Public.
- **Official API / Feed:** N/A for careers.
- **Permission Matrix:**
  - *Manual Research:* `Allowed`
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`

### 3.5 `saasboomi.org`
- **Hostname:** `saasboomi.org`
- **Source Owner:** Pay It Forward Foundation / SaaSBoomi (Bengaluru, India)
- **Source Category:** Category B — Community Publications & Ecosystem Case Studies
- **Exact URLs:** `https://saasboomi.org/blog/`
- **Terms of Service Analysis:** Community non-profit initiative; articles published for open community learning.
- **Robots.txt Analysis:** Open.
- **Access Controls:** Public blog and podcasts open.
- **Official API / Feed:** Public RSS feed available.
- **Permission Matrix:**
  - *Manual Research:* `Allowed`
  - *Public API Access:* `Allowed` (via RSS feed)
  - *Automated Monitoring:* `Allowed` (via RSS feed)
  - *Automated Extraction:* `Permission required`
  - *Factual Storage:* `Allowed` (Attributed ecosystem benchmarks)
  - *Commercial Republication:* `Restricted` (Explicit attribution required)
- **Final Source Decision:** `approved_manual_only`

---

## 4. Category C: Public Buyer-Pain & Technical Limitation Signals (4 Hostnames)

Captures public discussions regarding CRM bottlenecks, enrichment accuracy, deliverability issues, and API integration failures.

### 4.1 `community.hubspot.com`
- **Hostname:** `community.hubspot.com`
- **Source Owner:** HubSpot, Inc. (Cambridge, MA, USA)
- **Source Category:** Category C — Vendor Support & Community Forum
- **Exact URLs:** `https://community.hubspot.com/`
- **Terms of Service Analysis:** HubSpot Community Terms of Use strictly forbid automated harvesting of forum posts, scraping user profiles, or compiling member directories.
- **Robots.txt Analysis:** Public threads indexable; search query variations disallowed.
- **Access Controls:** Reading public threads is open; posting requires account.
- **Official API / Feed:** None for public forum scraping.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Manual thematic synthesis of recurring technical limitations)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Synthesized pain points only; zero user handles or quotes)
  - *Commercial Republication:* `Restricted` (Paraphrased problem categories)
- **Privacy & PII Risk:** **HIGH PII RISK.** Community posts expose usernames, email avatars, and company affiliations. Strict rule: never store user handles or direct quotes.
- **Final Source Decision:** `approved_manual_only`

### 4.2 `github.com`
- **Hostname:** `github.com`
- **Source Owner:** GitHub, Inc. / Microsoft Corporation (San Francisco, CA, USA)
- **Source Category:** Category C — Open Source Repositories & Issue Trackers
- **Exact URLs:** `https://github.com/<owner>/<repo>/issues`
- **Terms of Service Analysis:** GitHub Terms of Service explicitly prohibit automated web scraping of GitHub.com pages. Programmatic data collection must use the official GitHub REST/GraphQL API.
- **Robots.txt Analysis:** Disallows search queries, diff views, and raw scrape paths.
- **Access Controls:** Public repositories viewable without login.
- **Official API / Feed:** Official GitHub REST/GraphQL API (`api.github.com`).
  - *Authentication:* Optional for public endpoints; Personal Access Token (PAT) / OAuth recommended.
  - *Permitted Purpose:* Querying open-source repository metadata, issue titles, bug reports, and releases.
  - *Rate Limits:* 60 req/hr unauthenticated; 5,000 req/hr authenticated.
  - *Contractual Conditions:* GitHub Acceptable Use Policies & API Terms of Service. Note: An approved API does not imply permission for general website scraping; scraping HTML pages on `github.com` is strictly prohibited.
- **Permission Matrix:**
  - *Manual Research:* `Allowed`
  - *Public API Access:* `Allowed` (via authenticated GitHub REST/GraphQL API)
  - *Automated Monitoring:* `Allowed` (via API only)
  - *Automated Extraction:* `Prohibited` (HTML scraping prohibited; API must be used)
  - *Factual Storage:* `Allowed` (Software bug reports, SDK issues, open changelogs)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `permission_required` (Official GitHub API token required for automated queries; manual research permitted)

### 4.3 `news.ycombinator.com`
- **Hostname:** `news.ycombinator.com`
- **Source Owner:** Y Combinator (Mountain View, CA, USA)
- **Source Category:** Category C — Technology Community & Practitioner Discussions (Hacker News)
- **Exact URLs:** `https://news.ycombinator.com/item?id=<id>`
- **Terms of Service & API Analysis:** YC provides an official, free, public Firebase REST API (`https://hacker-news.firebaseio.com/v0/`) for programmatic access to stories and comments. HTML screen-scraping is discouraged in favor of the API.
- **Robots.txt Analysis:** Disallows dynamic search and user profiles.
- **Access Controls:** Public.
- **Official API / Feed:** Official Firebase REST API (`hacker-news.firebaseio.com/v0/`).
  - *Authentication:* None.
  - *Permitted Purpose:* Retrieving story items, comments, and discussions.
  - *Rate Limits:* Polite, rate-limited polling (no excessive burst traffic).
  - *Contractual Conditions:* Hacker News Guidelines; HTML scraping discouraged in favor of official API.
- **Permission Matrix:**
  - *Manual Research:* `Allowed`
  - *Public API Access:* `Allowed` (via official Firebase API)
  - *Automated Monitoring:* `Allowed` (via Firebase API)
  - *Automated Extraction:* `Prohibited` (HTML scraping prohibited; API must be used)
  - *Factual Storage:* `Allowed` (Thematic practitioner insights; zero usernames)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only` (Manual reading approved; API approved if programmatic querying is needed)

### 4.4 `www.reddit.com`
- **Hostname:** `www.reddit.com`
- **Source Owner:** Reddit, Inc. (San Francisco, CA, USA)
- **Source Category:** Category C — Community Discussion Forums (e.g. `r/sales`, `r/revops`)
- **Exact URLs:** `https://www.reddit.com/r/<subreddit>/`
- **Terms of Service Analysis:** Reddit's Developer Terms and User Agreement explicitly forbid automated data extraction, web crawling, or commercial research scraping without an approved commercial Reddit Data API agreement.
- **Robots.txt Analysis:** Strict disallows across user paths, feeds, and post collections.
- **Access Controls:** Public browsing viewable; API requires registration and OAuth.
- **Official API / Feed:** Reddit Data API (`oauth.reddit.com`).
  - *Authentication:* Registered client ID, client secret, OAuth 2.0 token.
  - *Permitted Purpose:* Approved application integrations; commercial research or data aggregation requires an enterprise Reddit Data API agreement.
  - *Rate Limits:* 100 requests per minute with OAuth.
  - *Contractual Conditions:* Reddit Developer Terms and User Agreement; unauthorized scraping or data harvesting is strictly barred.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human reading of public discussions)
  - *Public API Access:* `Permission required` (Commercial developer agreement mandatory)
  - *Automated Monitoring:* `Prohibited`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Paraphrased problem categories only; zero usernames)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `permission_required` (Commercial API agreement required for automated access; manual research permitted)

---

## 5. Category D: Category Research & Software Directories (4 Hostnames)

Category directories and review platforms represent direct commercial competitors or proprietary databases.

### 5.1 `www.g2.com`
- **Hostname:** `www.g2.com`
- **Source Owner:** G2.com, Inc. (Chicago, IL, USA)
- **Source Category:** Category D — B2B Software Review & Grid Rating Platform
- **Exact URLs:** `https://www.g2.com/`, `https://www.g2.com/static/terms`
- **Terms of Service Analysis:** Section 8 explicitly states: *"You may not access or use the Services for any competitive purpose or to copy, scrape, spider, or crawl any portion of the Services or its content, nor may you mirror or frame any portion of the Services without G2's express written consent."*
- **Robots.txt Analysis:** Extensive disallow list covering all review filters and comparison pages.
- **Access Controls:** Cloudflare Turnstile / anti-bot challenge active.
- **Official API / Feed:** Commercial vendor portal API for paying vendors only.
- **Permission Matrix:**
  - *Manual Research:* `Restricted` (Browser viewing only; competitive copying barred)
  - *Public API Access:* `Permission required` (Paid vendor portal only)
  - *Automated Monitoring:* `Prohibited` (Bot challenges active)
  - *Automated Extraction:* `Prohibited` (Explicitly barred)
  - *Factual Storage:* `Prohibited`
  - *Commercial Republication:* `Prohibited`
- **Final Source Decision:** `prohibited`
- **Operational Condition:** Strictly excluded. Zero scraping, zero manual copying of reviews or Grid coordinates.

### 5.2 `www.capterra.com`
- **Hostname:** `www.capterra.com`
- **Source Owner:** Gartner, Inc. (Stamford, CT, USA)
- **Source Category:** Category D — B2B Software Directory & Review Platform
- **Exact URLs:** `https://www.capterra.com/`, `https://www.capterra.com/legal/terms/`
- **Terms of Service Analysis:** Terms of Use prohibit copying, crawling, harvesting, or republishing directory taxonomy, vendor listings, or user reviews.
- **Robots.txt Analysis:** Disallows search permutations, PPC click routes, and matrix tables.
- **Access Controls:** Bot detection active.
- **Permission Matrix:**
  - *Manual Research:* `Restricted`
  - *Public API Access:* `Permission required`
  - *Automated Monitoring:* `Prohibited`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Prohibited`
  - *Commercial Republication:* `Prohibited`
- **Final Source Decision:** `prohibited`
- **Operational Condition:** Strictly excluded.

### 5.3 `www.trustradius.com`
- **Hostname:** `www.trustradius.com`
- **Source Owner:** TrustRadius, Inc. (Austin, TX, USA)
- **Source Category:** Category D — B2B Software Reviews & Buyer Intelligence
- **Exact URLs:** `https://www.trustradius.com/`, `https://www.trustradius.com/static/terms-of-use`
- **Terms of Service Analysis:** Terms of Use prohibit scraping, screen scraping, or automated extraction of reviews without written authorization. Commercial reuse of review scores is barred.
- **Robots.txt Analysis:** Disallows review parameter strings.
- **Access Controls:** Bot management active.
- **Permission Matrix:**
  - *Manual Research:* `Restricted`
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Prohibited`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Prohibited`
  - *Commercial Republication:* `Prohibited`
- **Final Source Decision:** `prohibited`
- **Operational Condition:** Strictly excluded from automated extraction and catalogue copying.

### 5.4 `www.linkedin.com`
- **Hostname:** `www.linkedin.com`
- **Source Owner:** LinkedIn Corporation / Microsoft Corporation (Sunnyvale, CA, USA)
- **Source Category:** Category B/D — Professional Network & Commercial Job Directory
- **Exact URLs:** `https://www.linkedin.com/`, `https://www.linkedin.com/legal/user-agreement`
- **Terms of Service Analysis:** Section 8.2 of LinkedIn User Agreement strictly bans developing or using software, scripts, crawlers, or browser plugins to scrape member profiles, posts, job listings, or company pages.
- **Robots.txt Analysis:** Disallows thousands of path variations; explicitly bars AI and scraping user agents.
- **Access Controls:** Heavy authentication walls, login requirements, and bot challenges.
- **Official API / Feed:** Official partner APIs exist for enterprise hiring/marketing; open scraping is barred.
- **Permission Matrix:**
  - *Manual Research:* `Restricted` (Login required; personal browsing only)
  - *Public API Access:* `Permission required`
  - *Automated Monitoring:* `Prohibited`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Prohibited`
  - *Commercial Republication:* `Prohibited`
- **Final Source Decision:** `prohibited`
- **Operational Condition:** Strictly excluded. All hiring signals must be sourced directly from company-owned career portals, never LinkedIn.

---

## 6. Comprehensive Six-Dimension Source Decision Register (20 Hostnames)

The table below reconciles all 20 evaluated hostnames across all six individual permission dimensions and records their final determinations:

| # | Source Hostname | Owner | Category | Manual Research | Public API | Auto Monitoring | Auto Extraction | Fact Storage | Commercial Republication | Final Source Decision |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `www.zoho.com` | Zoho Corporation | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 2 | `www.apollo.io` | ZenProspect, Inc. | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 3 | `www.smartlead.ai` | 521 Products Pty Ltd | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 4 | `customer.io` | Peaberry Software | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 5 | `www.make.com` | Celonis SE / Make | Official Vendor | Allowed | Permission required | Prohibited | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 6 | `posthog.com` | PostHog, Inc. | Official Vendor | Allowed | Restricted | Restricted | Permission required | Allowed | Restricted | `approved_manual_only` |
| 7 | `www.hubspot.com` | HubSpot, Inc. | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 8 | `boards.greenhouse.io` | Greenhouse Software | Adoption Signals | Allowed | Permission required | Prohibited | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 9 | `jobs.lever.co` | Lever / Employ Inc. | Adoption Signals | Allowed | Permission required | Prohibited | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 10 | `www.chargebee.com` | Chargebee Inc. | Adoption Signals | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 11 | `www.browserstack.com` | BrowserStack Inc. | Adoption Signals | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 12 | `saasboomi.org` | SaaSBoomi | Adoption Signals | Allowed | Allowed | Allowed | Permission required | Allowed | Restricted | `approved_manual_only` |
| 13 | `community.hubspot.com`| HubSpot, Inc. | Buyer-Pain Signals | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 14 | `github.com` | GitHub / Microsoft | Tech Limitations | Allowed | Allowed | Allowed | Prohibited | Allowed | Restricted | `permission_required` |
| 15 | `news.ycombinator.com` | Y Combinator | Buyer-Pain Signals | Allowed | Allowed | Allowed | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 16 | `www.reddit.com` | Reddit, Inc. | Buyer-Pain Signals | Allowed | Permission required | Prohibited | Prohibited | Allowed | Restricted | `permission_required` |
| 17 | `www.trustradius.com` | TrustRadius, Inc. | Category Directory | Restricted | Not applicable | Prohibited | Prohibited | Prohibited | Prohibited | `prohibited` |
| 18 | `www.g2.com` | G2.com, Inc. | Category Directory | Restricted | Permission required | Prohibited | Prohibited | Prohibited | Prohibited | `prohibited` |
| 19 | `www.capterra.com` | Gartner, Inc. | Category Directory | Restricted | Permission required | Prohibited | Prohibited | Prohibited | Prohibited | `prohibited` |
| 20 | `www.linkedin.com` | LinkedIn / MSFT | Category Directory | Restricted | Permission required | Prohibited | Prohibited | Prohibited | Prohibited | `prohibited` |

### 6.1 API Governance Register (Programmatic Interfaces)
An approved API or syndication feed does not grant permission for general website scraping. The table below documents the interface type, eligible users, authentication requirements, permitted purposes, and whether each interface supports public research or requires separate commercial approval:

> [!IMPORTANT]
> **Interface Type Key:**
> - `Official Public API` — Endpoints documented publicly; accessible to any registered developer.
> - `Official Public Feed` — RSS, Firebase, or other unauthenticated public syndication feed.
> - `Account-Holder API` — Requires an active paid or registered subscription to authenticate.
> - `Employer-Only ATS API` — Restricted to hiring employers under a commercial ATS contract.
> - `Commercial Partner API` — Requires a formal commercial partner agreement with the vendor.
> - `Vendor Portal API` — Available only to paying vendors listed on the platform.

| Hostname | Programmatic Interface | Interface Type | Eligible Users | Authentication Required | Permitted Purpose | Rate Limits | Supports Public Research? | Commercial Research Approval Required? | Contractual Conditions |
|---|---|---|---|---|---|---|---|---|---|
| `www.zoho.com` | Zoho CRM REST API v6 | Account-Holder API | Registered developers with active Zoho account (OAuth) | Registered Developer OAuth 2.0 (Client ID + Secret) | CRM integration & custom data sync for account holders; competitive scraping, bulk archiving, or market intelligence extraction prohibited. | 5,000–50,000 credits/day depending on edition | **No** — Account-holder integration only; not authorised for competitive intelligence or public market research. | Yes | Zoho API Terms of Use; website scraping prohibited under Section 4 of Terms. |
| `www.apollo.io` | Apollo REST API (`docs.apollo.io`) | Account-Holder API | Paid API subscription plan holders | API Key (Paid API subscription plan) | B2B lead enrichment for subscriber workflow; directory harvesting, reselling, or public research scraping strictly barred. | Plan credit quotas | **No** — Subscriber enrichment only; directory harvesting barred. | Yes | Apollo API Terms of Service; directory scraping prohibited under User Agreement. |
| `www.smartlead.ai` | Smartlead REST API (`api.smartlead.ai`) | Account-Holder API | Active Smartlead account holders | User API Key (Active account) | Cold outbound campaign, lead, mailbox, and webhook operations for account holders. | ~10 requests/sec | **No** — Account-holder campaign operations only; not authorised for public research or competitive monitoring. | Yes | 521 Products Pty Ltd Terms & Conditions; bot scraping barred. |
| `customer.io` | Track API & App API | Account-Holder API | Active Customer.io workspace credential holders | Site ID + API Key (Track) / Bearer Token (App) | User event tracking and broadcast campaign management within the authenticated workspace. | 100 req/s (Track), 10 req/s (App) | **No** — Account-holder event and campaign management only. | Yes | Customer.io Terms of Service; website scraping barred. |
| `www.make.com` | Make REST API | Account-Holder API | Active Make platform account holders | Personal API Token (Platform user) | Scenario execution and team workspace management for account holders. | Capped by plan operations quota | **No** — Platform user operations only; Cloudflare bot protection active on web pages. | Yes | Celonis / Make Terms of Use; Cloudflare bot protection active on web pages. |
| `posthog.com` | PostHog REST API | Account-Holder API | Authenticated PostHog project/account holders | Project API Key (Ingest) / Personal API Key (Query) | Product analytics event capture, cohort queries, and feature flag management within the authenticated project. API does not grant permission to scrape public marketing or pricing pages. | 480 req/min (Ingest), 120 req/min (Query) | **Conditional** — Project API for event capture and analytics within own account only; not for market research or pricing extraction. | Yes | PostHog Cloud Terms of Service; does not grant permission to scrape public marketing site. |
| `www.hubspot.com` | HubSpot Developer APIs | Account-Holder API | Registered HubSpot developers (Private App or OAuth) | Private App Access Token / OAuth 2.0 | CRM data synchronization and custom integrations for authenticated portals; competitive directory harvesting barred. | 100–150 req / 10s | **No** — Authenticated portal integrations only; directory harvesting barred. | Yes | HubSpot Developer Terms of Use; directory scraping barred. |
| `boards.greenhouse.io` | Greenhouse Harvest API | Employer-Only ATS API | Hiring employers with Greenhouse contract | Harvest API Key (Hiring employer only) | ATS job posting and applicant workflow sync for the employing organisation only; third-party research scraping barred. | Restricted to employer quota | **No** — Employer ATS operations only; public third-party research not permitted. | Yes (employer contract) | Commercial customer contract required; public third-party scraping barred. |
| `jobs.lever.co` | Lever Postings API | Employer-Only ATS API | Hiring employers with Lever account | Lever API Key (Account holder only) | ATS workflow integration for the employing organisation; third-party research barred. | Restricted to account quota | **No** — Employer ATS operations only. | Yes (employer contract) | Account holder agreement required; public scraping barred. |
| `saasboomi.org` | SaaSBoomi Public RSS Feed | Official Public Feed | Anyone | None | Community article syndication and reading. Full-text mass extraction of all articles requires explicit permission. | Standard HTTP caching | **Yes (via RSS)** — Polling public RSS for new article metadata is permitted with attribution; bulk full-text extraction is not. | No (attribution required) | Open non-profit community initiative; full-text mass extraction requires permission. |
| `github.com` | GitHub REST/GraphQL API | Official Public API | Any registered developer (PAT recommended) | Optional (PAT recommended for higher limits) | Querying public repository metadata, issue titles, bug reports, and open releases. HTML scraping of github.com pages is strictly barred even when API is in use. | 60 req/hr (anon), 5,000 req/hr (auth) | **Yes** — Querying public repository data, open issues, and releases is permitted under GitHub API Terms (rate limits and Acceptable Use Policies apply). | No (GitHub API Terms apply; public data) | GitHub Acceptable Use Policies; HTML scraping of `github.com` is strictly barred. |
| `news.ycombinator.com` | Hacker News Firebase API | Official Public Feed | Anyone | None | Reading public stories, comments, and top items via the official Firebase endpoint. HTML screen-scraping is discouraged in favour of the API. | Polite rate-limited polling | **Yes** — Reading public stories and comments via the official Firebase API is permitted. | No | Hacker News API Guidelines; HTML scraping discouraged in favour of the official API. |
| `www.reddit.com` | Reddit Data API | Commercial Partner API | Registered OAuth 2.0 developers; commercial research requires Enterprise agreement | Registered OAuth 2.0 Client | Approved application integrations; commercial research or bulk data aggregation requires a separate Enterprise Reddit Data API agreement. | 100 requests/minute | **No** — Standard API access does not permit commercial research or data aggregation; Enterprise agreement required. | Yes (Enterprise Data API agreement) | Reddit Developer Terms; unauthorized scraping or data harvesting is strictly barred. |
| `www.g2.com` | G2 Vendor Portal API | Vendor Portal API | Paying vendors listed on G2 | Vendor API Credentials (Paying vendors only) | Vendor review notification management; competitor intelligence, public directory scraping, or comparative research barred. | Enterprise contract quota | **No** — Paying vendors only; competitive or public research use is explicitly barred by G2 Terms Section 8. | Yes (vendor contract) | G2 Terms of Use Section 8 explicitly bars competitive scraping and crawling. |
| `www.capterra.com` | Gartner Vendor API | Vendor Portal API | Client vendors with Gartner contract | Client Vendor Credentials | Vendor listing management for contracted vendors only. | Contract quota | **No** — Contracted vendors only. | Yes (vendor contract) | Gartner Terms of Use prohibit directory copying and review harvesting. |
| `www.linkedin.com` | LinkedIn Partner APIs | Commercial Partner API | Enterprise partners under formal LinkedIn agreement | Enterprise Partner OAuth 2.0 | Enterprise hiring and marketing integrations under a formal partner contract; open scraping is barred. | Enterprise contract quota | **No** — Enterprise partner integrations only; scraping, crawling, and competitive data harvesting are strictly barred. | Yes (formal partner agreement) | LinkedIn User Agreement Section 8.2 bans scraping, crawlers, and automated bots. |

---

## 7. Operational Guidelines for Future Automation

1. **Automated Website Extraction is Prohibited for Restricted Sources:** An engineer or agent must never run automated HTML scraping, DOM-parsing, or bulk page-fetching scripts against any hostname classified as `approved_manual_only`, `permission_required`, or `prohibited`. This restriction applies to general website extraction regardless of `robots.txt` permissiveness, because a permissive robots file does not constitute an affirmative contractual licence.

2. **Authorised API Integrations are Governed by Their Own Developer Terms:** Classifying a source hostname as `approved_manual_only` restricts automated website extraction of that hostname but does **not** prohibit using the vendor's official documented API for its explicitly stated purpose (e.g. CRM data sync, campaign management, event ingestion). Each authorised API integration is governed by the specific vendor's Developer Terms or API Terms of Use documented in Section 6.1 — not by the hostname's overall extraction classification. An engineer may use an authorised API only for the purpose and scope documented in Section 6.1.

3. **Public Research via Open APIs is Permitted Only Where Explicitly Documented:** An official public API or syndication feed (e.g. GitHub REST API for public repository data, Hacker News Firebase API) may be used for research data collection only where Section 6.1 explicitly records `Supports Public Research? Yes` or `Yes (via RSS)`. An API credential issued for customer-account integration does not automatically authorise competitive intelligence gathering, public data aggregation, or market research extraction — even when the same API is technically capable of such queries.

4. **Transparent User-Agent:** If automated API polling is authorized under a developer token (e.g. on `github.com`), the request must supply:
   ```text
   User-Agent: GeekyGadgetsIntelligenceBot/1.0 (+https://geekygadgets.in/bot; research@geekygadgets.in)
   ```
5. **Respect Rate Limits:** Max 1 request per second. Stop on HTTP 429 or 403.
6. **Phase 1.1 Scope Boundary:** **No automated extraction code is implemented in this phase.** All 30 initial profiles will be researched manually.
