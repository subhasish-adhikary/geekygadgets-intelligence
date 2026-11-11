# Public Source Register & Data Permission Assessment

**Document:** `docs/SOURCE_REGISTER.md`  
**Phase:** Phase 1.1: Public-Source-First Research Foundation  
**Version:** 1.1.0 (Remediation)  
**Date Evaluated:** 11 November 2026  
**Status:** Draft for Review (PR #3 Remediation)  
**Scope:** Legal, contractual, and technical evaluation of candidate public data source hostnames across official software vendors, technology adoption signals, buyer-pain discussions, and category research platforms.

---

## 1. Executive Summary & Source Governance Policy

GeekyGadgets Intelligence follows an **evidence-before-claims, public-source-first** methodology. This register establishes the operational permissions, technical collection methods, and legal/contractual constraints for candidate data sources.

### 1.1 Core Principles
1. **Public accessibility $\neq$ automated collection permission:** A permissive `robots.txt` does not grant a contractual licence to scrape, bulk-store, or commercially republish protected text or proprietary databases.
2. **Website Terms vs Product Terms:** Website terms of use and software subscription agreements are distinct. Product terms do not grant automated crawling rights on public marketing or documentation pages.
3. **Strict exclusions enforced:** Automated scraping of LinkedIn, G2, Capterra, and search engine result pages (SERPs) is strictly prohibited. Bypassing CAPTCHAs, bot challenges, paywalls, or authentication barriers is barred.
4. **Claim-level evidence:** Facts must be attributed to primary sources with recorded verification dates and confidence tiers.
5. **Zero-PII Compliance:** No collection of personal email addresses, phone numbers, individual employee profiles, or applicant resumes.

### 1.2 Multi-Dimensional Permission Model
To prevent collapsing disparate permissions into a single approval, every source is evaluated across six distinct operational dimensions:
- **Manual Research:** Human inspection and factual note-taking via standard web browser.
- **Public API Access:** Programmatic query access via documented, official vendor API endpoints.
- **Automated Monitoring:** Lightweight HTTP HEAD/GET polling of specific URLs for change detection (e.g. hash diffing).
- **Automated Extraction:** Automated DOM parsing and bulk data scraping of web pages.
- **Fact Storage:** Storing factual data points (prices, features, dates) in the research repository.
- **Commercial Republication:** Publishing synthesized comparisons and research reports derived from factual findings.

### 1.3 Source Decision Taxonomy & Reconciled Inventory
Every evaluated source hostname receives one of five explicit determinations:
- `approved_automated`: Hostname explicitly permits rate-limited automated polling of public documentation under published terms and robots directives.
- `approved_manual_only`: Hostname is approved for human researcher inspection; automated scraping is contractually restricted, technically blocked, or operationally unsuited.
- `permission_required`: Source requires a commercial developer agreement, written consent, or authenticated API licence prior to automated querying.
- `prohibited`: Source explicitly prohibits data extraction in its Terms of Service, utilizes anti-bot challenges, or presents unacceptable legal/privacy risk.
- `unknown`: Terms or robots directives are ambiguous or unverified; default posture is to treat as restricted.

#### Reconciled Hostname Inventory (20 Unique Source Hostnames)
The assessed inventory comprises **20 unique source hostnames**:

| Category | Total Hostnames | `approved_automated` | `approved_manual_only` | `permission_required` | `prohibited` | `unknown` |
|---|---|---|---|---|---|---|
| **Category A: Official Vendor Info** | 7 | 1 (`posthog.com`) | 6 | 0 | 0 | 0 |
| **Category B: Technology Adoption Signals** | 5 | 0 | 5 | 0 | 0 | 0 |
| **Category C: Buyer-Pain & Tech Limitations** | 4 | 0 | 2 | 2 (`github.com`, `reddit.com`) | 0 | 0 |
| **Category D: Category Research & Directories** | 4 | 0 | 0 | 0 | 4 (`g2`, `capterra`, `trustradius`, `linkedin`) | 0 |
| **Total** | **20** | **1** | **13** | **2** | **4** | **0** |

> [!IMPORTANT]
> **Operational Policy for Initial 30 Products:**  
> All profiling for the initial 30 software products will be conducted **100% manually** by human researchers. The single `approved_automated` source (`posthog.com`) reflects open documentation licensing, but no automated extraction pipelines will be built or run during Phase 1.1.

---

## 2. Category A: Official Software & Vendor Information (7 Hostnames)

Official vendor hostnames provide primary, documented facts regarding positioning, feature capabilities, pricing tiers, API specifications, and regional billing.

### 2.1 `www.zoho.com`
- **Hostname:** `www.zoho.com`
- **Source Owner:** Zoho Corporation Pvt. Ltd. (Chennai, India / Pleasanton, CA, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product Home: `https://www.zoho.com/crm/`
  - Pricing: `https://www.zoho.com/crm/zohocrm-pricing.html`
  - Support Plans: `https://www.zoho.com/crm/support-plans.html`
  - Developer & API Docs: `https://www.zoho.com/crm/developer/docs/api/v6/`
  - Terms of Service: `https://www.zoho.com/terms.html`
  - Robots.txt: `https://www.zoho.com/robots.txt`
- **Terms of Service Analysis:** Section 4 of Zoho Terms of Service restricts automated access, querying, or crawling of Zoho services without authorization. Product terms and website terms protect proprietary assets.
- **Robots.txt Analysis:** Disallows account consoles, user trackers (`/unsubscribe*`), and internal paths. Allows marketing paths.
- **Access Controls:** Public pricing, support, and developer docs open. CRM app requires login.
- **Official API / Feed:** Official REST API v6 available for authenticated registered developers.
- **Permission Matrix:**
  - *Manual Research:* `approved`
  - *Public API Access:* `approved` (Subject to registered developer token & rate limits)
  - *Automated Monitoring:* `permission_required`
  - *Automated Extraction:* `prohibited` by terms
  - *Fact Storage:* `approved` (Factual pricing, support tiers, and API schemas)
  - *Commercial Republication:* `approved` (Original editorial synthesis; no trademark/logo infringement)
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
- **Permission Matrix:**
  - *Manual Research:* `approved` (Public plans, credit structure, and documentation)
  - *Public API Access:* `permission_required` (Requires paid API subscription)
  - *Automated Monitoring:* `permission_required`
  - *Automated Extraction:* `prohibited`
  - *Fact Storage:* `approved` (Factual plan tiers, credit rules, limitations)
  - *Commercial Republication:* `approved` (Synthesized comparative analysis)
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual verification only. Automated extraction strictly prohibited to prevent harvesting of contact database.

### 2.3 `www.smartlead.ai`
- **Hostname:** `www.smartlead.ai` (canonical; `smartlead.ai` redirects here)
- **Source Owner:** Smartlead Inc. (Delaware, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product Home: `https://www.smartlead.ai/`
  - Pricing: `https://www.smartlead.ai/pricing`
  - FAQ: `https://www.smartlead.ai/faq`
  - Developer & API Docs: `https://api.smartlead.ai/reference/`
  - Terms of Service: `https://www.smartlead.ai/new-terms-and-conditions`
  - Robots.txt: `https://www.smartlead.ai/robots.txt`
- **Terms of Service Analysis:** Smartlead's Terms & Conditions state that users must not "use bots or other automated tools to operate the Service other than automation integrations permitted by us." Website terms restrict unauthorized automated extraction.
- **Robots.txt Analysis:** Allows general crawling (`Allow: /`, `Allow: /?via=`) with `Content-Signal: ai-train=yes, search=yes`. Disallows search query variations (`Disallow: /*?*`).
- **Access Controls:** Public pricing, FAQ, and ReadMe API documentation open. App requires login.
- **Official API / Feed:** Public ReadMe-hosted REST API documentation (`api.smartlead.ai/reference/`).
- **Permission Matrix:**
  - *Manual Research:* `approved`
  - *Public API Access:* `approved` for developer documentation reference
  - *Automated Monitoring:* `permission_required`
  - *Automated Extraction:* `prohibited` under website terms
  - *Fact Storage:* `approved` (Factual plan tiers, send quotas, lead limits)
  - *Commercial Republication:* `approved` (Original analysis)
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
  - Robots.txt: `https://customer.io/robots.txt`
- **Terms of Service Analysis:** Customer.io Terms of Service govern platform usage; website terms prohibit unauthorized automated access, reproduction, or scraping of site assets.
- **Robots.txt Analysis:** Disallows app paths (`/api`, `/studio`). Public marketing and documentation open.
- **Access Controls:** Public pricing and docs open. CDP/App portal authenticated.
- **Official API / Feed:** Extensive public Track API and App API documentation (`customer.io/docs/api/`).
- **Permission Matrix:**
  - *Manual Research:* `approved`
  - *Public API Access:* `approved` for documentation review
  - *Automated Monitoring:* `permission_required`
  - *Automated Extraction:* `prohibited`
  - *Fact Storage:* `approved` (Factual profile limits, tiers, SLAs)
  - *Commercial Republication:* `approved`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual research of pricing tiers and API documentation.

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
- **Permission Matrix:**
  - *Manual Research:* `approved`
  - *Public API Access:* `permission_required` (Platform API token required)
  - *Automated Monitoring:* `prohibited` (Blocked by Cloudflare; violates terms)
  - *Automated Extraction:* `prohibited`
  - *Fact Storage:* `approved` (Factual credit tiers, interval rules, module features)
  - *Commercial Republication:* `approved`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual research via standard web browser. Zero automated polling due to technical block and contractual restrictions.

### 2.6 `posthog.com`
- **Hostname:** `posthog.com`
- **Source Owner:** PostHog, Inc. (San Francisco, CA, USA / Distributed)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product Home: `https://posthog.com/`
  - Pricing: `https://posthog.com/pricing`
  - Developer & API Docs: `https://posthog.com/docs/api`
  - Company Handbook: `https://posthog.com/handbook`
  - Terms of Service: `https://posthog.com/terms`
  - Robots.txt: `https://posthog.com/robots.txt`
  - GitHub Repo: `https://github.com/PostHog/posthog`
- **Terms of Service Analysis:** PostHog operates on an open-core philosophy. Documentation, handbook, pricing schemas, and product repositories are published under open terms. PostHog terms do not prohibit polite, non-disruptive indexing of public documentation.
- **Robots.txt Analysis:** Highly permissive (`Allow: /`). Disallows specific crawler markdown rules only.
- **Access Controls:** Fully open documentation, pricing calculator, and public handbook.
- **Official API / Feed:** Public REST API and open GitHub repository.
- **Permission Matrix:**
  - *Manual Research:* `approved`
  - *Public API Access:* `approved` (REST API & GitHub API)
  - *Automated Monitoring:* `approved_automated` (Rate-limited to $\le 1$ req/sec)
  - *Automated Extraction:* `approved_automated` (Documentation and pricing endpoints only)
  - *Fact Storage:* `approved`
  - *Commercial Republication:* `approved` (Attributed factual analysis)
- **Final Source Decision:** `approved_automated`
- **Operational Condition:** Polite automated monitoring permitted on public documentation paths (`/docs/*`, `/pricing`), subject to $\le 1$ req/sec and transparent User-Agent.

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
- **Permission Matrix:**
  - *Manual Research:* `approved`
  - *Public API Access:* `approved` for developer documentation review
  - *Automated Monitoring:* `permission_required`
  - *Automated Extraction:* `prohibited`
  - *Fact Storage:* `approved` (Factual plan tiers, seat minimums, API scopes)
  - *Commercial Republication:* `approved`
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
  - *Manual Research:* `approved` (Direct inspection of specific job posting URL)
  - *Public API Access:* `permission_required` (Authorized hiring partner API only)
  - *Automated Monitoring:* `prohibited`
  - *Automated Extraction:* `prohibited`
  - *Fact Storage:* `approved` (Organization name and required tool competency only)
  - *Commercial Republication:* `approved` (Subject to limitations caveat)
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
  - *Manual Research:* `approved` (Direct inspection of verified job posting URL)
  - *Public API Access:* `permission_required`
  - *Automated Monitoring:* `prohibited`
  - *Automated Extraction:* `prohibited`
  - *Fact Storage:* `approved` (Organization and tool competency only)
  - *Commercial Republication:* `approved`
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
  - *Manual Research:* `approved`
  - *Automated Extraction:* `prohibited`
  - *Fact Storage:* `approved` (Factual tool requirements)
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
  - *Manual Research:* `approved`
  - *Automated Extraction:* `prohibited`
  - *Fact Storage:* `approved`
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
  - *Manual Research:* `approved`
  - *Automated Monitoring:* `approved` (via RSS feed)
  - *Automated Extraction:* `permission_required`
  - *Fact Storage:* `approved` (Attributed ecosystem benchmarks)
  - *Commercial Republication:* `approved` with explicit attribution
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
  - *Manual Research:* `approved` (Manual thematic synthesis of recurring technical limitations)
  - *Automated Extraction:* `prohibited`
  - *Fact Storage:* `approved` (Synthesized pain points only; zero user handles or quotes)
  - *Commercial Republication:* `approved` (Paraphrased problem categories)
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
- **Official API / Feed:** Official GitHub REST/GraphQL API with personal access token (5,000 req/hr rate limit).
- **Permission Matrix:**
  - *Manual Research:* `approved`
  - *Public API Access:* `approved` (via authenticated GitHub API)
  - *Automated Website Scraping:* `prohibited` (Must use API, not web scraping)
  - *Fact Storage:* `approved` (Software bug reports, SDK issues, open changelogs)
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
- **Permission Matrix:**
  - *Manual Research:* `approved`
  - *Public API Access:* `approved` (via official Firebase API)
  - *Automated HTML Scraping:* `prohibited` (Use API instead)
  - *Fact Storage:* `approved` (Thematic practitioner insights; zero usernames)
- **Final Source Decision:** `approved_manual_only` (Manual reading approved; API approved if programmatic querying is needed)

### 4.4 `www.reddit.com`
- **Hostname:** `www.reddit.com`
- **Source Owner:** Reddit, Inc. (San Francisco, CA, USA)
- **Source Category:** Category C — Community Discussion Forums (e.g. `r/sales`, `r/revops`)
- **Exact URLs:** `https://www.reddit.com/r/<subreddit>/`
- **Terms of Service Analysis:** Reddit's Developer Terms and User Agreement explicitly forbid automated data extraction, web crawling, or commercial research scraping without an approved commercial Reddit Data API agreement.
- **Robots.txt Analysis:** Strict disallows across user paths, feeds, and post collections.
- **Access Controls:** Public browsing viewable; API requires registration and OAuth.
- **Official API / Feed:** Reddit Data API (commercial developer agreement required for non-personal use).
- **Permission Matrix:**
  - *Manual Research:* `approved` (Human reading of public discussions)
  - *Public API Access:* `permission_required` (Commercial developer agreement mandatory)
  - *Automated Web Scraping:* `prohibited`
  - *Fact Storage:* `approved` (Paraphrased problem categories only; zero usernames)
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
  - *Manual Research:* `prohibited` (Do not copy descriptions, taxonomies, or ratings)
  - *Automated Scraping:* `prohibited`
  - *Commercial Republication:* `prohibited`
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
- **Final Source Decision:** `prohibited`
- **Operational Condition:** Strictly excluded. All hiring signals must be sourced directly from company-owned career portals, never LinkedIn.

---

## 6. Comprehensive Source Decision Register (20 Hostnames)

The table below reconciles all 20 evaluated hostnames with their discrete permission dimensions and final determinations:

| # | Source Hostname | Owner | Source Category | Manual Research | Official API | Auto Polling | Fact Storage | Final Source Decision | Operational Governance |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `www.zoho.com` | Zoho Corporation | Official Vendor | Yes | Yes (OAuth) | Restricted | Yes | `approved_manual_only` | Manual review of pricing & support tiers; no scraping |
| 2 | `www.apollo.io` | ZenProspect, Inc. | Official Vendor | Yes | Paid only | Restricted | Yes | `approved_manual_only` | Manual review of plans/credits; no contact harvesting |
| 3 | `www.smartlead.ai` | Smartlead Inc. | Official Vendor | Yes | ReadMe | Restricted | Yes | `approved_manual_only` | Manual review of pricing sliders & ReadMe docs |
| 4 | `customer.io` | Peaberry Software | Official Vendor | Yes | Docs only | Restricted | Yes | `approved_manual_only` | Manual review of profile pricing & docs |
| 5 | `www.make.com` | Celonis SE / Make | Official Vendor | Yes | Paid only | Blocked | Yes | `approved_manual_only` | Cloudflare 403 blocks bots; manual research only |
| 6 | `posthog.com` | PostHog, Inc. | Official Vendor | Yes | Yes (Open) | Permitted | Yes | `approved_automated` | Open documentation; $\le 1$ req/sec, polite crawler |
| 7 | `www.hubspot.com` | HubSpot, Inc. | Official Vendor | Yes | Yes (Dev) | Restricted | Yes | `approved_manual_only` | Complex dynamic pricing; verify manually |
| 8 | `boards.greenhouse.io` | Greenhouse Software | Adoption Signals | Yes | Partner | Restricted | Yes | `approved_manual_only` | Specific verified job URLs only; strict zero PII |
| 9 | `jobs.lever.co` | Lever / Employ Inc. | Adoption Signals | Yes | Account | Restricted | Yes | `approved_manual_only` | Specific verified job URLs only; strict zero PII |
| 10 | `www.chargebee.com` | Chargebee Inc. | Adoption Signals | Yes | No | Restricted | Yes | `approved_manual_only` | Company career & engineering blog; manual only |
| 11 | `www.browserstack.com` | BrowserStack Inc. | Adoption Signals | Yes | No | Restricted | Yes | `approved_manual_only` | Company career & engineering blog; manual only |
| 12 | `saasboomi.org` | SaaSBoomi | Adoption Signals | Yes | RSS | Restricted | Yes | `approved_manual_only` | Community ecosystem articles; cite source |
| 13 | `community.hubspot.com`| HubSpot, Inc. | Buyer-Pain Signals | Yes | No | Restricted | Yes | `approved_manual_only` | Paraphrase pain topics only; zero user handles |
| 14 | `github.com` | GitHub / Microsoft | Tech Limitations | Yes | Token Req | Via API | Yes | `permission_required` | Web scraping barred; use authenticated GitHub API |
| 15 | `news.ycombinator.com` | Y Combinator | Buyer-Pain Signals | Yes | Firebase | Via API | Yes | `approved_manual_only` | Manual reading; use Firebase API if automating |
| 16 | `www.reddit.com` | Reddit, Inc. | Buyer-Pain Signals | Yes | Dev Agrmt | Via API | Yes | `permission_required` | Commercial Data API agreement required |
| 17 | `www.trustradius.com` | TrustRadius, Inc. | Category Directory | Read only| No | Blocked | No | `prohibited` | Terms forbid automated extraction & scoring copy |
| 18 | `www.g2.com` | G2.com, Inc. | Category Directory | Read only| Vendor | Blocked | No | `prohibited` | Terms strictly ban scraping; bot challenges |
| 19 | `www.capterra.com` | Gartner, Inc. | Category Directory | Read only| Vendor | Blocked | No | `prohibited` | Terms forbid directory harvesting |
| 20 | `www.linkedin.com` | LinkedIn / MSFT | Category Directory | Read only| Partner | Blocked | No | `prohibited` | Section 8.2 bans scraping; strictly excluded |

---

## 7. Operational Guidelines for Future Automation

1. **No Automation Without Source Approval:** An engineer or agent must never run automated extraction scripts against hostnames classified as `approved_manual_only`, `permission_required`, or `prohibited`.
2. **Transparent Identity:** If automated polling is approved on `posthog.com`, the request must supply:
   ```text
   User-Agent: GeekyGadgetsIntelligenceBot/1.0 (+https://geekygadgets.in/bot; research@geekygadgets.in)
   ```
3. **Respect Rate Limits:** Max 1 request per second. Stop on HTTP 429 or 403.
4. **Phase 1.1 Scope Boundary:** **No automated extraction code is implemented in this phase.** All 30 initial profiles will be researched manually.
