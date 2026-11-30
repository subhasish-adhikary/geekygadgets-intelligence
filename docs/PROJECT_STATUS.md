# Canonical Project Status & Handover Document

> **CANONICAL HANDOVER & SOURCE-OF-TRUTH INSTRUCTION:**  
> This is the canonical project handover and source-of-truth document for GeekyGadgets Intelligence. Any new AI assistant or coding agent must read this document, verify the current `main` branch state, and continue from the documented next action. Do not rely solely on previous chat history or stale README summaries.

### Checklist for a New Conversation / Agent Session:
1. **Read `docs/PROJECT_STATUS.md` from `main`** to establish full context on completed, active, and pending work.
2. **Read `docs/ROADMAP.md`** to verify milestone sequencing and phase exit criteria.
3. **Verify `main` HEAD SHA and open PRs** using `git log -n 5 main` and `gh pr list --state all`.
4. **Inspect the active task and its dedicated branch/worktree** (never execute in the root workspace if uncommitted changes exist).
5. **Continue from the documented next action** in Section B and Section F.
6. **Update this document after every verified milestone** in accordance with the Mandatory Update Protocol (Section 5).

---

## A. Project Identity & Objective

- **Project Name:** GeekyGadgets Intelligence
- **Repository URL:** `https://github.com/subhasish-adhikary/geekygadgets-intelligence`
- **Product Positioning:** India-first B2B GTM technology intelligence for software evaluation, stack building, and connected workflow implementation.
- **Product Promise:** **Discover. Evaluate. Build. Implement.**
- **Target Audiences:**
  1. *Primary:* India-based B2B SaaS companies (typically 10–200 employees) selling domestically and/or internationally (US, EMEA, APAC).
  2. *Secondary:* Growth, outbound, and RevOps agencies that standardize technology infrastructure across multiple client accounts.
  3. *Tertiary / Later:* Seed-stage startups establishing their first repeatable sales, outbound, and analytics stacks.
- **Six Canonical GTM Categories:**
  1. `CRM and Revenue Operations` (Lead/deal management, pipeline governance, omnichannel interaction recording)
  2. `Prospecting and Enrichment` (B2B contact databases, waterfall enrichment, domain verification)
  3. `Sales Engagement and Outbound` (Cold outbound sequencing, multi-inbox rotation, deliverability warmup)
  4. `Marketing Automation and ABM` (Lifecycle messaging, event journeys, WhatsApp/SMS/Email, visitor attribution)
  5. `Workflow Automation` (Visual iPaaS, webhook routing, data transformation, scenario execution)
  6. `Analytics and Attribution` (Product behavioral analytics, funnels, retention cohorts, web analytics)
- **Main Product Pillars:**
  - *Software Intelligence:* Structured, evidence-backed product profiles with granular pricing models and technical integrations.
  - *GTM Stack Builder:* Deterministic, rules-based stack recommendations respecting hard constraints and operational realities.
  - *Comparisons:* Side-by-side comparative matrices with transparent pricing assumptions and documented trade-offs.
  - *Workflow Intelligence:* Production-ready implementation blueprints detailing data flows, step-by-step setup, and failure modes.
  - *Research:* Original empirical research, pricing benchmarks, and practitioner-validated adoption maps.
- **Core Architectural & Research Principles:**
  - *Evidence before claims:* Store sources, verification dates, verbatim excerpts, and confidence tiers for material claims.
  - *Explain recommendations:* Every stack recommendation must articulate fit rationale and trade-offs.
  - *Respect hard constraints:* Budget ceilings, domestic billing requirements, and compliance mandates cannot be overridden by weighted scores.
  - *Separate editorial from commercial:* Sponsored placements must never alter independent evaluations.
  - *Zero pricing fabrication:* Distinguish vendor-listed self-serve pricing, quotes, estimates, and unknown values.
  - *India-aware, not India-only:* Benchmark prominent global tools alongside Indian platforms; evaluate domestic entity, INR billing, GSTIN tax invoices, and local support.
  - *Privacy by default (Zero-PII):* Strictly no collection of personal names, emails, phone numbers, or employee resumes.
  - *Validate before scaling:* Verify repeated market value and schema integrity before scaling repository size.
  - *Greenfield independent of WordPress:* Built from scratch on Next.js 16; legacy WordPress site will be retired at cutover.
  - *Main branch must remain deployable:* All feature work occurs in isolated worktrees on short-lived branches.

---

## B. Current Project Snapshot

- **Current `main` Branch SHA:** `9c560ac995b30b3bae69495ca60a8311f6e95555` (Merge PR #44: Post-PR #43 Status Reconciliation)
- **Last Verified Update:** 30 November 2026 (Verified against GitHub: **PR #44 is merged** into `main` at `9c560ac995b30b3bae69495ca60a8311f6e95555` [`2026-11-30T14:36:11Z`, post-merge CI run `46440795765` `completed` / `success`]; **PR #45 is open** on `docs/phase-5b-wp2a-stage1-evidence-packet`. Stage 0 Governance Freeze verified against `9c560ac` and Repository-Based Stage 1 Evidence Packet & Completion Report assembled; **Live manual browser evidence addendum within Stage 1 is Not completed**.)
- **Current Phase & Milestone:** PR #43 (`554bfd6032cb64a953934dd927706a201f78ea74`) and PR #44 (`9c560ac995b30b3bae69495ca60a8311f6e95555`) are **`Completed and merged`**. Active Stage 1 workstream (**PR #45** on `docs/phase-5b-wp2a-stage1-evidence-packet`, `Implemented, awaiting review`): **Stage 0 freeze** (`Completed against recorded repository baseline`), **Repository-based Stage 1 evidence packet assembly** (`Completed`), **Live manual browser evidence addendum** (`Not completed`), **Stages 2–6** (`Not started / Blocked`) ([`docs/PHASE_5B_STAGE_1_EVIDENCE_PACKET.md`](PHASE_5B_STAGE_1_EVIDENCE_PACKET.md), [`docs/PHASE_5B_STAGE_1_COMPLETION_REPORT.md`](PHASE_5B_STAGE_1_COMPLETION_REPORT.md)). **Prospecting & Enrichment** remains **`KEEP UNDER CONSIDERATION`** under controlled status **`PENDING`**; **all eight individual product rights decisions remain `PENDING`** across `16` hostnames; **no external counsel or vendor outreach has been authorized**; **Stage 2 external routing requires explicit Product Owner authorization**; **Phase 5B WP2** remains **`Blocked / Gated`**; `src/config/catalogue_governance.json` holds **`clearances: []`**; and **all five public catalogue datasets remain empty** (`0` published records).
- **Status Classification Legend:**
  - `Completed and merged` — Fully implemented, peer-reviewed, CI-passed, and merged into `main`.
  - `Implemented, awaiting review` — Fully coded, tested, CI-passed, and submitted via an open Pull Request.
  - `In progress` — Actively being researched, coded, or verified on a dedicated branch/worktree.
  - `Planned` — Formally scheduled in the roadmap; work has not yet started.
  - `Blocked / Gated` — Execution halted pending resolution of external terms, legal permissions, or dependencies.
- **Milestone Progress Overview:**
  - Phase 0: Greenfield Application Foundation — `Completed and merged` (PR #1, PR #2)
  - Phase 1.1: Research Foundation & Schema — `Completed and merged` (PR #3, PR #4, PR #5)
  - Phase 1.2.1: 30-Product Candidate Universe Definition — `Completed and merged` (PR #6, PR #7)
  - Phase 1.2.2: Batch 1 Source Permission Assessment — `Completed and merged` (PR #8)
  - Phase 1.2.3 Batch 1: Manual Product Profiles (5 products) — `Completed and merged` (PR #9, commit `ac78471`)
  - Phase 1.3.1: Public Technology Adoption Signals Pilot (8 signals) — `Completed and merged` (PR #10, commit `47d9cbb`)
  - Phase 1.2.3 Batch 2: Manual Product Profiles (5 products) — `Completed and merged` (PR #12, commit `8c2bf0e`)
  - Phase 1.3.2: Public Buyer-Pain Signals Pilot (30 signals) — `Completed and merged` (PR #11, commit `cbbf05c`)
  - Phase 2.0.1: Cohort Reconciliation & Source Permission Assessment — `Completed and merged` (PR #13, commit `d8bec59`)
  - Phase 2 Batch 3: Manual Product Profiles (3 products profiled, 3 held) — `Completed and merged` (PR #14, commit `e6bf5a6`)
  - Phase 2 Post-Batch 3 Status Reconciliation — `Completed and merged` (PR #15, commit `2932ae5`)
  - Phase 2 Batch 4: Source Eligibility & Legal Scope Review — `Completed and merged` (PR #16, commit `8813662`)
  - Phase 2 Batch 5: Manual Product Profiles (7 products) — `Completed and merged` (PR #17, commit `cfbb263`)
  - Phase 2 Post-PR #17 Merge Status Reconciliation — `Completed and merged` (PR #18, commit `78d71af`)
  - Phase 3A: Data Architecture Audit & Software Catalogue Technical Discovery — `Completed and merged` (PR #19, commit `709ff09`, deliverable `docs/DATA_ARCHITECTURE_AUDIT.md`)
  - Phase 3B Preflight: Field-Level Publication Eligibility and Data Readiness Audit — `Completed and merged` (PR #21, commit `3966c4b`, deliverable `docs/PHASE_3B_PUBLICATION_ELIGIBILITY_PREFLIGHT.md`)
  - Post-PR #19 Governance Reconciliation — `Completed and merged` (PR #20, commit `2ac31ad`)
  - Phase 3B: Secure Publication Pipeline, Data Normalization, Security Gates and Domain Typing — `Completed and merged` (PR #22, commit `0d235b8`)
  - Phase 3C: Software Catalogue Index (`/software`) — `Completed and merged` (PR #23, commit `0d23841`)
  - Research Pilot: Publication Rights and Five-Product Desk Research — `Completed and merged` (PR #24, merge commit `ee78859`)
  - Phase 3D: Product Profile Detail Page (`/software/[slug]`) — `Completed and merged` (PR #25 `b06c3e6`, PR #26 `07a9a27`, PR #27 `d062ae6`, PR #28 `a589787`; note `/software/[slug]` returns 404 while zero clearances remain active)
  - Phase 4.1: Stack Builder Domain Contracts & Discovery — `Completed and merged` (PR #29, merge commit `429a2c3`)
  - Phase 4.2–4.4: Deterministic Audit, Pricing, Integration Compatibility, Action Resolution, Roadmap & Explanation Engines — `Completed and merged` (PR #30 `df6a7a0`, PR #31 `1a5c7e1`, PR #33 `cb3dab5`, PR #32 `c296114`)
  - Phase 4.5 WP1: Stack Builder Foundation (WP1A Gate 6 & Gate 8 compatibility, WP1B stateless orchestration adapter, WP1C context-derived requirement presets) — `Completed and merged` (PR #34, merge commit `84ba4cf5c796219bf6bae2744fb44d1587486439`)
  - Phase 4.5 WP2A: Stack Builder API Route Integration (`POST /api/stack-builder/audit`) — `Completed and merged` (PR #35, merge commit `843ab63a03c68e0279efc7a822cb9d4e2e987c29`, CI run `46043537470` passed)
  - Phase 4.5 WP2B: Stack Builder Client UI, Preset Integration, Accessibility & Bundle/RSC Verification — `Completed and merged` (PR #36, merge commit `f88b0d9800a4820c29007c0fda0d807df74c65b1`, Vercel `Dte2YNSgJXSLExmiRE9jjfcUn1my`)
  - Accelerated 28 December Public Beta Plan & Roadmap Alignment — `Completed and merged` (PR #37, merge commit `475ddd94222a53b5ee90a73e4a81f5ccc3ffdf1b`, CI run `46181417799`, Vercel `BTBBuxy97C6j1McLfA1zwHdVULpy`)
  - Phase 4.5.1: Integrated Stack Builder & Live Chromium Acceptance (`1280x800` & `375x812`) + Accessibility & Mobile Toggle Wrapping Fixes — `Completed and merged` (PR #38, head `4515773b04e62437db2903ca0c7894ce9b5a1bd7`, merge commit `14c0856baf0bf2c2f5674f82869498075bbdb659`, CI run `46265143227`, Vercel `5JHZYCyf2gwnC5FFobGPa9Jsoiac`)
  - Phase 5A: Data and Publication Readiness Audit (`docs/PHASE_5A_DATA_PUBLICATION_READINESS_AUDIT.md`) — `Completed and merged` (PR #39, `c17a17523c7b33e662a3399959088c3949464212`)
  - Phase 5B WP1: Public Beta Product Shortlist and Verification Feasibility (`docs/PHASE_5B_BETA_PRODUCT_SHORTLIST.md`) — `Completed and merged` (PR #40, merge commit `196a4c489bc2b79cdd6dc62c392870fa7a68f58c`)
  - Phase 5B WP2A: Human/Legal Rights Decision Packet (`docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md`) — `Completed and merged` (PR #41, merge commit `2367fb38709dbc0c9dc9ef1753ad6a47a503c393`)
  - Phase 5B WP2A (Prospecting & Enrichment Decision Record): Product Owner Scope Framing (`docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md` §3) — `Completed and merged` (PR #42, merge commit `42fa6bce546a3789ad64a707f43004b111696ade`)
  - Phase 5B WP2A Follow-up (Prospecting `KEEP UNDER CONSIDERATION` & Individual Rights-Decision Workstream): Documentation & Stage 0–6 execution plan with Stage 1 factual capture / Stage 2 PO-authorization boundaries (`docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md` §3.2, `docs/PHASE_5B_INDIVIDUAL_RIGHTS_DECISION_WORKSTREAM.md`) — `Completed and merged` (PR #43, merge commit `554bfd6032cb64a953934dd927706a201f78ea74`; Prospecting & Enrichment remains `KEEP UNDER CONSIDERATION` / `PENDING` and all 8 individual product rights decisions remain `PENDING`)
  - Post-PR #43 Status Reconciliation (`docs/PROJECT_STATUS.md`) — `Completed and merged` (PR #44, merge commit `9c560ac995b30b3bae69495ca60a8311f6e95555`, CI run `46440795765` `success`)
  - Phase 5B WP2A Stage 0 Governance Freeze & Repository-Based Stage 1 Evidence Packet Assembly (`docs/PHASE_5B_STAGE_1_EVIDENCE_PACKET.md`, `docs/PHASE_5B_STAGE_1_COMPLETION_REPORT.md`) — `Implemented, awaiting review` (PR #45 on `docs/phase-5b-wp2a-stage1-evidence-packet`; Stage 0 freeze completed against recorded `9c560ac` baseline, repository-based Stage 1 evidence packet assembly completed across all 8 products / 16 hostnames, **live manual browser evidence addendum Not completed**, and Stages 2–6 not started / blocked; documents unavailable live fields `MEA-01`–`MEA-07`, `AMB-01`–`AMB-07`, provenance record, technical `FIELD_MAPPING` schema allowlist scope, and neutral `ULQ-01`–`ULQ-11` without legal interpretation or external outreach; all 9 `PENDING` decisions unchanged)
  - Phase 5B WP2: Focused Shortlist Verification, Provenance Backfill & Schema Alignment — `Blocked / Gated` (blocked pending Human/Legal Rights Decision Gate decisions and Product Owner resolution of open scope items)
  - Phase 1 Exit Activities (Evidence Map, Practitioner Feedback, Concierge Validation) — `Planned`
  - Phase 2 Batch 4 Manual Profiles (2 conditional candidates: Lemlist, ActiveCampaign) — `Planned` (Pending Steering Committee Approval)
- **Active Branch & Worktree:** `docs/phase-5b-wp2a-stage1-evidence-packet` in dedicated worktree `C:\Users\subh9\Downloads\geekygadgets\geekygadgets-intelligence-phase-5b-stage1` (branched from `origin/main` `9c560ac995b30b3bae69495ca60a8311f6e95555`).
- **Latest Verified Baseline Validation Status (`main` @ `9c560ac995b30b3bae69495ca60a8311f6e95555`):**
  - Production `main` baseline (`9c560ac995b30b3bae69495ca60a8311f6e95555`, PR #44 merged `2026-11-30T14:36:11Z`): GitHub Actions `CI` Run `46440795765` (`completed` / `success`).
  - Phase 5B WP2A Stage 0/Stage 1 worktree (`docs/phase-5b-wp2a-stage1-evidence-packet`): documentation-only scope (`docs/PHASE_5B_STAGE_1_EVIDENCE_PACKET.md`, `docs/PHASE_5B_STAGE_1_COMPLETION_REPORT.md`, and `docs/PROJECT_STATUS.md` only); `docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md`, `docs/PHASE_5B_INDIVIDUAL_RIGHTS_DECISION_WORKSTREAM.md`, `docs/SOURCE_REGISTER.md`, `docs/ROADMAP.md`, `docs/PHASE_5B_BETA_PRODUCT_SHORTLIST.md`, `data/research/`, `src/`, and `scripts/` remain unchanged.
  - Production governance manifest (`src/config/catalogue_governance.json`) remains empty (`"clearances": []`); generated catalogue files in `src/data/catalogue/` remain empty (`[]` / `0` published records).
  - Phase 5A programmatic corpus audit (`29 Nov 2026`): reconciled `992` primary records across `34` array files (`35` JSON files total under `data/research/`), `0/78` Dimension 6 `Allowed` (`49/49` cited hostnames `Restricted`), `0/20` products technically clearable under strict `validateGovernanceManifest` rules without mandatory identity claims (`name`, `category`, `product_url`), structured claim-value alignment, and missing Batch 1–2 `reviewer_status` JSON backfill, plus identified `0` structured `INR` pricing plans in `pricing_plans.json` (`108 USD, 5 EUR, 10 null`) despite earlier `DATA_ARCHITECTURE_AUDIT.md` summary (`106 USD, 15 INR, 2 EUR`).
- **Current Product Profile Coverage:** **20 / 30 products (66.7%)**
  - Profiled: **20 products** (`Freshsales` [`cand_crm_003`], `Clay` [`cand_pro_002`], `Instantly` [`cand_out_002`], `Pabbly Connect` [`cand_wrk_004`], `Mixpanel` [`cand_ana_002`], `Zoho CRM` [`cand_crm_001`], `Apollo.io` [`cand_pro_001`], `Smartlead.ai` [`cand_out_001`], `Customer.io` [`cand_mkt_001`], `Make` [`cand_wrk_001`], `HubSpot CRM` [`cand_crm_002`], `Pipedrive` [`cand_crm_005`], `ZoomInfo` [`cand_pro_005`], `Zapier` [`cand_wrk_002`], `n8n` [`cand_wrk_003`], `Workato` [`cand_wrk_005`], `PostHog` [`cand_ana_001`], `Amplitude` [`cand_ana_003`], `Plausible Analytics` [`cand_ana_004`], `June.so` [`cand_ana_005`])
  - Batch 4 Conditionally Cleared for Internal Research: **2 products** (`Lemlist` [`cand_out_003`], `ActiveCampaign` [`cand_mkt_002`])
  - Administrative Factual-Storage Holds: **7 products** (`LeadSquared` [`cand_crm_004`], `Lusha` [`cand_pro_003`], `Hunter.io` [`cand_pro_004`], `Saleshandy` [`cand_out_004`], `Outreach` [`cand_out_005`], `WebEngage` [`cand_mkt_004`], `Factors.ai` [`cand_mkt_005`]) pending written permission or documented terms/legal review
  - Legally Gated Candidates: **1 product** (`Brevo` [`cand_mkt_003`] — Terms of Use Section 5.4/8.2 restrictions)
  - Total Universe: 20 + 2 + 7 + 1 = 30 products (100.0%)
  - *Note on Research Pilot:* Mautic, Activepieces, EspoCRM, and Umami are evaluated strictly under a publication-rights pilot; PostHog is an existing member of the 30-product universe. The remaining 4 are not added to the 30-product candidate universe.
- **Immediate Next Action:**
  1. Review **PR #45** (`docs/phase-5b-wp2a-stage1-evidence-packet`; [`docs/PHASE_5B_STAGE_1_EVIDENCE_PACKET.md`](PHASE_5B_STAGE_1_EVIDENCE_PACKET.md), [`docs/PHASE_5B_STAGE_1_COMPLETION_REPORT.md`](PHASE_5B_STAGE_1_COMPLETION_REPORT.md)), noting that repository-based Stage 1 evidence packet assembly is **Completed**, while the **Live manual browser evidence addendum** (`MEA-01`–`MEA-06`) is **Not completed** (Chrome DevTools connection failure `ENOENT` and `Dim 3/4` automated fetch bars) and ambiguities (`AMB-01`–`AMB-07`) remain preserved neutrally across the **8 shortlisted products / 16 hostnames**.
  2. Determine whether to execute the outstanding Stage 1 human standard-browser addendum for the unavailable live effective dates, verbatim Terms clauses, and `4` missing companion legal URLs (`MEA-01`–`MEA-06`), **or** proceed to explicit **Stage 2 Product Owner external-routing authorization** naming intended recipient, purpose, product/hostname scope, and permitted questions (`ULQ-01`–`ULQ-11`) before any Qualified Legal Counsel (`Category 1`) or vendor (`Category 2`, e.g. `Customer.io`) contact occurs. **Zero counsel or vendor outreach has been authorized.**
  3. Preserve all `8` individual product rights decisions and `Prospecting & Enrichment` (`KEEP UNDER CONSIDERATION`) as **`PENDING`**, keep `src/config/catalogue_governance.json` (`clearances: []`), keep **all five public catalogue datasets empty** (`src/data/catalogue/*.json`, `0` records), keep `docs/SOURCE_REGISTER.md` unchanged, and keep **`Phase 5B WP2` (`Blocked / Gated`)** halted until formal Section 4 + Section 5 closure.
  4. Only upon formal closure should `Phase 5B WP2` execute engine hardening, approved Batch-2 JSON backfill, `Zoho CRM` INR reconciliation, December freshness re-verification, and evidence-backed Section 6 register updates, followed by `Phase 5C` controlled manifest clearances, core Beta journeys (`/software`, `/software/[slug]`, conditional `/compare` and `1–2` workflow proofs), 23 December pre-launch checks, 24 December RC freeze, and explicit approval before 28 December production release.
  5. Maintain all publication boundaries: no outreach to vendors/lawyers/third parties without explicit Product Owner authorization, no edits to `ROADMAP.md`/`SOURCE_REGISTER.md`/corpus/UI without gate sign-off, and never infer publication eligibility from product existence, source access, factual storage permission, `robots.txt`, OSS licences, or claim verification.

---

## C. Complete Project History

### Phase 0: Greenfield Application Foundation
- **Dates:** 10 November 2026 – 11 November 2026
- **Deliverables:**
  - Initialized Next.js 16 application with App Router, Turbopack, React 19, TypeScript strict mode (`noUncheckedIndexedAccess`), Tailwind CSS 4, shadcn/ui primitives, Zod 4, and Vitest 5.
  - Constructed responsive application shell: `SiteHeader`, `PrimaryNavigation`, `MobileNavigation`, `SiteFooter`, `PageContainer`, `SkipLink`, and `ModulePlaceholder`.
  - Configured public routes: `/`, `/software`, `/software/[slug]`, `/compare`, `/stack-builder`, `/workflows`, `/workflows/[slug]`, `/research`, and `not-found.tsx`.
  - Connected repository to Vercel with preview deployments and search engine index blocking (`noindex, nofollow`).
- **PRs & Merges:**
  - PR #1: `feat: scaffold Next.js application and CI baseline` (Merged 10 Nov 2026)
  - PR #2: `feat: implement responsive public application shell and design system (Task 2)` (Merged 10 Nov 2026)

### Phase 1.1: Research Foundation & Initial Governance
- **Dates:** 11 November 2026 – 12 November 2026
- **Deliverables:**
  - Formulated public-source-first research methodology; established 6 GTM categories.
  - Authored [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) evaluating 20 baseline hostnames + 2 approved subdomain mappings across 6 operational dimensions.
  - Authored [`docs/RESEARCH_DATA_DICTIONARY.md`](./RESEARCH_DATA_DICTIONARY.md) defining entities: Vendor, Product, Pricing Plan, Integration, India Suitability, Evidence Source, Fact Evidence.
  - Authored [`docs/SAMPLE_RESEARCH_DATASET.md`](./SAMPLE_RESEARCH_DATASET.md) with 6 seed profiles (`Zoho CRM`, `Apollo.io`, `Smartlead.ai`, `Customer.io`, `Make`, `PostHog`).
- **PRs & Merges:**
  - PR #3: `Phase 1.1: Source Register, Data Dictionary and Sample Research Dataset` (Merged 10 Nov 2026)
  - PR #4: `fix(research): remediate source register, product profiles, and evidence` (Merged 11 Nov 2026)
  - PR #5: `fix(research): Phase 1.1 Final Remediation: Evidence Integrity and Source Governance` (Merged 11 Nov 2026)

### Phase 1.2.1: 30-Product Candidate Universe Definition
- **Dates:** 11 November 2026 – 12 November 2026
- **Deliverables:**
  - Defined the balanced 30-product candidate universe (exactly 5 products per category across 6 categories) in [`docs/PHASE_1_2_PRODUCT_UNIVERSE.md`](./PHASE_1_2_PRODUCT_UNIVERSE.md).
  - Assigned candidate IDs (`cand_crm_001` through `cand_ana_005`).
  - Removed decommissioned Relay.app; replaced with active Indian platform Pabbly Connect.
  - Reconciled initial 56 unique hostnames across candidate URLs.
- **PRs & Merges:**
  - PR #6: `docs(phase-1.2): 30-product candidate research universe and cohort matrix` (Merged 11 Nov 2026)
  - PR #7: `docs(phase-1.2): candidate universe remediation and hostname reconciliation` (Merged 11 Nov 2026)

### Phase 1.2.2: Batch 1 Source Permission Assessment
- **Dates:** 12 November 2026
- **Deliverables:**
  - Authored [`docs/PHASE_1_2_2_BATCH_1_SOURCE_ASSESSMENT.md`](./PHASE_1_2_2_BATCH_1_SOURCE_ASSESSMENT.md) evaluating 15 candidate hostnames.
  - Approved 13 hostnames for manual research (`approved_manual_only`).
  - Identified legal/access blockers on Brevo; classified `www.brevo.com` and `developers.brevo.com` as `unknown` and placed Brevo on an administrative profiling block.
  - Updated Source Register to 37 registered hostnames.
- **PRs & Merges:**
  - PR #8: `docs(phase-1.2.2): Batch 1 source assessment and documentation remediation` (Merged 12 Nov 2026)

### Phase 1.2.3: Batch 1 Manual Product Profiling
- **Dates:** 12 November 2026 – 13 November 2026
- **Deliverables:**
  - Built first structured research dataset in `data/research/batch-1/` covering 5 products: Freshsales (`cand_crm_003`), Clay (`cand_pro_002`), Instantly (`cand_out_002`), Pabbly Connect (`cand_wrk_004`), Mixpanel (`cand_ana_002`).
  - Generated 5 vendor records, 5 product records, 44 pricing plans, 19 integrations, 5 India suitability records, 25 evidence sources, and 150 verified fact claims.
  - Implemented automated schema validator `scripts/validate_batch_1_research.js` and 22 regression tests in `scripts/test_research_validation.js`.
  - Authored documentation in [`docs/PHASE_1_2_3_BATCH_1_MANUAL_PRODUCT_PROFILES.md`](./PHASE_1_2_3_BATCH_1_MANUAL_PRODUCT_PROFILES.md).
- **PR & Merge:**
  - PR #9: `Phase 1.2.3: Batch 1 Manual Product Profiling and Structured Research Dataset`
  - Merge Commit: `ac7847126cb085b2eab262aff56f446861efef08` (Merged 13 Nov 2026)

### Phase 1.3.1: Public Technology Adoption Signals Pilot
- **Dates:** 13 November 2026 – 14 November 2026
- **Deliverables:**
  - Built controlled empirical adoption dataset in `data/research/public-signals-pilot/` capturing 8 signals across 7 organizations (`Chargebee`, `Postman`, `BrowserStack`, `Razorpay`, `InVideo`, `Kula`, `SaaSBoomi`) and 7 evidence sources.
  - Evaluated hiring competencies and engineering architecture references from approved Category B hostnames (`boards.greenhouse.io`, `jobs.lever.co`, `www.chargebee.com`, `www.browserstack.com`, `saasboomi.org`).
  - Implemented validator `scripts/validate_public_signals_pilot.js` and 27 regression tests in `scripts/test_public_signals_validation.js`.
  - Documented findings in [`docs/PHASE_1_3_1_PUBLIC_ADOPTION_SIGNAL_PILOT.md`](./PHASE_1_3_1_PUBLIC_ADOPTION_SIGNAL_PILOT.md) and unmapped mentions in [`docs/PHASE_1_3_1_UNMAPPED_PRODUCT_MENTIONS.md`](./PHASE_1_3_1_UNMAPPED_PRODUCT_MENTIONS.md).
- **PR & Merge:**
  - PR #10: `Phase 1.3.1: Public Technology Adoption Signals Pilot`
  - Merge Commit: `47d9cbb9610c28d85a54cf3d69a7bab8c527334d` (Merged 14 Nov 2026)

### Phase 1.2.3: Batch 2 Manual Product Profiling
- **Dates:** 14 November 2026
- **Deliverables:**
  - Profiled second batch of 5 products in `data/research/batch-2/`: Zoho CRM (`cand_crm_001`), Apollo.io (`cand_pro_001`), Smartlead.ai (`cand_out_001`), Customer.io (`cand_mkt_001`), Make (`cand_wrk_001`).
  - Captured 5 vendor records, 5 product records, 35 pricing plans, 23 integrations, 5 India suitability records, 44 evidence sources, and 125 active verified fact claims.
  - Implemented auditable evidence ledger `data/research/batch-2/evidence_audit_manifest.json` (127 rows: 110 verified against source, 15 partially supported, 2 unsupported removed).
  - Decoupled `evidence_type` (`verbatim` vs `source_grounded_paraphrase`) from `reviewer_verification_status` (`verified_against_source` vs `partially_supported`).
  - Separated integration `data_flow_direction` (`bi_directional`, `inbound_only`, `outbound_only`) and `trigger_model` (`real_time_webhook`, `scheduled_poll`, `manual_on_demand`).
  - Registered 4 new verified documentation destinations: `help.zoho.com`, `knowledge.apollo.io`, `helpcenter.smartlead.ai`, `apps.make.com`.
  - Implemented validator `scripts/validate_batch_2_research.js` and 52 regression tests in `scripts/test_batch_2_validation.js`.
  - Authored documentation in [`docs/PHASE_1_2_3_BATCH_2_MANUAL_PRODUCT_PROFILES.md`](./PHASE_1_2_3_BATCH_2_MANUAL_PRODUCT_PROFILES.md).
- **PR & Merge:**
  - PR #12: `Phase 1.2.3: Manual Product Profiles Batch 2`
  - Merge Commit: `8c2bf0ec6f55710ebc709d263ea59c13a09cfdd1` (Merged 14 Nov 2026)

### Phase 1.3.2: Public Buyer-Pain Signals Pilot
- **Dates:** 14 November 2026
- **Deliverables:**
  - Built buyer-pain research dataset in `data/research/buyer-pain-pilot/` delivering 30 verified buyer-pain signals across 7 problem categories.
  - Decoupled content extraction (`manual_browser_review`) from metadata verification (13 `authoritative_api_lookup` via GitHub REST API / HN Firebase API; 17 `unverified_static_inspection` via Reddit manual review).
  - Mapped 5 recurrence clusters (25 clustered signals, 5 unclustered observations).
  - Upgraded canonical schema to v1.5.3 in [`docs/RESEARCH_DATA_DICTIONARY.md`](./RESEARCH_DATA_DICTIONARY.md).
  - Resolved merge conflict in `RESEARCH_DATA_DICTIONARY.md` with PR #12's integration schema improvements cleanly.
  - Implemented validator `scripts/validate_buyer_pain_pilot.js` and 48 regression tests in `scripts/test_buyer_pain_validation.js`.
  - Authored documentation in [`docs/PHASE_1_3_2_PUBLIC_BUYER_PAIN_PILOT.md`](./PHASE_1_3_2_PUBLIC_BUYER_PAIN_PILOT.md).
- **PR & Merge:**
  - PR #11: `Phase 1.3.2: Public Buyer-Pain Signals Pilot`
  - Merge Commit: `cbbf05c268b09848df4a76588b316d4696816dbf` (Merged 14 Nov 2026, CI Run ID `43610263297`)

### Phase 2.0.1: Cohort Reconciliation and Source Permission Assessment
- **Dates:** 14 November 2026
- **Deliverables:**
  - Reconciled 30-product candidate universe across 6 GTM categories, establishing operational status for all candidates (10 complete, 19 eligible across Batches 3–5, 1 gated: Brevo).
  - Evaluated 40 hostnames (36 candidate hostnames + 4 canonical destination hostnames) across 6 operational dimensions in `docs/PHASE_2_SOURCE_ASSESSMENT.md`.
  - Expanded `docs/SOURCE_REGISTER.md` (v1.4.1) to 77 registered hostnames (68 `approved_manual_only`, 2 `permission_required`, 4 `prohibited`, 3 `unknown`).
  - Established structured batch execution schedule in `docs/PHASE_2_COHORT_STATUS_AND_BATCH_PLAN.md`.
  - Clarified permission boundary separating manual human viewing from factual storage; placed LeadSquared and Lusha fact capture on hold.
- **PR & Merge:**
  - PR #13: `Phase 2.0.1: Cohort Reconciliation and Source Permission Assessment`
  - Merge Commit: `d8bec59a1a6dc2ead9794a5434d18f511e4635ad` (Merged 14 Nov 2026)

### Phase 2.1: Batch 3 Manual Product Profiling (CRM & Prospecting)
- **Dates:** 14 November 2026 – 15 November 2026
- **Deliverables:**
  - Profiled 3 approved products in `data/research/batch-3/`: HubSpot CRM (`cand_crm_002`), Pipedrive (`cand_crm_005`), and ZoomInfo (`cand_pro_005`).
  - Enforced administrative factual-storage holds on 3 candidates: LeadSquared (`cand_crm_004`), Lusha (`cand_pro_003`), and Hunter.io (`cand_pro_004`), with strictly zero structured research records created.
  - Captured 3 vendor records, 3 product records, 17 pricing plans, 15 integrations (13 verified native, 2 vendor-claimed Zapier connectors), 3 India suitability records (24 field-level citations across 8 dimensions), 13 evidence sources, and 71 active fact claims (68 verified against source, 3 partially supported; 18 verbatim quotes, 53 source-grounded paraphrases).
  - Registered canonical legal destination hostname `legal.hubspot.com` in `docs/SOURCE_REGISTER.md` (Total 78 unique hostnames).
  - Documented HubSpot India contracting entity (`HubSpot India Private Limited` for contracts beginning on or after 14 July 2025; earlier contracts remain with `HubSpot, Inc.`) and tax treatment (`GST_invoice_status = "unknown"`).
  - Captured Pipedrive's current 2026 plan packaging (Lite, Growth, Premium, Ultimate across Monthly and Annual billing) and calibrated ZoomInfo quote-based plans (SalesOS, MarketingOS, TalentOS with `listed_price: null` and `pricing_status = "Custom / quote-based"`).
  - Calibrated HubSpot Slack integration directionality to `Outbound` (notification push); verified Asana integration for Pipedrive and developer documentation citations for technical API claims.
  - Implemented auditable evidence ledger in [`docs/BATCH_3_EVIDENCE_AUDIT_MANIFEST.md`](./BATCH_3_EVIDENCE_AUDIT_MANIFEST.md) auditing all 71 active claims (100% verified against source).
  - Implemented dataset validator `scripts/validate_batch_3_research.js` enforcing dynamic parsing of Source Register Section 6 table headers (`Fact Storage == Allowed`).
  - Built negative regression test suite `scripts/test_batch_3_validation.js` with 35 passing negative tests.
  - Authored comprehensive research report in [`docs/PHASE_2_BATCH_3_MANUAL_PRODUCT_PROFILES.md`](./PHASE_2_BATCH_3_MANUAL_PRODUCT_PROFILES.md).
- **PR & Merge:**
  - PR #14: `Phase 2 Batch 3: CRM and Prospecting Manual Product Profiles`
  - Merge Commit: `e6bf5a69cf7fb4811f631d8394535587c1ddef5e` (Merged 15 Nov 2026, Post-merge CI Run #108 passed)

### Phase 2.2: Post-Batch 3 Status Reconciliation
- **Dates:** 15 November 2026
- **Deliverables:**
  - Reconciled all project documentation, status tracking ledgers, source assessments, and README with the merged Batch 3 repository state.
  - Reconciled 30-product universe arithmetic: 13 completed product profiles (43.3%), 13 eligible candidates, 3 administrative factual-storage holds, 1 gated candidate.
  - Corrected Batch 3 integration count across reports to 15 documented integrations (13 verified native, 2 vendor-claimed).
  - Registered canonical legal destination hostname `legal.hubspot.com` across Source Register (78 total hostnames).
  - Maintained 100% test pass rate across all 184 regression tests, ESLint, TypeScript, Vitest, and Turbopack production build.
- **PR & Merge:**
  - PR #15: `docs: post-Batch 3 project documentation reconciliation`
  - Merge Commit: `2932ae5979948fb2aa744af3dbf1ca0d1f053a55` (Merged 15 Nov 2026, Post-merge CI Run #111 passed)

---

## D. Product Universe & Profiling Tracker (30 Candidates)

| Candidate ID | Product and Vendor | Canonical Category | Batch | Profile Status | Source Permission | Evidence / Data Status | Outstanding Issues & Research Caveats |
|---|---|---|---|---|---|---|---|
| `cand_crm_001` | **Zoho CRM**<br>(Zoho Corporation Pvt. Ltd.) | CRM and Revenue Operations | Batch 2 | Complete | `approved_manual_only` | 5 pricing plans, 5 integrations, 25 evidence claims in `data/research/batch-2/` | None; domestic INR billing & GST confirmed |
| `cand_crm_002` | **HubSpot CRM**<br>(HubSpot, Inc.) | CRM and Revenue Operations | Batch 3 | Complete | `approved_manual_only` | 6 pricing plans, 5 integrations (4 verified, 1 vendor-claimed), 25 evidence claims in `data/research/batch-3/` | Free tier contact limits; USD billing; HubSpot India Private Limited contracting entity; GST invoice status unknown |
| `cand_crm_003` | **Freshsales**<br>(Freshworks Inc.) | CRM and Revenue Operations | Batch 1 | Complete | `approved_manual_only` | 4 pricing plans, 4 integrations, 26 evidence claims in `data/research/batch-1/` | None; domestic Indian entity, INR pricing confirmed |
| `cand_crm_004` | **LeadSquared**<br>(MarketXpander Services Pvt. Ltd.) | CRM and Revenue Operations | Batch 3 | Held (Admin) | `approved_manual_only` (human viewing only) | Not profiled | Administrative hold: ToS 5.1 / Cloudflare WAF HTTP 403; Factual Storage: Permission required; strictly zero research records |
| `cand_crm_005` | **Pipedrive**<br>(Pipedrive Inc.) | CRM and Revenue Operations | Batch 3 | Complete | `approved_manual_only` | 8 pricing plans (Lite, Growth, Premium, Ultimate across Mo/Ann), 5 integrations (4 verified, 1 vendor-claimed), 26 evidence claims in `data/research/batch-3/` | Cross-border USD/EUR billing; API requires account token |
| `cand_pro_001` | **Apollo.io**<br>(ZenProspect, Inc.) | Prospecting and Enrichment | Batch 2 | Complete | `approved_manual_only` | 4 pricing plans, 4 integrations, 24 evidence claims in `data/research/batch-2/` | Export credits separate from mobile credits; USD billing |
| `cand_pro_002` | **Clay**<br>(Clay Software, Inc.) | Prospecting and Enrichment | Batch 1 | Complete | `approved_manual_only` | 4 pricing plans, 3 integrations, 29 evidence claims in `data/research/batch-1/` | Credit consumption rate volatility; workspace-scoped Public API |
| `cand_pro_003` | **Lusha**<br>(Lusha Systems Inc.) | Prospecting and Enrichment | Batch 3 | Held (Admin) | `approved_manual_only` (public pages only) | Not profiled | Administrative hold: ToS Section 4 / zero PII boundary; Factual Storage: Permission required; strictly zero research records |
| `cand_pro_004` | **Hunter.io**<br>(Hunter Web Services, Inc.) | Prospecting and Enrichment | Batch 3 | Held (Admin) | `approved_manual_only` (human viewing only) | Not profiled | Administrative hold: ToS copying/monitoring restriction; Factual Storage: Permission required; strictly zero research records |
| `cand_pro_005` | **ZoomInfo**<br>(ZoomInfo Technologies LLC) | Prospecting and Enrichment | Batch 3 | Complete | `approved_manual_only` | 3 pricing plans (quote-based: SalesOS, MarketingOS, TalentOS), 5 integrations (5 verified), 21 evidence claims in `data/research/batch-3/` | Quote-based enterprise commercials; zero price fabrication; public docs/pricing only |
| `cand_out_001` | **Smartlead.ai**<br>(521 Products Pty Ltd) | Sales Engagement and Outbound | Batch 2 | Complete | `approved_manual_only` | 4 pricing plans, 5 integrations, 25 evidence claims in `data/research/batch-2/` | Active lead storage tier caps; Australian entity, USD billing |
| `cand_out_002` | **Instantly**<br>(Instantly Technologies Inc.) | Sales Engagement and Outbound | Batch 1 | Complete | `approved_manual_only` | 32 pricing plans (monthly/annual split), 4 integrations, 34 claims in `batch-1/` | Subscriber terms competitive caveat noted; separate lead finder credits |
| `cand_out_003` | **Lemlist**<br>(lempire SAS) | Sales Engagement and Outbound | Batch 4 | Conditional (Internal Only) | Viewing: Allowed; Recording: Conditional (internal only); Storage: Conditional (Steering Comm. Approval Required) | Not profiled | Section 4.3.6.3(a) non-compete scope unresolved; manual recording conditional strictly for private internal research (zero verbatim assets); structured factual storage requires explicit steering committee approval before profiling begins; commercial publication requires permission |
| `cand_out_004` | **Saleshandy**<br>(Saleshandy Inc.) | Sales Engagement and Outbound | Batch 4 | Held (Admin) | Viewing: Allowed; Recording: Permission required; Storage: Permission required | Not profiled | Administrative hold: Terms (May 5, 2026) define Services to include websites; Section 6 prohibits crawling, scraping, copying, or reverse engineering Services; Section 12 restricts copyright, distribution, and derivative works; factual storage held pending written permission or documented legal review |
| `cand_out_005` | **Outreach**<br>(Outreach, Inc.) | Sales Engagement and Outbound | Batch 4 | Held (Admin) | Viewing: Allowed; Recording: Permission required; Storage: Permission required | Not profiled | Administrative hold: Terms (April 12, 2024 at `https://www.outreach.ai/terms`) define Services to include websites; Your Responsibilities clause restricts copying or downloading content without rights; Software and Updates restricts reverse engineering; quote-based pricing; factual storage held pending written permission or documented legal review |
| `cand_mkt_001` | **Customer.io**<br>(Peaberry Software, Inc.) | Marketing Automation and ABM | Batch 2 | Complete | `approved_manual_only` | 18 pricing plans (profile tiers), 4 integrations, 25 claims in `data/research/batch-2/` | Usage escalates with event volume; USD billing |
| `cand_mkt_002` | **ActiveCampaign**<br>(ActiveCampaign, LLC) | Marketing Automation and ABM | Batch 4 | Conditional (Internal Only) | Viewing: Allowed; Recording: Conditional (internal only); Storage: Conditional (Steering Comm. Approval Required) | Not profiled | Terms (Oct 19, 2026): Section 5.1 restricts automated scripts/scrapers; Section 8 restricts copying ActiveCampaign Content; manual recording conditional strictly for private internal research (zero verbatim assets); structured factual storage requires explicit steering committee approval before profiling begins; commercial publication requires permission |
| `cand_mkt_003` | **Brevo**<br>(Brevo SAS) | Marketing Automation and ABM | Gated | `Gated / Blocked` | `unknown` | Gated | Terms Section 5.4 bans intelligent agents; Section 8.2 bans scraping/recording; profiling strictly blocked |
| `cand_mkt_004` | **WebEngage**<br>(Webklipper Technologies Pvt. Ltd.) | Marketing Automation and ABM | Batch 4 | Held (Admin) | Viewing: Allowed; Recording: Permission required; Storage: Permission required | Not profiled | Administrative hold: India MSA (`https://dev.webengage.com/legal/msa-in/`, Dec 19, 2025; Section 3.8) restricts reverse engineering and derivative works for contracted users; standalone public website terms not identified; factual storage held pending identification of applicable public terms |
| `cand_mkt_005` | **Factors.ai**<br>(Factors.ai Inc.) | Marketing Automation and ABM | Batch 4 | Held (Admin) | Viewing: Allowed; Recording: Permission required; Storage: Permission required; Republication: Restricted | Not profiled | Administrative hold: Customer Agreement (May 17, 2026 at `https://www.factors.ai/legal/customer-agreement`) §2.2(viii) manual/automated scraping ban; Website Terms (`https://www.factors.ai/legal/terms-and-conditions`) Section 4 systematic data collection ban; docs.factors.ai SSL mismatch & 404; Factual Storage: Permission required; Commercial Republication: Restricted; strictly zero research records |
| `cand_wrk_001` | **Make**<br>(Celonis SE / Make) | Workflow Automation | Batch 2 | Complete | `approved_manual_only` | 4 pricing plans, 5 integrations, 26 evidence claims in `data/research/batch-2/` | Cloudflare bot protection active; operations consumed on iteration loops |
| `cand_wrk_002` | **Zapier**<br>(Zapier, Inc.) | Workflow Automation | Batch 5 | Complete | `approved_manual_only` | 6 pricing plans, 3 integrations, 21 fact claims in `data/research/batch-5/` | `platform.zapier.com` 301 redirects; canonical platform docs at `docs.zapier.com` |
| `cand_wrk_003` | **n8n**<br>(n8n GmbH) | Workflow Automation | Batch 5 | Complete | `approved_manual_only` | 6 pricing plans, 3 integrations, 22 fact claims in `data/research/batch-5/` | Core software under Sustainable Use License; self-hosting requires DevOps maintenance |
| `cand_wrk_004` | **Pabbly Connect**<br>(Magnet Brains Software) | Workflow Automation | Batch 1 | Complete | `approved_manual_only` | 4 pricing plans, 4 integrations, 28 evidence claims in `data/research/batch-1/` | Domestic Indian entity, INR billing, lifetime tiers; webhook architecture |
| `cand_wrk_005` | **Workato**<br>(Workato, Inc.) | Workflow Automation | Batch 5 | Complete | `approved_manual_only` | 2 pricing plans, 3 integrations, 18 fact claims in `data/research/batch-5/` | Enterprise quote-based pricing; API platform token required |
| `cand_ana_001` | **PostHog**<br>(PostHog, Inc.) | Analytics and Attribution | Batch 5 | Complete | `approved_manual_only` | 3 pricing plans, 3 integrations, 19 fact claims in `data/research/batch-5/` | Open-core product analytics; usage-based event pricing |
| `cand_ana_002` | **Mixpanel**<br>(Mixpanel, Inc.) | Analytics and Attribution | Batch 1 | Complete | `approved_manual_only` | 4 pricing plans, 4 integrations, 33 evidence claims in `data/research/batch-1/` | MTU pricing basis; `developer.mixpanel.com` 301 redirects to `docs.mixpanel.com` |
| `cand_ana_003` | **Amplitude**<br>(Amplitude, Inc.) | Analytics and Attribution | Batch 5 | Complete | `approved_manual_only` | 5 pricing plans, 3 integrations, 21 fact claims in `data/research/batch-5/` | Both root `amplitude.com` and `www.amplitude.com` active without redirect; free Starter tier with custom enterprise plans |
| `cand_ana_004` | **Plausible Analytics**<br>(Plausible Insights OÜ) | Analytics and Attribution | Batch 5 | Complete | `approved_manual_only` | 6 pricing plans, 3 integrations, 22 fact claims in `data/research/batch-5/` | Cookieless privacy-first tracking; pageview-based pricing; Stats API requires token |
| `cand_ana_005` | **June.so**<br>(June Inc.) | Analytics and Attribution | Batch 5 | Complete | `approved_manual_only` | 6 pricing plans, 3 integrations, 23 fact claims in `data/research/batch-5/` | Built on Segment/PostHog event streams; company-level activation metrics |

---

## E. Source-Governance & Hostname Status

In accordance with [`docs/SOURCE_REGISTER.md`](./SOURCE_REGISTER.md) v1.4.3, all data collection operates under strict legal and technical controls.

### E.1 Reconciled Hostname Inventory (78 Total Unique Hostnames)

| Source Category | Total Hostnames | `approved_automated` | `approved_manual_only` | `permission_required` | `prohibited` | `unknown` |
|---|---|---|---|---|---|---|
| **Category A: Official Vendor Info** | 65 | 0 | 62 | 0 | 0 | 3 (`www.brevo.com`, `developers.brevo.com`, `docs.factors.ai`) |
| **Category B: Technology Adoption Signals** | 5 | 0 | 5 | 0 | 0 | 0 |
| **Category C: Buyer-Pain & Tech Limitations** | 4 | 0 | 2 | 2 (`github.com`, `www.reddit.com`) | 0 | 0 |
| **Category D: Category Research & Directories** | 4 | 0 | 0 | 0 | 4 (`www.g2.com`, `www.capterra.com`, `www.trustradius.com`, `www.linkedin.com`) | 0 |
| **Total** | **78** | **0** | **69** | **2** | **4** | **3** |

### E.2 Key Governance Distinctions
- **Zero Hostnames Approved for Automated Scraping (`approved_automated: 0`):** No vendor website grants affirmative permission for automated HTML scraping or DOM parsing. All profiling across Batches 1–5 is **100% manual**.
- **Account-Holder API $\neq$ Public Research API:** 29 of 30 vendors provide APIs intended strictly for workspace integration by authenticated customers. None of these APIs authorize competitive intelligence gathering or public market data extraction.
- **Approved Public APIs & Feeds:** Only two interfaces support public research data collection under documented terms:
  1. `github.com`: GitHub REST/GraphQL API for public open-source issues, bug reports, and releases.
  2. `news.ycombinator.com`: Hacker News Firebase REST API for public stories and comments.
- **Prohibited Category D Platforms:** Automated scraping and manual review of G2, Capterra, TrustRadius, and LinkedIn are **strictly prohibited** to eliminate commercial infringement, proprietary database copying, and anti-bot circumvention risks.

---

## F. Current Phase & Active Execution: Phase 5B WP2A — Stage 0 Freeze & Repository-Based Stage 1 Packet (`Live Browser Addendum Not Completed`; `Phase 5B WP2` Blocked / Gated)

- **Prerequisite Milestones Merged:**
  - PR #35 (`843ab63a03c68e0279efc7a822cb9d4e2e987c29`), delivering `POST /api/stack-builder/audit` and allowlisted DTO projection (`audit-response.ts`).
  - PR #36 (`f88b0d9800a4820c29007c0fda0d807df74c65b1`, merged `2026-11-28T19:09:14Z`, Vercel `Dte2YNSgJXSLExmiRE9jjfcUn1my`), delivering Phase 4.5 WP2B Stack Builder client UI, preset integration, accessibility, and `.next`/RSC verification.
  - PR #37 (`475ddd94222a53b5ee90a73e4a81f5ccc3ffdf1b`, merged `2026-11-28T19:29:17Z`, Vercel `BTBBuxy97C6j1McLfA1zwHdVULpy`), delivering the accelerated 28 December 2026 Public Beta roadmap alignment.
  - PR #38 (`14c0856baf0bf2c2f5674f82869498075bbdb659`, merged `2026-11-29T13:00:13Z`, CI push run `46265143227`, Vercel `5JHZYCyf2gwnC5FFobGPa9Jsoiac`), delivering Phase 4.5.1 accessibility fixes and integrated live Chromium acceptance on the production build.
  - PR #39 (`c17a17523c7b33e662a3399959088c3949464212`, merged `2026-11-29T13:49:46Z`, CI run `46269515962`, Vercel `8K2Q7uL5pauHk3m6QgiaTMxQb575`), delivering Phase 5A Data and Publication Readiness Audit (`docs/PHASE_5A_DATA_PUBLICATION_READINESS_AUDIT.md`).
  - PR #40 (`196a4c489bc2b79cdd6dc62c392870fa7a68f58c`, merged `2026-11-29T15:20:00Z`, CI run `46277813972`, Vercel `7jsQFbQVjwLka7A6VSD4pJpWxDfs`), delivering Phase 5B WP1 Public Beta Product Shortlist and Verification Feasibility (`docs/PHASE_5B_BETA_PRODUCT_SHORTLIST.md`).
  - PR #41 (`2367fb38709dbc0c9dc9ef1753ad6a47a503c393`, merged `2026-11-29T16:25:07Z`, CI run `46283898608`, Vercel `5so6F8DdYHimENBq42SvXySjxT9t`), delivering Phase 5B WP2A Human/Legal Rights Decision Packet (`docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md`).
  - PR #42 (`42fa6bce546a3789ad64a707f43004b111696ade`, merged `2026-11-29T17:55:00Z`, CI run `46292253229`, Vercel `2rxesQiBZCy1g7rHchJMEyEiUDFR`), delivering the `PENDING` Prospecting & Enrichment PO Decision Record framing (`docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md` §3).
  - PR #43 (`554bfd6032cb64a953934dd927706a201f78ea74`, merged `2026-11-29T18:15:17Z`, CI run `46294172924` `completed` / `success`, Vercel commit status `HigPFkFpHFzWZR1nT6TBmLTG43gt` `success`), recording `KEEP UNDER CONSIDERATION` (`PENDING`) for Prospecting & Enrichment (`docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md` §3.2) and establishing [`docs/PHASE_5B_INDIVIDUAL_RIGHTS_DECISION_WORKSTREAM.md`](PHASE_5B_INDIVIDUAL_RIGHTS_DECISION_WORKSTREAM.md) with explicit Stage 1 factual capture and Stage 2 external-routing boundaries.
  - PR #44 (`9c560ac995b30b3bae69495ca60a8311f6e95555`, merged `2026-11-30T14:36:11Z`, CI run `46440795765` `completed` / `success`), reconciling `docs/PROJECT_STATUS.md` after PR #43 merge.
- **Active Workstream:** Phase 5B WP2A Stage 0 Governance Freeze & Repository-Based Stage 1 Evidence Packet Assembly (**PR #45**, [`docs/PHASE_5B_STAGE_1_EVIDENCE_PACKET.md`](PHASE_5B_STAGE_1_EVIDENCE_PACKET.md), [`docs/PHASE_5B_STAGE_1_COMPLETION_REPORT.md`](PHASE_5B_STAGE_1_COMPLETION_REPORT.md)). Stage 0 freeze is **Completed** against recorded repository baseline `9c560ac`; repository-based Stage 1 evidence packet assembly is **Completed** (consolidating prior `2026-11-11`–`2026-11-22` records, coverage matrix, `MEA-01`–`MEA-07`, `AMB-01`–`AMB-07`, provenance ledger, technical `FIELD_MAPPING` allowlist clarification, and neutral `ULQ-01`–`ULQ-11`); **Live manual browser evidence addendum is Not completed** (`DevToolsActivePort ENOENT`; `Dim 3/4` automated fetch barred); and **Stages 2–6 are Not started / Blocked**.
- **Downstream Gate Posture:** **PR #44 is merged** (`9c560ac995b30b3bae69495ca60a8311f6e95555`), **Prospecting & Enrichment remains `KEEP UNDER CONSIDERATION` under controlled status `PENDING`**, **all eight individual product rights decisions remain `PENDING`**, **Stage 2 external routing requires separate explicit Product Owner authorization**, **no counsel or vendor outreach has been authorized**, **`clearances: []`**, **all five public catalogue datasets remain empty**, and **`Phase 5B WP2` remains `Blocked / Gated`**.
- **Branch:** `docs/phase-5b-wp2a-stage1-evidence-packet` (branched from `origin/main` `9c560ac995b30b3bae69495ca60a8311f6e95555`)
- **Worktree Path:** `C:\Users\subh9\Downloads\geekygadgets\geekygadgets-intelligence-phase-5b-stage1`
- **Status:** `Implemented, awaiting review` (**PR #45**; Stage 0 freeze + repository-based Stage 1 packet assembled; live manual browser evidence addendum Not completed; Stages 2–6 & WP2 Not started / Blocked)
- **WP2B Scope & Delivered Architecture:**
  1. Created browser-safe contract module `src/lib/stack-builder/client-contract.ts` (Zod `.strict()` client request validation, option descriptors, draft factories, `extractPartialBusinessContext()`, `buildAuditRequestFromDraft()`, ID-keyed requirement error mappers `getRequirementFieldErrorKey()` / `mapRequirementIssuePathToErrorKey()`, and response guards using `import type` only for DTO types) and extended Gate 8 import-boundary tests (`src/lib/__tests__/gate8-import-boundary.test.ts`).
  2. Replaced `ModulePlaceholder` in `src/app/stack-builder/page.tsx` with `<StackBuilderWorkspace publishedProducts={publishedProducts} />`, wired cleanly to `getPublishedProducts()`, updated `Software` and `Stack Builder` copy in `src/config/navigation.ts`, and darkened `--muted-foreground` (`#475569`) in `src/app/globals.css` for WCAG AA contrast on muted and accent surfaces.
  3. Built accessible React UI components (`src/components/stack-builder/stack-builder-workspace.tsx`, `business-context-form.tsx`, `budget-constraints-form.tsx`, `existing-stack-editor.tsx`, `requirements-editor.tsx`, `audit-results-view.tsx`, `form-field.tsx`) with synchronized preset integration state, ID-mapped requirement errors, inline `quantity_context_by_slug` errors, consistent `aria-invalid`/`aria-describedby` bindings, post-audit heading focus (`headingRef`), explicit UTC FX timestamp defaults, consistent `/mo` delta formatting, intentional `'published_catalogue'` selection, disabled/hidden catalogue pickers when `publishedProducts.length === 0`, and honest zero-clearance audit results.
  4. Hardened Vitest reliability (`vitest.config.mts` `node` vs `jsdom` project split + `maxWorkers: 4`, cached Gate 8 scan/resolve lookups, scoped component/workspace queries, post-audit focus `waitFor` assertion, and a single local `15000ms` timeout on the full-route integration test) alongside WP2A low-severity hardening (`route.ts` non-empty validation fallback & outer `try/catch`; Gate 6 `path.posix.normalize`, JSDoc parameter typing, and `loadTypeScriptCompiler` hook in `scripts/scan_production_artifacts.mjs`).
  5. Verified across 42 test files / 576 tests (`client-contract.test.ts`, `context-budget-stack-forms.test.tsx`, `requirements-editor.test.tsx`, `audit-results-view.test.tsx`, `stack-builder-workspace.test.tsx`, `route.test.ts`, `gate6-artifact-scan.test.ts`, `gate8-import-boundary.test.ts`).
- **Known Limitations & Validation Boundaries:**
  - Gate 6 (`scripts/scan_production_artifacts.mjs`) remains a static regex/brace-lexer scanner (`N1`–`N6`, `R1`–`R3`) complemented by Gate 8 AST/import checks, explicit DTO allowlisting (`audit-response.ts`), and route/component tests.
  - Responsive layout, keyboard semantics, client/API round-trips, and production `.next/static/**` plus `/stack-builder` `.html` / `.rsc` payloads were verified via Vitest/`jsdom` and Next.js production builds (`next build` + Gate 6); no Playwright browser runner is configured in the repository for live Chromium execution.

---

## G. Complete Project Roadmap

### Phase 0: Greenfield Application Foundation
- **Objective:** Establish deployable Next.js 16 application shell, design system, and CI pipeline independent of legacy WordPress.
- **Status:** `Completed and merged` (PR #1, PR #2).
- **Exit Criteria:** Application deploys successfully to Vercel with no WordPress dependency. (Met)

### Phase 1: Public-Source Research and Concierge Validation
- **Objective:** Build evidence-backed research foundation, prove evidence data model, and gather early practitioner feedback.
- **Completed Work:**
  - Phase 1.1 Source Register & Research Data Dictionary (PR #3, #4, #5).
  - Phase 1.2.1 Product Universe Definition (30 products) (PR #6, #7).
  - Phase 1.2.2 Batch 1 Source Assessment (PR #8).
  - Phase 1.2.3 Batch 1 Manual Product Profiles (5 products) (PR #9).
  - Phase 1.3.1 Public Adoption Signals Pilot (8 signals) (PR #10).
  - Phase 1.2.3 Batch 2 Manual Product Profiles (5 products) (PR #12).
  - Phase 1.3.2 Public Buyer-Pain Signals Pilot (30 signals) (PR #11).
- **Pending Work (Phase 1 Exit Criteria):**
  - Produce an India B2B SaaS GTM Stack and Software Evidence Map with methodology and confidence labels.
  - Obtain focused feedback and factual corrections from relevant practitioners using the research artifact.
  - Offer a small number of concierge stack assessments to qualified people with an active decision need.
  - Record evidence gaps, counterexamples, data-maintenance cost, and the proceed/narrow/pause decision.
- **Exit Criteria:** Useful source-backed research artifact; tested evidence model; permitted maintainable sources; enough evidence to define first buyer problem.

### Phase 2: Data Foundation
- **Objective:** Build complete, verified 30-product structured research dataset with source provenance and validation tooling.
- **Completed Work:**
  - 20 of 30 product profiles completed and verified (Batches 1, 2, 3, and 5).
  - Phase 2.0.1 Cohort Reconciliation, Source Permission Assessment, and Batch Plan (`Completed and merged` in PR #13, commit `d8bec59`).
  - Batch 3: CRM & Prospecting Manual Profiles (`Completed and merged` in PR #14, commit `e6bf5a6`).
  - Post-Batch 3 Status Reconciliation (`Completed and merged` in PR #15, commit `2932ae5`).
  - Batch 4: Source Eligibility and Legal Scope Review (`Completed and merged` in PR #16, commit `8813662`).
  - Batch 5: Workflow Automation & Analytics Manual Profiles (`Completed and merged` in PR #17, commit `cfbb263`).
- **Pending Work:**
  - Batch 4: Outbound & Marketing Automation Manual Profiles (2 conditionally approved products for private internal research: `Lemlist`, `ActiveCampaign`, pending Steering Committee review).
  - Resolve Brevo gate via steering committee guidance (seek written permission or designate alternate candidate).
  - Administrative hold resolution (`LeadSquared`, `Lusha`, `Hunter.io`, `Saleshandy`, `Outreach`, `WebEngage`, `Factors.ai`).
  - Data review and publication standards agreement.
- **Exit Criteria:** 30 usable, verified product records with source and verification metadata.

### Phase 3: Catalogue and Comparison MVP
- **Objective:** Build public browsing, search, filtering, and side-by-side comparison interfaces for the 30 products without leaking internal research evidence or unverified attributes.
- **Completed Work:**
  - Phase 3A: Data Architecture Audit & Software Catalogue Technical Discovery (`Completed and merged` in PR #19, commit `709ff09bc76c32c8db5d0ce548804e8df31b2ab7`; deliverable [`docs/DATA_ARCHITECTURE_AUDIT.md`](./DATA_ARCHITECTURE_AUDIT.md)).
  - Phase 3B Preflight: Field-Level Publication Eligibility and Data Readiness Audit (`Completed and merged` in PR #21, commit `3966c4b`; deliverable [`docs/PHASE_3B_PUBLICATION_ELIGIBILITY_PREFLIGHT.md`](./PHASE_3B_PUBLICATION_ELIGIBILITY_PREFLIGHT.md)).
  - Phase 3B: Secure Publication Pipeline, Data Normalization, Security Gates and Domain Typing (`Completed and merged` in PR #22, commit `0d235b86cd7bb68fca228baf1c5087ad82100623`).
  - Phase 3C: Software Catalogue Index (`/software`) (`Completed and merged` in PR #23, commit `0d23841c19f7267b79f64d39ac8021513a9f44e5`).
  - Phase 3D: Product Profile Detail Page (`/software/[slug]`) (`Completed and merged` via PR #25 `b06c3e6`, PR #26 `07a9a27`, PR #27 `d062ae6`, PR #28 `a589787`).
- **Planned Work (Implementation Sequence):**
  - Phase 3E: Product Comparison Engine (`/compare`) (`Planned`).
  - Phase 3F: Verification, Accessibility and CI Sign-Off (`Planned`).
- **Exit Criteria:** A user can discover, inspect, and compare the initial products without leaking internal research records or unverified attributes.

### Phase 4: GTM Stack Builder
- **Objective:** Implement deterministic, rules-based recommendation engine for GTM stacks based on user business context and constraints.
- **Completed Work:**
  - Phase 4.1: Domain contracts, Zod schemas, and technical discovery (`Completed and merged` in PR #29, merge commit `429a2c3`).
  - Phase 4.2–4.4: Deterministic audit engine, pricing engine, integration compatibility evaluator, action resolution engine, optimization roadmap generator, and explanation generator (`Completed and merged` via PR #30 `df6a7a0`, PR #31 `1a5c7e1`, PR #33 `cb3dab5`, PR #32 `c296114`).
  - Phase 4.5 WP1: Gate 6 production scanner & Gate 8 import-boundary refinement, stateless orchestration adapter (`orchestrator.ts`), and editable context-derived requirement presets (`requirement-presets.ts`) (`Completed and merged` in PR #34, merge commit `84ba4cf5c796219bf6bae2744fb44d1587486439`).
  - Phase 4.5 WP2A: Server-side API Route (`POST /api/stack-builder/audit`), client-safe DTO projection, route tests, and Turbopack sourcemap validation (`Completed and merged` in PR #35, merge commit `843ab63a03c68e0279efc7a822cb9d4e2e987c29`).
  - Phase 4.5 WP2B: Context input & requirement preset UI on `/stack-builder`, browser-safe client contract (`client-contract.ts`), client/server integration, recommendations/roadmap presentation, WCAG AA/responsive QA, WP2A low-severity hardening (#1 & #3), and `.next`/RSC leakage verification (`Completed and merged` in PR #36, merge commit `f88b0d9800a4820c29007c0fda0d807df74c65b1`, `2026-11-28T19:09:14Z`, Vercel `Dte2YNSgJXSLExmiRE9jjfcUn1my`).
  - Phase 4.5.1 Integrated Stack Builder Acceptance: Excluded-row WCAG contrast fix, collapsed advanced-budget validation visibility, regression tests, and live Chromium acceptance at desktop & mobile viewports against production build (`Completed and merged` in PR #38, merge commit `14c0856baf0bf2c2f5674f82869498075bbdb659`, `2026-11-29T13:00:13Z`, CI run `46265143227`, Vercel `5JHZYCyf2gwnC5FFobGPa9Jsoiac`).
- **Active & Pending Work:**
  - Phase 5B WP2A (`Completed and merged` in PR #41, `2367fb38709dbc0c9dc9ef1753ad6a47a503c393`), Prospecting Decision Record (`Completed and merged` in PR #42, `42fa6bce546a3789ad64a707f43004b111696ade`), Follow-up Workstream Plan (`Completed and merged` in PR #43, `554bfd6032cb64a953934dd927706a201f78ea74`), and Post-PR #43 Status Reconciliation (`Completed and merged` in PR #44, `9c560ac995b30b3bae69495ca60a8311f6e95555`), followed by **Stage 0 Governance Freeze & Repository-Based Stage 1 Evidence Packet Assembly** (`Implemented, awaiting review` in **PR #45** on `docs/phase-5b-wp2a-stage1-evidence-packet`; [`docs/PHASE_5B_STAGE_1_EVIDENCE_PACKET.md`](PHASE_5B_STAGE_1_EVIDENCE_PACKET.md), [`docs/PHASE_5B_STAGE_1_COMPLETION_REPORT.md`](PHASE_5B_STAGE_1_COMPLETION_REPORT.md); **Live manual browser evidence addendum Not completed**; **Stages 2–6 Not started / Blocked**). `Prospecting & Enrichment` remains `KEEP UNDER CONSIDERATION` / `PENDING`, all 8 individual product rights decisions remain `PENDING`, Stage 2 external routing requires explicit Product Owner authorization, zero counsel or vendor outreach is authorized, and **Phase 5B WP2** data remediation remains **`Blocked / Gated`** (`clearances: []` and all five public catalogue datasets remain empty).
- **Exit Criteria:** Repeatable, explainable recommendations for initial validated use cases (achieved for MVP Stack Builder engine/UI; public catalogue population remains gated behind Phase 5A–5C readiness).

### Phase 5: Workflow Intelligence
- **Objective:** Publish practical, step-by-step implementation blueprints showing tools, data flow, setup effort, and failure modes.
- **Pending Work:** 5 tested workflow blueprints, architecture diagrams, implementation steps, product record links, plan testing.
- **Exit Criteria:** Users can move from recommended stack to a credible implementation path.

### Phase 6: Distribution and Commercial Tests
- **Objective:** Validate repeat usage, qualified demand, and willingness to pay.
- **Pending Work:** Newsletter launch, original research publication, targeted distribution, vendor verification contact, referral testing, usage reviews.
- **Exit Criteria:** Evidence of repeat usage, qualified demand, and initial willingness to pay.

### Phase 7: Production Domain Launch and Legacy Retirement
- **Objective:** Cut over `geekygadgets.in` to the new application and decommission legacy WordPress hosting.
- **Pending Work:** Scope freeze, legacy redirect map, DNS cutover to Vercel, TLS verification, monitoring, WordPress shutdown.
- **Exit Criteria:** Stable production domain operation on Vercel with zero legacy WordPress dependencies.

---

## H. Technical Architecture & Implementation State

- **Framework:** Next.js 16.4.6 (App Router, Turbopack)
- **Language:** TypeScript 5.x (Strict Mode enabled with `noUncheckedIndexedAccess`)
- **UI & Styling:** Tailwind CSS 4.3.3 (`@tailwindcss/postcss`), shadcn/ui (Radix UI primitives), Lucide React
- **Validation:** Zod 4.6.7
- **Testing:** Vitest 5.1.0 with `@testing-library/react` and `jsdom`
- **Package Manager:** `npm` (Node.js 22.x LTS runtime)
- **Hosting & CI:** Vercel (Preview & Production deployments), GitHub Actions (`.github/workflows/ci.yml`)
- **Implemented Public Routes:**
  - `/` (Home landing page with value proposition and pillars)
  - `/software` (Software catalogue listing shell)
  - `/software/[slug]` (Product detail view dynamic route)
  - `/compare` (Side-by-side comparison interface shell)
  - `/stack-builder` (GTM Stack Builder interactive shell)
  - `/workflows` (Workflow intelligence index shell)
  - `/workflows/[slug]` (Workflow implementation guide dynamic route)
  - `/research` (Research reports and methodology index)
  - `not-found.tsx` (Accessible 404 page)
- **Research Data Architecture:**
  - Zero runtime database is provisioned in the prototype phase.
  - Research datasets are maintained as version-controlled canonical JSON in `data/research/`:
    - `data/research/batch-1/`: 5 products, 44 plans, 19 integrations, 5 India suitability records, 25 sources, 150 claims.
    - `data/research/batch-2/`: 5 products, 35 plans, 23 integrations, 5 India suitability records, 44 sources, 125 claims, 127 audit entries.
    - `data/research/batch-3/`: 3 products, 17 plans, 15 integrations, 3 India suitability records, 13 sources, 71 claims, 71 audit entries.
    - `data/research/batch-5/`: 7 products, 27 plans, 21 integrations, 7 India suitability records, 51 sources, 139 fact claims.
    - `data/research/public-signals-pilot/`: 8 adoption signals across 7 organizations.
    - `data/research/buyer-pain-pilot/`: 30 buyer-pain signals across 7 problem categories and 5 recurrence clusters.
  - Dataset totals across 34 array files: 20 vendors, 20 products, 123 pricing plans, 78 integrations, 20 India suitability records, 170 evidence sources, 523 fact evidence records, 8 public signals, 30 buyer-pain signals (992 primary records + 5 recurrence clusters = 997 research records).
- **Phase 3B Publication Pipeline Architecture:**
  - `src/config/catalogue_governance.json`: Publication governance manifest (schema 1.0.0, zero approved entries default-deny baseline).
  - `src/lib/governance/source_register.mjs` & `.d.ts`: Line-by-line streaming parser for Section 6 of `docs/SOURCE_REGISTER.md` (78 hostnames) and Dimension 6 Commercial Republication permission evaluator. Validates sequential row numbers 1..78, 78 unique hostnames, and subdomain mappings (`docs.apollo.io` -> `www.apollo.io`, `api.smartlead.ai` -> `www.smartlead.ai`).
  - `src/lib/governance/manifest.mjs` & `.d.ts`: Zod schema validator verifying explicit field mappings (`FIELD_MAPPING`), entity IDs, evidence entity types, claim value support, exact source URL hostnames, and Dimension 6 Allowed clearances.
  - `src/lib/normalization/research_normalizer.mjs` & `.d.ts`: In-memory schema normalizer resolving batch-level schema drift across Batches 1, 2, 3, 5 and pilots (32 files, 954 records) with 100% referential integrity validation without writing normalized files to disk. Correctly distinguishes total research corpus (1,002 records / 36 files) from Phase 3B normalized ingestion (954 records / 32 files) and internal-only exclusions (48 records across 4 files: `public_technology_signals.json` [8], `buyer_pain_signals.json` [30], `recurrence_clusters.json` [10 elements: 5 themes + 5 unclustered]). Preserves API status enum, trial status enum (never collapses `Unknown` to `false`), INR/GST billing statuses (`confirmed` vs `unknown`), and exact 71 Verified / 7 Vendor-claimed integration verification distribution.
  - `scripts/build_catalogue_dataset.mjs` & `src/lib/sanitizer/build_catalogue.mjs`: Deterministic build-time sanitizer serializing public datasets to `src/data/catalogue/`. Thin CLI wrapper in `scripts/`, consolidated shared ESM core in `src/lib/sanitizer/`.
  - `src/lib/data/catalogue.ts`: Typed public catalogue data access functions reading solely from `@/data/catalogue/*.json`: `getPublishedProducts`, `getPublishedProductBySlug`, `getPublishedProductsByCategory`, `getPublishedVendors`, `getPublishedVendorBySlug`, `getPublishedPricingPlans`, `getPublishedIntegrations`, `getPublishedIndiaSuitability`, and `getCatalogueMetadata`.
  - `scripts/scan_production_artifacts.mjs`: Production artifact security scanner inspecting `.next/` build outputs for forbidden quoted/unquoted property keys and sentinels, failing closed on unreadable files.
  - `src/app/error.tsx` & `src/app/loading.tsx`: Accessible root error and loading boundaries.
- **Validation Infrastructure:**
  - `scripts/validate_batch_1_research.js` + `scripts/test_research_validation.js` (22 tests)
  - `scripts/validate_batch_2_research.js` + `scripts/test_batch_2_validation.js` (52 tests)
  - `scripts/validate_batch_3_research.js` + `scripts/test_batch_3_validation.js` (35 tests)
  - `scripts/validate_batch_5_research.js` + `scripts/test_batch_5_validation.js` (51 tests)
  - `scripts/validate_public_signals_pilot.js` + `scripts/test_public_signals_validation.js` (27 tests)
  - `scripts/validate_buyer_pain_pilot.js` + `scripts/test_buyer_pain_validation.js` (48 tests)
  - Total research regression tests: 235 passing tests.
  - Vitest test suite in `src/lib/__tests__/`: 77 tests across 19 test files (including all 7 security acceptance gates with non-empty positive-path fixtures, normalization suite, Source Register resolver, public data accessors, and layout components).
- **Deferred Functionality:**  
  Vendor self-service portals, paid subscriptions, user accounts, automated web scraping pipelines, AI-generated unverified recommendations, and public marketplace directories are strictly deferred until after Phase 6 commercial validation.

---

## I. Decisions, Constraints & Known Issues

1. **India-First B2B GTM Intelligence Positioning:** Focus on Indian SaaS companies and growth agencies balancing software budgets, deliverability, compliance, and international sales motions.
2. **Evidence-Before-Claims Standard:** No unverified marketing claims. Every factual claim requires primary source attribution with recorded dates and confidence tiers.
3. **Strict Prohibition on Automated Web Scraping:** All data collection on vendor marketing, documentation, and directory pages is performed 100% manually. Zero crawler or DOM scraping code will be deployed.
4. **Zero-PII Compliance:** Never record personal email addresses, mobile phone numbers, or employee names in research datasets.
5. **Brevo Profiling Gate:** Retain administrative block on Brevo (`cand_mkt_003`) due to Terms of Use Section 5.4 (intelligent agent ban) and Section 8.2 (scraping/recording ban).
6. **Factors.ai Sourcing Rule:** Citing `docs.factors.ai` is barred due to SSL mismatch and 404; all documentation must be sourced from canonical `help.factors.ai`.
7. **LeadSquared Source Restriction:** Automated requests receive HTTP 403 from Cloudflare WAF and must never be bypassed. Human viewing of public product/pricing pages is a separate permission dimension; factual storage remains on hold because ToS Section 5.1 broadly restricts copying/caching pending written permission or documented terms/legal review.
8. **Decoupled Evidence Model:** Reviewer verification status (`verified_against_source` vs `partially_supported`) is independent of excerpt format (`verbatim` vs `source_grounded_paraphrase`).
9. **Integration Directionality Rigour:** Integrations may only be labelled `bi-directional` if vendor documentation proves two-way synchronization.
10. **Independent WordPress Platform:** Legacy WordPress site will not be integrated with, touched, or modified; it remains independent until domain cutover in Phase 7.
11. **Isolated Worktree Development:** All development occurs in dedicated Git worktrees; root workspace is never reset or modified.
12. **Lusha Source Restriction:** Restrict any viewing to public product/pricing pages and public documentation. Do not access or extract contact-directory, lead, or person-level records. Factual storage from Lusha sources remains on hold under the broad wording of Terms and Conditions Section 4 until written permission or documented terms/legal review clears the proposed activity.
13. **Hunter.io Source Restriction:** Human viewing of public marketing and documentation pages is permitted for manual analysis, but factual storage remains on administrative hold because Terms of Service Section 4.1 restricts copying, monitoring, or storing materials without prior written consent pending written permission or documented terms/legal review. Strictly zero research records may be created for Hunter.io until formally cleared.
14. **Factors.ai Source Restriction & Administrative Hold:** Human viewing of public marketing and documentation pages (`www.factors.ai`, `help.factors.ai`) is permissible for manual research, but factual storage remains on administrative hold because the Customer Agreement (effective 17 May 2026) Section 2.2(viii) prohibits crawling, scraping, or spidering any page or data "through the use of manual or automated means", and Website Terms prohibit systematic data collection without express written consent. In adherence to GeekyGadgets Intelligence conservative compliance standards, strictly zero structured research records may be stored for Factors.ai pending written permission or documented terms/legal review.
15. **Batch 4 Source Eligibility Determinations & Expanded Administrative Holds:** Following source-grounded legal-scope review across 7 operational dimensions, manual browsing was decoupled from affirmative contractual authorization for systematic factual storage and commercial publication. Saleshandy (Terms May 5, 2026 §6 prohibition on copying Services/websites), Outreach (Terms April 12, 2024 at `https://www.outreach.ai/terms` User Responsibilities clause restriction on copying/downloading content without rights), and WebEngage (India MSA Dec 19, 2025 §3.8 restriction on derivative works; standalone public visitor terms unverified) are placed on Administrative Factual-Storage Hold alongside LeadSquared, Lusha, Hunter.io, and Factors.ai (7 total administrative holds). Lemlist (lempire SAS Nov 4, 2026 §4.3.6.3(k) extraction tools ban respected by manual review; §4.3.6.3(a) non-compete scope unresolved) and ActiveCampaign (Oct 19, 2026 §5.1 / §8 content restrictions) are approved conditionally strictly for private internal research note-taking (zero verbatim asset capture); structured factual storage requires explicit steering committee approval before profiling begins; commercial publication in a directory remains Permission Required pending formal legal advice. Brevo remains legally gated (1 gated). Total universe: 13 profiled + 2 conditional (internal only) + 7 scheduled + 7 administrative holds + 1 gated = 30 products (100.0%).

---

## J. Chronological Change Log

| Date & Time (IST) | Milestone | Work Completed | Files Affected | Validation Checks | Commit SHA | PR | Merge Status | Deployment | Next Action |
|---|---|---|---|---|---|---|---|---|---|
| 10 Nov 2026, 17:21 | Phase 0: Task 1 | Scaffolded Next.js 16, TypeScript, Tailwind 4, Zod, Vitest, CI pipeline | `package.json`, `next.config.ts`, `.github/workflows/ci.yml` | `npm run lint`, `npm test`, `npm run build` | `c2a6886` | PR #1 | Merged | Vercel preview green | Implement application shell |
| 10 Nov 2026, 18:13 | Phase 0: Task 2 | Implemented application shell components, design system, 9 public routes | `src/components/layout/*`, `src/app/*` | Vitest (27 tests), responsive QA | `3b890a1` | PR #2 | Merged | Vercel preview green | Begin Phase 1.1 research foundation |
| 11 Nov 2026, 16:31 | Phase 1.1: Research Foundation | Authored Source Register, Data Dictionary, and 6 sample profiles | `docs/SOURCE_REGISTER.md`, `docs/RESEARCH_DATA_DICTIONARY.md` | Schema checks, PII scans | `e5bc412` | PR #5 | Merged | Vercel build clean | Define 30-product universe |
| 11 Nov 2026, 18:25 | Phase 1.2.1: Product Universe | Defined 30 candidate products across 6 GTM categories; reconciled 56 hostnames | `docs/PHASE_1_2_PRODUCT_UNIVERSE.md` | Eligibility checks, hostname checks | `405c348` | PR #7 | Merged | Vercel build clean | Conduct Batch 1 source assessment |
| 12 Nov 2026, 16:18 | Phase 1.2.2: Source Assessment | Evaluated 15 Batch 1 hostnames; approved 13; gated Brevo (`unknown`) | `docs/PHASE_1_2_2_BATCH_1_SOURCE_ASSESSMENT.md`, `docs/SOURCE_REGISTER.md` | Hostname parsing regex checks | `2d53bc8` | PR #8 | Merged | Vercel build clean | Profile Batch 1 products |
| 13 Nov 2026, 17:30 | Phase 1.2.3: Batch 1 Manual Profiles | Profiled 5 products (Freshsales, Clay, Instantly, Pabbly, Mixpanel); 44 plans | `data/research/batch-1/*`, `scripts/validate_batch_1_research.js` | 22/22 regression tests passed | `ac78471` | PR #9 | Merged | Vercel preview green | Launch Phase 1.3.1 pilot |
| 13 Nov 2026, 17:48 | Phase 1.3.1: Public Adoption Signals | Built pilot dataset with 8 signals across 7 organizations; verified Category B terms | `data/research/public-signals-pilot/*`, `scripts/validate_public_signals_pilot.js` | 27/27 regression tests passed | `47d9cbb` | PR #10 | Merged | Vercel preview green | Execute Batch 2 profiles & Buyer-Pain pilot |
| 14 Nov 2026, 13:10 | Phase 1.2.3: Batch 2 Manual Profiles | Profiled 5 products (Zoho, Apollo, Smartlead, Customer.io, Make); 35 plans, 23 integrations, audit manifest | `data/research/batch-2/*`, `scripts/validate_batch_2_research.js` | 52/52 regression tests passed | `8c2bf0e` | PR #12 | Merged | Vercel preview green | Finalize Buyer-Pain pilot |
| 14 Nov 2026, 15:27 | Phase 1.3.2: Public Buyer-Pain Pilot | Built dataset of 30 buyer-pain signals, 5 recurrence clusters; resolved merge conflict with PR #12 | `data/research/buyer-pain-pilot/*`, `docs/RESEARCH_DATA_DICTIONARY.md` v1.5.3 | 48/48 regression tests passed | `cbbf05c` | PR #11 | Merged | Vercel preview green (CI #43610263297) | Advance to Phase 2.0.1 |
| 14 Nov 2026, 21:25 | Phase 2.0.1: Source Assessment & Cohort Plan | Reconciled 30-product universe (10 complete, 19 eligible, 1 gated); evaluated 40 hostnames; expanded Source Register to 77 hostnames; created Batch Plan | `docs/PHASE_2_SOURCE_ASSESSMENT.md`, `docs/PHASE_2_COHORT_STATUS_AND_BATCH_PLAN.md`, `docs/SOURCE_REGISTER.md` v1.4.0 | 149/149 regression tests, full build passed (CI #43612733604) | `89e31d5` | PR #13 | Merged | Vercel preview green | Complete review and merge PR #13 |
| 14 Nov 2026, 22:50 | Phase 2.0.1: Merge & Remediation | Merged PR #13 into `main` after CI checks; enforced separate manual research vs factual storage dimensions; placed LeadSquared and Lusha on hold | `docs/PHASE_2_SOURCE_ASSESSMENT.md`, `docs/SOURCE_REGISTER.md` v1.4.1, `docs/PHASE_2_COHORT_STATUS_AND_BATCH_PLAN.md`, `docs/PROJECT_STATUS.md` | CI passed on `d8bec59` | `d8bec59` | PR #13 | Merged | Vercel production green | Begin Phase 2 Batch 3 |
| 15 Nov 2026, 10:45 | Phase 2 Batch 3: Remediation & Merge | Remediated PR #14 (Hunter.io hold, 17 plans, 15 integrations [13 verified, 2 claimed], 71 claims, 35 negative tests); merged PR #14 into `main` | `data/research/batch-3/*`, `docs/*`, `scripts/*` | CI run #108 passed on `main`, all 184 tests passed | `e6bf5a6` | PR #14 | Merged | Vercel production green | Reconcile project documentation and prepare Batch 4 |
| 15 Nov 2026, 11:15 | Post-Batch 3 Status Reconciliation | Reconciled project status, roadmap, cohort plan, source assessment, and README with merged Batch 3 state and 30-product universe metrics (13 profiled, 13 eligible, 3 held, 1 gated; 78 hostnames) | `docs/*`, `README.md` | All 184 regression tests, lint, typecheck, Vitest, build passed | `2932ae5` | PR #15 | Merged | Vercel production green (CI #111) | Advance to Phase 2 Batch 4 Source Eligibility Review |
| 15 Nov 2026, 12:10 | Phase 2 Batch 4: Source Eligibility Review | Conducted initial contractual-scope and source eligibility review for 6 Batch 4 candidates across 15 hostnames; submitted PR #16 | `docs/*`, `README.md` | All 184 regression tests, lint, typecheck, Vitest, build passed | `c2fab3f` | PR #16 | Open | Vercel preview green | Independent governance review |
| 15 Nov 2026, 13:00 | Phase 2 Batch 4: Legal-Scope Remediation | Completed source-grounded legal remediation of PR #16 across 7 dimensions; placed Saleshandy, Outreach, WebEngage on administrative hold (7 total holds); cleared Lemlist and ActiveCampaign conditionally for private internal research only (zero verbatim assets); maintained Brevo gate; reconciled 30-product universe metrics across docs | `docs/*`, `README.md` | All 184 regression tests, excerpt length validation, candidate ID checks | `4e236c7` | PR #16 | Open | Vercel preview green | Final evidence integrity remediation |
| 15 Nov 2026, 16:30 | Phase 2 Batch 4: Final Evidence Integrity Remediation | Completed final evidence integrity remediation of PR #16: restored exact 236-char Outreach quotation, calibrated ActiveCampaign/Lemlist terms as analytical paraphrases, instituted mandatory steering committee approval prerequisite before profiling, distinguished Factors.ai Customer Agreement vs Website Terms, reconciled canonical URLs across all docs, added 7-to-6 dimension mapping note | `docs/*`, `README.md` | All 184 regression tests, excerpt length validation, candidate ID checks, Vitest (27 tests), build passed | `3c62810` | PR #16 | Open | Vercel preview green | Close remaining governance defects |
| 15 Nov 2026, 17:00 | Phase 2 Batch 4: Final Governance Defects Closure | Corrected exact Lemlist quotations (§4.3.6.3(k), §1.5), corrected 7-to-6 dimension mapping (Internal Comparative Analysis under Factual Storage), bumped Source Register to v1.4.2, reconciled canonical Outreach legal URLs across cohort plan and project status | `docs/*`, `README.md` | Excerpt length check (0 violations), candidate ID check (0 mismatches), Vitest (27 tests), 184 regression tests, build green | `c9a48c5` | PR #16 | Open | Vercel preview green | Reconcile hostname permission matrix |
| 15 Nov 2026, 17:15 | Phase 2 Batch 4: Hostname Permission Matrix Reconciliation | Reconciled Table 5 in `docs/PHASE_2_SOURCE_ASSESSMENT.md` across all 15 Batch 4 hostnames and hunter.io with Source Register v1.4.2; eliminated stale factual storage approvals for administrative hold candidates | `docs/PHASE_2_SOURCE_ASSESSMENT.md`, `docs/PROJECT_STATUS.md` | 15-hostname consistency audit (0 errors), excerpt scan (0 violations), candidate ID check (0 mismatches), Vitest (27 tests), 184 regression tests, build clean | `e58ac3a` | PR #16 | Open | Vercel preview green (CI #43709672155) | Resolve Manual Research subactivity and legal citations |
| 15 Nov 2026, 22:45 | Phase 2 Batch 4: Final Governance & Legal Citation Remediation | Decoupled Human Viewing and Manual Recording within canonical Dimension 1 across all 15 Batch 4 hostnames; corrected legal section citations for Saleshandy (§6, §12), Outreach (Your Responsibilities, Software and Updates), WebEngage (§3.8), and Factors.ai (Website Terms §4, Customer Agreement §2.2(viii)); reconciled Factors.ai commercial republication to Restricted; confirmed Steering Committee approval applies solely to internal research storage | `docs/*`, `README.md` | 15-hostname subactivity audit, legal citation check, excerpt length check (0 violations), candidate ID check (0 mismatches), Vitest (27 tests), 184 regression tests, build clean | `f5102be` | PR #16 | Open | Vercel preview green (CI #43739837083) | Resolve permission vocabulary, Outreach citation, and 41-hostname matrix |
| 15 Nov 2026, 23:25 | Phase 2 Batch 4: Final Consistency Closure | Formally defined Conditional permission state in Source Register §1.2; bumped to v1.4.3; calibrated Outreach legal citation in Source Assessment §3.3; reconciled Table 5 to 41 hostnames by adding legal.hubspot.com; reconciled docs.factors.ai Manual Research across docs; merged PR #16 | `docs/*`, `README.md` | 41-hostname matrix audit, permission vocabulary check, excerpt scan, Vitest (27 tests), 184 regression tests, build clean | `8813662` | PR #16 | Merged | Vercel production green | Advance to Phase 2 Batch 5 Manual Profiling |
| 16 Nov 2026, 00:30 | Phase 2 Batch 5: Manual Product Profiling | Profiled 7 products in Workflow Automation & Analytics (Zapier, n8n, Workato, PostHog, Amplitude, Plausible Analytics, June.so); delivered 27 pricing plans, 21 integrations, 7 India suitability records, 51 sources across 13 hostnames, 139 fact claims (108 verified against source, 9 partially supported, 22 unable to verify); authored report, audit manifest, validator, and 46-test regression suite | `data/research/batch-5/*`, `scripts/*batch_5*`, `docs/*BATCH_5*`, `docs/*` | All 223 regression tests passed (46 Batch 5 tests), lint clean, typecheck green, Vitest (27 tests), build green | `7091681` | PR #17 | Implemented, awaiting review | Vercel preview green | Submit PR for review |
| 16 Nov 2026, 22:45 | Phase 2 Batch 5: Final Evidence & Governance Reconciliation | Resolved June Inc. vs June Technology Inc. corporate identity; audited 52 generic source_section anchors (34 discrete subsections, 18 page-level fallbacks); expanded Batch 5 regression suite to 51 tests; reconciled documentation metrics across all docs | `data/research/batch-5/*`, `scripts/*batch_5*`, `docs/*` | All 235 regression tests passed (51 Batch 5 tests, 22 Batch 1, 52 Batch 2, 35 Batch 3, 27 Public Signals, 48 Buyer Pain), lint clean, typecheck green, Vitest (27 tests), Next.js build green (CI runs #43915733392, #43915745794 passed) | `238a839` | PR #17 | Implemented, awaiting review | Vercel preview green | Complete documentation consistency closure |
| 17 Nov 2026, 23:06 | Phase 2 Batch 5: Documentation Consistency Closure | Reconciled stale test count references across docs/PROJECT_STATUS.md (lines 88, 313, 319) and docs/PHASE_2_BATCH_5_MANUAL_PRODUCT_PROFILES.md (QA section); preserved historical 223/46-test milestones while recording verified 235-test (51 Batch 5) baseline | `docs/PROJECT_STATUS.md`, `docs/PHASE_2_BATCH_5_MANUAL_PRODUCT_PROFILES.md` | All 235 regression tests passed (Batch 1: 22, Batch 2: 52, Batch 3: 35, Batch 5: 51, Public Signals: 27, Buyer Pain: 48), Vitest (27 tests), lint clean, typecheck green, build green | `61ccb8f` | PR #17 | Implemented, awaiting review | Vercel preview green (CI #44138966031, #44138977757) | Await PR review and merge approval |
| 17 Nov 2026, 23:30 | Phase 2 Batch 5: Merge & Production Deployment | Merged PR #17 into `main` via merge commit `cfbb263`; delivers 7 verified manual profiles in Workflow Automation & Analytics (Zapier, n8n, Workato, PostHog, Amplitude, Plausible Analytics, June.so); 27 plans, 21 integrations, 7 India suitability records, 51 sources, 139 fact claims; 20/30 universe profiled (66.7%) | `data/research/batch-5/*`, `scripts/*batch_5*`, `docs/*` | All 235 regression tests passed, Vitest (27 tests), lint clean, typecheck green, production build green (CI #44143130479) | `cfbb263` | PR #17 | Merged | Vercel production green | Reconcile post-merge governance docs |
| 18 Nov 2026, 21:35 | Post-Batch 5 Merge Status Reconciliation | Reconciled project status, roadmap, README, and PR #17 description with merged Batch 5 state (commit `cfbb263`); updated active milestone to Phase 1 exit activities and Software Catalogue MVP data architecture planning | `docs/PROJECT_STATUS.md`, `docs/ROADMAP.md`, `README.md` | All 235 regression tests passed, Vitest (27 tests), lint clean, typecheck green, build green | `744d828` | PR #18 | Merged | Vercel production green (commit `78d71af`) | Advance to Phase 3A Data Architecture Audit |
| 18 Nov 2026, 23:35 | Phase 3A: Data Architecture Audit | Technical audit of Next.js 16 app and research data architecture; established build-time static JSON module pattern (Option 1), codified canonical 5-state publication taxonomy, decoupled verification from publication clearance, and defined 7 mandatory Phase 3B security test gates; deliverable `docs/DATA_ARCHITECTURE_AUDIT.md` | `docs/DATA_ARCHITECTURE_AUDIT.md` | All 235 regression tests passed, Vitest (27 tests), lint clean, typecheck green, build green (PR run #149, #44364400357; merge push run #150, #44365850366) | `709ff09` | PR #19 | Merged | Vercel production green | Phase 3B implementation |
| 20 Nov 2026, 20:30 | Phase 3B Preflight: Field-Level Publication Eligibility Audit | Conducted comprehensive publication eligibility and data-readiness audit across all 992 primary research records; mapped 78 Source Register hostnames; established zero published records initial baseline | `docs/PHASE_3B_PUBLICATION_ELIGIBILITY_PREFLIGHT.md` | All 235 regression tests passed, build clean | `3966c4b` | PR #21 | Merged | Vercel production green | Reconcile post-PR #19 documentation |
| 20 Nov 2026, 21:00 | Post-PR #19 Merge Reconciliation | Reconciled project status, roadmap, and canonical handover documents with Phase 3A completion | `docs/PROJECT_STATUS.md` | All 235 regression tests passed, build clean | `2ac31ad` | PR #20 | Merged | Vercel production green | Execute Phase 3B publication pipeline |
| 20 Nov 2026, 21:45 | Phase 3B: Publication Pipeline, Normalization & Security Gates | Implemented build-time sanitizer, governance manifest with zero clearances, Source Register resolver, in-memory normalization across Batches 1, 2, 3, 5, typed accessors, production artifact scanner, and 7 mandatory security acceptance gates | `src/*`, `scripts/*`, `docs/*` | All 235 regression tests passed, 60 Vitest tests passed, artifact scan passed, production build clean | `c8d19c2` | PR #22 | Implemented, awaiting review | Vercel preview green | Independent governance review |
| 21 Nov 2026, 00:20 | PR #22 Remediation: Security, Normalization & Core Consolidation | Remediated PR #22 defects: bound affirmative clearances to exact entity/field/claim/source/Dimension 6 Allowed; removed company_type; omitted unapproved pricing fields; corrected historical normalizers (API/trial enums, INR/GST, 71/7 verification); consolidated shared .mjs core; redesigned Gates 1, 5, 7 with positive-path synthetic fixtures; strengthened scanner | `src/*`, `scripts/*`, `docs/*` | All 235 regression tests passed, 77 Vitest tests passed (19 files), artifact scan passed, full build clean | `ca2c0ce` | PR #22 | Open (Awaiting review) | Vercel preview green | Independent review sign-off |
| 21 Nov 2026, 15:30 | PR #22 Final Edge-Case Closure | Resolved review refinements: fail-closed evidence validation rejecting undefined and non-nullable null target values; legitimate null validation for nullable fields; tri-state API availability across normalizer, public types, and derivation rule; added negative and positive edge-case tests; reconciled documentation | `src/lib/governance/manifest.mjs`, `src/lib/normalization/*`, `src/types/catalogue.ts`, `src/lib/__tests__/*`, `docs/*` | All 235 regression tests passed, 97 Vitest tests passed (19 files), artifact scan passed, full build clean; CI run #171 passed (44891627050) & #168 (44883584677); Vercel deployment 5LMioU9EJ46g8tQ5mTncE43MZ2f4 & EGqb3TH8CCWvyWNx2AK9Hz9odeK1 (Ready) | `f2b1846` | PR #22 | Open (Awaiting review) | Vercel preview green | Independent review sign-off |
| 21 Nov 2026, 16:45 | PR #22: Field-Specific Null Validation & CI Metadata Reconciliation | Replaced generic null-token matching with field-specific null confirmation rules (`validateFieldSpecificNullClaim`); added 6 negative and positive regression tests in Gate 3 preventing false-positive acceptance of claims containing "contact", "custom", "none", "quote" documenting concrete prices, active URLs for null doc URLs, or mismatched null justifications; reconciled CI workflow run number 171 (run ID `44898295146`), prior run number 170 (run ID `44891897609`), and Vercel deployment ID `Cw2MweCrgrx6g7hNBaADdwgerK3L` across documentation | `src/lib/governance/manifest.mjs`, `src/lib/governance/manifest.d.ts`, `src/lib/__tests__/gate3-missing-source.test.ts`, `docs/PROJECT_STATUS.md` | All 235 regression tests passed, 103 Vitest tests passed (19 files), artifact scan passed, full build clean; CI run #171 passed (44898295146) & #170 (44891897609); Vercel deployment Cw2MweCrgrx6g7hNBaADdwgerK3L (Ready) | `1d07fff` | PR #22 | Open (Awaiting review) | Vercel preview green (`Cw2MweCrgrx6g7hNBaADdwgerK3L`) | Independent review sign-off |
| 21 Nov 2026, 18:15 | PR #22: Contradictory Null Evidence Rejection | Strengthened field-specific contradiction detection in `validateFieldSpecificNullClaim` and `containsConcretePriceToken` across all 8 nullable fields (`listed_price`, `currency`, `minimum_seats`, `usage_limits`, `annual_commitment`, `target_product_name`, `trigger_model`, `api_documentation_url`); rejects contradictory prices (CAD, AUD, USD, INR, per user per month, etc.), currency symbols/codes, minimum seats/licences/accounts, usage quotas, mandatory annual commitments, separate products, active triggers (webhooks, polling, etc.), and bare documentation domains/URLs; added 17 adversarial regression tests in Gate 3 (46 tests total, 120 total Vitest tests) | `src/lib/governance/manifest.mjs`, `src/lib/governance/manifest.d.ts`, `src/lib/__tests__/gate3-missing-source.test.ts`, `docs/PROJECT_STATUS.md` | All 235 regression tests passed, 120 Vitest tests passed (19 files), artifact scan passed, production build clean; CI run #174 passed (44905819983), #173 (44905480906); Vercel deployment 43tw53uRBy9AW3xWVnLxC5YACdLc & JAB4L6BsaUWHbNA5F7ChaYUQjJNn (Ready) | `cf8faa3` | PR #22 | Open (Awaiting review) | Vercel preview green (`43tw53uRBy9AW3xWVnLxC5YACdLc`) | Independent review sign-off |
| 21 Nov 2026, 19:30 | PR #22: Final Null Validation Precision & Documentation Reconciliation | Resolved independent review findings: closed 4 contradiction gaps in `validateFieldSpecificNullClaim` across `usage_limits` (unlimited allowances rejected as documented features), `target_product_name` (ordinary integration language destinations rejected), `trigger_model` (polling, webhooks, scheduled, event-driven/based, manual, real-time across grammatical constructions rejected), and `annual_commitment` (minimum terms / mandatory billing rejected while preserving voluntary billing frequency); added 8 expanded adversarial tests (54 Gate 3 tests, 128 total Vitest tests); reconciled research corpus accounting (1,002 records / 36 files) vs Phase 3B normalized ingestion (954 records / 32 files) and internal-only exclusions (48 records) | `src/lib/governance/manifest.mjs`, `src/lib/normalization/research_normalizer.mjs`, `src/lib/__tests__/gate3-missing-source.test.ts`, `docs/PROJECT_STATUS.md` | All 235 regression tests passed, 128 Vitest tests passed (19 files), artifact scan passed, production build clean | `7023590` | PR #22 | Merged | Vercel preview green | Independent review sign-off |
| 21 Nov 2026, 19:44 | Phase 3B: Merge & Production Deployment | Merged PR #22 into `main` via merge commit `0d235b8`; delivers secure publication pipeline, field-aware evidence validation, schema normalizer across Batches 1, 2, 3, 5, typed public accessors, production artifact scanner, and 7 mandatory security acceptance gates (54 Gate 3 tests, 128 total Vitest tests); zero-clearance production baseline verified | `src/*`, `scripts/*`, `docs/*` | All 235 regression tests passed, 128 Vitest tests passed, artifact scan passed, production build clean (CI #44912870088 / run 176 passed on main) | `0d235b8` | PR #22 | Merged | Vercel production green | Advance to Phase 3C Software Catalogue Index |
| 21 Nov 2026, 20:38 | Phase 3C: Software Catalogue Index Implementation | Implemented responsive software catalogue index interface replacing ModulePlaceholder on `/software`; added search across product name, description, capabilities, and segments; added 6 canonical GTM category filter tabs with dynamic product counts; implemented starting price formatter and verified India suitability badges; implemented intentional empty state for zero-clearance production baseline ("No software products are currently approved for publication."); decoupled internal governance types into `src/types/governance.ts` preventing sourcemap key leakage; added 30 unit/component tests (158 total Vitest tests) | `src/app/software/page.tsx`, `src/components/catalogue/*`, `src/lib/catalogue/*`, `src/types/*`, `docs/*` | All 235 regression tests passed, 158 Vitest tests passed (22 files), artifact scan passed, full build clean; CI run #177 passed (44917465587); Vercel deployment DLnLwoBqNiuK1fs1Cf7dXZFWLkXY (Ready) | `3516666` | PR #23 | Open (Awaiting review) | Vercel preview green (`DLnLwoBqNiuK1fs1Cf7dXZFWLkXY`) | Independent review sign-off |
| 21 Nov 2026, 21:15 | PR #23: Focused Review Remediation | Remediated PR #23 review findings: enforced strict pricing comparability requiring all numeric paid plans being compared to have known currency, billing interval, and billing basis (returning neutral "Pricing varies" if any comparison attribute is missing); resolved contradictory and partial India suitability status enum and boolean flag combinations to unknown while preserving consistent confirmed/not_supported states and single-attribute inputs across INR billing and GST invoicing; added 10 focused unit tests across pricing and India suitability suites; reconciled project status metadata | `src/lib/catalogue/pricing.ts`, `src/lib/catalogue/india-suitability.ts`, `src/lib/catalogue/__tests__/*`, `docs/PROJECT_STATUS.md` | All 235 regression tests passed, 168 Vitest tests passed (22 files), lint clean, typecheck green, artifact scan clean, full production build clean; CI run #180 (44921290988) passed; Vercel deployment 2vetmoFQNf5xKjetJpVKQvpyJdSL (Ready) | `ef43438` | PR #23 | Open (Awaiting review) | Vercel preview green (`2vetmoFQNf5xKjetJpVKQvpyJdSL`) | Independent review sign-off |
| 21 Nov 2026, 21:32 | Phase 3C: Merge & Production Deployment | Merged PR #23 into `main` via merge commit `0d23841`; delivers responsive software catalogue discovery interface on `/software` with client-side text search across names, descriptions, capabilities, and target segments; 6 canonical GTM category tabs with dynamic product counts; strict pricing comparability requiring complete known currency, billing interval, and billing basis across numeric paid plans; reconciled India suitability indicator badges; intentional zero-clearance empty state; 168 Vitest tests across 22 test files | `src/*`, `docs/*` | All 235 regression tests passed, 168 Vitest tests passed, artifact scan passed, full production build clean (CI run #181, 44921566471 passed); Vercel deployment 463gdBPyCqTEH5zykGb54Jbt3ZhU (Ready) | `0d23841` | PR #23 | Merged | Vercel production green (`463gdBPyCqTEH5zykGb54Jbt3ZhU`) | Advance to Publication Rights & Desk Research Pilot |
| 21 Nov 2026, 22:30 | Research Pilot: Publication Rights & Five-Product Desk Research | Executed publication rights and desk research pilot evaluating source rights across 5 products (Mautic, PostHog, Activepieces, EspoCRM, Umami) across 5 explicit rights dimensions (software licence, documentation licence, website terms, pricing data reuse, trademark/brand assets); established field-level publication recommendations; reconciled roadmap and project status | `docs/RESEARCH_PUBLICATION_RIGHTS_PILOT.md`, `docs/PROJECT_STATUS.md`, `docs/ROADMAP.md` | All 235 regression tests passed, 168 Vitest tests passed, lint clean, typecheck green, full build clean | `d03418e` | PR #24 | Open (Awaiting review) | Vercel preview green (`FMiAm7hJw3XMB7tn4RsTemqKwa7u`) | Independent governance review |
| 22 Nov 2026, 10:45 | PR #24: Publication Rights Pilot Governance Remediation | Remediated PR #24 review findings in place: reconciled publication taxonomy with canonical PublicationDecision enum and four-layer preflight governance (0 fields approved for publication); reassessed pricing republication across all 5 products under website terms and database rights; verified PostHog anonymous ($0.00005/event) vs identified ($0.000248/event) event pricing against official documentation; corrected Mautic trademark ownership to Open Source Collective and distinguished nominative fair use from licensed logo use; corrected EspoCRM Terms of Service URL (`terms-of-service/`) and competitive/AI restrictions; removed unsupported India adoption assertions and marked unverified GST/INR billing unknown; qualified Umami cookieless privacy claims as vendor architectural features; aligned all categories with 6 canonical repository categories; removed timestamp-only catalogue_metadata.json change; preserved zero-clearance manifest and empty public catalogue | `docs/RESEARCH_PUBLICATION_RIGHTS_PILOT.md`, `docs/PROJECT_STATUS.md`, `src/data/catalogue/catalogue_metadata.json` | All 235 regression tests passed, 168 Vitest tests passed, lint clean, typecheck green, artifact scan passed, full production build clean | `c73d640` | PR #24 | Open (Awaiting review) | Vercel preview green (`Fpdg6vuQyFD9oA7oSp49gtWoxm8x`) | Independent governance review |
| 22 Nov 2026 | PR #24 | Merged Publication Rights & Five-Product Desk Research Pilot (`docs/RESEARCH_PUBLICATION_RIGHTS_PILOT.md`, `docs/SOURCE_REGISTER.md`) | `docs/*` | See merged PR #24 | `ee78859` | PR #24 | Merged | — | Phase 3D implementation |
| 23 Nov 2026 | Phase 3D | Implemented `/software/[slug]` route guarding, hero overview, API status badge correction, pricing matrix, and India suitability card | `src/app/software/[slug]/*`, `src/components/catalogue/product-profile/*` | Merged to `main` across PR #25–#28 | `a589787` | PR #25–#28 | Merged | — | Phase 4 Stack Builder |
| 23–26 Nov 2026 | Phase 4.1–4.4 | Implemented and integrated Stack Builder contracts, deterministic audit engine, pricing/FX/integration compatibility, action resolution, optimization roadmap, and explanations | `src/lib/stack-builder/*`, `src/types/stack-builder.ts` | Merged to `main` across PR #29–#33 | `c296114` | PR #29–#33 | Merged | — | Phase 4.5 WP1 Foundation |
| 26 Nov 2026 | Phase 4.5 WP1 | Implemented and merged WP1A Gate 6 & Gate 8 boundary hardening, WP1B stateless orchestration adapter (`orchestrator.ts`), and WP1C editable context-derived requirement presets (`requirement-presets.ts`) | `scripts/scan_production_artifacts.mjs`, `src/lib/stack-builder/orchestrator.ts`, `src/lib/stack-builder/requirement-presets.ts`, tests | 539 Vitest tests, typecheck, lint, `next build`, Gate 6 scan passed on merge baseline | `84ba4cf` | PR #34 | Merged | — | Phase 4.5 WP2A API Route |
| 26 Nov 2026 | Phase 4.5 WP2A | Implemented and merged `POST /api/stack-builder/audit` Route Handler, client-safe allowlisted DTO projection (`audit-response.ts`), Gate 8 protection, 11 route tests, and narrow TypeScript-transpilation handling for Turbopack `.map` `sourcesContent` in Gate 6 | `src/app/api/stack-builder/audit/*`, `src/lib/stack-builder/audit-response.ts`, `scripts/scan_production_artifacts.mjs`, `src/lib/__tests__/gate6-artifact-scan.test.ts`, `src/lib/__tests__/gate8-import-boundary.test.ts`, `docs/*`, `README.md` | Typecheck, lint, 551/551 Vitest tests (37 files), `npx next build`, Gate 6 scan passed; CI run `46043537470` (`success`), PR run `46043102976` (`SUCCESS`) | `843ab63` (`36016e7`) | PR #35 | Merged | Vercel check `8K1QrYk8RnTKYFoVKMEKP8YJewH9` (`SUCCESS`) | Phase 4.5 WP2B UI |
| 28 Nov 2026 | Phase 4.5 WP2B | Implemented `/stack-builder` client workspace & preset UI (`src/components/stack-builder/*`), browser-safe contract (`client-contract.ts`), `navigation.ts` description updates, Gate 8 expansion, WP2A low-severity hardening (`route.ts` empty validation message fallback + `try/catch` parse coverage; Gate 6 `path.posix.normalize` & compiler DI test), and unit/workspace tests | `src/app/stack-builder/page.tsx`, `src/components/stack-builder/*`, `src/lib/stack-builder/client-contract.ts`, `src/config/navigation.ts`, `src/app/api/stack-builder/audit/*`, `scripts/scan_production_artifacts.mjs`, tests, `docs/*`, `README.md` | Typecheck, lint, 569/569 Vitest tests (42 files; timed out under load at 5000ms prior to remediation), `npx next build`, Gate 6 scan, and `.next/static` + `/stack-builder` HTML/RSC payload checks passed | `288d72c` | Pending PR | Reviewed (`READY AFTER FIXES`) | Local verified | Remediate H1, M1–M3, L1–L4 |
| 28 Nov 2026 | Phase 4.5 WP2B Remediation | Remediated pre-push review findings: Node/jsdom Vitest project split, `maxWorkers: 4`, scoped DOM queries & Gate 8 caching (`vitest.config.mts`, `gate8-import-boundary.test.ts`), stable ID requirement error mapping (`client-contract.ts`, `stack-builder-workspace.tsx`), synchronized preset integration toggles (`requirements-editor.tsx`), accessible `aria-invalid`/`aria-describedby`/inline quantity errors/post-audit heading focus, WCAG AA `--muted-foreground` (`#475569`), intentional `'published_catalogue'` selection, `/mo` delta & UTC FX formatting, and Gate 6 JSDoc typing + doc reconciliation | `vitest.config.mts`, `src/app/globals.css`, `scripts/scan_production_artifacts.mjs`, `src/lib/stack-builder/client-contract.ts`, `src/components/stack-builder/*`, tests, `docs/*`, `README.md` | Typecheck, zero-warning ESLint, repeated default `npm run test` (576/576 across 42 files), `npx next build`, Gate 6 scan, and `.next/static` + `/stack-builder` HTML/RSC payload checks passed | `e5d10b2`..`935ce4f` + doc commit | Pending PR | Ready for re-review | Local verified | Re-review / PR authorization |
| 28 Nov 2026 | Phase 4.5 WP2B: Stack Builder Client UI & Preset Integration | Merged PR #36 completing `/stack-builder` client UI, `client-contract.ts`, business context & budget constraint forms, editable presets/requirements/existing-stack editors, deterministic audit results presentation, accessibility hardening, Vitest workspace reliability fixes, and `.next`/RSC leakage checks. | `src/app/stack-builder/*`, `src/components/stack-builder/*`, `src/lib/stack-builder/client-contract.ts`, tests, `docs/PROJECT_STATUS.md` | CI and production artifact scans verified | — | Feature & UI milestone | Merged in PR #36 (`f88b0d9800a4820c29007c0fda0d807df74c65b1`, `2026-11-28T19:09:14Z`) | Deployed via Vercel (`Dte2YNSgJXSLExmiRE9jjfcUn1my`) | Proceed to integrated live browser acceptance |
| 29 Nov 2026 | Accelerated Public Beta Schedule | Set 28 December 2026 as the target for a controlled Public Beta; reprioritized remaining work into Stack Builder acceptance, publication/data readiness, core beta journeys, 1–2 conditional workflow blueprints, release validation, and release-candidate freeze. Preserved publication, evidence, privacy, security, and explicit release-approval gates. Existing Vercel URL only; custom-domain/DNS and WordPress changes excluded. | `docs/ROADMAP.md`, `docs/PROJECT_STATUS.md` | Verified on merge in PR #37 | — | Documentation change | Merged in PR #37 (`475ddd94222a53b5ee90a73e4a81f5ccc3ffdf1b`, `2026-11-28T19:29:17Z`) | Deployed via Vercel (`BTBBuxy97C6j1McLfA1zwHdVULpy`) | Begin integrated WP2B acceptance and launch-scope triage |
| 29 Nov 2026 | Phase 4.5.1: Integrated Stack Builder Acceptance & Accessibility Remediation | Remediated excluded-row WCAG contrast and collapsed advanced-budget validation visibility, added regression tests, and completed live Chromium acceptance across desktop & mobile viewports against the production build (`POST /api/stack-builder/audit` HTTP 200, zero console/page errors). | `src/components/stack-builder/requirements-editor.tsx`, `src/components/stack-builder/budget-constraints-form.tsx`, component tests, `docs/PROJECT_STATUS.md` | Post-merge CI Run `46265143227` (`success`); live Chromium & artifact scan verified | — | QA & remediation milestone | Merged in PR #38 (`14c0856baf0bf2c2f5674f82869498075bbdb659`, `2026-11-29T13:00:13Z`) | Deployed via Vercel (`5JHZYCyf2gwnC5FFobGPa9Jsoiac`) | Begin Phase 5A Data and Publication Readiness Audit |
| 29 Nov 2026 | Phase 5A: Data and Publication Readiness Audit | Completed source-backed audit of all 35 corpus JSON files (`992` primary records + `5` clusters), 78+5 `SOURCE_REGISTER.md` entries, `manifest.mjs` field-eligibility compatibility, and 30 universe + 4 pilot products. Zero governance clearances or public catalogue datasets modified. | `docs/PROJECT_STATUS.md`, `docs/PHASE_5A_DATA_PUBLICATION_READINESS_AUDIT.md` | Post-merge CI Run `46269515962` and Vercel `8K2Q7uL5pauHk3m6QgiaTMxQb575` succeeded | Merged to `main` (`c17a17523c7b33e662a3399959088c3949464212`, PR #39) | Audit & planning documentation | Merged & deployed | Deployed (`8K2Q7uL5pauHk3m6QgiaTMxQb575`) | Execute Phase 5B WP1 Beta Product Shortlist |
| 29 Nov 2026 | Phase 5B WP1: Public Beta Product Shortlist and Verification Feasibility | Evaluated all 20 profiled universe products, 10 unprofiled holds, and 4 pilots against `data/research/`, `docs/SOURCE_REGISTER.md`, and `manifest.mjs` (`912` shortlist governance field slots across `180` claims); recommended an 8-product shortlist across 5 categories (`Prospecting = 0`), clarified Phase 5A metrics/precedence, kept `catalogue_governance.json` (`clearances: []`) and `src/data/catalogue/*.json` (`0` records) empty, and merged PR #40 into `main`. | `docs/PROJECT_STATUS.md`, `docs/PHASE_5B_BETA_PRODUCT_SHORTLIST.md` | Post-merge CI Run `46277813972` (`success`), Vercel status `7jsQFbQVjwLka7A6VSD4pJpWxDfs` (`success`), PR #40 CI Run `46275666492` (`success`) | `196a4c4` (`e930f5c` / `0a37894`) | PR #40 | Merged | Vercel (`7jsQFbQVjwLka7A6VSD4pJpWxDfs`) | Author Phase 5B WP2A Human/Legal Rights Decision Packet |
| 29 Nov 2026 | Phase 5B WP2A: Human/Legal Rights Decision Packet | Authored documentation-only Human/Legal Rights Decision Gate packet covering all 8 shortlisted products across 16 hostnames (verbatim Section 6 six-dimension matrices and §6.1 API posture), `Prospecting and Enrichment` `0`-candidate confirmation placeholder, evidence/metadata standards, controlled statuses (`PENDING` initial across all records), and explicit release gate blocking `Phase 5B WP2` while keeping `clearances: []` and all 5 public catalogue datasets empty; merged PR #41 into `main`. | `docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md`, `docs/PROJECT_STATUS.md` | Post-merge CI Run `46283898608` (`success`), Vercel status `5so6F8DdYHimENBq42SvXySjxT9t` (`success`), link/reconciliation checks passed | `2367fb3` (`80e3607` / `b01c4a7`) | PR #41 | Merged | Vercel (`5so6F8DdYHimENBq42SvXySjxT9t`) | Record Product Owner decision & complete `PENDING` rights decisions |
| 29 Nov 2026 | Phase 5B WP2A: Prospecting & Enrichment Product Owner Decision Record (`PENDING`) | Structured Section 3 of `docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md` to separate candidate shortlist assessments (`ZoomInfo`: `NOT_FEASIBLE_WITHIN_BETA`, `Clay`: `INSUFFICIENT_EVIDENCE`, `Apollo.io`: `FEASIBLE_ONLY_IF_PERMISSION_GRANTED`), unconfirmed Product Owner scope recommendation (`0` candidates; retained strictly as `PENDING` with blank date/rationale), future reconsideration conditions, and explicit non-legal-determination notice; reconciled `PROJECT_STATUS.md` with PR #41 merge and merged PR #42 into `main`. | `docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md`, `docs/PROJECT_STATUS.md` | Post-merge CI Run `46292253229` (`success`), Vercel status `2rxesQiBZCy1g7rHchJMEyEiUDFR` (`success`), PR #42 CI Run `46284469834` (`success`) | `42fa6bc` (`6e028fe`) | PR #42 | Merged | Vercel (`2rxesQiBZCy1g7rHchJMEyEiUDFR`) | Record PO `KEEP UNDER CONSIDERATION` direction & prepare 8-product rights workstream |
| 29 Nov 2026 | Phase 5B WP2A Follow-up: Prospecting `KEEP UNDER CONSIDERATION` & Individual Rights-Decision Workstream | Recorded Product Owner explicit direction `KEEP UNDER CONSIDERATION` for `Prospecting & Enrichment` while preserving controlled status `PENDING` (no exclusion, inclusion, or deferral) in `docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md` §3.2; authored documentation-only `docs/PHASE_5B_INDIVIDUAL_RIGHTS_DECISION_WORKSTREAM.md` organizing hostname-level decision requirements, Section 4 evidence categories & 13 metadata fields, Section 5.2 role separation & 9 scope bindings, missing evidence & documented ambiguities (`platform.zapier.com`, `api.smartlead.ai`, `Customer.io` site-assets bar, EU Directive 96/9/EC, OSS/robots.txt non-grants), Stage 0–6 execution sequence, and fail-closed stop conditions across all 8 shortlisted products (all `PENDING`); amended Stage 1 (strictly factual, non-interpretive internal evidence capture; zero enforceability/IP/legal conclusions) and Stage 2 (explicit separate Product Owner authorization for counsel vs vendor outreach naming recipient, purpose, scope, and permitted questions; zero inferred authorization) in `73349b7`; reconciled `docs/PROJECT_STATUS.md` while keeping `clearances: []`, all 5 public catalogue datasets empty, and WP2 `Blocked / Gated`; merged PR #43 into `main`. | `docs/PHASE_5B_HUMAN_LEGAL_RIGHTS_DECISION_GATE.md`, `docs/PHASE_5B_INDIVIDUAL_RIGHTS_DECISION_WORKSTREAM.md`, `docs/PROJECT_STATUS.md` | Post-merge CI Run `46294172924` (`completed` / `success`), Vercel commit status `HigPFkFpHFzWZR1nT6TBmLTG43gt` (`success`, `Deployment has completed`), PR #43 CI Run `46293747323` (`success`), Vercel Preview `3PJd1jB2gbvFhLqpaiqxjxxUPaZF` (`success`) | `554bfd6` (`24d0488` / `73349b7`) | PR #43 | Merged | Vercel (`HigPFkFpHFzWZR1nT6TBmLTG43gt`) | Reconcile status & begin Stage 1 internal packet |
| 30 Nov 2026 | Post-PR #43 Status Reconciliation | Updated `docs/PROJECT_STATUS.md` Sections B, F, G, and J to record PR #43 merge (`554bfd6`), verified CI/Vercel checks, and all 9 gate invariants; merged PR #44 into `main`. | `docs/PROJECT_STATUS.md` | Post-merge CI Run `46440795765` (`completed` / `success`), PR #44 CI Run `46294727241` (`success`) | `9c560ac` (`35f806b`) | PR #44 | Merged | Vercel preview `37tdZySwtSfhutQadQRo8B5mLy1T` | Execute Stage 0 Governance Freeze & Stage 1 Evidence Packet Assembly |
| 30 Nov 2026 | Phase 5B WP2A: Stage 0 Governance Freeze, Repository-Based Stage 1 Packet & Live Browser Addendum Attempt (PR #45) | Stage 0 governance freeze **Completed against baseline `9c560ac`** (`8` products + `Prospecting` all `PENDING`, `clearances: []`, `5` datasets empty, **Phase 5B WP2 `Blocked / Gated`**, zero outreach); **Repository-based Stage 1 evidence packet Completed** (`docs/PHASE_5B_STAGE_1_EVIDENCE_PACKET.md`, `docs/PHASE_5B_STAGE_1_COMPLETION_REPORT.md`) across all 8 products / 16 hostnames; **Live manual browser evidence addendum Not completed / Incomplete** (`2026-11-30` preflight `https://www.zoho.com/terms.html` via `browser` subagent failed: `DevToolsActivePort` `ENOENT` and missing `new_page`/`navigate_page`/`take_snapshot`/`take_screenshot`/`evaluate_script` primitives; Dim 3/4 automated HTTP fetch barred; `0` captured, `0` partial, `MEA-01`–`MEA-06`=`UNAVAILABLE`, `MEA-07` & `AMB-01`–`AMB-07`=`UNRESOLVED`); **Stages 2–6 Not started / Blocked**. | `docs/PHASE_5B_STAGE_1_EVIDENCE_PACKET.md`, `docs/PHASE_5B_STAGE_1_COMPLETION_REPORT.md`, `docs/PROJECT_STATUS.md` | CI Run `46455468688` (`COMPLETED / SUCCESS`, `1m47s`, head `7edfdcf`) & prior Run `46451270181` (`2m30s`, head `73526c4`); local `git diff --check`, governance invariants, and Batch 2/3/5 validation & regression suites (`52/52`, `35/35`, `51/51`) passed | Updated on `7edfdcf` (prior `73526c4` / `8c18fd3`) | PR #45 | `OPEN / UNMERGED` (`Implemented, awaiting review`) | Vercel Preview `Dzs8oe2DtWRkEFfSrYZQ12Bas6sc` (`SUCCESS`) & prior `2sagCBoC8XSshn3TLLFSNzB4vH8k` (`SUCCESS`) | Product Owner review (enable interactive Chrome remote debugging + full MCP navigation/reading tools or human operator browser capture for `MEA-01`–`MEA-06` vs Stage 2 routing decision) |

---

## K. Mandatory Update Protocol for Every Subsequent Task

Whenever a project milestone or task is completed:
1. **Verify against GitHub:** Inspect actual commits, PR merge status, CI workflow results (`gh run list`), and Vercel deployment status. Never document an unverified claim.
2. **Update `docs/PROJECT_STATUS.md`:**
   - Update Current Project Snapshot (Section B): main SHA, timestamp, coverage counts, and next action.
   - Update Product Universe Tracker (Section D) if product profile statuses have changed.
   - Update Source Governance Status (Section E) if new hostnames were assessed.
   - Update Active Execution (Section F) to reflect the newly active workstream.
   - Append a new dated entry to Chronological Change Log (Section J).
3. **Update Roadmap & README:** Reconcile `docs/ROADMAP.md` and the concise status section of `README.md`.
4. **Commit with Task PR:** Ensure the updated `docs/PROJECT_STATUS.md` is committed and merged alongside the task deliverables.
