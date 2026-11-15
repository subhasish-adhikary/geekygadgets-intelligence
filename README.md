# GeekyGadgets Intelligence

**India-first GTM technology intelligence for B2B teams.**

GeekyGadgets Intelligence helps Indian B2B SaaS companies, growth teams, and agencies discover software, evaluate total cost and fit, design practical GTM stacks, and implement connected workflows.

## Product promise

**Discover. Evaluate. Build. Implement.**

This is not another generic AI tools directory or broad startup listing site. The initial wedge is practical technology decision support for Indian B2B teams, especially teams selling to global markets.

## Initial audience

1. **Primary:** India-based B2B SaaS companies, initially around 10–200 employees, selling domestically and/or internationally.
2. **Secondary:** Growth and demand-generation agencies that standardise technology across client accounts.
3. **Later:** Early-stage technology startups building their first repeatable revenue operations.

## Product pillars

- **Software Intelligence:** Structured profiles across six core GTM categories: CRM and Revenue Operations, Prospecting and Enrichment, Sales Engagement and Outbound, Marketing Automation and ABM, Workflow Automation, and Analytics and Attribution.
- **GTM Stack Builder:** Rules-based, explainable stack recommendations based on company context, GTM motion, requirements, existing tools, and budget.
- **Comparisons:** Evidence-backed product comparisons with pricing assumptions, trade-offs, integrations, and use-case fit.
- **Workflow Intelligence:** Practical implementation blueprints showing tools, data flow, dependencies, setup effort, costs, and failure modes.
- **Research:** Original India-relevant benchmarks and technology research as evidence and audience develop.

## Prototype scope

The first validated release should contain:
- 30 manually curated product records across the six GTM categories.
- Product listing, search, and filtering.
- Product detail pages with sourced and dated facts.
- Side-by-side comparison.
- Three initial GTM stack blueprints.
- A functional, deterministic GTM Stack Builder.
- Five implementation workflow blueprints.
- An internal process for maintaining product facts and evidence.

Do not build a public vendor marketplace, user accounts, paid subscriptions, automated scraping pipeline, or AI-generated recommendations in the first release.

## Product principles

1. **Evidence before claims.** Store sources, verification dates, and confidence for material product facts.
2. **Explain recommendations.** Every stack recommendation must state why a product fits and what trade-offs exist.
3. **Respect hard constraints.** Budget caps and mandatory functional requirements cannot be overridden by a weighted score.
4. **Separate editorial from commercial.** Sponsored placement must never change independent evaluation or ranking.
5. **Do not fabricate pricing.** Distinguish vendor-confirmed prices, sourced public prices, estimates, and unknown values.
6. **India-aware, not India-only.** Include relevant global products and explain their suitability for Indian teams.
7. **Privacy by default.** Do not collect prospect lists, CRM exports, or sensitive customer data in the initial tool.
8. **Validate before scaling.** Prove repeated user value and commercial intent before expanding catalogue size or building complex infrastructure.

## Greenfield build and deployment

This is a new application built from scratch in this repository.

- GitHub: this repository is the source of truth.
- Hosting: a dedicated Vercel project.
- Prototype: use the Vercel deployment URL during development and validation.
- Production domain: only after the product is approved, connect `geekygadgets.in` to the new application.
- Legacy platform: the existing WordPress installation is not a dependency and will not be integrated with, reused, or extended. It is intended to be retired after a successful domain cutover.

Do not build a WordPress integration, reuse WordPress plugins/themes/CMS, or make changes to the current website during development.

## Documentation

- [Canonical project status and handover guide](docs/PROJECT_STATUS.md)
- [Product requirements](docs/PRODUCT_REQUIREMENTS.md)
- [Technical architecture](docs/TECHNICAL_ARCHITECTURE.md)
- [Data model](docs/DATA_MODEL.md)
- [Recommendation engine](docs/RECOMMENDATION_ENGINE.md)
- [MVP roadmap](docs/ROADMAP.md)
- [Validation plan](docs/VALIDATION_PLAN.md)
- [Phase 1 customer discovery execution plan](docs/PHASE_1_EXECUTION_PLAN.md)
- [Phase 1 public data research plan](docs/PHASE_1_PUBLIC_DATA_RESEARCH_PLAN.md)
- [Phase 1.1 public source register and permission assessment](docs/SOURCE_REGISTER.md)
- [Phase 1.1 research data dictionary and schema specification](docs/RESEARCH_DATA_DICTIONARY.md)
- [Phase 1.1 sample research dataset and data-acquisition assessment](docs/SAMPLE_RESEARCH_DATASET.md)
- [Phase 1.2 product universe and research cohort definition](docs/PHASE_1_2_PRODUCT_UNIVERSE.md)
- [Phase 1.2.3 Batch 1 manual product profiles](docs/PHASE_1_2_3_BATCH_1_MANUAL_PRODUCT_PROFILES.md)
- [Phase 1.2.3 Batch 2 manual product profiles](docs/PHASE_1_2_3_BATCH_2_MANUAL_PRODUCT_PROFILES.md)
- [Phase 1.3.1 public technology adoption signals pilot](docs/PHASE_1_3_1_PUBLIC_ADOPTION_SIGNAL_PILOT.md)
- [Phase 1.3.2 public buyer-pain signals pilot](docs/PHASE_1_3_2_PUBLIC_BUYER_PAIN_PILOT.md)
- [Phase 2 source permission assessment](docs/PHASE_2_SOURCE_ASSESSMENT.md)
- [Phase 2 cohort status and batch plan](docs/PHASE_2_COHORT_STATUS_AND_BATCH_PLAN.md)
- [Phase 2 Batch 3 manual product profiles](docs/PHASE_2_BATCH_3_MANUAL_PRODUCT_PROFILES.md)
- [Phase 2 Batch 3 evidence audit manifest](docs/BATCH_3_EVIDENCE_AUDIT_MANIFEST.md)
- [Phase 2 Batch 4 source eligibility and legal scope review](docs/PHASE_2_BATCH_4_SOURCE_ELIGIBILITY_REVIEW.md)
- [Editorial and evidence standards](docs/EDITORIAL_STANDARDS.md)
- [Decision log](docs/DECISIONS.md)
- [Development working agreement](docs/WORKING_AGREEMENT.md)
- [Production domain cutover plan](docs/PRODUCTION_CUTOVER.md)
- [Task 0 architecture review](docs/ARCHITECTURE_REVIEW_TASK0.md)
- [Task 1 scaffold review](docs/ARCHITECTURE_REVIEW_TASK1.md)
- [Task 1.1 remote sync and fixes prompt](docs/TASK_1_1_REMOTE_SYNC_AND_FIXES_PROMPT.md)
- [Task 1 scaffold prompt](docs/TASK_1_SCAFFOLD_PROMPT.md)
- [Google Antigravity development workflow](docs/ANTIGRAVITY_WORKFLOW.md)
- [Task 2 application shell implementation prompt](docs/TASK_2_APPLICATION_SHELL_PROMPT.md)

## Development workflow

- Keep `main` deployable.
- Build features on short-lived branches.
- Use Vercel preview deployments for review.
- Merge only after type checks, tests, and manual QA pass.
- Keep the temporary Vercel URL separate from the production domain until approval.
- Do not perform the domain cutover until migration checks and rollback planning are complete.

## Technical Foundation & Local Development

### Technology Stack
- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript 5 (Strict Mode enabled with `noUncheckedIndexedAccess`)
- **UI & Styling:** Tailwind CSS 4 (`@tailwindcss/postcss`), shadcn/ui (Radix UI primitives), Lucide React
- **Validation:** Zod 4
- **Testing:** Vitest 5 with `@testing-library/react` and `jsdom`
- **Package Manager:** `npm` (Node.js 22.x LTS runtime)

### Local Setup
```bash
# Clone the repository
git clone https://github.com/subhasish-adhikary/geekygadgets-intelligence.git
cd geekygadgets-intelligence

# Install dependencies cleanly
npm ci

# Start the local development server (http://localhost:3000)
npm run dev
```

### Verification Commands
```bash
# Code style and syntax linting
npm run lint

# Strict TypeScript type-checking
npm run typecheck

# Unit and smoke tests (Vitest)
npm run test

# Production build simulation
npm run build
```

### Environment Variables
For Phase 0 (Task 1 Scaffold), **no environment variables or secrets are required**. The scaffold application runs and builds fully self-contained without external services. Future placeholders are documented in `.env.example`.

### Deployment Workflow
- The repository connects directly to a dedicated Vercel project.
- Pushes to feature branches generate isolated Vercel Preview Deployments.
- Search engine indexing is prevented on the temporary prototype domain via `noindex, nofollow` metadata while allowing crawler requests in `robots.txt` so the directive can be read.
- The production domain (`geekygadgets.in`) remains completely isolated until Phase 7 cutover approval.

### Implementation Notes (Task 1 & Task 2)
- **Next.js:** `16.4.6` (App Router)
- **React / React DOM:** `19.3.0`
- **Tailwind CSS:** `4.3.3` with `@tailwindcss/postcss` and `postcss` (official PostCSS plugin integration)
- **Zod:** `4.6.7`
- **Vitest:** `5.1.0`
- **Components Installed:** `Button`, `Card`, `Badge`, `Input`, `Separator`
- **Task 2 Shell Components:** `SkipLink`, `SiteHeader`, `PrimaryNavigation`, `MobileNavigation`, `SiteFooter`, `PageContainer`, `PageHeading`, `ModulePlaceholder`
- **Task 2 Public Routes:** `/`, `/software`, `/software/[slug]`, `/compare`, `/stack-builder`, `/workflows`, `/workflows/[slug]`, `/research`, and `not-found.tsx`

## Current project state

> **Single Source of Truth:** For complete project execution history, candidate tracking, source governance registers, milestone progress, and the session handover protocol, see the canonical [Project Status Document](docs/PROJECT_STATUS.md).

**Stage:** Phase 0 (Application Foundation) and Phase 1 research pilots completed and merged into `main`. Phase 2 (Data Foundation) Batch 3 completed and merged into `main` (PR #14, commit `e6bf5a6`), followed by post-Batch 3 status reconciliation merged into `main` (PR #15, commit `2932ae5`, CI #111 passed):
- **Manual Product Profiles:** 13 of 30 products profiled (43.3% coverage) across Batch 1 (Freshsales, Clay, Instantly, Pabbly Connect, Mixpanel; PR #9), Batch 2 (Zoho CRM, Apollo.io, Smartlead.ai, Customer.io, Make; PR #12), and Batch 3 (HubSpot CRM, Pipedrive, ZoomInfo; PR #14).
- **Candidate Universe State:** 13 profiled (43.3%), 2 conditionally cleared for private internal research note-taking in Batch 4 (Lemlist [`cand_out_003`], ActiveCampaign [`cand_mkt_002`]; steering committee approval prerequisite), 7 scheduled in Batch 5 (Zapier [`cand_wrk_002`], n8n [`cand_wrk_003`], Workato [`cand_wrk_005`], PostHog [`cand_ana_001`], Amplitude [`cand_ana_003`], Plausible Analytics [`cand_ana_004`], June.so [`cand_ana_005`]), 7 candidates held on administrative factual-storage boundaries (LeadSquared [`cand_crm_004`], Lusha [`cand_pro_003`], Hunter.io [`cand_pro_004`], Saleshandy [`cand_out_004`], Outreach [`cand_out_005`], WebEngage [`cand_mkt_004`], Factors.ai [`cand_mkt_005`]) with strictly zero research records, and 1 candidate legally gated (Brevo [`cand_mkt_003`]). Total: 30 products (100.0%).
- **Public Adoption Signals Pilot:** 8 verified signals across 7 organizations in `data/research/public-signals-pilot/` (PR #10).
- **Public Buyer-Pain Signals Pilot:** 30 buyer-pain signals across 7 problem categories in `data/research/buyer-pain-pilot/` (PR #11).

**Active task:** Phase 2 Batch 4 Source Eligibility and Legal Scope Review (PR #16 on branch `research/phase-2-batch-4-source-eligibility`). Governance and evidence integrity review completed under Source Register v1.4.2 across 7 operational dimensions, establishing exact source excerpts, analytical paraphrases, and mandatory steering committee approval prerequisite before profiling.

**Next permitted action:**
1. Complete review and merge PR #16.
2. If authorized by steering committee (explicit approval prerequisite), advance to Phase 2 Batch 4 manual profiling strictly for the 2 conditionally cleared candidates (`Lemlist` [`cand_out_003`], `ActiveCampaign` [`cand_mkt_002`]) under private internal research storage constraints (zero verbatim assets).
3. Maintain administrative factual-storage holds on `LeadSquared` [`cand_crm_004`], `Lusha` [`cand_pro_003`], `Hunter.io` [`cand_pro_004`], `Saleshandy` [`cand_out_004`], `Outreach` [`cand_out_005`], `WebEngage` [`cand_mkt_004`], and `Factors.ai` [`cand_mkt_005`].
4. Retain `Brevo` [`cand_mkt_003`] profiling block until Terms of Use (Section 5.4 / 8.2) restrictions are resolved or an alternate candidate is designated.
5. Database provisioning, automated scraping, and public release of incomplete profiles remain deferred.

Unrestricted execution of detailed product profiles, database provisioning, and automated extraction pipelines remain deferred.

## License

No open-source license has been selected. The repository is private and proprietary unless the owner explicitly chooses otherwise.
