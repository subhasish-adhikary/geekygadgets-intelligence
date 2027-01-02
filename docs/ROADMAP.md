# Product Roadmap

> **Canonical Handover & Progress Reference:** For real-time execution status, commit history, candidate tracking, and phase-by-phase completion details, see the canonical [Project Status Document](PROJECT_STATUS.md).

**Planning baseline:** 10 November 2026  
**Validation window:** 11 November 2026 – 8 February 2027  
Dates are planning targets, not delivery guarantees. The accelerated Public Beta plan below supersedes earlier phase target dates for near-term execution.

## Phase 0: Greenfield application foundation
**Target:** 11–18 November
- [x] Confirm product requirements, audience, and initial page map.
- [x] Select new application framework and managed database.
- [x] Create application scaffold in this repository.
- [x] Configure local development, lint, type checks, and tests.
- [x] Connect repository to dedicated Vercel project.
- [x] Confirmed no runtime environment variables are required for the current scaffold (environment-specific variables will be configured when external services are introduced).
- [x] Deploy first functional application shell to Vercel.
- [x] Establish design system and responsive layout.

**Exit:** New application deploys successfully from GitHub to Vercel, with no WordPress dependency.

## Phase 1: Public-source research and concierge validation
**Target:** 11–24 November
- [x] Create a source register and review access, terms, robots directives, permitted use, and personal-data exposure before automation (Phase 1.1 complete; see `docs/SOURCE_REGISTER.md`).
- [x] Test the evidence schema manually across the six agreed GTM categories (Phase 1.1 complete; see `docs/RESEARCH_DATA_DICTIONARY.md` and 6 sample profiles in `docs/SAMPLE_RESEARCH_DATASET.md`).
- [x] Define the 30-product candidate research universe across the six canonical categories (Phase 1.2.1 complete; see `docs/PHASE_1_2_PRODUCT_UNIVERSE.md`).
- [x] Conduct Batch 1 source permission assessment across 12 product, pricing, and documentation hostnames plus canonical destinations (Phase 1.2.2 complete; see `docs/PHASE_1_2_2_BATCH_1_SOURCE_ASSESSMENT.md`; 13 hostnames approved for manual research, Brevo unresolved with 2 hostnames remaining `unknown` pending terms verification).
- [ ] Build a controlled public-source dataset covering candidate products, official pricing/docs, integration evidence, and India-market attributes (Phase 1.2.3 Batch 1 completed on 13 November 2026 via PR #9, 5 products; Batch 2 completed on 14 November 2026 via PR #12, 5 products; Batch 3 completed on 15 November 2026 via PR #14, 3 products; Batch 5 completed on 17 November 2026 via PR #17, 7 products; P1 Corpus Hygiene & Provenance Sprint merged in PR #80 on 15 December 2026 [`82acc3f1f75a53adf17dfa3a902c2d618f59c8cc`, [`docs/P1_CORPUS_HYGIENE_REPORT.md`](P1_CORPUS_HYGIENE_REPORT.md)] marking `June.so` `Discontinued` / `Acquired`, rebuilding `Clay` dual-meter pricing, and backfilling 100% Batch 1–5 provenance; P2 Remaining Product Data Refresh merged in PR #81 on 16 December 2026 [`73a28deef6dac51a1a762c6e559189a4f577cd7e`, [`docs/P2_REMAINING_PRODUCT_DATA_REFRESH.md`](P2_REMAINING_PRODUCT_DATA_REFRESH.md)] with follow-up P2 Research Hygiene Remediation in PR #82 [`chore/p2-research-hygiene-remediation`, rebased onto `c01ff1c`, open for review] refreshing `ZoomInfo`, `Apollo.io`, `Amplitude`, `Instantly`, and `Make` to `2026-12-15` [`100/150` fresh batch sources, `305/500` fresh batch claims / `538` total normalized facts] without bulk-bumping `Customer.io` [`2026-11-14`] or untouched November claims, documenting Make WAF/`404`/`301` findings, and submitting a separate Source-Register Change Proposal; under Option B [`D-023`, 16 December 2026, merged in PR #83 `c01ff1c774e415f5f945f12df10052e3e249138e`], **Wave 1 prioritizes the first five product profiles** for independent factual publication once [`docs/INDEPENDENT_PUBLISHING_GOVERNANCE_PROPOSAL.md`](INDEPENDENT_PUBLISHING_GOVERNANCE_PROPOSAL.md) is implemented, deferring the remaining 15 profiled candidates until that initial 5-product process is validated and preserving `clearances: []` until then; 20/30 products profiled [19 Active, 1 Discontinued], 10 remaining; see `docs/PHASE_1_2_3_BATCH_1_MANUAL_PRODUCT_PROFILES.md`, `docs/PHASE_1_2_3_BATCH_2_MANUAL_PRODUCT_PROFILES.md`, `docs/PHASE_2_BATCH_3_MANUAL_PRODUCT_PROFILES.md`, `docs/PHASE_2_BATCH_5_MANUAL_PRODUCT_PROFILES.md`, `data/research/batch-1/`, `data/research/batch-2/`, `data/research/batch-3/`, and `data/research/batch-5/`).
- [x] Collect permitted public adoption signals from company-owned job pages, case studies, technical write-ups, and procurement records. Label signal types and limitations (Phase 1.3.1 Public Technology Adoption Signals Pilot completed on 14 November 2026 via PR #10 and merge commit `47d9cbb9610c28d85a54cf3d69a7bab8c527334d`, delivering 8 signals across 7 organisations and 7 sources; see `docs/PHASE_1_3_1_PUBLIC_ADOPTION_SIGNAL_PILOT.md` and `data/research/public-signals-pilot/`).
- [x] Capture recurring buyer-pain and workflow signals from permitted public sources (Phase 1.3.2 Public Buyer-Pain Signals Pilot completed on 14 November 2026 via PR #11 and merge commit `cbbf05c268b09848df4a76588b316d4696816dbf`, delivering 30 verified signals across 4 approved Category C hostnames; see `docs/PHASE_1_3_2_PUBLIC_BUYER_PAIN_PILOT.md` and `data/research/buyer-pain-pilot/`).
- [ ] Produce an India B2B SaaS GTM Stack and Software Evidence Map with methodology and confidence labels.
- [ ] Obtain focused feedback and factual corrections from relevant practitioners using the research artifact.
- [ ] Offer a small number of concierge stack assessments to qualified people with an active decision need.
- [ ] Record evidence gaps, counterexamples, data-maintenance cost, and the proceed/narrow/pause decision.

**Exit:** A useful, source-backed research artifact; a tested evidence model; permitted sources that can be maintained; and enough market evidence to define or narrow the first buyer problem. Interviews and private company-stack disclosure are not prerequisites for beginning this phase.

## Phase 2: Data foundation
**Target:** 25 November–8 December
- [x] Reconcile 30-product candidate universe, assess source permissions across candidate product/pricing/docs hostnames, and establish phased batch plan (Phase 2.0.1 complete via PR #13, merge commit `d8bec59`; 78 hostnames registered, 10 profiles complete, 19 eligible across Batches 3–5, Brevo gated; see `docs/PHASE_2_SOURCE_ASSESSMENT.md`, `docs/PHASE_2_COHORT_STATUS_AND_BATCH_PLAN.md`, and `docs/SOURCE_REGISTER.md` v1.4.1).
- [x] Execute Batch 3: CRM & Prospecting Manual Product Profiles (Phase 2 Batch 3 completed and merged into `main` on 15 November 2026 via PR #14 and merge commit `e6bf5a69cf7fb4811f631d8394535587c1ddef5e`; 3 products profiled: HubSpot CRM, Pipedrive, ZoomInfo; 3 administrative holds enforced: LeadSquared, Lusha, Hunter.io; 13/30 total profiles completed [43.3%]; see `docs/PHASE_2_BATCH_3_MANUAL_PRODUCT_PROFILES.md` and `data/research/batch-3/`).
- [x] Execute Batch 4: Outbound Sales & Marketing Automation Source Eligibility & Manual Profiles (Source eligibility review completed and merged into `main` via PR #16, commit `88136628d1f1920315d2f8c305350528203966ec`; Lemlist and ActiveCampaign conditionally approved strictly for private internal research under explicit steering committee approval prerequisite; Saleshandy, Outreach, WebEngage, Factors.ai placed on administrative factual-storage hold; Brevo remains gated; see `docs/PHASE_2_BATCH_4_SOURCE_ELIGIBILITY_REVIEW.md`).
- [x] Execute Batch 5: Workflow Automation & Analytics Manual Product Profiles (Phase 2 Batch 5 completed and merged into `main` on 17 November 2026 via PR #17, merge commit `cfbb2632fd19a358aede7b359d531fe0cc98c6d9`; 7 products profiled: Zapier, n8n, Workato, PostHog, Amplitude, Plausible Analytics, June.so; delivered 27 pricing plans, 21 integrations, 7 India suitability records, 51 sources across 13 hostnames, 139 fact claims; 20/30 total profiles completed [66.7%]; see `docs/PHASE_2_BATCH_5_MANUAL_PRODUCT_PROFILES.md` and `data/research/batch-5/`).
- [ ] Define categories and taxonomy.
- [ ] Define vendor, product, plan, integration, and evidence schema.
- [ ] Curate 30 products.
- [ ] Capture official sources and pricing dates.
- [ ] Create initial import and validation process.
- [ ] Agree data review and publication standards.

**Exit:** 30 usable product records with source and verification metadata.

## Phase 3: Catalogue and comparison MVP
**Target:** 9–22 December
- [x] Phase 3A: Data Architecture Audit and Software Catalogue Technical Discovery (Completed via PR #19, merge commit `709ff09bc76c32c8db5d0ce548804e8df31b2ab7`; deliverable `docs/DATA_ARCHITECTURE_AUDIT.md`; evaluated 4 architecture options, selected Option 1 build-time static JSON modules, codified canonical 5-state publication taxonomy, decoupled verification from publication clearance, and defined 7 mandatory Phase 3B security test gates).
- [x] Phase 3B Preflight: Field-Level Publication Eligibility and Data Readiness Audit (Completed via PR #21, merge commit `3966c4b`; deliverable `docs/PHASE_3B_PUBLICATION_ELIGIBILITY_PREFLIGHT.md`; conducted exhaustive field-level publication readiness audit across all 992 primary research records, mapped 78 Source Register hostnames, and established zero published records initial baseline).
- [x] Phase 3B: Data Sanitization, Normalization, Security Gates and Domain Typing (Completed via PR #22, merge commit `0d235b86cd7bb68fca228baf1c5087ad82100623`):
  - [x] Canonical TypeScript domain interfaces in `src/types/catalogue.ts`.
  - [x] Build-time sanitization pipeline at `scripts/build_catalogue_dataset.mjs` and `src/lib/sanitizer/build_catalogue.mjs`.
  - [x] Schema normalization across historical research batches (Batches 1, 2, 3, and 5) into clean static JSON in `src/data/catalogue/`.
  - [x] Explicit field-level publication allowlists with default-deny behavior and governance manifest in `src/config/catalogue_governance.json`.
  - [x] Seven mandatory security acceptance gates (all implemented and passing in `src/lib/__tests__/gate*.test.ts`):
    1. Sanitizer allowlist tests (unit tests verifying only allowlisted fields enter public datasets).
    2. Rejection tests for non-approved states (`internal_only`, `restricted`, `permission_required`, `unknown`, `conditional`).
    3. Missing source reference rejection tests.
    4. Missing republication permission / restricted-asset rejection tests.
    5. Leakage prevention tests asserting absence of `evidence_excerpt`, `notes`, researcher annotations, and `candidate_id` across public JSON, static HTML, RSC payloads, and client JS chunks.
    6. Production artifact scans across `.next/` build outputs (`scripts/scan_production_artifacts.mjs`).
    7. Sentinel string tests proving internal fixture tokens do not appear in build artifacts.
  - [x] Typed data access functions in `src/lib/data/catalogue.ts`.
  - [x] Root `src/app/error.tsx` and `src/app/loading.tsx`.
  - [x] Zero published products initial release baseline (initial manifest has zero clearances; public collections are valid and empty).
  - *Adopted Publication Policy (`D-023`, 16 December 2026 — Option B):* Independent factual summaries, original editorial descriptions, factual comparisons, source attribution, and public source links do **not** require blanket vendor republication consent, provided claims follow field-level evidence, verification-date, and uncertainty-labeling rules (`Vendor-claimed`/`Unknown`) and never copy vendor marketing text, logos, screenshots, or restricted assets (which continue to require specific permission). `src/config/catalogue_governance.json` (`clearances: []`) and `src/data/catalogue/*.json` (`[]`) remain empty until [`docs/INDEPENDENT_PUBLISHING_GOVERNANCE_PROPOSAL.md`](INDEPENDENT_PUBLISHING_GOVERNANCE_PROPOSAL.md) is implemented via code PR and explicit field-level approvals are granted.

  > **Clarification (D-024, 21 Dec 2026):** The preceding D-023 "datasets remain empty" follow-up is superseded. D-024 published 19/20 Active products (`src/data/catalogue/*.json` populated; `product_publications` in `src/config/catalogue_governance.json`). Retained for historical context only.
- [x] Phase 3B / Lean 20-Product Publication Rollout (`D-024`, 21 December 2026 — merged in PR #84 `f23940b`): Decoupled `independent_factual_reporting` (`Manual Research: Allowed` + `Factual Storage: Allowed`, `53/78` hostnames) from Dimension 6 Commercial Republication (`affirmative_republication_consent`). Reused existing Batch 1, 2, 3, and 5 research via `product_publications` in `src/config/catalogue_governance.json` (`clearances: []` kept empty for legacy consent overrides). **19/20 `Active` products published** (`19` vendors, `131` initial pricing plans, updated to `133` in PR #109, `76` integrations, `19` India suitability records) with non-blocking optional fields, traceable `source_urls`, and true `last_verified_date` values. Remaining genuine blocker: **`June.so` (`Discontinued` / `Acquired`, Aug 2025)** remains excluded from the active catalogue.
- [x] Zapier Pricing Split & Production Verification (PR #109, merge commit `4b40da856e2e5064d7ec84e25d466ab674ce3d84`, merged 2 January 2027, post-merge CI run `53262599854` `success`, Vercel production deployment `success`): Split Zapier Professional/Team into four separate annual/monthly records (`Professional (Annual)` `$19.99` / `Annual` / `annual_commitment: true`, `Professional (Monthly)` `$29.99` / `Monthly` / `false`, `Team (Annual)` `$69` / `Annual` / `true`, `Team (Monthly)` `$103.50` / `Monthly` / `false`), regenerated Batch 5 research & audit manifest deterministically (`145` claims), and verified live `/software/zapier`. Make pricing remains unchanged (`D-025`); literal `750`/`2,000` task volumes and `25`-user limit remain research-only under the current public simplification (`D-026`).
- [x] Phase 3C: Software Catalogue Index (`/software` search, category filter tabs, starting price indicators, India suitability badges).
- [x] Phase 3D: Product Profile Detail Page (`/software/[slug]` route guarding, hero overview, structured pricing matrix, verified integrations, India-market operational evaluation card; PR #25–#28).
- [x] Phase 3E: Product Comparison Engine (`/compare` side-by-side product selector, normalized evaluation matrix, listed-currency pricing comparison, integration overlap, India suitability comparison; prototype UI shipped via PR #64 `13c18a3` & PR #66 `172c4d0` using separated synthetic `demo-*` fixtures while real clearances remain `0`).
- [ ] Phase 3F: Verification, Accessibility and CI Sign-Off (WCAG AA accessibility audit, responsive QA, production artifact scans, end-to-end regression validation — *PR #65/`#66` remediated initial prototype QA findings; PR #70 resolved `OBS-001`; PR #71 merged automated responsive/`@axe-core/playwright`/keyboard checks [`0` violations, `0` `incomplete`] and `DEF-QA-001`/Finding A/Finding B fixes; manual Windows Narrator + Chrome acceptance recorded in [`docs/SCREEN_READER_ACCEPTANCE.md`](SCREEN_READER_ACCEPTANCE.md) merged in PR #72; `WP-C3` public contact email `logicalnerds@aol.com` configured and merged in PR #73; Beta RC scope freeze [`D-021`, `docs/BETA_RC_SCOPE.md`] and rollback runbook [`docs/PRODUCTION_ROLLBACK_RUNBOOK.md`] merged in PR #74 [`8d9f8c1` / `dpl_PL6ffYbx3ShcUNj5rRvYW5BG6stR`]; formal restricted Beta RC release approval [`D-022`] granted 13 December 2026 for the existing Vercel-hosted production URL only; live cleared-catalogue paths remain unvalidated while `clearances: []`, and `noindex, nofollow` / `geekygadgets.in` deferral remain in force through the 28 December 2026 target*).
  - [x] Beta Accessibility Sign-Off (Tested Prototype Scope): PR #71 automated `@axe-core/playwright`/contrast/keyboard checks (`4beceec`) and 12 December 2026 manual Windows Narrator + Google Chrome Product Owner confirmation (`docs/SCREEN_READER_ACCEPTANCE.md`) recorded as distinct evidence categories.

**Exit:** A user can discover, inspect, and compare the initial products without leaking internal research evidence or unverified attributes.

## Phase 4: Stack Builder
**Target:** 23 December–5 January
- [x] Phase 4.1: Domain contracts, Zod schemas, and technical discovery (PR #29, merge commit `429a2c3`).
- [x] Phase 4.2: Deterministic Stack Builder audit engine, hard constraints, capability mapping, functional overlap, inventory normalization, and weighted suitability scoring (PR #30 `df6a7a0`, PR #32 `c296114`).
- [x] Phase 4.3: Multi-currency/FX pricing engine, integration compatibility evaluator, and action resolution engine (PR #30 `df6a7a0`, PR #33 `cb3dab5`, PR #32 `c296114`).
- [x] Phase 4.4: Dependency-aware optimization roadmap generator and deterministic explanation generator (PR #31 `1a5c7e1`, PR #32 `c296114`).
- [x] Phase 4.5 WP1: Production artifact scanner & import-boundary hardening, stateless server orchestration (`orchestrator.ts`), and editable context-derived requirement presets (`requirement-presets.ts`) (PR #34, merge commit `84ba4cf5c796219bf6bae2744fb44d1587486439`).
- [x] Phase 4.5 WP2A: Server-side API Route Integration (`POST /api/stack-builder/audit`, client-safe DTO projection, route tests, Turbopack `.map` `sourcesContent` validation) (PR #35, merge commit `843ab63a03c68e0279efc7a822cb9d4e2e987c29`).
- [x] Phase 4.5 WP2B: Context input & requirement preset UI (`/stack-builder`), client/server integration, recommendations/roadmap presentation, responsive/WCAG AA accessibility & RSC/bundle leakage verification (`Completed and merged` via PR #36 `f88b0d9`, integrated live Chromium acceptance in PR #38 `14c0856`, and prototype demo/formatting updates in PR #64 `13c18a3` & PR #66 `172c4d0`).
- [x] Phase 4.6: Published-Catalogue Stack Builder Hardening & Decision Brief (`Completed and merged`, 26 December 2026 – 1 January 2027):
  - Canonical capability taxonomy & contracts (PR #95 `0e9519f`, PR #96 `663d207`).
  - Source-backed capability evidence model & population (PR #97 `21d82e5`, PR #98 `59eb193`, PR #99 `1c4a884`).
  - Canonical capability matching & CRM claim evidence-sufficiency separation (PR #100 `33e1991`, PR #105 `56b71ca`).
  - Seat-aware pricing with `max_users` hard constraint (PR #101 `8bf0e1d`).
  - Evidence coverage transparency in suitability scoring & rule-derived action rationales (PR #102 `b3cffe6`, PR #103 `ae22445`).
  - All-presets regression suite against the published catalogue (PR #104 `1c21b6f`).
  - Unknown coverage counts, add-rationale wording, and custom `capability_id` selection fixes (PR #106 `85d6b66`).
  - Live acceptance accessibility fixes — heading-order and scrollable-region-focusable (PR #107 `f250da2`).
  - Shareable print-ready Decision Brief export with requirements/candidate summaries and annual commitment wording (PR #108 `4a65bf2`).

**Exit:** Repeatable, explainable recommendations for initial validated use cases (achieved for MVP engine, published-catalogue integration, regression suite, and Decision Brief export).

## Next Priority: Commercial Decision Quality (Pre-Buyer Validation)
**Timing:** Active next product-development priority (no invented deadline; precedes buyer validation).
- [ ] Strengthen total cost of ownership (TCO) comparisons across candidate stacks and alternatives.
- [ ] Deepen billing-interval normalization and comparability (monthly vs. annual commitment trade-offs, avoiding incompatible interval comparisons).
- [ ] Expand seat-count, usage-tier, and budget-ceiling comparisons (including evaluating whether literal task/user caps such as Zapier's `750`/`2,000` tasks and `25`-user Team limit should move from research-only evidence under `D-026` into public `usage_limits`).
- [ ] Refine procurement-clarity disclosures for Indian buyers (keeping unverified INR/GST/support claims strictly `Unknown` until officially evidenced).

**Followed by — Buyer Validation (Scheduled After Commercial Decision Quality; Not Yet Complete):**
- [ ] Conduct structured buyer validation with qualified Indian B2B SaaS / growth-team practitioners on the improved commercial comparisons and Decision Brief.
- [ ] Record evidence gaps, pricing objections, willingness-to-pay signals, and proceed/narrow/pause decision.
- [ ] Keep domain migration (`geekygadgets.in`), search indexing (`noindex, nofollow, nocache`), WordPress retirement, and other deferred items gated by their existing approvals.

## Phase 5: Workflow intelligence
**Target:** 6–19 January
- [ ] Withhold the workflow experience pending content and implementation readiness *(withdrawn 2 Jan 2027; `/workflows` and `/workflows/[slug]` return 404, removed from navigation and sitemap/route listings; source data and research retained)*.
- [ ] Publish five tested workflow blueprints *(1 synthetic demonstration blueprint — `Lead capture to CRM to sales follow-up` — merged via PR #67 `352c790`; remaining 4 roadmap slots deferred and marked unavailable)* only after content and implementation readiness gates pass.
- [x] Add architecture diagrams *(1/5 synthetic prototype stage-flow diagram merged in PR #67; remaining 4 deferred)*.
- [x] Add implementation steps and failure modes *(1/5 synthetic prototype setup guidance, failure modes & zero-PII acceptance checks merged in PR #67; remaining 4 deferred)*.
- [x] Link workflows to product records *(1/5 synthetic prototype linked strictly to `demo-*` fixtures in PR #67; real vendor product linking awaits publication clearances)*.
- [ ] Test documentation against actual product plans *(deferred while prototype uses synthetic workflows and `clearances: []`)*.

**Exit:** Users can move from recommended stack to a credible implementation path.

## Phase 6: Distribution and commercial tests
**Target:** 20 January–8 February
- [ ] Launch newsletter.
- [ ] Publish original research or a small benchmark.
- [ ] Run targeted LinkedIn distribution.
- [ ] Contact vendors for data verification.
- [ ] Test affiliate relationships.
- [ ] Test paid stack assessment or implementation referrals.
- [ ] Review product usage and interview feedback.

**Exit:** Evidence of repeat usage, qualified demand, and initial willingness to pay.

## Phase 7: Main-domain launch and legacy retirement
**Timing:** Only after product, data, security, and commercial validation gates pass.
- [ ] Freeze launch scope and approve production release.
- [ ] Prepare legacy URL inventory and redirect map where useful.
- [ ] Archive/export old WordPress site and database if desired.
- [ ] Record existing DNS and email-related records before modification.
- [ ] Connect `geekygadgets.in` and chosen canonical host to Vercel using provider-issued records.
- [ ] Verify TLS, redirects, canonical tags, sitemap, robots, analytics, forms, and error handling.
- [ ] Monitor traffic, indexing, uptime, and logs.
- [ ] Retire WordPress hosting only after a stable cutover and agreed rollback window.

## Accelerated Public Beta Plan (supersedes the earlier phase target dates)

**Public Beta target:** 28 December 2026  
- **Planning baseline:** 29 November 2026 (reprioritized 7 December 2026 upon `WP-C1`–`WP-C5` closure; Beta RC scope freeze `D-021` and formal restricted Beta RC release approval `D-022` granted 13 December 2026 in [`docs/BETA_RC_SCOPE.md`](BETA_RC_SCOPE.md) for existing Vercel-hosted production URL only)
- **Active execution priority (reconciled 2 Jan 2027, `main` @ `4123379`):** Following completion of **`D-024`** (`19/20` Active products published, PR #84 `f23940b`), Stack Builder published-catalogue hardening & Decision Brief export (PR #95�#108), Zapier pricing split & status reconciliation (PR #109�#110), and **Commercial Decision Quality** (`D-027`, PR #111 `4123379`), pre-launch hygiene remediation (`fix/pre-launch-hygiene` removing 5 dead `/software/demo-*` workflow links and fixing `heading-order` on `/`, `/software`, `/compare`, `/research`, `/corrections`) is implemented and awaiting review ahead of **Buyer Validation** (not yet started/complete). Custom-domain migration (`geekygadgets.in`), indexing removal (`noindex, nofollow, nocache`), DNS changes, and WordPress retirement remain strictly gated by existing approvals. The workflow experience is temporarily withheld pending content and implementation readiness, with `/workflows` and `/workflows/[slug]` returning 404 and excluded from public navigation and route listings. The `/research` page was redesigned as an editorial methodology page (evidence labels, pricing/India checks, limitations, corrections, planned original research) with live catalogue counts and no invented findings; it is implemented in `feat/research-redesign` and awaits PR review.
- **Delivery window:** 29 days. This is an aggressive target, not a delivery guarantee.

This plan prioritizes an end-to-end working product prototype on the existing Vercel preview/development flow while preserving non-negotiable evidence, publication-rights, privacy, security, accessibility, and release-approval requirements. Public catalogue datasets (`src/data/catalogue/*.json`) remain separated from restricted internal research records (`clearances: []`), using clearly labelled synthetic demonstration data for the prototype interface where cleared public records are absent. The original phase targets above remain as historical planning context; the sequence below is the active schedule.

| Window | Priority | Required outcome |
|---|---|---|
| 29 Nov–2 Dec | Stack Builder acceptance | Validate merged WP2B in the integrated application; complete end-to-end acceptance of context input, audit API, recommendations, and roadmap output; resolve launch-blocking defects. |
| 3–8 Dec | Data and publication readiness | Reconcile the product universe and source evidence; approve only records/fields that pass explicit publication governance; verify pricing dates and source references. Empty catalogue remains acceptable until records qualify. |
| 9–14 Dec | Core beta journeys | Complete the minimum viable discovery and product-evaluation journeys. Reassess Phase 3E comparison scope against time; defer it if it risks core journey quality. |
| 15–19 Dec | Workflow proof | Deliver 1–2 evidence-backed, tested workflow blueprints if product-plan verification supports them. Defer the remaining blueprints. |
| 20–23 Dec | Release validation | Complete responsive and accessibility QA, security/artifact scans, regression tests, performance checks, and a small controlled user-acceptance round. |
| 24–27 Dec | Release candidate | Scope frozen (`D-021`, [`docs/BETA_RC_SCOPE.md`](BETA_RC_SCOPE.md)), rollback runbook documented (`docs/PRODUCTION_ROLLBACK_RUNBOOK.md`, PR #74 `8d9f8c1`), and **formal restricted Beta RC release approval granted (`D-022`, 13 Dec 2026)** for the existing Vercel-hosted production URL only (`dpl_PL6ffYbx3ShcUNj5rRvYW5BG6stR`); `noindex, nofollow`, `clearances: []`, and `geekygadgets.in`/WordPress deferral remain strictly enforced. |
| **28 Dec** | **Public Beta** | **Make the approved beta available on the existing Vercel-hosted URL.** |

### Public Beta acceptance criteria

- A visitor can navigate the product and understand its purpose and limitations.
- Users can complete the Stack Builder journey end to end and receive deterministic, explainable results.
- Software discovery and product detail pages expose only explicitly approved public records and fields. Zero published products is not a reason to weaken governance.
- At least one workflow blueprint is published only if its steps, dependencies, product-plan assumptions, and failure modes have been verified. Otherwise the workflow section remains clearly marked as not yet available.
- Core journeys pass mobile/responsive, keyboard, accessibility, security, and production artifact checks.
- Privacy remains zero-PII; no unsupported vendor claims, fabricated pricing, or unapproved research evidence is exposed.
- A production release candidate is reviewed and explicitly approved before release.

### Scope decisions for the accelerated beta

- **Must ship:** stable application shell, Stack Builder, approved software discovery/detail experience, clear empty/limited-data states, essential legal/privacy disclosures, monitoring and rollback readiness.
- **Conditional:** comparison engine and workflow blueprints. Ship only if their evidence and QA gates pass without threatening the beta date.
- **Defer:** remaining workflow blueprints, newsletter and broad distribution, affiliate/paid experiments, non-essential research expansion, and other deferred roadmap capabilities.
- **Domain boundary:** use the existing Vercel-hosted URL for the beta. Connecting `geekygadgets.in`, changing DNS, or retiring WordPress is explicitly out of scope and requires separate approval.

### Operating rule

The date is fixed as the planning target; scope is adjustable. Evidence integrity, publication permissions, privacy, security, and release approval are non-negotiable. If a launch gate fails, narrow the beta or delay release rather than bypass the gate.

## Deferred

Do not build before validation: vendor self-service dashboard, subscriptions, public user reviews, startup revenue registry, acquisition marketplace, large-scale scraping, autonomous research agents, user accounts/saved stacks, public API/MCP, enterprise procurement workflows.
