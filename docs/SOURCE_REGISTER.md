# Public Source Register & Data Permission Assessment

**Document:** `docs/SOURCE_REGISTER.md`  
**Phase:** Phase 1.1: Public-Source-First Research Foundation  
**Version:** 1.0.0  
**Date Evaluated:** 11 November 2026  
**Status:** Approved Reference  
**Scope:** Evaluation of public data sources across official software vendors, technology adoption signals, buyer-pain discussions, and category research platforms.

---

## 1. Executive Summary & Source Policy

GeekyGadgets Intelligence follows an **evidence-before-claims, public-source-first** methodology. This register documents the permissions, collection methods, and legal/contractual constraints for candidate data sources.

### Core Principles
1. **Public accessibility $\neq$ automated collection permission:** A permissive `robots.txt` does not grant a licence to scrape, bulk-store, or republish copyrighted text or proprietary databases.
2. **Strict exclusions enforced:** No automated scraping of LinkedIn, G2, search engine result pages (SERPs), login-walled platforms, or paywalled sites. No CAPTCHA or anti-bot circumvention under any circumstances.
3. **Claim-level evidence:** Facts must be attributed to primary sources with recorded verification dates and confidence tiers.
4. **Privacy by default:** Zero collection of personally identifiable information (PII), personal emails, phone numbers, employee rosters, or candidate profiles.

### Source Decision Taxonomy
Every evaluated domain receives one of five explicit determinations:
- `approved_automated`: Domain permits conservative, rate-limited automated polling of public metadata/documentation under documented robots rules and terms.
- `approved_manual_only`: Domain is suitable for human researcher verification and note-taking; automated scraping is legally or contractually restricted.
- `permission_required`: Source requires written authorization, developer agreement, or commercial data licence prior to collection.
- `prohibited`: Source explicitly prohibits data extraction in its Terms of Service, utilizes anti-bot protections, or presents unacceptable legal/privacy risk.
- `unknown`: Terms or robots directives are ambiguous or unverified; default posture is to treat as restricted until reviewed.

---

## 2. Category A: Official Software & Vendor Information

Official vendor domains provide primary, authoritatively documented facts regarding positioning, feature capabilities, pricing tiers, API specifications, and regional billing.

### 2.1 Zoho Corporation (`zoho.com`)
- **Domain:** `zoho.com`
- **Exact URLs:**
  - Product Home: `https://www.zoho.com/crm/`
  - Pricing: `https://www.zoho.com/crm/zohocrm-pricing.html`
  - Developer & API Docs: `https://www.zoho.com/crm/developer/docs/api/v6/`
  - Terms of Service: `https://www.zoho.com/terms.html`
  - Robots.txt: `https://www.zoho.com/robots.txt`
- **Source Owner:** Zoho Corporation Pvt. Ltd. (Chennai, India / Pleasanton, CA, USA)
- **Source Category:** Category A — Official Vendor Information
- **Robots.txt Analysis:** `robots.txt` allows public crawling of marketing and documentation (`Allow: */crm/lp/`, `Allow: /.well-known/`). Specific disallows apply to user accounts (`/unsubscribe*`, `*/t/`, internal consoles).
- **Access Controls:** Public pages require no authentication. App dashboard requires login.
- **Official API / Feed:** Robust public REST API (v6) with comprehensive developer documentation.
- **Permitted Collection Method:** `approved_automated` for public pricing and API documentation; `approved_manual_only` for unstructured marketing pages.
- **Commercial & Reuse Terms:** Public facts, pricing numbers, and API schemas may be documented and compared; direct wholesale duplication of marketing prose or trademarks is prohibited.
- **Attribution & Privacy:** Attribute claims to Zoho Corporation; no personal data collected.
- **Crawl Limits:** Max 1 request per second; respect 429/503 retry headers.
- **Date Checked:** 11 November 2026
- **Final Decision:** `approved_automated` (Public pricing & developer documentation endpoints only)

### 2.2 Apollo.io (`apollo.io`)
- **Domain:** `apollo.io`
- **Exact URLs:**
  - Product Home: `https://www.apollo.io/`
  - Pricing: `https://www.apollo.io/pricing`
  - Developer Docs: `https://docs.apollo.io/`
  - Terms of Service: `https://www.apollo.io/terms`
  - Robots.txt: `https://www.apollo.io/robots.txt`
- **Source Owner:** ZenProspect, Inc. dba Apollo.io (San Francisco, CA, USA)
- **Source Category:** Category A — Official Vendor Information
- **Robots.txt Analysis:** Disallows tracking query strings (`Disallow: /*utm_`, `/*ref=`, `/*source=`). Public marketing and documentation are not disallowed.
- **Access Controls:** Public pricing and documentation open. Prospect database and lead search require paid user authentication.
- **Official API / Feed:** Official REST API available via API keys (`docs.apollo.io`).
- **Permitted Collection Method:** `approved_manual_only` for product capabilities, pricing plans, and documented features.
- **Commercial & Reuse Terms:** Terms strictly prohibit crawling or scraping the underlying B2B database or prospect records. Documenting plan structures and publicly listed subscription prices is permitted.
- **Attribution & Privacy:** Attribute facts to Apollo.io; zero scraping of Apollo contact or company directories.
- **Crawl Limits:** N/A (Manual only).
- **Date Checked:** 11 November 2026
- **Final Decision:** `approved_manual_only` (Automated extraction prohibited to prevent accidental contact database harvesting)

### 2.3 Smartlead.ai (`smartlead.ai`)
- **Domain:** `smartlead.ai` (redirects to `www.smartlead.ai`)
- **Exact URLs:**
  - Product Home: `https://smartlead.ai/`
  - Pricing: `https://smartlead.ai/pricing`
  - Developer & API Docs: `https://api.smartlead.ai/reference/`
  - Terms of Service: `https://smartlead.ai/terms-and-conditions`
  - Robots.txt: `https://www.smartlead.ai/robots.txt`
- **Source Owner:** Smartlead Inc. (Delaware, USA)
- **Source Category:** Category A — Official Vendor Information
- **Robots.txt Analysis:** Explicitly allows public browsing (`Allow: /`, `Allow: /?via=`) while disallowing raw query variations (`Disallow: /*?*`). Includes explicit `Content-Signal: ai-train=yes, search=yes`.
- **Access Controls:** Public pricing and API documentation require no login.
- **Official API / Feed:** Official REST API documentation hosted on ReadMe (`api.smartlead.ai/reference/`).
- **Permitted Collection Method:** `approved_automated` for public pricing and API documentation; `approved_manual_only` for general product claims.
- **Commercial & Reuse Terms:** Analysis of plan limits, mailbox quotas, and API parameters permitted; brand trademarks and marketing assets protected.
- **Attribution & Privacy:** Factual attribution required; no personal data involved.
- **Crawl Limits:** 1 request per second; standard polite crawler delay.
- **Date Checked:** 11 November 2026
- **Final Decision:** `approved_automated` (Public pricing & ReadMe API reference)

### 2.4 Customer.io (`customer.io`)
- **Domain:** `customer.io`
- **Exact URLs:**
  - Product Home: `https://customer.io/`
  - Pricing: `https://customer.io/pricing/`
  - Developer Docs: `https://customer.io/docs/api/`
  - Terms of Service: `https://customer.io/legal/terms/`
  - Robots.txt: `https://customer.io/robots.txt`
- **Source Owner:** Peaberry Software, Inc. dba Customer.io (Portland, OR, USA)
- **Source Category:** Category A — Official Vendor Information
- **Robots.txt Analysis:** Standard disallow on `/api` and `/studio` app endpoints. Public documentation and pricing pages permitted (`Content-Signal: search=yes, ai-input=yes, ai-train=yes`).
- **Access Controls:** Public site open; customer data portal authenticated.
- **Official API / Feed:** Extensive public developer documentation and API reference.
- **Permitted Collection Method:** `approved_automated` for documentation, integration guides, and pricing tiers.
- **Commercial & Reuse Terms:** Permitted for factual comparative analysis. Original descriptive text must be summarized.
- **Attribution & Privacy:** Fully attributed; zero personal data collected.
- **Crawl Limits:** Standard 1 request per second with exponential backoff on errors.
- **Date Checked:** 11 November 2026
- **Final Decision:** `approved_automated` (Public pricing & developer documentation)

### 2.5 Make / Celonis (`make.com`)
- **Domain:** `make.com`
- **Exact URLs:**
  - Product Home: `https://www.make.com/en`
  - Pricing: `https://www.make.com/en/pricing`
  - Integrations Directory: `https://www.make.com/en/integrations`
  - API Documentation: `https://www.make.com/en/help/tools/make-api`
  - Terms of Service: `https://www.make.com/en/terms-and-conditions`
  - Robots.txt: `https://www.make.com/robots.txt`
- **Source Owner:** Celonis SE / Make (Prague, Czech Republic / New York, USA)
- **Source Category:** Category A — Official Vendor Information
- **Robots.txt Analysis:** Allows root and general content (`Allow: /`), disallows `/admin$`, `/ticket`, and authenticated redirect routes.
- **Access Controls:** Public pricing, app directory, and module documentation open without login.
- **Official API / Feed:** Public API for workflow orchestration and scenario management.
- **Permitted Collection Method:** `approved_automated` for the public integrations directory and pricing table; `approved_manual_only` for scenario blueprints.
- **Commercial & Reuse Terms:** Fact-level extraction of supported apps and module triggers/actions permitted; scraping user scenarios or private templates prohibited.
- **Attribution & Privacy:** Attribution to Make/Celonis; no personal data collected.
- **Crawl Limits:** 1 request every 2 seconds.
- **Date Checked:** 11 November 2026
- **Final Decision:** `approved_automated` (Public pricing & public apps directory)

### 2.6 PostHog (`posthog.com`)
- **Domain:** `posthog.com`
- **Exact URLs:**
  - Product Home: `https://posthog.com/`
  - Pricing Calculator: `https://posthog.com/pricing`
  - Developer & API Docs: `https://posthog.com/docs/api`
  - Public Handbook & Company Docs: `https://posthog.com/handbook`
  - Terms of Service: `https://posthog.com/terms`
  - Robots.txt: `https://posthog.com/robots.txt`
  - GitHub Repository: `https://github.com/PostHog/posthog`
- **Source Owner:** PostHog, Inc. (San Francisco, CA, USA / remote)
- **Source Category:** Category A — Official Vendor Information
- **Robots.txt Analysis:** Highly permissive (`Allow: /`). Disallows `/*.md$` for specific search engines.
- **Access Controls:** 100% open documentation, public pricing formula, and open-source codebase.
- **Official API / Feed:** Public REST API and open GitHub repository.
- **Permitted Collection Method:** `approved_automated` (Website, docs, and GitHub public metadata).
- **Commercial & Reuse Terms:** Open-source friendly. Pricing and documentation are public knowledge. Factual synthesis permitted.
- **Attribution & Privacy:** Attributed to PostHog, Inc.
- **Crawl Limits:** Standard polite rate limit (1 req/sec).
- **Date Checked:** 11 November 2026
- **Final Decision:** `approved_automated`

### 2.7 HubSpot (`hubspot.com`)
- **Domain:** `hubspot.com`
- **Exact URLs:**
  - Product Home: `https://www.hubspot.com/products/crm`
  - Pricing: `https://www.hubspot.com/pricing/crm`
  - App Marketplace: `https://ecosystem.hubspot.com/marketplace/apps`
  - Developer Documentation: `https://developers.hubspot.com/docs/`
  - Terms of Service: `https://legal.hubspot.com/terms-of-service`
  - Robots.txt: `https://www.hubspot.com/robots.txt`
- **Source Owner:** HubSpot, Inc. (Cambridge, MA, USA)
- **Source Category:** Category A — Official Vendor Information
- **Robots.txt Analysis:** Detailed disallow list for trial funnels, internal portals, and user forms. Public marketplace, pricing, and developer documentation are crawlable.
- **Access Controls:** Public pricing, API documentation, and app directory open without authentication.
- **Official API / Feed:** Extensive developer API platform (`developers.hubspot.com`).
- **Permitted Collection Method:** `approved_manual_only` for pricing tiers and feature matrices; `approved_automated` for developer API references.
- **Commercial & Reuse Terms:** Terms forbid scraping customer data or duplicating marketplace listings wholesale. Factual reference to plan limits and API capabilities permitted.
- **Attribution & Privacy:** Attributed to HubSpot; zero personal data.
- **Crawl Limits:** 1 request per 2 seconds.
- **Date Checked:** 11 November 2026
- **Final Decision:** `approved_manual_only` (Pricing matrices frequently feature dynamic bundles and packaging changes requiring human verification)

---

## 3. Category B: Public Technology Adoption Signals

Public adoption signals help establish whether a product is actively discussed or sought in production environments. These signals are indicators, not certified stack audits.

### 3.1 Company-Owned Career Portals (e.g., `boards.greenhouse.io`, `jobs.lever.co`, direct `/careers`)
- **Domain:** `boards.greenhouse.io`, `jobs.lever.co`, direct company websites (`chargebee.com/careers`, `browserstack.com/careers`)
- **Source Owner:** Individual hiring companies and applicant tracking systems (Greenhouse Software, Inc. / Lever, Inc.)
- **Source Category:** Category B — Public Technology Adoption Signals
- **Robots.txt & Terms Analysis:** Greenhouse and Lever terms prohibit unauthorized third-party automated scraping, resume harvesting, and job board mirroring. Direct company-hosted `/careers` pages vary.
- **Access Controls:** Job listings are publicly viewable without login.
- **Official API / Feed:** Greenhouse and Lever provide official Job Board APIs for company-authorized career site publishing, but not open public scraping feeds.
- **Permitted Collection Method:** `approved_manual_only` (Direct inspection of company career pages).
- **Commercial & Reuse Terms:** Facts regarding required tool competencies in public job listings may be noted as hiring requirements. Copying entire job descriptions or collecting recruiter/applicant data is prohibited.
- **Attribution & Privacy Risk:** **HIGH RISK OF PII EXPOSURE.** Must strictly record only the organization name, public URL, observation date, and named software competency (e.g., "HubSpot CRM"). Absolutely no recruiter names, hiring manager emails, or applicant details.
- **Signal Classification:** `Hiring requirement` (Establishes that the organization is recruiting skills in a tool; does NOT prove current production deployment).
- **Date Checked:** 11 November 2026
- **Final Decision:** `approved_manual_only` (Automated extraction prohibited to ensure zero PII ingestion)

### 3.2 Official Customer Case Study Pages (e.g., `zoho.com/customers/`, `customer.io/customers/`)
- **Domain:** Official vendor domains
- **Source Owner:** Software vendors and participating client organizations
- **Source Category:** Category B — Public Technology Adoption Signals
- **Robots.txt & Terms Analysis:** Open marketing pages subject to standard vendor site terms.
- **Access Controls:** Publicly accessible.
- **Official API / Feed:** None.
- **Permitted Collection Method:** `approved_manual_only` (Human synthesis of customer story claims).
- **Commercial & Reuse Terms:** Summarizing the reported customer engagement is permitted; republishing full customer quotes, images, or client logos is prohibited.
- **Attribution & Privacy Risk:** Disclose the vendor source; avoid naming individual customer employees.
- **Signal Classification:** `Vendor customer claim` or `Public customer deployment` (Establishes a past commercial relationship; does not establish independent verification, company-wide adoption, or current usage).
- **Date Checked:** 11 November 2026
- **Final Decision:** `approved_manual_only`

### 3.3 Public Technical & Engineering Blogs (e.g., `engineering.chargebee.com`, `posthog.com/blog`)
- **Domain:** Individual corporate engineering publications
- **Source Owner:** Publishing engineering/operations teams
- **Source Category:** Category B — Public Technology Adoption Signals & Implementation References
- **Robots.txt & Terms Analysis:** Generally open under standard copyright. RSS/Atom feeds frequently provided.
- **Access Controls:** Public access.
- **Official API / Feed:** Standard RSS/Atom feeds.
- **Permitted Collection Method:** `approved_manual_only` for architectural takeaways; RSS feed monitoring where available.
- **Commercial & Reuse Terms:** Factual architectural learnings may be documented with attribution; full text must not be reproduced.
- **Attribution & Privacy Risk:** Low risk when focusing strictly on technical architecture; cite original post URL and authoring company.
- **Signal Classification:** `Technical implementation reference` (Establishes that an engineering or RevOps team implemented a specific workflow).
- **Date Checked:** 11 November 2026
- **Final Decision:** `approved_manual_only`

### 3.4 Public Conference Proceedings & Industry Communities (e.g., SaaSBoomi public blog)
- **Domain:** `saasboomi.org`
- **Source Owner:** SaaSBoomi (Pay It Forward Foundation, India)
- **Source Category:** Category B & C — Ecosystem Signals & Operational Insights
- **Robots.txt & Terms Analysis:** Public blog and knowledge base open for community reading.
- **Access Controls:** Open access on public articles; member portal closed.
- **Official API / Feed:** Public RSS feed available.
- **Permitted Collection Method:** `approved_manual_only`.
- **Commercial & Reuse Terms:** Community knowledge sharing; ideas and recurring operational challenges may be cited with attribution. No bulk copying of editorial guides.
- **Attribution & Privacy Risk:** Low. Cite SaaSBoomi knowledge resources.
- **Signal Classification:** `Technical implementation reference` / `Public industry insight`.
- **Date Checked:** 11 November 2026
- **Final Decision:** `approved_manual_only`

---

## 4. Category C: Public Buyer-Pain Signals

Buyer-pain signals capture recurring operational bottlenecks, integration pitfalls, and unexpected cost drivers.

### 4.1 Vendor Community & Support Forums (e.g., `community.hubspot.com`, `help.zoho.com/portal/en/community`)
- **Domain:** `community.hubspot.com`, `help.zoho.com`
- **Source Owner:** Respective software vendors
- **Source Category:** Category C — Public Buyer-Pain Signals
- **Robots.txt & Terms Analysis:** Public threads are indexable by search engines, but terms strictly forbid bulk automated scraping, user profile mining, or contact scraping.
- **Access Controls:** Reading public threads is open; posting requires account.
- **Official API / Feed:** None for public data scraping.
- **Permitted Collection Method:** `approved_manual_only` (Manual reading and thematic syntheses of recurring technical issues).
- **Commercial & Reuse Terms:** Categorizing recurring software limitations (e.g., "two-way sync latency between CRM and outreach tool") is permitted. Storing verbatim user posts or usernames is prohibited.
- **Attribution & Privacy Risk:** **MEDIUM TO HIGH PII RISK.** Community posts contain user handles, personal avatars, and company affiliations. The research protocol strictly forbids recording user names or personal identifiers. Only the underlying functional pain point is logged.
- **Signal Classification:** `Public buyer pain observation`
- **Date Checked:** 11 November 2026
- **Final Decision:** `approved_manual_only` (Zero scraping permitted)

### 4.2 Public Issue Trackers & Open-Source Repositories (e.g., `github.com/PostHog/posthog/issues`)
- **Domain:** `github.com`
- **Source Owner:** GitHub, Inc. / repository owners
- **Source Category:** Category C — Technical Limitations & Integration Pain Signals
- **Robots.txt & Terms Analysis:** GitHub terms restrict automated scraping of GitHub.com pages without using the official GitHub REST/GraphQL API. API usage is rate-limited and requires token authentication.
- **Access Controls:** Public repositories open.
- **Official API / Feed:** Official GitHub REST API.
- **Permitted Collection Method:** `approved_manual_only` or official GitHub API within rate limits.
- **Commercial & Reuse Terms:** Reviewing documented software bugs, connector edge cases, and SDK limitations for factual analysis is permitted.
- **Attribution & Privacy Risk:** Low when recording software issue topics rather than contributor identities.
- **Signal Classification:** `Technical limitation reference`
- **Date Checked:** 11 November 2026
- **Final Decision:** `approved_manual_only` (or authenticated official GitHub API for issue title tracking)

---

## 5. Category D: Competitor & Category Research Platforms

Independent directories and research platforms must be evaluated to understand existing market coverage, while rigorously respecting IP and terms.

### 5.1 G2 (`g2.com`)
- **Domain:** `g2.com`
- **Exact URLs:** `https://www.g2.com/`, `https://www.g2.com/static/terms`
- **Source Owner:** G2.com, Inc. (Chicago, IL, USA)
- **Source Category:** Category D — Competitor / Review Platform
- **Robots.txt Analysis:** Heavy disallow list (over 240 rules); explicit disallows on review parameters (`/*?focus_review*`, `/*&focus_review*`).
- **Terms of Service:** Section 8 explicitly states: *"You may not access or use the Services for any competitive purpose or to copy, scrape, spider, or crawl any portion of the Services or its content, nor may you mirror or frame any portion of the Services without G2's express written consent."*
- **Access Controls:** Cloudflare Turnstile / anti-bot challenge active.
- **Official API / Feed:** Commercial data API exists for paying enterprise vendors only.
- **Permitted Collection Method:** **PROHIBITED.** Zero automated collection. Zero manual copying of review text, ratings, satisfaction scores, or proprietary G2 Grid coordinates.
- **Commercial & Reuse Terms:** Prohibited without written commercial licence.
- **Date Checked:** 11 November 2026
- **Final Decision:** `prohibited`

### 5.2 Capterra / Gartner Digital Markets (`capterra.com`)
- **Domain:** `capterra.com`
- **Exact URLs:** `https://www.capterra.com/`, `https://www.capterra.com/legal/terms/`
- **Source Owner:** Gartner, Inc. (Stamford, CT, USA)
- **Source Category:** Category D — Competitor / Software Directory
- **Robots.txt Analysis:** Disallows search combinations, PPC click trackers, and comparative matrices.
- **Terms of Service:** Explicitly prohibits automated extraction, screen scraping, or commercial republication of software reviews and directory categorization.
- **Access Controls:** Bot detection present.
- **Official API / Feed:** Commercial vendor portal only.
- **Permitted Collection Method:** **PROHIBITED.**
- **Date Checked:** 11 November 2026
- **Final Decision:** `prohibited`

### 5.3 LinkedIn (`linkedin.com`)
- **Domain:** `linkedin.com`
- **Exact URLs:** `https://www.linkedin.com/`, `https://www.linkedin.com/legal/user-agreement`
- **Source Owner:** LinkedIn Corporation / Microsoft Corporation (Sunnyvale, CA, USA)
- **Source Category:** Category B/D — Professional Network & Job Listings
- **Robots.txt Analysis:** Disallows over 4,300 path variations; specifically disallows AI-training bots and unofficial crawlers across all profile and search directories.
- **Terms of Service:** Section 8.2 strictly prohibits developing or using software, scripts, crawlers, or browser plugins to scrape member profiles, posts, job listings, or company pages.
- **Access Controls:** Stringent authentication walls, IP rate limits, and bot detection.
- **Official API / Feed:** Official LinkedIn APIs exist for authorized partners and enterprise marketing/recruiting solutions; open scraping is strictly barred.
- **Permitted Collection Method:** **PROHIBITED.** No scraping of job listings, company headcounts, or employee profiles.
- **Date Checked:** 11 November 2026
- **Final Decision:** `prohibited` (Any public hiring signal must be sourced from company-owned career websites directly, never LinkedIn)

---

## 6. Comprehensive Source Decision Register

| # | Source Domain | Owner | Category | Permitted Method | Commercial Reuse | PII Risk | Final Source Decision | Operational Condition |
|---|---|---|---|---|---|---|---|---|
| 1 | `zoho.com` | Zoho Corp. | Official Vendor | Automated / Manual | Factual only | None | `approved_automated` | Rate limit 1 req/sec; pricing & API docs only |
| 2 | `apollo.io` | ZenProspect, Inc. | Official Vendor | Manual only | Factual only | None | `approved_manual_only` | No prospect database harvesting |
| 3 | `smartlead.ai` | Smartlead Inc. | Official Vendor | Automated / Manual | Factual only | None | `approved_automated` | Follow redirect to www; 1 req/sec |
| 4 | `customer.io` | Peaberry Software | Official Vendor | Automated / Manual | Factual only | None | `approved_automated` | Respect robots rules; public docs only |
| 5 | `make.com` | Celonis SE / Make | Official Vendor | Automated / Manual | Factual only | None | `approved_automated` | Public app directory & pricing only |
| 6 | `posthog.com` | PostHog, Inc. | Official Vendor | Automated / Manual | Open / Factual | None | `approved_automated` | Public docs, pricing & GitHub metadata |
| 7 | `hubspot.com` | HubSpot, Inc. | Official Vendor | Manual only | Factual only | None | `approved_manual_only` | Complex dynamic pricing; verify manually |
| 8 | Company Career Sites | Individual Employers | Adoption Signals | Manual only | Factual signals | High | `approved_manual_only` | Zero PII; record organization signal only |
| 9 | Vendor Case Studies | Respective Vendors | Adoption Signals | Manual only | Summary only | None | `approved_manual_only` | Attribute as vendor claims, not tested |
| 10 | Engineering Blogs | Tech Companies | Tech Implementation | Manual only | Paraphrase only | Low | `approved_manual_only` | Technical references only; cite original URL |
| 11 | `saasboomi.org` | SaaSBoomi | Ecosystem Insights | Manual only | Attribution req. | None | `approved_manual_only` | Community insights; cite source |
| 12 | Support Communities | Respective Vendors | Buyer-Pain Signals | Manual only | Paraphrase only | Med-High | `approved_manual_only` | Zero user handles or PII; log pain topics only |
| 13 | GitHub Issues | Repository Owners | Tech Limitations | Manual / API | Factual only | Low | `approved_manual_only` | Use official API; focus on technical bugs |
| 14 | `g2.com` | G2.com, Inc. | Competitor / Reviews | Prohibited | Prohibited | High | `prohibited` | Terms forbid automated extraction |
| 15 | `capterra.com` | Gartner, Inc. | Competitor / Reviews | Prohibited | Prohibited | High | `prohibited` | Terms forbid scraping and republication |
| 16 | `linkedin.com` | LinkedIn Corp. | Professional Network | Prohibited | Prohibited | High | `prohibited` | Terms explicitly bar scraping; excluded |

---

## 7. Operational Guidelines for Future Collection

1. **No Automation Without Approval:** An engineer or agent must never run a script against a domain marked `approved_manual_only`, `permission_required`, or `prohibited`.
2. **Transparent User-Agent:** When executing approved automated collection on `approved_automated` domains, the request must include:
   ```text
   User-Agent: GeekyGadgetsIntelligenceBot/1.0 (+https://geekygadgets.in/bot; research@geekygadgets.in)
   ```
3. **Respect Rate Limits & Errors:** If an HTTP 429 (Too Many Requests) or 403 (Forbidden) occurs, immediately stop collection for that domain and alert the research supervisor.
4. **Data Verification Cadence:**
   - Pricing & plan limits: Rechecked quarterly.
   - API endpoints & connector schemas: Rechecked semi-annually.
   - Company identity & headquarters: Rechecked annually.
