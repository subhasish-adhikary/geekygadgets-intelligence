# Public Source Register & Data Permission Assessment

**Document:** `docs/SOURCE_REGISTER.md`  
**Phase:** Phase 1 & Phase 2: Public-Source-First Research Foundation & Phase 2 Source Permission Assessment  
**Version:** 1.4.6 (Post-Phase 2 `WP-C1`/`WP-C2` Canonical Documentation Hostname Closure; Section 6 baseline table retained at 78 rows for pipeline compatibility)
**Date Evaluated:** 14 November 2026  
**Date Updated:** 7 December 2026
**Status:** Active / Phase 2 Preparation Underway (30-Product Universe Assessed; Brevo Retained Gated Pending Terms Verification; Factors Legacy Docs Unknown)  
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
- **Manual Research:** Encompasses two distinct operational subactivities conducted via a standard web browser:
  - *Human Viewing:* Visual inspection and reading of publicly accessible pages without automated tooling.
  - *Manual Recording:* Factual note-taking, manual transcription, and capturing information.
  These two subactivities are evaluated distinctly within Dimension 1 to ensure that human viewing permission is never conflated with permission to manually record or extract facts.
- **Public API Access:** Programmatic query access via documented, official vendor API endpoints.
- **Automated Monitoring:** Lightweight HTTP HEAD/GET polling of specific URLs for change detection (e.g. hash diffing).
- **Automated Extraction:** Automated DOM parsing and bulk data scraping of web pages.
- **Factual Storage:** Storing factual data points (prices, features, dates) in the research repository.
- **Commercial Republication:** Publishing synthesized comparisons and research reports derived from factual findings.

Allowed dimension states: `Allowed`, `Conditional`, `Restricted`, `Permission required`, `Prohibited`, `Unknown`, `Not applicable`.

- **Conditional:** The operational activity is permitted strictly for the specifically documented purpose and scope, and is not active until all stated prerequisites are satisfied. The qualifying condition must be explicit, verifiable, and documented. Conditional internal research approval does not imply or grant permission for commercial republication.

### 1.3 Source Decision Taxonomy & Reconciled Inventory
Every evaluated source hostname receives one of five explicit determinations governing automated website collection:
- `approved_automated`: Hostname-level approval for automated collection of public website content, such as page monitoring or extraction, when the exact method and scope are affirmatively permitted under applicable terms or an affirmative licence. (Important distinctions: Permission to use an official API or RSS/feed endpoint is assessed separately in the API Governance Register; API or RSS/feed permission does not automatically approve automated website monitoring or extraction. A hostname can remain `approved_manual_only` or `permission_required` for website research while a separately documented API/feed method is permitted for a narrow purpose. An authenticated account-holder API is not a public research API, and no website scraping permission is ever inferred from API access.)
- `approved_manual_only`: Hostname is classified for human researcher inspection only; automated website extraction and scraping are contractually restricted, technically blocked, or operationally unsuited. This hostname-level label does **not** independently authorize copying, caching, recording, or retaining source-derived facts. The separate `Factual Storage` dimension governs whether specific facts may be recorded. An approved official API or RSS feed (documented in Section 6.1) does not grant permission for automated website scraping.
- `permission_required`: Source requires a commercial developer agreement, written consent, or authenticated API licence prior to automated querying.
- `prohibited`: Source explicitly prohibits data extraction in its Terms of Service, utilizes anti-bot challenges, or presents unacceptable legal/privacy risk.
- `unknown`: Terms or robots directives are ambiguous or unverified; default posture is to treat as restricted.

#### Reconciled Hostname Inventory (78 Unique Source Hostnames)
The assessed inventory comprises **78 unique source hostnames** (41 baseline & Phase 1 hostnames + 36 Phase 2 candidate and canonical destination hostnames + 1 canonical legal hostname `legal.hubspot.com`):

| Category | Total Hostnames | `approved_automated` | `approved_manual_only` | `permission_required` | `prohibited` | `unknown` |
|---|---|---|---|---|---|---|
| **Category A: Official Vendor Info** | 65 | 0 | 62 | 0 | 0 | 3 (`www.brevo.com`, `developers.brevo.com`, `docs.factors.ai`) |
| **Category B: Technology Adoption Signals** | 5 | 0 | 5 | 0 | 0 | 0 |
| **Category C: Buyer-Pain & Tech Limitations** | 4 | 0 | 2 | 2 (`github.com`, `www.reddit.com`) | 0 | 0 |
| **Category D: Category Research & Directories** | 4 | 0 | 0 | 0 | 4 (`www.g2.com`, `www.capterra.com`, `www.trustradius.com`, `www.linkedin.com`) | 0 |
| **Total** | **78** | **0** | **69** | **2** | **4** | **3** |

Category A comprises 65 exact hostnames: 28 original/Phase 1 official vendor hostnames, plus 36 Phase 2 candidate and canonical destination hostnames across CRM, Prospecting, Outbound, Marketing Automation, Workflow, and Analytics, plus canonical legal hostname `legal.hubspot.com`. Three hostnames remain `unknown`: `www.brevo.com` and `developers.brevo.com` (due to broad intelligent agent restrictions and scraping bans in Brevo Terms of Use Section 5.4 and 8.2), and `docs.factors.ai` (due to SSL certificate mismatch and HTTP 404, with active documentation canonically hosted at `help.factors.ai`).

**Taxonomy Reconciliation: Hostname-Level Decision vs. API/Feed Governance:**
- `saasboomi.org` is classified as `approved_manual_only` at the hostname level because automated full-text website extraction is restricted by community policy, even though polling its official public RSS feed for article metadata is permitted (`Supports Public Research: Yes (via RSS)` in Section 6.1).
- `news.ycombinator.com` is classified as `approved_manual_only` at the hostname level because HTML screen-scraping of website pages is barred, while querying its official public Firebase REST API is permitted (`Supports Public Research: Yes` in Section 6.1).
- `github.com` is classified as `permission_required` at the hostname level because automated scraping of web pages is strictly prohibited, while querying public repository metadata requires and is governed by GitHub REST/GraphQL API terms and personal access tokens (`Supports Public Research: Yes` in Section 6.1).
- In all cases, API or feed access is strictly method-specific and does not confer hostname-level `approved_automated` status for website extraction.

### 1.4 Approved Subdomain Mappings
To maintain deterministic hostname resolution without losing granular domain provenance or silently merging distinct hostnames into root domains, official documentation and API subdomains are explicitly registered in the mapping below:

| Subdomain Hostname | Parent Registered Hostname | Entity / Purpose | Operational Permission Status |
|---|---|---|---|
| `docs.apollo.io` | `www.apollo.io` | Official Apollo Developer Documentation Portal | `approved_manual_only` |
| `api.smartlead.ai` | `www.smartlead.ai` | Official Smartlead REST API Reference Portal | `approved_manual_only` |
| `docs.customer.io` | `customer.io` | Official Customer.io Canonical Documentation Hostname (`WP-C1` PO decision; terms & rights assessment ongoing; no commercial republication clearance) | `approved_manual_only` |
| `docs.zapier.com` | `zapier.com` | Official Zapier Canonical Documentation Portal (`WP-C2` PO decision: preferred over `platform.zapier.com` redirect citations; Row 68 in Section 6) | `approved_manual_only` |

> **Canonical Documentation Provenance Note (`WP-C1` / `WP-C2`, `2026-12-07`):** Per Product Owner decisions recorded in [`docs/DECISIONS.md`](./DECISIONS.md) (`D-016`, `D-017`), `docs.customer.io` is added to the registered hostname inventory (`### 2.4.1`, `### 6.2`) for future factual documentation research where appropriate while remaining subject to the existing Customer.io rights assessment (`PENDING`, `ULQ-03` unresolved, zero commercial republication clearance), and `docs.zapier.com` (Row 68) is designated as the preferred canonical documentation source over `platform.zapier.com` redirect citations. Section 6 rows `1..78` (prior to `### 6.1`) remain unchanged to preserve existing deterministic build/validator parity.

**Deterministic Hostname Validation Rule:**
1. Parse every `exact_source_url` using a standard URL parser (e.g. `new URL(url).hostname`).
2. Extract the exact hostname.
3. Compare the extracted hostname against the 78 registered source records in the comprehensive decision register (Section 6), with all official documentation and API subdomains explicitly recognized as first-class registered records.
4. Check the hostname's permission status.
5. Reject unregistered hostnames. Do not rely on substring matching or silent root-domain merging.

> [!IMPORTANT]
> **Operational Policy for Initial 30 Products:**  
> All profiling for the initial 30 software products will be conducted **100% manually** by human researchers. Zero automated web scraping or crawler infrastructure will be built or run during Phase 1 and Phase 2.

---

## 2. Category A: Official Software & Vendor Information (64 Hostnames)

Official vendor hostnames provide primary, documented facts regarding positioning, feature capabilities, pricing tiers, API specifications, and regional billing. Category A includes 64 exact hostnames across the 30-product candidate universe and their canonical documentation destinations.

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
  - Developer & Product Docs (Canonical Documentation Destination): `https://docs.customer.io/` (replaces legacy `customer.io/docs/api/` redirect; see `### 2.4.1`)
  - Terms of Service: `https://customer.io/legal/terms-of-service/`
  - Case Studies: `https://customer.io/learn/case-studies/livestorm`
  - Robots.txt: `https://customer.io/robots.txt`
- **Terms of Service Analysis:** Customer.io Terms of Service govern platform usage; website terms prohibit unauthorized automated access, reproduction, or scraping of site assets. Canonical documentation hostname `docs.customer.io` (`WP-C1` PO decision, `2026-12-07`) remains subject to this existing rights assessment (`ULQ-03` unresolved; no commercial republication permission inferred and no publication clearance created).
- **Robots.txt Analysis:** Disallows app paths (`/api`, `/studio`). Public marketing and documentation open.
- **Access Controls:** Public pricing and docs open. CDP/App portal authenticated.
- **Official API / Feed:** Extensive public Track API and App API documentation (`https://docs.customer.io/`).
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

### 2.4.1 `docs.customer.io` (Canonical Documentation Hostname — `WP-C1` Closure)
- **Hostname:** `docs.customer.io`
- **Parent Registered Hostname:** `customer.io` (Row 6)
- **Source Owner:** Peaberry Software, Inc. dba Customer.io (Portland, OR, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Canonical Documentation Home: `https://docs.customer.io/`
  - Redirect Origin (legacy path preserved for provenance): `https://customer.io/docs/api/`
- **Terms & Governance Basis (`WP-C1`, `2026-12-07`):** Included in the registered hostname inventory per Product Owner decision (`docs/DECISIONS.md` D-016) as the canonical documentation hostname for future factual research where appropriate. All applicable terms and relevant provisions remain subject to the existing Customer.io rights assessment (`ULQ-03` preserved unchanged; `Customer.io` remains `PENDING`). Commercial republication permission is not inferred and no publication clearance is created.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Canonical documentation inspection for factual research where appropriate)
  - *Public API Access:* `Permission required` (Developer documentation portal; account-holder credentials govern workspace APIs)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Subject to existing Customer.io terms and `ULQ-03` assessment)
  - *Commercial Republication:* `Restricted` (No publication clearance)
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Registered canonical documentation hostname (`WP-C1` PO decision); commercial republication clearance remains `PENDING`.
- **Last Verified Date:** 2026-12-07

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

### 2.8 `www.freshworks.com`
- **Hostname:** `www.freshworks.com`
- **Source Owner:** Freshworks Inc. (San Mateo, CA, USA / Chennai, India)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product Home: `https://www.freshworks.com/crm/sales/`
  - Pricing: `https://www.freshworks.com/crm/sales/pricing/`
  - Terms of Service: `https://www.freshworks.com/terms/`
  - Robots.txt: `https://www.freshworks.com/robots.txt`
- **Terms of Service Analysis:** Section 5 of Freshworks Terms of Service (effective April 1, 2026) restricts "Customers" from using "Freshworks Technology" (which includes websites and published website content) for competitive intelligence and benchmarking. However, GeekyGadgets Intelligence does not access an authenticated Freshworks customer account or workspace, nor does it invoke the Freshsales API. Whether and how this Customer restriction applies to unauthenticated public-page visitors remains an unresolved legal question. Furthermore, there is an established legal distinction between human factual observation (recording prices and features) and copying protected creative or proprietary content. Accordingly, `approved_manual_only` is retained strictly as a limited operational research classification, accompanied by an explicit contractual-scope caveat.
- **Robots.txt Analysis:** Standard path exclusions for internal search, tracking endpoints, and user account consoles; public product and pricing routes are crawlable.
- **Access Controls & Technical Environment:** Cloudflare CDN is present; standard-browser requests succeed cleanly without challenges (no active anti-bot challenge was encountered). Public pricing, plan comparisons, and feature matrices are openly accessible without authentication.
- **Official API / Feed:** None on this hostname (see `developer.freshsales.io`).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Public pages only; subject to contractual-scope caveat)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted` (Contractual restriction on competitive scraping)
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Discrete original factual observations of pricing and feature availability only)
  - *Commercial Republication:* `Restricted` (Comparative editorial analysis; legal review required before commercial comparative publication)
- **Final Source Decision:** `approved_manual_only`
- **Operational Conditions & Safeguards:**
  1. Do not create or use a Freshworks customer account for competitive research.
  2. Do not invoke Freshsales APIs.
  3. Do not collect customer CRM data.
  4. Do not reproduce substantial website or documentation content.
  5. Require legal review before relying on comparative publication derived from Freshworks material.
  *(This classification does not assert that Freshworks terms affirmatively authorize competitive research on public pages.)*
- **Last Verified Date:** 2026-11-12

### 2.9 `developer.freshsales.io`
- **Hostname:** `developer.freshsales.io`
- **Source Owner:** Freshworks Inc.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - API Reference: `https://developer.freshsales.io/api/`
  - Developer Terms: `https://www.freshworks.com/terms/`
  - Robots.txt: `https://developer.freshsales.io/robots.txt`
- **Terms of Service Analysis:** Developer documentation is publicly readable. However, invoking documented REST API endpoints requires customer authentication (`Authorization: Token token=<api_key>`). Freshworks terms restrict Customer use of APIs for competitive benchmarking or harvesting CRM records. GeekyGadgets will not provision an API token or execute API calls against Freshsales endpoints.
- **Robots.txt Analysis:** Documentation paths are accessible.
- **Access Controls:** Public documentation is open; API calls require account token.
- **Official API / Feed:** Freshsales REST API.
  - *Authentication:* User API key header.
  - *Permitted Purpose:* Customer workspace integration and CRM data sync; **does not support public research**.
  - *Rate Limits:* Plan-tiered quotas (100–250 calls/min).
  - *Contractual Conditions:* Freshworks Terms of Service.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Inspecting public API schemas, parameters, and rate limits)
  - *Public API Access:* `Permission required` (Requires active customer account API key; not used for research)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Documented endpoint names, limits, and authentication types)
  - *Commercial Republication:* `Restricted` (Subject to Freshworks legal caveat)
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual inspection of public API documentation only. Zero API calls executed against Freshsales endpoints for research.
- **Last Verified Date:** 2026-11-12

### 2.10 `www.clay.com`
- **Hostname:** `www.clay.com`
- **Source Owner:** Clay Software, Inc. (New York, NY, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product Home: `https://www.clay.com/`
  - Pricing: `https://www.clay.com/pricing`
  - Terms of Service: `https://www.clay.com/terms`
  - Robots.txt: `https://www.clay.com/robots.txt`
- **Terms of Service Analysis:** Clay Terms of Service (updated November 1, 2026) impose strict contractual restrictions: users and subscribers may not use the Services, Marketplace Data, or Outputs to develop, train, or improve any competing data service, directory, enrichment product, or dataset. Browsing public marketing and pricing pages is permissible, but platform data, marketplace records, or outputs may not be used in research.
- **Robots.txt Analysis:** Disallows search, application app endpoints (`/app/*`), and onboarding funnels.
- **Access Controls & Technical Environment:** Webflow hosting with Cloudflare CDN; public pricing and feature marketing accessible without login via standard browsers.
- **Official API / Feed:** None on this hostname (see `developers.clay.com`).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Public pages only; substantial service-data restrictions)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Public credit pricing tiers and documented provider lists)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Public marketing and pricing inspection only. Strictly barred from using Clay application workspace, marketplace data, or AI enrichment outputs.
- **Last Verified Date:** 2026-11-12

### 2.11 `docs.clay.com`
- **Hostname:** `docs.clay.com`
- **Source Owner:** Clay Software, Inc.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Documentation URL: `https://docs.clay.com/`
  - Redirect Destination: `https://university.clay.com/`
  - Robots.txt: `https://docs.clay.com/robots.txt`
- **Terms of Service Analysis:** Governed by Clay general website terms.
- **Robots.txt & Technical Analysis:** Issues HTTP 301 Moved Permanently redirecting all incoming traffic to `https://university.clay.com/`.
- **Access Controls:** Public HTTP redirect.
- **Official API / Feed:** None.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Follows canonical redirect to `university.clay.com`)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Registered as an active canonical redirector.
- **Last Verified Date:** 2026-11-12

### 2.12 `university.clay.com`
- **Hostname:** `university.clay.com`
- **Source Owner:** Clay Software, Inc.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - University Home: `https://university.clay.com/`
  - Terms of Service: `https://www.clay.com/terms`
  - Robots.txt: `https://university.clay.com/robots.txt`
- **Terms of Service Analysis:** Governed by Clay general terms. Provides educational articles, video guides, and feature tutorials.
- **Robots.txt Analysis:** Standard educational LMS platform configuration; public tutorials are accessible.
- **Access Controls:** Public tutorials and guides accessible without login.
- **Official API / Feed:** None.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human review of documented features and integration tutorials)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Documented feature capabilities and setup steps)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual inspection of published tutorials only.
- **Last Verified Date:** 2026-11-12

### 2.13 `developers.clay.com`
- **Hostname:** `developers.clay.com`
- **Source Owner:** Clay Software, Inc.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Developer Platform: `https://developers.clay.com/`
  - Terms of Service: `https://www.clay.com/terms`
  - Robots.txt: `https://developers.clay.com/robots.txt`
- **Terms of Service Analysis:** Clay provides a documented Public API and CLI for programmatic workspace operations (Searches, Routines, Tables, Audiences, Signals). All API calls require an authenticated user API key or personal access token and are strictly scoped to the customer's workspace. (Note: Clay provides free tiers with starter credits, so operations are not restricted solely to paid tiers, but all API access requires account-scoped authentication.) Developer terms strictly forbid using the API or its outputs to extract data for competitive intelligence or external dataset compilation.
- **Robots.txt Analysis:** Public documentation paths open for indexing.
- **Access Controls:** Public documentation open. API endpoints require `X-Clay-Api-Key` authentication.
- **Official API / Feed:** Clay Public API & CLI.
  - *Authentication:* Clay API Key (`X-Clay-Api-Key`) or personal access token.
  - *Permitted Purpose:* Workspace table, audience, and workflow synchronization; **does not support public research or market data extraction**.
  - *Rate Limits:* Enforced per workspace.
  - *Contractual Conditions:* Clay Terms of Service.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Reading public API schemas, CLI commands, and technical specifications)
  - *Public API Access:* `Permission required` (Requires active Clay workspace account credentials)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (API architecture, CLI capabilities, and rate limit facts)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual review of developer documentation. No API keys provisioned; zero research calls made to Clay API/CLI.
- **Last Verified Date:** 2026-11-12

### 2.14 `instantly.ai`
- **Hostname:** `instantly.ai`
- **Source Owner:** Instantly Technologies Inc. (Claymont, DE, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product Home: `https://instantly.ai/`
  - Pricing: `https://instantly.ai/pricing`
  - Terms of Service: `https://instantly.ai/terms`
  - Robots.txt: `https://instantly.ai/robots.txt`
- **Terms of Service Analysis:** Section 4 of Instantly Terms of Service (updated November 10, 2026) restricts "Subscribers" from using the Platform or Service for competitive analysis, benchmarking, or developing a competing product. A clear legal distinction exists between contractual restrictions governing subscribers/authenticated service usage and the separate activity of an unauthenticated visitor manually reviewing publicly accessible marketing and pricing pages. GeekyGadgets Intelligence will not create an Instantly account, connect mailboxes, access Lead Finder, use warmup services, or invoke authenticated API endpoints. The subscriber restriction must not be presented as an unequivocal ban on unauthenticated public visitors, but commercial comparative publication requires ongoing legal review.
- **Robots.txt Analysis:** Excludes application paths (`/app/*`), login, and redirect query strings.
- **Access Controls & Technical Environment:** Cloudflare CDN is present; public marketing and pricing pages are accessible via standard web browser.
- **Official API / Feed:** None on this hostname (see `developer.instantly.ai`).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Public pages only; subscriber restrictions noted)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Documented tier costs, active lead counts, and mailbox allowances)
  - *Commercial Republication:* `Restricted` (Flagged for legal review prior to commercial publication)
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual public pricing inspection only. Strictly barred from creating an account or accessing Lead Finder/warmup service data.
- **Last Verified Date:** 2026-11-12

### 2.15 `developer.instantly.ai`
- **Hostname:** `developer.instantly.ai`
- **Source Owner:** Instantly Technologies Inc.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - API Reference: `https://developer.instantly.ai/`
  - Terms of Service: `https://instantly.ai/terms`
  - Robots.txt: `https://developer.instantly.ai/robots.txt`
- **Terms Analysis:** Public documentation describes REST API v2 endpoints for campaigns, analytics, accounts, and leads. API endpoints require account authentication (`Authorization: Bearer <api_key>`). Utilizing API credentials to extract campaign or platform performance benchmarks for commercial publication is restricted under subscriber terms. GeekyGadgets will not provision tokens or call the API.
- **Robots.txt Analysis:** Standard developer portal; public routes are crawlable.
- **Access Controls:** Public documentation is open; API calls require subscriber token.
- **Official API / Feed:** Instantly REST API v2.
  - *Authentication:* User Bearer Token.
  - *Permitted Purpose:* Managing campaigns, leads, and accounts within subscriber account; **does not support public research**.
  - *Rate Limits:* ~10 req/s.
  - *Contractual Conditions:* Instantly Terms of Service.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Documenting endpoint schemas, webhook payloads, and authentication models)
  - *Public API Access:* `Permission required` (Requires active customer account token; not used for research)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (API version, endpoint types, and rate limit documentation)
  - *Commercial Republication:* `Restricted` (Flagged for legal review prior to commercial publication)
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual inspection of public API v2 specifications only.
- **Last Verified Date:** 2026-11-12

### 2.16 `www.brevo.com`
- **Hostname:** `www.brevo.com`
- **Source Owner:** Brevo SAS (formerly Sendinblue; Paris, France / New York, NY, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product Home: `https://www.brevo.com/`
  - Pricing: `https://www.brevo.com/pricing/`
  - Terms of Use: `https://www.brevo.com/legal/termsofuse/`
  - Robots.txt: `https://www.brevo.com/robots.txt`
- **Terms of Service Analysis:** UNRESOLVED. During initial assessment, the canonical Terms of Use page at `www.brevo.com/legal/termsofuse/` could not be reliably retrieved and parsed due to dynamic geo-redirects and bot barriers. Under project governance, permission cannot be inferred from `robots.txt` or extrapolated from third-party summaries. Therefore, official contractual access terms remain unverified.
- **Robots.txt Analysis:** Accessible; disallows internal search, customer login, and tracking parameters.
- **Access Controls & Technical Environment:** Cloudflare enterprise protection with dynamic locale switching (`/en/`, `/fr/`, `/in/`); automated access to legal terms encountered challenges during initial evaluation.
- **Official API / Feed:** None on this hostname (see `developers.brevo.com`).
- **Permission Matrix:**
  - *Manual Research:* `Unknown` (Pending verified retrieval of Terms of Use)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Unknown`
  - *Automated Extraction:* `Unknown`
  - *Factual Storage:* `Unknown`
  - *Commercial Republication:* `Unknown`
- **Final Source Decision:** `unknown`
- **Internal Project Restrictions (GeekyGadgets Risk Governance):**
  Independent of Brevo's unverified contractual posture, project governance enforces strict operational restrictions:
  - No automated monitoring will be performed.
  - No automated extraction will be performed.
  - No authenticated API calls will be made.
  - No detailed Brevo profiling will begin.
  - No Brevo facts will be published until terms verification is complete.
  *(These restrictions reflect internal risk management, not confirmed contractual prohibitions by Brevo.)*
- **Operational Condition:** BLOCKED. Status remains `unknown` until official Terms of Use are inspected and verified.
- **Last Verified Date:** 2026-11-12

### 2.17 `developers.brevo.com`
- **Hostname:** `developers.brevo.com`
- **Source Owner:** Brevo SAS
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - API Reference: `https://developers.brevo.com/docs`
  - Terms of Service: `https://www.brevo.com/legal/termsofuse/`
  - Robots.txt: `https://developers.brevo.com/robots.txt`
- **Terms of Service Analysis:** UNRESOLVED. Governed by the parent legal agreement as `www.brevo.com`. Developer portal outlines REST API v3, API-key authentication, and tiered rate limits, but the overarching contractual conditions remain pending verification. Technical authentication requirements do not equate to contractual permission for research.
- **Robots.txt Analysis:** Public documentation paths open.
- **Access Controls:** ReadMe-hosted developer portal; documentation is publicly readable.
- **Official API / Feed:** Brevo REST API v3.
  - *Authentication:* API Key (v3) / OAuth 2.0.
  - *Permitted Purpose:* Multichannel transactional and marketing workflow sync for account holders; **terms verification pending**.
  - *Rate Limits:* Tiered hourly quotas.
  - *Contractual Conditions:* Brevo Terms of Use (verification pending).
- **Permission Matrix:**
  - *Manual Research:* `Unknown` (Pending terms verification)
  - *Public API Access:* `Unknown pending terms verification`
  - *Automated Monitoring:* `Unknown`
  - *Automated Extraction:* `Unknown`
  - *Factual Storage:* `Unknown`
  - *Commercial Republication:* `Unknown`
- **Final Source Decision:** `unknown`
- **Internal Project Restrictions (GeekyGadgets Risk Governance):**
  - No automated monitoring will be performed.
  - No automated extraction will be performed.
  - No authenticated API calls will be made.
  - No detailed Brevo profiling will begin.
  - No Brevo facts will be published until terms verification is complete.
- **Operational Condition:** BLOCKED. Status remains `unknown` until parent terms are verified.
- **Last Verified Date:** 2026-11-12

### 2.18 `www.pabbly.com`
- **Hostname:** `www.pabbly.com`
- **Source Owner:** Magnet Brains Software Technology Pvt. Ltd. (Bhopal, MP, India)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product Home: `https://www.pabbly.com/connect/`
  - Pricing: `https://www.pabbly.com/connect/pricing/`
  - Terms and Conditions: `https://www.pabbly.com/terms-conditions/`
  - Robots.txt: `https://www.pabbly.com/robots.txt`
- **Terms of Service Analysis:** Pabbly Terms and Conditions (updated October 22, 2026) prohibit the use of spiders, robots, crawlers, data mining tools, or automated software to navigate, copy, or monitor the website. However, standard navigation via generally available third-party web browsers is expressly permitted. Intellectual property provisions protect website text and graphics from copying.
- **Robots.txt Analysis:** Disallows search queries, affiliate redirect links (`/out/*`), and account administrative consoles.
- **Access Controls:** Public pricing tables (Free, Monthly, Annual, Lifetime) accessible via browser.
- **Official API / Feed:** None on this hostname (see `docs.pabbly.com`).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human browser inspection only)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Documented tier pricing, task allocation rules, and INR billing facts)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Human browser inspection only. Automated extraction and scraping tools are contractually barred.
- **Last Verified Date:** 2026-11-12

### 2.19 `docs.pabbly.com`
- **Hostname:** `docs.pabbly.com`
- **Source Owner:** Magnet Brains Software Technology Pvt. Ltd.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Integration Guide: `https://docs.pabbly.com/pabbly/doc/how-to-integrate-your-application-with-pabbly-connect-integration-guide.21`
  - Terms and Conditions: `https://www.pabbly.com/terms-conditions/`
  - Robots.txt: `https://docs.pabbly.com/robots.txt`
- **Terms Analysis:** Governed by Pabbly general terms. Provides technical documentation for third-party developers building custom webhook-based integration modules for Pabbly Connect.
- **Technical Classification:** Webhook-Based Integration Documentation. This guide details how to receive webhook POST payloads, trigger workflows, and register custom apps. It is not a dedicated public REST API for Pabbly Connect itself.
- **Robots.txt Analysis:** Documentation paths are accessible.
- **Access Controls:** Open web documentation.
- **Official API / Feed:** Webhook integration documentation.
  - *Authentication:* None (Documentation portal).
  - *Permitted Purpose:* Building webhook connectors; **not a public REST API**.
  - *Rate Limits:* N/A.
  - *Contractual Conditions:* Pabbly Terms and Conditions.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Reviewing webhook setup guides and app submission rules)
  - *Public API Access:* `Not applicable` (No public REST API documented)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Integration protocol details and webhook architecture notes)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual inspection of webhook integration documentation only.
- **Last Verified Date:** 2026-11-12

### 2.20 `mixpanel.com`
- **Hostname:** `mixpanel.com`
- **Source Owner:** Mixpanel, Inc. (San Francisco, CA, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product Home: `https://mixpanel.com/`
  - Pricing: `https://mixpanel.com/pricing/`
  - Terms of Use: `https://mixpanel.com/legal/terms-of-use/`
  - Robots.txt: `https://mixpanel.com/robots.txt`
- **Terms of Service Analysis:** Mixpanel Terms of Use (updated June 2, 2026) govern its Application Services and restrict customer use to internal business operations. Reselling, sublicensing, or extracting application outputs for external commercial datasets is barred. Public marketing and pricing pages may be manually browsed for factual evaluation.
- **Robots.txt Analysis:** Standard disallows for app consoles (`/app/*`), login endpoints, and tracking queries.
- **Access Controls:** Public marketing and pricing pages accessible without login.
- **Official API / Feed:** None on this hostname (see `docs.mixpanel.com`).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Public pages only)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (MTU pricing tiers, feature add-on costs, and free tier limits)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual browser review of public plans. No customer project data or application event streams may be accessed.
- **Last Verified Date:** 2026-11-12

### 2.21 `developer.mixpanel.com`
- **Hostname:** `developer.mixpanel.com`
- **Source Owner:** Mixpanel, Inc.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Documentation URL: `https://developer.mixpanel.com/`
  - Redirect Destination: `https://docs.mixpanel.com/`
  - Robots.txt: `https://developer.mixpanel.com/robots.txt`
- **Terms Analysis:** Governed by Mixpanel terms.
- **Robots.txt & Technical Analysis:** Issues HTTP 301 Moved Permanently redirecting to `https://docs.mixpanel.com/`.
- **Access Controls:** Public HTTP redirect.
- **Official API / Feed:** None.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Follows canonical redirect to `docs.mixpanel.com`)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Registered as an active canonical redirector.
- **Last Verified Date:** 2026-11-12

### 2.22 `docs.mixpanel.com`
- **Hostname:** `docs.mixpanel.com`
- **Source Owner:** Mixpanel, Inc.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Documentation Home: `https://docs.mixpanel.com/`
  - Ingestion API: `https://docs.mixpanel.com/docs/tracking-methods/apis`
  - Terms of Use: `https://mixpanel.com/legal/terms-of-use/`
  - Robots.txt: `https://docs.mixpanel.com/robots.txt`
- **Terms Analysis:** Outlines Ingestion API, Query API, and JQL capabilities. API calls require Project Tokens or Service Account Secrets. Using Mixpanel APIs for competitive benchmarking or external commercial data compilation violates service terms.
- **Robots.txt Analysis:** Search engine indexing permitted; internal tools excluded.
- **Access Controls:** Public documentation is open. APIs enforce request rate limits.
- **Official API / Feed:** Mixpanel Ingestion & Query APIs.
  - *Authentication:* Project Token (Ingestion) / Service Account Secret (Query).
  - *Permitted Purpose:* Behavioral event capture and cohort analysis within customer project; **does not support public research**.
  - *Rate Limits:* Strict concurrency & query limits.
  - *Contractual Conditions:* Mixpanel Terms of Use.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Documenting API protocols, SDK support, and data export formats)
  - *Public API Access:* `Permission required` (Requires active project token/secret)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Documented API rate limits and data retention specifications)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual inspection of published developer documentation only.
- **Last Verified Date:** 2026-11-12

### 2.23 `help.zoho.com`
- **Hostname:** `help.zoho.com`
- **Source Owner:** Zoho Corporation Pvt. Ltd. / Zoho Corporation
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Slack Integration KB: `https://help.zoho.com/portal/en/kb/crm/extensions/team-collaboration/articles/slack-crm-integration`
  - Google Apps Sync CRM Integration KB: `https://help.zoho.com/portal/en/kb/crm/extensions/sales/articles/google-apps-sync-crm-integration`
  - Terms of Service: `https://www.zoho.com/terms.html`
  - Robots.txt: `https://help.zoho.com/robots.txt`
- **Terms Analysis:** Governed by Zoho Terms of Service (`https://www.zoho.com/terms.html`). Section 4 restricts automated scraping, copying, or indexing.
- **Robots.txt Analysis:** Disallows search queries, session endpoints, and ticketing consoles; allows public knowledge base articles.
- **Access Controls:** Public knowledge base and extension guides accessible without authentication.
- **Official API / Feed:** None on this hostname (see `www.zoho.com` for REST API v6).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human browser inspection of official integration setups and extension guides)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Factual integration setup steps, directionality, and capability claims)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual research via standard web browser. Zero automated scraping.
- **Last Verified Date:** 2026-11-14

### 2.24 `knowledge.apollo.io`
- **Hostname:** `knowledge.apollo.io`
- **Source Owner:** ZenProspect, Inc. dba Apollo.io
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Salesforce Integration Guide: `https://knowledge.apollo.io/hc/en-us/articles/4414356051725-Integrate-Salesforce-with-Apollo`
  - HubSpot Integration Guide: `https://knowledge.apollo.io/hc/en-us/articles/4416619021837-Integrate-HubSpot-with-Apollo`
  - Link Mailbox Guide: `https://knowledge.apollo.io/hc/en-us/articles/4409127806093-Link-Your-Mailbox-to-Apollo`
  - Terms of Service: `https://www.apollo.io/terms`
  - Robots.txt: `https://knowledge.apollo.io/robots.txt`
- **Terms Analysis:** Governed by Apollo Terms of Service. Prohibits automated harvesting, scraping, or indexing of content.
- **Robots.txt Analysis:** Standard Zendesk-hosted knowledge base directives; public help center articles crawlable.
- **Access Controls:** Publicly accessible documentation; no account required for viewing.
- **Official API / Feed:** None on this hostname (see `docs.apollo.io`).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Official integration configuration guides and technical requirements)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Factual sync settings, directionality, and plan prerequisites)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual inspection of published integration articles only.
- **Last Verified Date:** 2026-11-14

### 2.25 `helpcenter.smartlead.ai`
- **Hostname:** `helpcenter.smartlead.ai`
- **Source Owner:** 521 Products Pty Ltd
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - HubSpot Integration Guide: `https://helpcenter.smartlead.ai/en/articles/127-how-to-set-up-hubspot-integration-with-smartlead`
  - Terms of Service: `https://www.smartlead.ai/new-terms-and-conditions`
  - Robots.txt: `https://helpcenter.smartlead.ai/robots.txt`
- **Terms Analysis:** Governed by Smartlead Terms & Conditions. Website content protected; automated crawling restricted.
- **Robots.txt Analysis:** Intercom/custom help center; allows public help articles.
- **Access Controls:** Publicly readable setup guides.
- **Official API / Feed:** None on this hostname (see `api.smartlead.ai`).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Official setup documentation and lead sync workflow guides)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Factual CRM mapping, bi-directional sync rules, and triggers)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual research of help center articles. No automated extraction.
- **Last Verified Date:** 2026-11-14

### 2.26 `apps.make.com`
- **Hostname:** `apps.make.com`
- **Source Owner:** Celonis SE / Make
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Google Sheets App Docs: `https://apps.make.com/google-sheets`
  - Slack App Docs: `https://apps.make.com/slack`
  - Airtable App Docs: `https://apps.make.com/airtable`
  - HubSpot CRM App Docs: `https://apps.make.com/hubspotcrm`
  - Webhooks App Docs: `https://apps.make.com/webhooks`
  - Terms of Service: `https://www.make.com/terms-and-conditions`
  - Robots.txt: `https://apps.make.com/robots.txt`
- **Terms Analysis:** Governed by Celonis / Make Terms of Use. Web scraping and automated data harvesting prohibited.
- **Robots.txt & Technical Blocks:** Protected by Cloudflare bot management (automated non-browser requests receive HTTP 403).
- **Access Controls:** Public app directory and module documentation open to standard browsers.
- **Official API / Feed:** None on this hostname (see `www.make.com`).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Inspecting trigger/action modules, scenario configurations, and supported endpoints)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Prohibited` (Blocked by Cloudflare)
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Factual module lists, scenario dependencies, and trigger specifications)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual browser inspection of individual app module directories only.
- **Last Verified Date:** 2026-11-14

### 2.27 `developers.hubspot.com`
- **Hostname:** `developers.hubspot.com`
- **Source Owner:** HubSpot, Inc. (Cambridge, MA, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Developer Docs: `https://developers.hubspot.com/docs/`
  - Terms of Service: `https://legal.hubspot.com/terms-of-service`
  - Developer Terms: `https://legal.hubspot.com/developer-terms`
  - Robots.txt: `https://developers.hubspot.com/robots.txt`
- **Terms Analysis:** Governed by HubSpot Terms of Service Section 4.2 and Developer Terms. Prohibits automated web scraping. Developer Terms govern API integration with customer portals; API access does not authorise scraping public documentation or marketing pages.
- **Robots.txt Analysis:** Disallows search endpoints and internal app paths; allows documentation indexing.
- **Access Controls:** Publicly readable developer documentation.
- **Official API / Feed:** HubSpot Developer APIs (see Section 6.1). Requires Private App token or OAuth 2.0; does not support public research.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human browser inspection of API reference documentation)
  - *Public API Access:* `Permission required` (Private App / OAuth token for customer portal; no public research API)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited` (Explicit terms prohibition)
  - *Factual Storage:* `Allowed` (Internal research use)
  - *Commercial Republication:* `Restricted` (Original editorial synthesis)
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual inspection of published developer documentation only. Zero automated scraping.
- **Last Verified Date:** 2026-11-14

### 2.28 `www.leadsquared.com`
- **Hostname:** `www.leadsquared.com`
- **Source Owner:** MarketXpander Services Pvt. Ltd. (Bengaluru, Karnataka, India)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product: `https://www.leadsquared.com/sales-execution-crm/`
  - Pricing: `https://www.leadsquared.com/pricing/`
  - Terms of Service: `https://www.leadsquared.com/terms-of-service/`
  - Robots.txt: `https://www.leadsquared.com/robots.txt`
- **Terms Analysis:** Terms of Service Section 5.1 prohibits copying, crawling, scraping, or caching any content on the site or service without express written permission. Domestic Indian contracting entity.
- **Robots.txt & Technical Analysis:** Cloudflare WAF bot management blocks non-browser automated requests (HTTP 403). Standard human browser navigation succeeds normally.
- **Access Controls:** Public marketing and pricing overview pages open to standard web browsers.
- **Official API / Feed:** None on this hostname (see `apidocs.leadsquared.com`).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human browser navigation)
  - *Public API Access:* `Permission required` (Access Key + Secret Key for customer tenant)
  - *Automated Monitoring:* `Prohibited` (Cloudflare anti-bot blocks automated requests)
  - *Automated Extraction:* `Prohibited` (Contractually barred and technically blocked)
  - *Factual Storage:* `Allowed` (Internal research use)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual research conducted 100% in standard desktop browser sessions. Zero automated polling or scraping.
- **Last Verified Date:** 2026-11-14

### 2.29 `apidocs.leadsquared.com`
- **Hostname:** `apidocs.leadsquared.com`
- **Source Owner:** MarketXpander Services Pvt. Ltd.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Documentation: `https://apidocs.leadsquared.com/`
  - Terms of Service: `https://www.leadsquared.com/terms-of-service/`
  - Robots.txt: `https://apidocs.leadsquared.com/robots.txt`
- **Terms Analysis:** Governed by LeadSquared Terms of Service. Outlines REST API endpoints for leads, activities, and tasks. Requires tenant Access Key and Secret Key.
- **Robots.txt Analysis:** Documentation routes are crawlable.
- **Access Controls:** Publicly readable API documentation portal.
- **Official API / Feed:** LeadSquared REST API.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human review of technical documentation)
  - *Public API Access:* `Permission required` (Requires active tenant access credentials)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (Internal technical specifications)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual review of API parameters, rate limits, and endpoint specifications only.
- **Last Verified Date:** 2026-11-14

### 2.30 `www.pipedrive.com`
- **Hostname:** `www.pipedrive.com`
- **Source Owner:** Pipedrive Inc. (New York, NY, USA / Tallinn, Estonia)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product: `https://www.pipedrive.com/`
  - Pricing: `https://www.pipedrive.com/en/pricing`
  - Terms of Service: `https://www.pipedrive.com/en/terms-of-service`
  - Robots.txt: `https://www.pipedrive.com/robots.txt`
- **Terms Analysis:** Pipedrive Terms Section 6.2 strictly forbids using spiders, robots, or other automated tools to scrape, harvest, or index data from the website or service.
- **Robots.txt Analysis:** Disallows app and login paths; allows public product and pricing pages.
- **Access Controls:** Public marketing and pricing pages accessible without authentication.
- **Official API / Feed:** None on this hostname (see `developers.pipedrive.com`).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Manual browser inspection)
  - *Public API Access:* `Permission required` (API Token / OAuth for account holders)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited` (Explicit terms prohibition)
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual browser inspection of public pricing tiers and feature tables only.
- **Last Verified Date:** 2026-11-14

### 2.31 `developers.pipedrive.com`
- **Hostname:** `developers.pipedrive.com`
- **Source Owner:** Pipedrive Inc.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Developer Docs: `https://developers.pipedrive.com/docs/api/v1`
  - Developer Terms: `https://www.pipedrive.com/en/developer-terms-of-service`
  - Robots.txt: `https://developers.pipedrive.com/robots.txt`
- **Terms Analysis:** Developer Terms govern marketplace apps and integrations. API endpoints require account API token or OAuth 2.0. Competitive scraping barred.
- **Robots.txt Analysis:** Documentation open for search indexing.
- **Access Controls:** Publicly readable developer documentation.
- **Official API / Feed:** Pipedrive API v1 (see Section 6.1).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human review of documented endpoints)
  - *Public API Access:* `Permission required` (Account holder API token)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual inspection of public API v1 endpoints and rate limit specifications only.
- **Last Verified Date:** 2026-11-14

### 2.32 `www.lusha.com`
- **Hostname:** `www.lusha.com`
- **Source Owner:** Lusha Systems Inc. (Boston, MA, USA / Tel Aviv, Israel)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product: `https://www.lusha.com/`
  - Pricing: `https://www.lusha.com/pricing/`
  - API Docs: `https://www.lusha.com/docs/`
  - Terms of Service: `https://www.lusha.com/legal/terms_and_conditions/`
  - Robots.txt: `https://www.lusha.com/robots.txt`
- **Terms Analysis:** Terms of Service Section 4 prohibit using automated systems or software to extract data from the website for commercial purposes without prior written consent.
- **Robots.txt Analysis:** Disallows `/dashboard/*`, `/app/*`, and internal query paths; allows marketing and documentation routes.
- **Access Controls:** Public marketing, pricing, and API documentation openly accessible.
- **Official API / Feed:** Lusha API (Account-Holder API; credit-based; does not support public research).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Browser review of public plans and documentation)
  - *Public API Access:* `Permission required` (Paid API subscription)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited` (Contractually prohibited)
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual browser review of credit packages, plan features, and API documentation.
- **Last Verified Date:** 2026-11-14

### 2.33 `hunter.io`
- **Hostname:** `hunter.io`
- **Source Owner:** Hunter Web Services, Inc. (Delaware, USA / Paris, France)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product: `https://hunter.io/`
  - Pricing: `https://hunter.io/pricing`
  - API Docs: `https://hunter.io/api-documentation`
  - Terms of Service: `https://hunter.io/terms-of-service`
  - Robots.txt: `https://hunter.io/robots.txt`
- **Terms Analysis:** Hunter.io Terms of Service prohibit scraping, automated extraction, or reverse engineering of the service. Furthermore, Hunter Terms of Service explicitly restrict using any manual process to monitor or copy any of the material on the Website or for any other unauthorized purpose without prior written consent.
- **Robots.txt Analysis:** Disallows user dashboards and search query exports; allows public documentation and pricing.
- **Access Controls:** Public pricing and API documentation open.
- **Official API / Feed:** Hunter.io API v2 (Account-Holder API; API key required; account-quota enforced; does not support public research).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human review of public documentation)
  - *Public API Access:* `Permission required` (Account API key)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Permission required` (Terms of Service restriction on manual copying/monitoring of website material without prior written consent; structured fact capture is placed on hold pending written permission or documented legal review)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual inspection permitted for viewing only. Structured factual storage is placed on administrative hold pending written permission or a documented terms/legal review; no structured research records may be created.
- **Last Verified Date:** 2026-11-15

### 2.34 `www.zoominfo.com`
- **Hostname:** `www.zoominfo.com`
- **Source Owner:** ZoomInfo Technologies LLC (Vancouver, WA, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product: `https://www.zoominfo.com/`
  - Pricing: `https://www.zoominfo.com/pricing`
  - Terms of Service: `https://www.zoominfo.com/about-zoominfo/terms-of-service`
  - Robots.txt: `https://www.zoominfo.com/robots.txt`
- **Terms Analysis:** Terms of Service strictly forbid data scraping, robotic crawling, caching, or compiling competitive directories. Cloudflare bot management active.
- **Robots.txt Analysis:** Broad disallows across directory searches, people profiles, and internal assets.
- **Access Controls:** Marketing pages open to browsers; bot detection blocks automated crawlers.
- **Official API / Feed:** None on this hostname (see `api-docs.zoominfo.com`).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Browser review of marketing overview)
  - *Public API Access:* `Permission required`
  - *Automated Monitoring:* `Prohibited` (Cloudflare anti-bot blocks automated requests)
  - *Automated Extraction:* `Prohibited` (Explicit terms prohibition)
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual browser inspection of published product capabilities only.
- **Last Verified Date:** 2026-11-14

### 2.35 `api-docs.zoominfo.com`
- **Hostname:** `api-docs.zoominfo.com`
- **Source Owner:** ZoomInfo Technologies LLC
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Documentation: `https://api-docs.zoominfo.com/`
  - Terms of Service: `https://www.zoominfo.com/about-zoominfo/terms-of-service`
  - Robots.txt: `https://api-docs.zoominfo.com/robots.txt`
- **Terms Analysis:** Governed by ZoomInfo Enterprise API License Agreements and Terms of Service. API access requires enterprise contracts and credentials.
- **Robots.txt Analysis:** Documentation indexable; app endpoints restricted.
- **Access Controls:** Public developer portal documentation is readable.
- **Official API / Feed:** ZoomInfo Enterprise API (Account-Holder API; enterprise credentials required; does not support public research).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human review of technical documentation)
  - *Public API Access:* `Permission required` (Enterprise contract credentials)
  - *Automated Monitoring:* `Prohibited`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual review of enterprise API specifications and integration options.
- **Last Verified Date:** 2026-11-14

### 2.36 `www.lemlist.com`
- **Hostname:** `www.lemlist.com`
- **Source Owner:** lempire SAS (Paris, France)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product: `https://www.lemlist.com/`
  - Pricing: `https://www.lemlist.com/pricing`
  - Terms of Service: `https://www.lemlist.com/legal/terms`
  - Robots.txt: `https://www.lemlist.com/robots.txt`
- **Terms Analysis:** Terms and Conditions of Sale & Terms of Service (updated November 4, 2026). Section 4.3.6.3(k) bans automated extraction tools. Section 4.3.6.3(a) restricts developing competing products and derivative works; whether this restricts an independent commercial comparison directory is an unresolved legal-scope question. Sections 1.1, 1.3, and 1.5 link formal contractual acceptance to Order Form validation.
- **Robots.txt Analysis:** Excludes app endpoints (`/app/*`); allows public marketing and pricing.
- **Access Controls:** Public marketing and pricing pages accessible via standard browser.
- **Official API / Feed:** None on this hostname (see `developer.lemlist.com`).
- **Permission Matrix:**
  - *Manual Research:* `Viewing: Allowed; Recording: Conditional (internal research only; zero verbatim text capture)`
  - *Public API Access:* `Permission required` (Account API key)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Conditional (Steering Committee approval required; zero verbatim assets)`
  - *Commercial Republication:* `Permission required` (Pending legal advice on §4.3.6.3(a); Steering Committee approval does not authorize commercial republication)
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual browser review for internal research only; factual storage conditional upon explicit steering committee approval; zero verbatim text capture.
- **Last Verified Date:** 2026-11-15

### 2.37 `developer.lemlist.com`
- **Hostname:** `developer.lemlist.com`
- **Source Owner:** lempire SAS
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Documentation: `https://developer.lemlist.com/`
  - Terms of Service: `https://www.lemlist.com/legal/terms`
  - Robots.txt: `https://developer.lemlist.com/robots.txt`
- **Terms Analysis:** Outlines REST API for campaigns, leads, and unsubscribes. Mintlify-hosted portal. Requires user API key. Section 4.3.6.3 restricts automated extraction and competing products.
- **Robots.txt Analysis:** Documentation paths accessible.
- **Access Controls:** Publicly readable developer documentation.
- **Official API / Feed:** Lemlist REST API.
- **Permission Matrix:**
  - *Manual Research:* `Viewing: Allowed; Recording: Conditional (internal research only; zero verbatim text capture)`
  - *Public API Access:* `Permission required` (Requires active user API key)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Conditional (Steering Committee approval required; zero verbatim assets)`
  - *Commercial Republication:* `Permission required` (Pending legal advice on §4.3.6.3(a); Steering Committee approval does not authorize commercial republication)
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual inspection of public API parameters and webhook schemas for internal research only; factual storage conditional upon explicit steering committee approval; zero verbatim text capture.
- **Last Verified Date:** 2026-11-15

### 2.38 `www.saleshandy.com`
- **Hostname:** `www.saleshandy.com`
- **Source Owner:** Saleshandy Inc. (Wilmington, DE, USA / Ahmedabad, Gujarat, India)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product: `https://www.saleshandy.com/`
  - Pricing: `https://www.saleshandy.com/pricing/`
  - Terms of Service: `https://www.saleshandy.com/terms`
  - Robots.txt: `https://www.saleshandy.com/robots.txt`
- **Terms Analysis:** Terms of Service (May 5, 2026) define Services to include websites and state use constitutes agreement. Section 6 explicitly prohibits crawling, scraping, copying, or reverse engineering the Services. Section 12 governs intellectual property, content ownership, publication, distribution, and derivative works without express permission. Billing processed via Paddle.com Market Ltd as Merchant of Record in USD.
- **Robots.txt Analysis:** Disallows `/app/*` and user session routes; allows public marketing and pricing.
- **Access Controls:** Public pricing accessible without login.
- **Official API / Feed:** None on this hostname (see `open-api.saleshandy.com`).
- **Permission Matrix:**
  - *Manual Research:* `Viewing: Allowed; Recording: Permission required`
  - *Public API Access:* `Permission required` (Account API key)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Permission required` (Administrative Hold enforced due to Section 6 direct copying restriction and Section 12 IP/derivative-work restrictions)
  - *Commercial Republication:* `Permission required` (Governed by Section 12 publication and derivative-work restrictions)
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Visual browser inspection of public pages only; structured factual storage is placed on administrative hold pending written permission or documented legal review.
- **Last Verified Date:** 2026-11-15

### 2.39 `open-api.saleshandy.com`
- **Hostname:** `open-api.saleshandy.com`
- **Source Owner:** Saleshandy Inc.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Swagger Documentation: `https://open-api.saleshandy.com/api-doc/`
  - Terms of Service: `https://www.saleshandy.com/terms`
  - Robots.txt: `https://open-api.saleshandy.com/robots.txt`
- **Terms Analysis:** Governed by Saleshandy terms. Hosts interactive Swagger UI documentation for REST API. Section 6 explicitly prohibits crawling, scraping, copying, or reverse engineering the Services. Section 12 restricts unauthorized distribution and derivative works.
- **Robots.txt Analysis:** Documentation root `/` returns 404; `/api-doc` redirects 301 to `/api-doc/` serving active Swagger documentation.
- **Access Controls:** Public Swagger UI documentation accessible.
- **Official API / Feed:** Saleshandy REST API.
- **Permission Matrix:**
  - *Manual Research:* `Viewing: Allowed; Recording: Permission required`
  - *Public API Access:* `Permission required` (Account API key)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Permission required` (Administrative Hold enforced)
  - *Commercial Republication:* `Permission required`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Visual inspection of public Swagger endpoint schemas only; factual storage on administrative hold.
- **Last Verified Date:** 2026-11-15

### 2.40 `www.outreach.io`
- **Hostname:** `www.outreach.io`
- **Source Owner:** Outreach, Inc. (Seattle, WA, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product Home: `https://www.outreach.io/`
  - Pricing: `https://www.outreach.io/pricing`
  - Terms of Service: `https://www.outreach.ai/terms`
  - Robots.txt: `https://www.outreach.io/robots.txt`
- **Terms & Technical Analysis:** Governed by Outreach Terms of Service (effective April 12, 2024; `https://www.outreach.ai/terms`). Issues HTTP 301 Moved Permanently redirecting all web traffic to `https://www.outreach.ai/`. Registered as an active canonical redirector.
- **Access Controls:** Public HTTP redirect.
- **Official API / Feed:** None on this hostname (see `developers.outreach.io`).
- **Permission Matrix:**
  - *Manual Research:* `Viewing: Allowed; Recording: Permission required` (Follows canonical redirect to `www.outreach.ai`)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Permission required` (Administrative Hold enforced)
  - *Commercial Republication:* `Permission required`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Registered as an active canonical redirector; factual storage placed on administrative hold.
- **Last Verified Date:** 2026-11-15

### 2.41 `www.outreach.ai`
- **Hostname:** `www.outreach.ai`
- **Source Owner:** Outreach, Inc. (Seattle, WA, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Canonical Product Home: `https://www.outreach.ai/`
  - Canonical Pricing: `https://www.outreach.ai/pricing`
  - Terms of Service: `https://www.outreach.ai/terms`
  - Robots.txt: `https://www.outreach.ai/robots.txt`
- **Terms Analysis:** Outreach Terms of Service (effective April 12, 2024; `https://www.outreach.ai/terms`) define "Services" to include the website, hosted services, and software, and state that access or use constitutes agreement. Under the **Your Responsibilities** heading, users are instructed: *"Please do not copy, upload, download, or share any information or content unless you have the right to do so. You, not Outreach, will be fully responsible and liable for what you copy, share, upload, download or otherwise use while using the Services."* Under the **Software and Updates** heading, reverse engineering the Software is prohibited. Quote-based enterprise pricing (`listed_price: null`).
- **Robots.txt Analysis:** Disallows app consoles (`/app/*`), login endpoints, and tracking paths; allows public marketing pages.
- **Access Controls:** Public marketing pages viewable via standard web browser.
- **Official API / Feed:** None on this hostname (see `developers.outreach.io`).
- **Permission Matrix:**
  - *Manual Research:* `Viewing: Allowed; Recording: Permission required`
  - *Public API Access:* `Permission required` (Enterprise contract credentials)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Permission required` (Administrative Factual-Storage Hold enforced)
  - *Commercial Republication:* `Permission required`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Visual browser inspection only; factual storage placed on administrative hold pending written permission or documented legal review.
- **Last Verified Date:** 2026-11-15

### 2.42 `api.outreach.io`
- **Hostname:** `api.outreach.io`
- **Source Owner:** Outreach, Inc.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Documentation URL: `https://api.outreach.io/api/v2/docs`
  - Redirect Destination: `https://developers.outreach.io/api/`
  - Terms of Service: `https://www.outreach.ai/terms`
  - Robots.txt: `https://api.outreach.io/robots.txt`
- **Terms & Technical Analysis:** Governed by Outreach Terms of Service (April 12, 2024; `https://www.outreach.ai/terms`). Issues HTTP 301 Moved Permanently redirecting incoming requests to `https://developers.outreach.io/api/`.
- **Access Controls:** Public HTTP redirect.
- **Official API / Feed:** None on this hostname.
- **Permission Matrix:**
  - *Manual Research:* `Viewing: Allowed; Recording: Permission required` (Follows canonical redirect to `developers.outreach.io`)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Permission required` (Administrative Hold enforced)
  - *Commercial Republication:* `Permission required`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Registered as an active canonical redirector; factual storage on administrative hold.
- **Last Verified Date:** 2026-11-15

### 2.43 `developers.outreach.io`
- **Hostname:** `developers.outreach.io`
- **Source Owner:** Outreach, Inc.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Developer Portal: `https://developers.outreach.io/`
  - API Reference: `https://developers.outreach.io/api/`
  - Developer Terms: `https://www.outreach.ai/terms`
  - Robots.txt: `https://developers.outreach.io/robots.txt`
- **Terms Analysis:** Governed by Outreach Terms of Service (April 12, 2024; `https://www.outreach.ai/terms`). Documents REST API v2 and webhooks. Requires OAuth 2.0 application credentials. Automated extraction of documentation prohibited; copying and downloading restricted without rights under **Your Responsibilities**, and reverse engineering restricted under **Software and Updates**.
- **Robots.txt Analysis:** Documentation paths accessible.
- **Access Controls:** Publicly readable developer documentation.
- **Official API / Feed:** Outreach REST API (Account-Holder API; OAuth 2.0 required; does not support public research).
- **Permission Matrix:**
  - *Manual Research:* `Viewing: Allowed; Recording: Permission required`
  - *Public API Access:* `Permission required` (OAuth 2.0 application token)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Permission required` (Administrative Hold enforced)
  - *Commercial Republication:* `Permission required`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Visual inspection of public API v2 specifications only; factual storage on administrative hold.
- **Last Verified Date:** 2026-11-15

### 2.44 `www.activecampaign.com`
- **Hostname:** `www.activecampaign.com`
- **Source Owner:** ActiveCampaign, LLC (Chicago, IL, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product: `https://www.activecampaign.com/`
  - Pricing: `https://www.activecampaign.com/pricing`
  - Terms of Service: `https://www.activecampaign.com/legal/terms-of-service`
  - Robots.txt: `https://www.activecampaign.com/robots.txt`
- **Terms Analysis:** Terms of Service (effective October 19, 2026; `https://www.activecampaign.com/legal/terms-of-service`). Section 5.1 restricts automated scripts, scrapers, and data harvesting tools. Section 8 restricts data gathering and copying ActiveCampaign Content.
- **Robots.txt Analysis:** Disallows app consoles (`/app/*`), login endpoints, and tracking paths; allows public marketing and pricing.
- **Access Controls:** Public marketing and pricing pages accessible via standard browser.
- **Official API / Feed:** None on this hostname (see `developers.activecampaign.com`).
- **Permission Matrix:**
  - *Manual Research:* `Viewing: Allowed; Recording: Conditional (internal research only; zero verbatim text capture)`
  - *Public API Access:* `Permission required` (Account API key)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Conditional (Steering Committee approval required; zero verbatim asset capture)`
  - *Commercial Republication:* `Permission required` (Commercial directory publication requires written consent or formal fair dealing review; Steering Committee approval does not authorize commercial republication)
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual browser review for internal research only; factual storage conditional upon explicit steering committee approval; zero verbatim text capture.
- **Last Verified Date:** 2026-11-15

### 2.45 `developers.activecampaign.com`
- **Hostname:** `developers.activecampaign.com`
- **Source Owner:** ActiveCampaign, LLC
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - API Reference: `https://developers.activecampaign.com/reference`
  - Terms of Service: `https://www.activecampaign.com/legal/terms-of-service`
  - Robots.txt: `https://developers.activecampaign.com/robots.txt`
- **Terms Analysis:** ReadMe-hosted developer portal describing API v3 governed by Terms of Service (October 19, 2026; `https://www.activecampaign.com/legal/terms-of-service`). API requests require Account API Key and account URL. Automated scraping prohibited; copying content and data-gathering restricted under Section 8.
- **Robots.txt Analysis:** Documentation open for search indexing.
- **Access Controls:** Publicly readable developer documentation.
- **Official API / Feed:** ActiveCampaign API v3 (Account-Holder API; API key required; does not support public research).
- **Permission Matrix:**
  - *Manual Research:* `Viewing: Allowed; Recording: Conditional (internal research only; zero verbatim text capture)`
  - *Public API Access:* `Permission required` (Customer API key)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Conditional (Steering Committee approval required; zero verbatim asset capture)`
  - *Commercial Republication:* `Permission required` (Commercial directory publication requires written consent or formal fair dealing review; Steering Committee approval does not authorize commercial republication)
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual inspection of published API v3 endpoints for internal research only; factual storage conditional upon explicit steering committee approval; zero verbatim text capture.
- **Last Verified Date:** 2026-11-15

### 2.46 `webengage.com`
- **Hostname:** `webengage.com`
- **Source Owner:** Webklipper Technologies Pvt. Ltd. (Mumbai, Maharashtra, India)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product: `https://webengage.com/`
  - Pricing: `https://webengage.com/pricing/`
  - Terms of Service: `https://dev.webengage.com/legal/msa-in/`
  - Robots.txt: `https://webengage.com/robots.txt`
- **Terms Analysis:** Master Services Agreement (`https://dev.webengage.com/legal/msa-in/`, dated December 19, 2025; Section 3.8) governs contracted customer access under an Order Form (§2.1), restricting modification, reproduction, reverse engineering, distribution, and derivative works of the Platform. Standalone public visitor website terms for `webengage.com` were not identified. In the absence of verified public website terms, factual collection permission cannot be assumed.
- **Robots.txt Analysis:** Disallows `/dashboard/*` and user session routes; allows public marketing pages.
- **Access Controls:** Public product overview pages viewable without authentication.
- **Official API / Feed:** None on this hostname (see `docs.webengage.com`).
- **Permission Matrix:**
  - *Manual Research:* `Viewing: Allowed; Recording: Permission required`
  - *Public API Access:* `Permission required` (Enterprise contract credentials)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Permission required` (Administrative Factual-Storage Hold enforced pending identification of applicable public terms)
  - *Commercial Republication:* `Permission required`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Visual browser inspection of public product overview pages only; structured factual storage placed on administrative hold pending identification of public website terms or written permission.
- **Last Verified Date:** 2026-11-15

### 2.47 `docs.webengage.com`
- **Hostname:** `docs.webengage.com`
- **Source Owner:** Webklipper Technologies Pvt. Ltd.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Documentation Home: `https://docs.webengage.com/docs`
  - REST API Docs: `https://docs.webengage.com/docs/rest-api`
  - Terms of Service: `https://dev.webengage.com/legal/msa-in/`
  - Robots.txt: `https://docs.webengage.com/robots.txt`
- **Terms Analysis:** Governed by WebEngage terms. Documents REST API endpoints for user tracking, event capture, and omnichannel messaging. Requires License Code and API Key. Section 3.8 of the Master Services Agreement restricts reverse engineering and derivative works for contracted users; standalone public visitor terms unverified.
- **Robots.txt Analysis:** Documentation open for indexing.
- **Access Controls:** Public documentation portal accessible without credentials.
- **Official API / Feed:** WebEngage REST API (Account-Holder API; license code + API key required; does not support public research).
- **Permission Matrix:**
  - *Manual Research:* `Viewing: Allowed; Recording: Permission required`
  - *Public API Access:* `Permission required` (License code + API key)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Permission required` (Administrative Factual-Storage Hold enforced)
  - *Commercial Republication:* `Permission required`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Visual inspection of REST API schemas and SDK integration guides only; structured factual storage on administrative hold.
- **Last Verified Date:** 2026-11-15

### 2.48 `www.factors.ai`
- **Hostname:** `www.factors.ai`
- **Source Owner:** Factors.ai Inc. (Sunnyvale, CA, USA / Bengaluru, Karnataka, India)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product: `https://www.factors.ai/`
  - Pricing: `https://www.factors.ai/pricing`
  - Website Terms: `https://www.factors.ai/legal/terms-and-conditions`
  - Customer Agreement: `https://www.factors.ai/legal/customer-agreement`
  - Robots.txt: `https://www.factors.ai/robots.txt`
- **Terms Analysis:** Governed primarily for public visitors by Factors.ai Website Terms and Conditions (`https://www.factors.ai/legal/terms-and-conditions`, Section 4), which explicitly prohibit conducting "any systematic or automated data collection activities (including without limitation scraping, data mining, data extraction, and data harvesting)" on the Website without express written consent. In addition, the Factors.ai Customer Agreement (`https://www.factors.ai/legal/customer-agreement`, effective May 17, 2026; Section 2.2(viii)) governs account holders, prohibiting crawling, scraping, or spidering any page or data "through the use of manual or automated means" (note: Section 6 of the Customer Agreement governs AI Features, not data extraction).
- **Robots.txt Analysis:** Standard marketing site rules; allows public routes.
- **Access Controls:** Public marketing and pricing pages accessible via browser.
- **Official API / Feed:** None on this hostname (see `help.factors.ai`).
- **Permission Matrix:**
  - *Manual Research:* `Viewing: Allowed; Recording: Permission required`
  - *Public API Access:* `Permission required` (Account token)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Permission required` (Administrative factual-storage hold enforced)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Administrative factual-storage hold enforced. Human browser viewing permitted for general evaluation; zero structured research records to be stored pending written permission or documented legal review.
- **Last Verified Date:** 2026-11-15

### 2.49 `docs.factors.ai`
- **Hostname:** `docs.factors.ai`
- **Source Owner:** Factors.ai Inc.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Legacy Docs URL: `https://docs.factors.ai/`
- **Technical Status:** **TECHNICAL FAILURE / UNKNOWN.** During technical verification, `https://docs.factors.ai/` failed SSL certificate validation (`ERR_CERT_COMMON_NAME_INVALID`, certificate valid only for `DNS:api-prod.factors.ai`) and returned HTTP 404. Factors.ai active documentation has moved canonically to `help.factors.ai` (Intercom-hosted knowledge base).
- **Permission Matrix:**
  - *Manual Research:* `Viewing: Unknown; Recording: Unknown`
  - *Public API Access:* `Unknown`
  - *Automated Monitoring:* `Unknown`
  - *Automated Extraction:* `Unknown`
  - *Factual Storage:* `Unknown`
  - *Commercial Republication:* `Unknown`
- **Final Source Decision:** `unknown`
- **Operational Condition:** BLOCKED. Do not cite `docs.factors.ai` for research evidence. All Factors.ai technical documentation must be cited from `help.factors.ai`.
- **Last Verified Date:** 2026-11-14

### 2.50 `help.factors.ai`
- **Hostname:** `help.factors.ai`
- **Source Owner:** Factors.ai Inc.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Canonical Help & Docs: `https://help.factors.ai/`
  - Website Terms: `https://www.factors.ai/legal/terms-and-conditions`
  - Customer Agreement: `https://www.factors.ai/legal/customer-agreement`
  - Robots.txt: `https://help.factors.ai/robots.txt`
- **Terms Analysis:** Governed by Factors.ai Website Terms and Conditions (Section 4; systematic data collection ban without written consent) and Customer Agreement (Section 2.2(viii); manual or automated scraping ban; Section 6 concerns AI Features). Intercom-hosted knowledge base documenting SDK setup, tracking scripts, and integrations (HubSpot, Salesforce, LinkedIn).
- **Robots.txt Analysis:** Help articles crawlable.
- **Access Controls:** Publicly accessible knowledge base.
- **Official API / Feed:** Factors.ai Tracking & Integration Guide (Account-Holder SDK/API; project token required; does not support public research).
- **Permission Matrix:**
  - *Manual Research:* `Viewing: Allowed; Recording: Permission required`
  - *Public API Access:* `Permission required` (Project token)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Permission required` (Administrative factual-storage hold enforced)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Administrative factual-storage hold enforced. Human browser viewing permitted for general evaluation; zero structured research records to be stored pending written permission or documented legal review.
- **Last Verified Date:** 2026-11-15

### 2.51 `zapier.com`
- **Hostname:** `zapier.com`
- **Source Owner:** Zapier, Inc. (San Francisco, CA, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product: `https://zapier.com/`
  - Pricing: `https://zapier.com/pricing`
  - Terms of Service: `https://zapier.com/legal/terms-of-service`
  - Robots.txt: `https://zapier.com/robots.txt`
- **Terms Analysis:** Terms of Service Section 5 ban spiders, robots, crawlers, and automated tools for copying, monitoring, or scraping content.
- **Robots.txt Analysis:** Disallows user app consoles (`/app/*`) and internal query strings; allows public pricing and marketing.
- **Access Controls:** Public pricing tables accessible via standard browser.
- **Official API / Feed:** None on this hostname (see `docs.zapier.com`).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human browser inspection)
  - *Public API Access:* `Permission required` (Developer token)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual browser inspection of self-serve task pricing and feature tiers only.
- **Last Verified Date:** 2026-11-14

### 2.52 `platform.zapier.com`
- **Hostname:** `platform.zapier.com`
- **Source Owner:** Zapier, Inc.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Legacy Platform URL: `https://platform.zapier.com/`
  - Redirect Destination: `https://docs.zapier.com/platform/`
  - Robots.txt: `https://platform.zapier.com/robots.txt`
- **Terms & Technical Analysis:** Governed by Zapier terms. Issues HTTP 301 Moved Permanently redirecting to `https://docs.zapier.com/platform/`. Registered as an active canonical redirector and preserved for historical Batch 5 source provenance (`WP-C2`: do not rely on `platform.zapier.com` redirect citations when the canonical `docs.zapier.com` documentation source is available).
- **Access Controls:** Public HTTP redirect.
- **Official API / Feed:** None on this hostname.
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Follows canonical redirect to `docs.zapier.com`)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Registered as an active canonical redirector; prefer canonical `docs.zapier.com` citations per `WP-C2` decision (`2026-12-07`). Do not infer permission for automated extraction or commercial republication.
- **Last Verified Date:** 2026-12-07

### 2.53 `docs.zapier.com`
- **Hostname:** `docs.zapier.com`
- **Source Owner:** Zapier, Inc.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Documentation Platform (Canonical): `https://docs.zapier.com/`
  - Platform Developer Docs (Canonical): `https://docs.zapier.com/platform/`
  - Platform Developer Terms: `https://zapier.com/legal/platform-developer-terms`
  - Robots.txt: `https://docs.zapier.com/robots.txt`
- **Terms Analysis:** Mintlify-hosted canonical documentation platform. Developer terms govern creating public/private integrations; automated scraping of documentation is barred. Designated under `WP-C2` Product Owner decision (`2026-12-07`) as the canonical Zapier documentation hostname — prefer canonical `docs.zapier.com` citations over `platform.zapier.com` redirect citations while preserving existing source records and hostname provenance. Does not grant permission for automated extraction or commercial republication.
- **Robots.txt Analysis:** Documentation paths accessible for search indexing.
- **Access Controls:** Public documentation portal open to browser inspection.
- **Official API / Feed:** Zapier Platform CLI & Partner API (Account-Holder CLI/API; developer authentication required; does not support public research).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human review of canonical developer documentation)
  - *Public API Access:* `Permission required` (Developer token)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Canonical documentation source (`WP-C2` PO decision, `2026-12-07`) for manual review of integration architecture, CLI specifications, and connector schemas; no automated extraction or commercial republication clearance inferred.
- **Last Verified Date:** 2026-12-07

### 2.54 `n8n.io`
- **Hostname:** `n8n.io`
- **Source Owner:** n8n GmbH (Berlin, Germany)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product: `https://n8n.io/`
  - Pricing: `https://n8n.io/pricing`
  - Terms: `https://n8n.io/terms/`
  - Robots.txt: `https://n8n.io/robots.txt`
- **Terms Analysis:** Website terms govern cloud services and prohibit malicious crawling and automated scraping. Fair-code Sustainable Use License governs source code.
- **Robots.txt Analysis:** Allows marketing and pricing; disallows internal demo paths.
- **Access Controls:** Public marketing and cloud pricing accessible.
- **Official API / Feed:** None on this hostname (see `docs.n8n.io`).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human browser inspection)
  - *Public API Access:* `Permission required` (Instance API key)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual browser inspection of self-hosted vs cloud pricing and workflow capabilities.
- **Last Verified Date:** 2026-11-14

### 2.55 `docs.n8n.io`
- **Hostname:** `docs.n8n.io`
- **Source Owner:** n8n GmbH
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Documentation: `https://docs.n8n.io/`
  - Public API Docs: `https://docs.n8n.io/api/`
  - Terms: `https://n8n.io/terms/`
  - Robots.txt: `https://docs.n8n.io/robots.txt`
- **Terms Analysis:** Documents n8n node ecosystem, self-hosting guides, and public REST API for instance management. API calls require instance API key.
- **Robots.txt Analysis:** Documentation routes are crawlable.
- **Access Controls:** Public documentation portal openly accessible.
- **Official API / Feed:** n8n Public REST API (Account-Holder API; instance API key required; does not support public research).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human review of technical node docs)
  - *Public API Access:* `Permission required` (Instance API key)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual inspection of published node documentation and execution protocols.
- **Last Verified Date:** 2026-11-14

### 2.56 `www.workato.com`
- **Hostname:** `www.workato.com`
- **Source Owner:** Workato, Inc. (Mountain View, CA, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product: `https://www.workato.com/`
  - Pricing: `https://www.workato.com/pricing`
  - Terms of Service: `https://www.workato.com/terms_of_service`
  - Robots.txt: `https://www.workato.com/robots.txt`
- **Terms Analysis:** Terms of Service Section 4 prohibit using robots, spiders, scrapers, or other automated means to access the services. Enterprise sales-led pricing.
- **Robots.txt Analysis:** Disallows internal product paths and demo consoles; allows public marketing pages.
- **Access Controls:** Public marketing pages open to standard browsers.
- **Official API / Feed:** None on this hostname (see `docs.workato.com`).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human browser review)
  - *Public API Access:* `Permission required` (Enterprise contract credentials)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual browser review of enterprise iPaaS capabilities and recipe packaging.
- **Last Verified Date:** 2026-11-14

### 2.57 `docs.workato.com`
- **Hostname:** `docs.workato.com`
- **Source Owner:** Workato, Inc.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Documentation Home: `https://docs.workato.com/`
  - Terms of Service: `https://www.workato.com/terms_of_service`
  - Robots.txt: `https://docs.workato.com/robots.txt`
- **Terms Analysis:** Enterprise documentation detailing connectors, recipe design, and Platform API. Governed by Workato terms.
- **Robots.txt Analysis:** Documentation paths accessible.
- **Access Controls:** Public documentation portal open to browser inspection.
- **Official API / Feed:** Workato Platform API (Account-Holder API; enterprise API platform token required; does not support public research).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human review of technical documentation)
  - *Public API Access:* `Permission required` (Enterprise platform token)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual inspection of connector documentation, trigger types, and governance controls.
- **Last Verified Date:** 2026-11-14

### 2.58 `amplitude.com`
- **Hostname:** `amplitude.com`
- **Source Owner:** Amplitude, Inc. (San Francisco, CA, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product: `https://amplitude.com/`
  - Pricing: `https://amplitude.com/pricing`
  - Terms of Service: `https://amplitude.com/terms`
  - Robots.txt: `https://amplitude.com/robots.txt`
- **Terms Analysis:** Terms of Service Section 4 ban reverse engineering, copying, modifying, and automated scraping.
- **Robots.txt Analysis:** Disallows app consoles (`/analytics/*`), onboarding paths, and internal APIs; allows public marketing and pricing.
- **Access Controls:** Public marketing and starter plan pricing open to standard browsers.
- **Official API / Feed:** None on this hostname (see `www.amplitude.com`).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human browser review)
  - *Public API Access:* `Permission required` (Project API credentials)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual browser review of event pricing tiers and behavioral analysis capabilities.
- **Last Verified Date:** 2026-11-14

### 2.59 `www.amplitude.com`
- **Hostname:** `www.amplitude.com`
- **Source Owner:** Amplitude, Inc.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Documentation Home: `https://www.amplitude.com/docs`
  - API Reference: `https://www.amplitude.com/docs/apis`
  - Terms of Service: `https://amplitude.com/terms`
  - Robots.txt: `https://www.amplitude.com/robots.txt`
- **Terms Analysis:** Amplitude serves developer documentation on `www.amplitude.com` over Next.js/Vercel infrastructure. Outlines HTTP API v2, SDKs, and Export APIs requiring Project API Key and Secret Key. Scraping prohibited.
- **Robots.txt Analysis:** Documentation paths crawlable.
- **Access Controls:** Public developer documentation open.
- **Official API / Feed:** Amplitude HTTP API v2 (Account-Holder API; project API key + secret key required; does not support public research).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human review of technical documentation)
  - *Public API Access:* `Permission required` (Project API key + secret key)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual inspection of HTTP API v2 specifications, rate limits, and ingestion quotas.
- **Last Verified Date:** 2026-11-14

### 2.60 `plausible.io`
- **Hostname:** `plausible.io`
- **Source Owner:** Plausible Insights OÜ (Tallinn, Estonia)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product & Pricing: `https://plausible.io/#pricing`
  - Stats API: `https://plausible.io/docs/stats-api`
  - Terms of Service: `https://plausible.io/terms`
  - Robots.txt: `https://plausible.io/robots.txt`
- **Terms Analysis:** Terms of Service govern open-source and cloud analytics. Commercial scraping of site visitor dashboards is barred. Stats API requires site owner API key.
- **Robots.txt Analysis:** Public marketing and documentation accessible; disallows customer analytics dashboards (`/stats/*`).
- **Access Controls:** Public pricing and documentation accessible via standard browser.
- **Official API / Feed:** Plausible Stats API (Account-Holder API; site owner API key required; does not support public research).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human browser review)
  - *Public API Access:* `Permission required` (Site owner API key)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual review of pageview-based pricing tiers, data privacy terms, and Stats API documentation.
- **Last Verified Date:** 2026-11-14

### 2.61 `www.june.so`
- **Hostname:** `www.june.so`
- **Source Owner:** June Technology Inc. (San Francisco, CA, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Product & Pricing: `https://www.june.so/pricing`
  - Terms of Service: `https://www.june.so/terms`
  - Robots.txt: `https://www.june.so/robots.txt`
- **Terms Analysis:** Terms of Service restrict unauthorized data extraction, bot scraping, and account credential sharing.
- **Robots.txt Analysis:** Disallows app consoles (`/app/*`) and user reports; allows public marketing and pricing.
- **Access Controls:** Public marketing and pricing pages accessible via standard browser.
- **Official API / Feed:** None on this hostname (see `help.june.so`).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human browser review)
  - *Public API Access:* `Permission required` (Account API key)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual browser inspection of active company pricing tiers and feature entitlements.
- **Last Verified Date:** 2026-11-14

### 2.62 `help.june.so`
- **Hostname:** `help.june.so`
- **Source Owner:** June Technology Inc.
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Help Center Home: `https://help.june.so/`
  - API Documentation: `https://help.june.so/en/articles/9832226-api-documentation`
  - Terms of Service: `https://www.june.so/terms`
  - Robots.txt: `https://help.june.so/robots.txt`
- **Terms Analysis:** Intercom-hosted help center describing June API endpoints and SDKs for tracking events and users. Governed by June terms.
- **Robots.txt Analysis:** Help articles crawlable.
- **Access Controls:** Public help center documentation accessible.
- **Official API / Feed:** June API / SDK (Account-Holder API; write key required; does not support public research).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human review of help center articles)
  - *Public API Access:* `Permission required` (Account API key)
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed`
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual inspection of public help articles detailing API endpoints and integration steps.
- **Last Verified Date:** 2026-11-14

### 2.63 `legal.hubspot.com`
- **Hostname:** `legal.hubspot.com`
- **Source Owner:** HubSpot, Inc. (Cambridge, MA, USA)
- **Source Category:** Category A — Official Vendor Information
- **Exact URLs:**
  - Jurisdiction Specific Terms (India): `https://legal.hubspot.com/jst-india`
  - Customer Terms of Service: `https://legal.hubspot.com/terms-of-service`
  - Developer Terms: `https://legal.hubspot.com/developer-terms`
  - Robots.txt: `https://legal.hubspot.com/robots.txt`
- **Terms Analysis:** Governed by HubSpot Terms of Service and Website Terms of Use. Prohibits automated web scraping or bulk harvesting. Documents legal contracting entities, jurisdiction-specific terms (including India contracting entity `HubSpot India Private Limited` and tax terms), and governing laws.
- **Robots.txt Analysis:** Standard legal terms indexing allowed; disallows search queries.
- **Access Controls:** Public legal terms and regional addenda freely accessible without authentication.
- **Official API / Feed:** None (Static legal terms portal).
- **Permission Matrix:**
  - *Manual Research:* `Allowed` (Human review of official public legal and tax terms)
  - *Public API Access:* `Not applicable`
  - *Automated Monitoring:* `Restricted`
  - *Automated Extraction:* `Prohibited`
  - *Factual Storage:* `Allowed` (for factual corporate legal entities, jurisdictions, and documented tax treatments)
  - *Commercial Republication:* `Restricted`
- **Final Source Decision:** `approved_manual_only`
- **Operational Condition:** Manual human inspection of official legal agreements, regional contracting entity terms, and tax notices only.
- **Last Verified Date:** 2026-11-15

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

## 6. Comprehensive Six-Dimension Source Decision Register (78 Hostnames)

The table below reconciles all 78 evaluated hostnames across all six individual permission dimensions and records their final determinations:

| # | Source Hostname | Owner | Category | Manual Research | Public API | Auto Monitoring | Auto Extraction | Fact Storage | Commercial Republication | Final Source Decision |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `www.zoho.com` | Zoho Corporation | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 2 | `www.apollo.io` | ZenProspect, Inc. | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 3 | `docs.apollo.io` | ZenProspect, Inc. | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 4 | `www.smartlead.ai` | 521 Products Pty Ltd | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 5 | `api.smartlead.ai` | 521 Products Pty Ltd | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 6 | `customer.io` | Peaberry Software | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 7 | `www.make.com` | Celonis SE / Make | Official Vendor | Allowed | Permission required | Prohibited | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 8 | `posthog.com` | PostHog, Inc. | Official Vendor | Allowed | Restricted | Restricted | Permission required | Allowed | Restricted | `approved_manual_only` |
| 9 | `www.hubspot.com` | HubSpot, Inc. | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 10 | `boards.greenhouse.io` | Greenhouse Software | Adoption Signals | Allowed | Permission required | Prohibited | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 11 | `jobs.lever.co` | Lever / Employ Inc. | Adoption Signals | Allowed | Permission required | Prohibited | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 12 | `www.chargebee.com` | Chargebee Inc. | Adoption Signals | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 13 | `www.browserstack.com` | BrowserStack Inc. | Adoption Signals | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 14 | `saasboomi.org` | SaaSBoomi | Adoption Signals | Allowed | Allowed | Allowed | Permission required | Allowed | Restricted | `approved_manual_only` |
| 15 | `community.hubspot.com`| HubSpot, Inc. | Buyer-Pain Signals | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 16 | `github.com` | GitHub / Microsoft | Tech Limitations | Allowed | Allowed | Allowed | Prohibited | Allowed | Restricted | `permission_required` |
| 17 | `news.ycombinator.com` | Y Combinator | Buyer-Pain Signals | Allowed | Allowed | Allowed | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 18 | `www.reddit.com` | Reddit, Inc. | Buyer-Pain Signals | Allowed | Permission required | Prohibited | Prohibited | Allowed | Restricted | `permission_required` |
| 19 | `www.trustradius.com` | TrustRadius, Inc. | Category Directory | Restricted | Not applicable | Prohibited | Prohibited | Prohibited | Prohibited | `prohibited` |
| 20 | `www.g2.com` | G2.com, Inc. | Category Directory | Restricted | Permission required | Prohibited | Prohibited | Prohibited | Prohibited | `prohibited` |
| 21 | `www.capterra.com` | Gartner, Inc. | Category Directory | Restricted | Permission required | Prohibited | Prohibited | Prohibited | Prohibited | `prohibited` |
| 22 | `www.linkedin.com` | LinkedIn / MSFT | Category Directory | Restricted | Permission required | Prohibited | Prohibited | Prohibited | Prohibited | `prohibited` |
| 23 | `www.freshworks.com` | Freshworks Inc. | Official Vendor | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 24 | `developer.freshsales.io` | Freshworks Inc. | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 25 | `www.clay.com` | Clay Software, Inc. | Official Vendor | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 26 | `docs.clay.com` | Clay Software, Inc. | Official Vendor | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 27 | `university.clay.com` | Clay Software, Inc. | Official Vendor | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 28 | `developers.clay.com` | Clay Software, Inc. | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 29 | `instantly.ai` | Instantly Technologies | Official Vendor | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 30 | `developer.instantly.ai` | Instantly Technologies | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 31 | `www.brevo.com` | Brevo SAS | Official Vendor | Unknown | Not applicable | Unknown | Unknown | Unknown | Unknown | `unknown` |
| 32 | `developers.brevo.com` | Brevo SAS | Official Vendor | Unknown | Unknown pending terms verification | Unknown | Unknown | Unknown | Unknown | `unknown` |
| 33 | `www.pabbly.com` | Magnet Brains Software | Official Vendor | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 34 | `docs.pabbly.com` | Magnet Brains Software | Official Vendor | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 35 | `mixpanel.com` | Mixpanel, Inc. | Official Vendor | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 36 | `developer.mixpanel.com` | Mixpanel, Inc. | Official Vendor | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 37 | `docs.mixpanel.com` | Mixpanel, Inc. | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 38 | `help.zoho.com` | Zoho Corporation | Official Vendor | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 39 | `knowledge.apollo.io` | ZenProspect, Inc. | Official Vendor | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 40 | `helpcenter.smartlead.ai` | 521 Products Pty Ltd | Official Vendor | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 41 | `apps.make.com` | Celonis SE / Make | Official Vendor | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 42 | `developers.hubspot.com` | HubSpot, Inc. | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 43 | `www.leadsquared.com` | MarketXpander Services | Official Vendor | Allowed (view only) | Permission required | Prohibited | Prohibited | Permission required | Restricted | `approved_manual_only` |
| 44 | `apidocs.leadsquared.com` | MarketXpander Services | Official Vendor | Allowed (view only) | Permission required | Restricted | Prohibited | Permission required | Restricted | `approved_manual_only` |
| 45 | `www.pipedrive.com` | Pipedrive Inc. | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 46 | `developers.pipedrive.com` | Pipedrive Inc. | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 47 | `www.lusha.com` | Lusha Systems Inc. | Official Vendor | Allowed (public pages only) | Permission required | Restricted | Prohibited | Permission required | Restricted | `approved_manual_only` |
| 48 | `hunter.io` | Hunter Web Services, Inc. | Official Vendor | Allowed (public pages only) | Permission required | Restricted | Prohibited | Permission required | Restricted | `approved_manual_only` |
| 49 | `www.zoominfo.com` | ZoomInfo Technologies LLC | Official Vendor | Allowed | Permission required | Prohibited | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 50 | `api-docs.zoominfo.com` | ZoomInfo Technologies LLC | Official Vendor | Allowed | Permission required | Prohibited | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 51 | `www.lemlist.com` | Lemlist SAS | Official Vendor | Viewing: Allowed; Recording: Conditional (internal only) | Permission required | Restricted | Prohibited | Conditional (Steering Committee approval required) | Permission required | `approved_manual_only` |
| 52 | `developer.lemlist.com` | Lemlist SAS | Official Vendor | Viewing: Allowed; Recording: Conditional (internal only) | Permission required | Restricted | Prohibited | Conditional (Steering Committee approval required) | Permission required | `approved_manual_only` |
| 53 | `www.saleshandy.com` | Saleshandy Inc. | Official Vendor | Viewing: Allowed; Recording: Permission required | Permission required | Restricted | Prohibited | Permission required | Permission required | `approved_manual_only` |
| 54 | `open-api.saleshandy.com` | Saleshandy Inc. | Official Vendor | Viewing: Allowed; Recording: Permission required | Permission required | Restricted | Prohibited | Permission required | Permission required | `approved_manual_only` |
| 55 | `www.outreach.io` | Outreach, Inc. | Official Vendor | Viewing: Allowed; Recording: Permission required | Not applicable | Restricted | Prohibited | Permission required | Permission required | `approved_manual_only` |
| 56 | `www.outreach.ai` | Outreach, Inc. | Official Vendor | Viewing: Allowed; Recording: Permission required | Permission required | Restricted | Prohibited | Permission required | Permission required | `approved_manual_only` |
| 57 | `api.outreach.io` | Outreach, Inc. | Official Vendor | Viewing: Allowed; Recording: Permission required | Not applicable | Restricted | Prohibited | Permission required | Permission required | `approved_manual_only` |
| 58 | `developers.outreach.io` | Outreach, Inc. | Official Vendor | Viewing: Allowed; Recording: Permission required | Permission required | Restricted | Prohibited | Permission required | Permission required | `approved_manual_only` |
| 59 | `www.activecampaign.com` | ActiveCampaign, LLC | Official Vendor | Viewing: Allowed; Recording: Conditional (internal only) | Permission required | Restricted | Prohibited | Conditional (Steering Committee approval required) | Permission required | `approved_manual_only` |
| 60 | `developers.activecampaign.com` | ActiveCampaign, LLC | Official Vendor | Viewing: Allowed; Recording: Conditional (internal only) | Permission required | Restricted | Prohibited | Conditional (Steering Committee approval required) | Permission required | `approved_manual_only` |
| 61 | `webengage.com` | Webklipper Technologies | Official Vendor | Viewing: Allowed; Recording: Permission required | Permission required | Restricted | Prohibited | Permission required | Permission required | `approved_manual_only` |
| 62 | `docs.webengage.com` | Webklipper Technologies | Official Vendor | Viewing: Allowed; Recording: Permission required | Permission required | Restricted | Prohibited | Permission required | Permission required | `approved_manual_only` |
| 63 | `www.factors.ai` | Factors.ai Inc. | Official Vendor | Viewing: Allowed; Recording: Permission required | Permission required | Restricted | Prohibited | Permission required | Restricted | `approved_manual_only` |
| 64 | `docs.factors.ai` | Factors.ai Inc. | Official Vendor | Viewing: Unknown; Recording: Unknown | Unknown | Unknown | Unknown | Unknown | Unknown | `unknown` |
| 65 | `help.factors.ai` | Factors.ai Inc. | Official Vendor | Viewing: Allowed; Recording: Permission required | Permission required | Restricted | Prohibited | Permission required | Restricted | `approved_manual_only` |
| 66 | `zapier.com` | Zapier, Inc. | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 67 | `platform.zapier.com` | Zapier, Inc. | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 68 | `docs.zapier.com` | Zapier, Inc. | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 69 | `n8n.io` | n8n GmbH | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 70 | `docs.n8n.io` | n8n GmbH | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 71 | `www.workato.com` | Workato, Inc. | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 72 | `docs.workato.com` | Workato, Inc. | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 73 | `amplitude.com` | Amplitude, Inc. | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 74 | `www.amplitude.com` | Amplitude, Inc. | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 75 | `plausible.io` | Plausible Insights OÜ | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 76 | `www.june.so` | June Technology Inc. | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 77 | `help.june.so` | June Technology Inc. | Official Vendor | Allowed | Permission required | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |
| 78 | `legal.hubspot.com` | HubSpot, Inc. | Official Vendor | Allowed | Not applicable | Restricted | Prohibited | Allowed | Restricted | `approved_manual_only` |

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
> - `Webhook Documentation` — Integration guide describing webhook payload handling; not a public REST API.

| Hostname | Programmatic Interface | Interface Type | Eligible Users | Authentication Required | Permitted Purpose | Rate Limits | Supports Public Research? | Commercial Research Approval Required? | Contractual Conditions |
|---|---|---|---|---|---|---|---|---|---|
| `www.zoho.com` | Zoho CRM REST API v6 | Account-Holder API | Registered developers with active Zoho account (OAuth) | Registered Developer OAuth 2.0 (Client ID + Secret) | CRM integration & custom data sync for account holders; competitive scraping, bulk archiving, or market intelligence extraction prohibited. | 5,000–50,000 credits/day depending on edition | **No** — Account-holder integration only; not authorised for competitive intelligence or public market research. | Yes | Zoho API Terms of Use; website scraping prohibited under Section 4 of Terms. |
| `www.apollo.io` | Apollo REST API (`docs.apollo.io`) | Account-Holder API | Paid API subscription plan holders | API Key (Paid API subscription plan) | B2B lead enrichment for subscriber workflow; directory harvesting, reselling, or public research scraping strictly barred. | Plan credit quotas | **No** — Subscriber enrichment only; directory harvesting barred. | Yes | Apollo API Terms of Service; directory scraping prohibited under User Agreement. |
| `www.smartlead.ai` | Smartlead REST API (`api.smartlead.ai`) | Account-Holder API | Active Smartlead account holders | User API Key (Active account) | Cold outbound campaign, lead, mailbox, and webhook operations for account holders. | ~10 requests/sec | **No** — Account-holder campaign operations only; not authorised for public research or competitive monitoring. | Yes | 521 Products Pty Ltd Terms & Conditions; bot scraping barred. |
| `customer.io` | Track API & App API | Account-Holder API | Active Customer.io workspace credential holders | Site ID + API Key (Track) / Bearer Token (App) | User event tracking and broadcast campaign management within the authenticated workspace. | 100 req/s (Track), 10 req/s (App) | **No** — Account-holder event and campaign management only. | Yes | Customer.io Terms of Service; website scraping barred. |
| `www.make.com` | Make REST API | Account-Holder API | Active Make platform account holders | Personal API Token (Platform user) | Scenario execution and team workspace management for account holders. | Capped by plan operations quota | **No** — Platform user operations only; Cloudflare bot protection active on web pages. | Yes | Celonis / Make Terms of Use; Cloudflare bot protection active on web pages. |
| `posthog.com` | PostHog REST API | Account-Holder API | Authenticated PostHog project/account holders | Project API Key (Ingest) / Personal API Key (Query) | Product analytics event capture, cohort queries, and feature flag management within the authenticated project. API does not grant permission to scrape public marketing or pricing pages. | 480 req/min (Ingest), 120 req/min (Query) | **No** — Authenticated project analytics only; does not authorise market research or pricing extraction. | Yes | PostHog Cloud Terms of Service; does not grant permission to scrape public marketing site. |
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
| `developer.freshsales.io` | Freshsales REST API | Account-Holder API | Registered Freshworks account holders | Freshsales API Key header | CRM data integration and custom synchronization for account holders; competitive research barred. | 100–250 req/min based on plan | **No** — Account-holder integration only; not authorised for competitive intelligence or public market research. | Yes | Freshworks Terms of Service. |
| `developers.clay.com` | Clay Public API & CLI | Account-Holder API | Active Clay workspace users (free or paid) | Clay API Key (`X-Clay-Api-Key`) or personal access token | Workspace table, audience, and routine management; competitive scraping, harvesting, or dataset compilation prohibited. | Enforced per workspace | **No** — Workspace-scoped operations only; does not authorise external market research or public data extraction. | Yes | Clay Terms of Service. |
| `developer.instantly.ai` | Instantly REST API v2 | Account-Holder API | Active Instantly account subscribers | User Bearer Token (Active account) | Campaign, lead, and mailbox management within subscriber account; competitive benchmarking prohibited. | ~10 req/s | **No** — Subscriber campaign operations only; not authorised for public market research. | Yes | Instantly Terms of Service. |
| `developers.brevo.com` | Brevo REST API v3 | Account-Holder API | Registered Brevo account holders | API Key (v3) / OAuth 2.0 | Multichannel transactional and marketing workflow sync for account holders. | Tiered hourly quotas | **No** — Account-holder integration only; overall terms verification pending. | Yes | Brevo Terms of Use (verification pending; internal project restrictions prohibit research calls). |
| `docs.pabbly.com` | Pabbly Connect Webhook Guide | Webhook Documentation | Third-party developers & app builders | None (Documentation portal) | Building webhook-based connectors and integrating applications into Pabbly workflows. **Not a public REST API.** | N/A | **No** — Webhook integration guide only; no public data extraction API exists. | No | Pabbly Terms and Conditions. |
| `docs.mixpanel.com` | Mixpanel Ingestion & Query APIs | Account-Holder API | Authenticated project admins / service accounts | Project Token (Ingestion) / Service Account Secret (Query) | Behavioral event capture and cohort analysis within customer project; extracting competitive benchmarks prohibited. | Strict concurrency & query limits | **No** — Project-scoped analytics only; competitive data compilation prohibited. | Yes | Mixpanel Terms of Use. |
| `developers.hubspot.com` | HubSpot Developer APIs | Account-Holder API | Registered HubSpot developers (Private App or OAuth) | Private App Access Token / OAuth 2.0 | CRM data synchronization and custom integrations for authenticated portals; competitive directory harvesting barred. | 100–150 req / 10s | **No** — Authenticated portal integrations only; directory harvesting barred. | Yes | HubSpot Developer Terms of Use; directory scraping barred. |
| `apidocs.leadsquared.com` | LeadSquared REST API | Account-Holder API | Active LeadSquared tenant users | Access Key + Secret Key (Tenant account) | Lead management and activity integration within customer tenant; competitive scraping prohibited. | Per tenant limits | **No** — Tenant operations only; competitive intelligence harvesting barred. | Yes | LeadSquared Terms of Service; Cloudflare bot protection on marketing pages. |
| `developers.pipedrive.com` | Pipedrive API v1 | Account-Holder API | Registered Pipedrive developers / users | API Token or OAuth 2.0 | CRM deal and pipeline management for account holders; scraping barred. | Tiered per plan (20–80 req/2s) | **No** — Account-holder operations only; not authorized for public research. | Yes | Pipedrive Developer Terms of Service. |
| `www.lusha.com` | Lusha API | Account-Holder API | Paid API credit subscribers | API Key (Paid API subscription) | Contact enrichment workflow integration for subscribers; directory harvesting barred. | Enforced by credit quota | **No** — Subscriber enrichment only; bulk harvesting barred. | Yes | Lusha Terms of Service. |
| `hunter.io` | Hunter.io API v2 | Account-Holder API | Registered Hunter users / subscribers | API Key (Registered account) | Email verification and domain search within account search quotas; public research scraping barred. | Tiered plan limits (10–500 req/min) | **No** — Account-holder search operations only; not authorized for public research. | Yes | Hunter Terms of Service. |
| `api-docs.zoominfo.com` | ZoomInfo Enterprise API | Account-Holder API | Enterprise contract holders | Enterprise Client ID + Secret / PKI | Enterprise data enrichment within contracted terms; competitor intelligence and public scraping barred. | Contract quota | **No** — Enterprise contract holders only; competitive intelligence strictly barred. | Yes | ZoomInfo Enterprise API Terms & License Agreement. |
| `developer.lemlist.com` | Lemlist REST API | Account-Holder API | Active Lemlist subscribers | User API Key (Active account) | Campaign and lead synchronization for subscribers; competitive data compilation prohibited. | ~100 req/min | **No** — Subscriber campaign management only. | Yes | Lemlist Terms of Service. |
| `open-api.saleshandy.com` | Saleshandy REST API | Account-Holder API | Active Saleshandy account holders | User API Key / Bearer Token | Email sequence, campaign, and lead operations within customer account; competitive research barred. | Enforced per account | **No** — Account-holder campaign operations only. | Yes | Saleshandy Terms of Service. |
| `developers.outreach.io` | Outreach REST API | Account-Holder API | Enterprise Outreach customers and partners | OAuth 2.0 Application Credentials | Sales execution and sequence management within customer workspace; public research barred. | Tiered enterprise quota | **No** — Customer workspace operations only. | Yes | Outreach Developer Terms of Service. |
| `developers.activecampaign.com` | ActiveCampaign API v3 | Account-Holder API | Active ActiveCampaign account holders | API Key header (`Api-Token`) | Marketing automation contact and journey management for account holders; competitive scraping barred. | 5 requests/sec | **No** — Account-holder marketing workflow operations only. | Yes | ActiveCampaign Developer Terms & Terms of Service. |
| `docs.webengage.com` | WebEngage REST API | Account-Holder API | Enterprise WebEngage customers | License Code + API Key header | User profile tracking and omnichannel messaging within client account; competitive intelligence barred. | Enterprise SLA quota | **No** — Client account operations only. | Yes | WebEngage Terms of Service. |
| `help.factors.ai` | Factors.ai Tracking & Integration API | Account-Holder API | Registered Factors.ai project accounts | Project Token / API Key | Web visitor tracking and account deanonymization integration for account holders. | Account quota | **No** — Customer project tracking only. | Yes | Factors.ai Terms of Service. |
| `docs.zapier.com` | Zapier Platform CLI & Partner API | Account-Holder API | Registered Zapier integration developers | Deploy Key / User Session Token | Custom app connector building and directory integration; public research extraction barred. | Enforced per integration | **No** — Integration developer operations only. | Yes | Zapier Platform Developer Terms. |
| `docs.n8n.io` | n8n Public REST API | Account-Holder API | Self-hosted or cloud instance owners | Instance API Key (`X-N8N-API-KEY`) | Workflow, execution, and credential management within instance; public research barred. | Instance configured | **No** — Instance administration only. | Yes | n8n Terms & Sustainable Use License. |
| `docs.workato.com` | Workato Platform API | Account-Holder API | Enterprise Workato workspace admins | Enterprise Platform API Token | Recipe deployment and team workspace management for enterprise subscribers. | Enterprise contract quota | **No** — Enterprise subscriber operations only. | Yes | Workato Terms of Service. |
| `www.amplitude.com` | Amplitude HTTP API v2 | Account-Holder API | Authenticated Amplitude project admins | API Key + Secret Key (Basic Auth) | Behavioral event ingestion and cohort analysis for customer project. | Tiered plan limits | **No** — Customer event ingestion only; competitive intelligence barred. | Yes | Amplitude Terms of Service. |
| `plausible.io` | Plausible Stats API | Account-Holder API | Active Plausible site owners | Site Owner API Token (Bearer) | Dashboard stats querying and custom reporting for authenticated site owners. | 600 req/hour | **No** — Authenticated site analytics only. | Yes | Plausible Terms of Service. |
| `help.june.so` | June API / SDK | Account-Holder API | Active June workspace users | Workspace Write Key / Bearer Token | User event capture and company cohort synchronization for account holders. | Enforced per workspace | **No** — Workspace event analytics only. | Yes | June Terms of Service. |

### 6.2 Post-Phase 2 Canonical Documentation Hostname Additions (`WP-C1` / `WP-C2`)
*(Preserves the 78-row Phase 1–2 register in Section 6 above for existing dataset validator compatibility while recording subsequent Product Owner hostname registrations from [`docs/DECISIONS.md`](./DECISIONS.md) D-016 and D-017.)*

| Ref | Source Hostname | Owner | Parent Hostname | Manual Research | Auto Extraction | Commercial Republication | Final Source Decision | Provenance & Rights Posture (`2026-12-07`) |
|---|---|---|---|---|---|---|---|---|
| `WP-C1` | `docs.customer.io` | Peaberry Software, Inc. | `customer.io` (Row 6) | Allowed | Prohibited | Restricted | `approved_manual_only` | Registered canonical documentation hostname (`D-016`). Remains subject to existing Customer.io rights assessment (`ULQ-03` unresolved, `Customer.io` `PENDING`); zero commercial republication permission inferred. |
| `WP-C2` | `docs.zapier.com` | Zapier, Inc. | `zapier.com` (Row 66; already Row 68 in §6) | Allowed | Prohibited | Restricted | `approved_manual_only` | Designated canonical documentation source (`D-017`); prefer `docs.zapier.com` citations over `platform.zapier.com` (Row 67) redirect citations while preserving existing provenance. Zero automated extraction or commercial republication permission inferred. |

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


---

## 8. Pilot-Only Preliminary Source Assessments (Independent Pilot Research — Outside 30-Product Universe)

> **Universe Governance Boundary:** The five hostnames evaluated below (`mautic.org`, `docs.mautic.org`, `activepieces.com`, `espocrm.com`, and `umami.is`) are assessed exclusively as an independent, preliminary research pilot (`docs/RESEARCH_PUBLICATION_RIGHTS_PILOT.md`). They are **not** part of the base 78-hostname Source Register (Section 6) and do **not** add products to the approved 30-product candidate universe (`posthog.com` is already registered in Section 6 as Row 62).
> 
> **Operational Principle:** Permission is evaluated across the platform's canonical Six-Dimension Permission Model (assessing seven operational fields by distinguishing Human Viewing and Manual Recording within Dimension 1: Manual Research). No permission is inferred from public accessibility, robots.txt permissiveness, or open-source software licensing.

### 8.1 Preliminary Hostname Assessments

| Hostname | Primary Entity / Purpose | Human Viewing | Manual Recording | Public API Access | Automated Monitoring | Automated Extraction | Factual Storage | Commercial Republication | Preliminary Determination | Primary Basis & Governing Constraints |
|---|---|---|---|---|---|---|---|---|---|---|
| `mautic.org` | Mautic Project & Marketing Portal | Allowed | Allowed | Not applicable | Restricted | Restricted | Allowed | Restricted | `approved_manual_only` | Public website. CC BY-SA 4.0 footer notice; website text copying/adaptation prohibited by platform policy to avoid attribution, adaptation, and CC BY-SA licensing complexity. Mautic trademarks held by Open Source Collective (nominative fair use of wordmark permitted under policy conditions; logo display requires affirmative license). |
| `docs.mautic.org` | Mautic User & Developer Documentation | Allowed | Allowed | Not applicable | Restricted | Restricted | Allowed | Permission required | `approved_manual_only` | Public documentation portal. Underlying repository licensed under Apache 2.0; documentation prose syndication requires Apache 2.0 notices. Automated extraction restricted; use official Git repository. |
| `activepieces.com` | Activepieces Marketing & Cloud SaaS | Allowed | Allowed | Not applicable | Restricted | Unknown | Allowed | Restricted | `approved_manual_only` | Public website. Activepieces Terms of Service and Subscription Agreement governs software; Section 5.2 permits benchmark testing and comparative analysis. Website scraping permission is not established (`Unknown`). Commercial republication of website marketing text is `Restricted`. |
| `espocrm.com` | EspoCRM Marketing, Pricing & Extensions | Allowed | Allowed | Not applicable | Conditional | Prohibited | Allowed | Restricted | `approved_manual_only` | Public website. Official Terms of Service (`https://www.espocrm.com/tos/`) explicitly allows crawling compliant with `robots.txt`, but strictly prohibits scraping. Original content, layout, features, and IP reserved. Trademarks and trade dress require prior written consent. |
| `umami.is` | Umami Marketing & Cloud Platform | Allowed | Allowed | Not applicable | Restricted | Restricted | Allowed | Restricted | `approved_manual_only` | Public website. Terms of Service (`https://umami.is/terms`) permit commercial use of software/services and downloading content for lawful business purposes in connection with services. Commercial aggregation or republication of website content and automated access outside permitted interfaces are restricted. |
