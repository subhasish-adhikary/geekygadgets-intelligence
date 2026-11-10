# Phase 1: Public Data Research and Evidence Acquisition Plan

**Strategy:** Public-source-first research, followed by lightweight validation with a useful research artifact.  
**Purpose:** Build an evidence base for GeekyGadgets Intelligence without depending on early-stage access to private company stacks, internal budgets, or confidential purchasing decisions.  
**Status:** Approved working direction for Phase 1.  
**Important:** This plan defines a research process and dataset. It does not authorise bypassing access controls, scraping prohibited websites, or collecting personal data.

## 1. Strategic adjustment

The initial Phase 1 plan relied heavily on interviews. That is not a reliable first dependency for an unknown brand without an existing audience or trust.

The revised sequence is:

1. Build a small, high-quality dataset from accessible and permitted public sources.
2. Identify repeated product capabilities, pricing structures, integration patterns, hiring signals, and workflow problems.
3. Produce a useful research artifact with transparent methodology and source links.
4. Use that artifact to approach potential users for specific corrections and feedback. Do not ask them to disclose internal stack data.
5. Offer a small number of concierge assessments after demonstrating research quality.
6. Use the resulting evidence to decide whether the original product wedge should proceed unchanged or be narrowed.

Public-source research can validate product facts and reveal market signals. It cannot fully establish private purchasing behaviour, actual software spend, satisfaction, or willingness to pay. Those claims require direct permission, licensed data, or another credible source.

## 2. Separate the datasets

Do not combine all collected information into an undifferentiated "company technology stack" table.

### A. Software Intelligence Dataset

Purpose: build structured, maintained profiles for products relevant to Indian B2B GTM teams.

Collect from official vendor-controlled sources where access and reuse are permitted:

- Vendor identity and official product URL.
- Product name and category.
- Positioning and documented use cases.
- Feature and capability claims.
- Pricing plans and public prices.
- Original price currency, billing interval, billing basis, seat minimums, usage limits, annual commitment, add-ons, and tax treatment.
- Free plan and trial status.
- API availability and official developer documentation.
- Native integrations, API/webhook support, and third-party connector availability as separate types.
- Support regions and documented support channels/hours.
- Country availability, INR billing and GST invoicing only where explicitly supported by evidence.
- Security, privacy, hosting, and data-residency statements only where documented.
- Source URLs, access dates, verification dates, and confidence.

Unknown pricing remains unknown. Do not invent prices, convert a USD price into a vendor-listed INR price, or infer GST invoice availability from a vendor's India presence.

### B. Public Technology Adoption Signals

Purpose: understand which tools and capabilities appear in publicly disclosed company operations.

Permitted source candidates, subject to a source-by-source access review:

- Company-owned career pages and job postings.
- Public company engineering, RevOps, marketing, or implementation blogs.
- Official customer case studies and customer-story pages.
- Vendor partner directories and official integration directories.
- Public procurement notices, RFPs, and tenders where the records are openly accessible and reuse is permitted.
- Public conference presentations, technical talks, and implementation write-ups.
- Company press releases and official announcements.

Capture only the relevant organisation-level signal. Avoid employee names, applicant details, personal profiles, personal contact information, and other unnecessary personal data.

Classify each signal carefully:

| Signal type | What it means | What it does not prove |
|---|---|---|
| Hiring requirement | A job posting asks for experience with a named tool | That the company currently uses or has purchased it |
| Public customer deployment | A company or vendor publicly states that the product was deployed | That deployment is current, broad, or independently tested |
| Vendor customer claim | A vendor identifies an organisation as a customer | That the customer independently verified the claim |
| Technical implementation reference | A public engineering or operations source describes a tool in use | That every team or business unit uses it |
| Procurement record | A public document identifies a requested or purchased product | That a planned purchase was completed, unless the record confirms completion |

Do not publish a company's stack as fact based on a weak or ambiguous signal. Use "publicly observed signal" and cite the source.

### C. Workflow and Integration Intelligence

Purpose: map how GTM software can be connected and implemented.

Collect from official documentation and permitted technical sources:

- Trigger and action types.
- Available APIs and webhooks.
- Authentication methods at a high level.
- Object and field support.
- Sync direction and documented limitations.
- Rate limits and plan restrictions where published.
- Native versus third-party connector distinction.
- Error handling, retry behaviour, and sync latency only where documented or tested.
- Prerequisites, minimum plan, setup complexity, and known failure modes.

Do not claim compatibility solely because two vendors both advertise an API. An integration requires evidence of a native connector, documented API/webhook pattern, or a tested implementation.

### D. Public Buyer-Pain Signals

Purpose: discover recurring problems without asking unknown prospects to reveal confidential company information.

Candidate source types:

- Public technical or operational discussions on sites where the relevant access method and reuse are permitted.
- Public vendor support forums and community discussions, subject to their terms.
- Publicly published product feedback or issue trackers where automated access and reuse are allowed.
- Public blog posts describing migration, implementation, reporting, data-quality, or integration problems.
- Public conference talks and practitioner write-ups.

Capture problem categories and a source link. Prefer a factual, concise paraphrase over storing or republishing large excerpts. Do not collect usernames, profile details, personal contact information, or sensitive personal data.

Do not use review-site ratings or reviews as a bulk source unless an API, licence, or written permission authorises the planned collection and use.

## 3. Initial source policy

A domain is not automatically permitted for scraping because its pages are publicly visible.

Before automating access to any source, record:

1. Domain and page types to be accessed.
2. Applicable Terms of Service or data-use policy.
3. `robots.txt` and any crawl directives.
4. Whether login, subscription, CAPTCHA, or other access controls are present.
5. Whether an official API, feed, export, or licence exists.
6. Permitted collection frequency and rate limits.
7. Whether storage, transformation, commercial reuse, and republication are permitted.
8. Required attribution, retention, and deletion conditions.
9. Personal-data exposure risk.
10. Decision: automate, use API/licence, manual research only, obtain permission, or exclude.

### Explicit restrictions

- **LinkedIn:** Do not scrape profiles, posts, search results, member data, or job content through browser automation or unofficial crawlers. LinkedIn's published help and user terms prohibit unauthorised scraping and automated collection. Use an approved API/licence or exclude it as an automated source.
- **G2:** Do not run automated scraping or extraction of reviews, ratings, product data, taxonomy, or other G2 content without express written permission. Its current terms expressly restrict automated access and extraction.
- **Search result pages:** Do not build a crawler that scrapes Google/Bing result pages. Use approved search APIs or manually research the underlying public sources, subject to their terms.
- **Login-only or paywalled content:** Do not bypass authentication, subscriptions, paywalls, CAPTCHAs, bot detection, rate limits, or other access controls.
- **Robots exclusions:** Treat disallowed paths as out of scope for the crawler. Do not attempt to evade crawl directives.
- **Third-party review/community platforms:** No bulk extraction unless the platform's current terms/API/licence explicitly allow the planned use.
- **Competitor datasets:** Do not copy another site's catalogue, review text, ranking, taxonomy, or page structure. Build an original schema and independently source facts.

When a source's permissions are unclear, stop automated access and use a permitted alternative or request permission. This document is an operational safeguard, not legal advice. Obtain qualified advice for commercial data licensing and privacy questions.

## 4. Collection and reuse rules

### Conservative crawler behaviour

For domains approved for automation:

- Use a transparent, descriptive user agent with a contact route.
- Start at one concurrent request per domain.
- Use a conservative delay between requests; tune only where the source explicitly permits a higher rate.
- Respect `Retry-After`, 429, 403, robots directives, and published limits.
- Back off after errors. Stop on persistent access denial.
- Use ETag and Last-Modified conditional requests where supported.
- Fetch only relevant pages, not entire sites indiscriminately.
- Prefer static HTML and official APIs; do not introduce headless-browser automation unless a permitted source genuinely requires it.
- Store crawl timestamps and content hashes for change detection.
- Keep an auditable list of allowed and blocked domains.
- Provide a way to stop collection for a domain and delete data when required by licence or policy.

Never use proxy rotation, identity spoofing, fake accounts, CAPTCHA bypass, stealth plugins, or techniques designed to evade restrictions.

### Content handling

- Store factual fields, source metadata, and short internal evidence notes.
- Do not republish vendor copy wholesale.
- Do not copy entire customer stories, reviews, articles, screenshots, or documentation into the public product.
- Write original descriptions and analysis.
- Link users to the original source.
- Attribute public claims and disclose whether a claim is vendor-supplied, documented, or independently tested.
- Keep a record of reuse permission and licence conditions.
- Preserve source history when claims change.

Public availability does not automatically grant permission to republish copyrighted text, images, or structured databases.

## 5. Evidence schema

Use claim-level evidence rather than one source URL attached to an entire product record.

Suggested minimum fields:

### Source record

- `source_id`
- `source_domain`
- `source_url`
- `source_type`
- `source_owner`
- `access_method` (official API, permitted crawler, manual review, licensed feed)
- `terms_reviewed_at`
- `robots_reviewed_at`
- `reuse_permission` (permitted, API/licence-limited, attribution-required, permission-required, prohibited, unknown)
- `collected_at`
- `last_checked_at`
- `content_hash`
- `source_status` (active, changed, removed, blocked, stale)

### Evidence claim

- `claim_id`
- `entity_type` (vendor, product, plan, integration, company, workflow, market_signal)
- `entity_id`
- `field_name`
- `claim_value`
- `claim_type` (vendor_claim, officially_documented, public_observation, independently_tested, inferred)
- `evidence_source_id`
- `evidence_note`
- `observed_at`
- `verified_at`
- `confidence` (high, medium, low)
- `publication_status` (internal_only, approved_for_publication, excluded)
- `reviewer`
- `review_notes`

### Public technology signal

- `signal_id`
- `organisation_name`
- `organisation_website`
- `signal_type`
- `tool_name`
- `tool_category`
- `role_or_function` (only if essential and non-identifying)
- `source_url`
- `source_date`
- `captured_at`
- `confidence`
- `limitations`
- `publication_status`

Do not create a person-level profile or employee/contact database as part of this research.

## 6. Confidence and publication rules

Use the following rules consistently:

- **High:** Direct official documentation, a clear public company statement, or a reproducible hands-on test.
- **Medium:** A specific public source supports the claim but it is indirect, time-bound, or vendor-authored.
- **Low:** Ambiguous, inferred, old, or weakly supported signal. Keep internal or publish only with a clear caveat when it provides meaningful value.
- **Unknown:** No sufficient evidence. Do not replace with a guess.

A vendor claim is not independent verification. Multiple pages repeating the same vendor statement do not create multiple independent sources.

A public job posting should be labelled as a hiring signal, not a confirmed deployed technology stack.

## 7. Recommended Phase 1 research sprint

### Sprint A: Define and test the taxonomy

1. Confirm the six initial product categories:
   - CRM and Revenue Operations.
   - Prospecting and Enrichment.
   - Sales Engagement and Outbound.
   - Marketing Automation and ABM.
   - Workflow Automation.
   - Analytics and Attribution.
2. Select a small sample of products in each category.
3. Test whether the evidence schema can capture pricing, limitations, integrations, and India-market attributes without forcing unknowns into invented values.
4. Identify categories where public information is sparse or where product boundaries overlap.

### Sprint B: Build the first public-source evidence set

Internal working targets:

- 30 candidate product records, approximately five per category.
- At least one official product source for every candidate.
- Official pricing source captured where public; otherwise mark custom, unavailable, or unknown.
- Official integration/API documentation captured where available.
- A source-permission record for every automated domain.
- 60–100 relevant public job postings from company-owned or otherwise permitted sources, if sufficient eligible material exists.
- 20–30 public customer/implementation case studies or technical references, where permitted.
- 20 buyer-pain observations from permitted public sources, each with source link and problem category.

These are research goals, not quotas that justify using prohibited sources or lowering evidence quality. If a target cannot be reached with permitted material, report the gap.

### Sprint C: Synthesis

Produce:

1. Product coverage map by category.
2. Public pricing availability and transparency analysis.
3. Integration coverage and evidence gaps.
4. India-market suitability evidence gaps.
5. Public hiring-signal summary by tool category.
6. Recurring implementation and workflow problems.
7. Source quality and maintenance-cost assessment.
8. Initial opportunity hypotheses for the product.
9. Known unknowns and counterexamples.

Do not claim market share, installed-base rankings, adoption percentages, or total market spend from these samples.

## 8. How this supports validation without private disclosures

Use the research to create a useful artifact before asking potential users for anything.

Possible first artifact:

**India B2B SaaS GTM Stack and Software Evidence Map**

It should show:
- The six software categories.
- A small set of candidate products and their official source-backed facts.
- Public pricing transparency and unknowns.
- Integration evidence and limitations.
- Publicly observed hiring and customer-story signals, explicitly labelled.
- Recurring operational questions supported by permitted public evidence.
- What cannot yet be concluded.

Then send the artifact to relevant practitioners with a specific request:

- Is this taxonomy useful?
- Which important category or requirement is missing?
- Which fact or interpretation is incorrect?
- Which decision is still difficult after reading this?
- Would a manually prepared stack assessment help with a current decision?

Do not ask for confidential stack lists, exact budgets, CRM exports, or internal purchase records. Treat any user-contributed correction as unverified until checked and permissioned for use.

Direct interviews become a second-stage validation method, not a blocker to beginning research. Keep a small sample of targeted conversations as a later quality check rather than making 15–20 interviews a prerequisite for all progress.

## 9. Phase 1 decision gate

Proceed to product-data foundation work when:

- The six-category taxonomy is usable and not artificially forcing product boundaries.
- The evidence model works across products and source types.
- A meaningful first set of candidate profiles can be maintained from permitted sources.
- There are demonstrable information gaps or comparison problems that the platform can solve.
- Public signals indicate a relevant audience and recurring workflows.
- A research artifact has been reviewed by at least a small number of relevant practitioners, or the absence of such validation is explicitly recorded.

Narrow the product if one category, one buyer role, or one use case accounts for most of the credible signal.

Pause or revisit the premise if public data is too sparse, too expensive to maintain, legally/reuse constrained, or insufficient to create decision value.

## 10. What not to build yet

This research adjustment does not authorise:

- A large-scale autonomous crawler.
- A company employee/contact database.
- LinkedIn scraping.
- G2/review-site scraping without permission.
- Search-engine-result scraping.
- Login or paywall circumvention.
- A user-facing public catalogue populated by unverified data.
- Database infrastructure before the sample data model is tested.
- Automatic publication of extracted content.
- AI-generated product facts, pricing, integration claims, or adoption rankings.

Start with a controlled research dataset and a source register. Implement a crawler only after the permitted source list, schema, and quality checks have been tested manually.
