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
- [Phase 1.3.1 public technology adoption signals pilot](docs/PHASE_1_3_1_PUBLIC_ADOPTION_SIGNAL_PILOT.md)
- [Phase 1.3.2 public buyer-pain signals pilot](docs/PHASE_1_3_2_PUBLIC_BUYER_PAIN_PILOT.md)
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

**Stage:** Phase 0 (Application Foundation) and Phase 1.1 (Public-Source-First Research Foundation) complete and merged into `main`. Phase 1.2.1 Product Universe & Research Cohort Definition is complete and merged into `main` (`docs/PHASE_1_2_PRODUCT_UNIVERSE.md`), establishing the 30-product candidate cohort across the six canonical GTM categories. Phase 1.2.2 Batch 1 Source Assessment (`docs/PHASE_1_2_2_BATCH_1_SOURCE_ASSESSMENT.md`) is complete across 15 hostnames, resulting in 13 hostnames approved for manual research (`approved_manual_only`) and 2 unresolved hostnames (`www.brevo.com` and `developers.brevo.com` classified as `unknown` pending terms verification). Phase 1.2.3 Batch 1 Manual Product Profiling and Structured Research Dataset (`docs/PHASE_1_2_3_BATCH_1_MANUAL_PRODUCT_PROFILES.md` and `data/research/batch-1/`) is completed and merged into `main` via PR #9 (merge commit `ac7847126cb085b2eab262aff56f446861efef08`), establishing verified profiles for 5 products and 44 granular pricing plans. The full 30-product research dataset remains incomplete (25 products pending subsequent research batches).

**Active task:** Phase 1.3.1 Public Technology Adoption Signals Pilot (`docs/PHASE_1_3_1_PUBLIC_ADOPTION_SIGNAL_PILOT.md`, unmapped mentions report in `docs/PHASE_1_3_1_UNMAPPED_PRODUCT_MENTIONS.md`, and `data/research/public-signals-pilot/`). Conducting controlled, manual research of publicly observable technology adoption signals (hiring requirements, technical implementation references) across India-based B2B SaaS companies and technology centers on approved hostnames (`boards.greenhouse.io`, `jobs.lever.co`, `saasboomi.org`). All records are strictly classified as `Internal only` pilot research.

**Next permitted action:**
1. Review and validate the Phase 1.3.1 Public Technology Adoption Signals Pilot dataset.
2. Advance to buyer-pain, workflow, and technology evidence mapping once the pilot methodology is validated.
3. Keep Brevo profiling blocked until its Terms of Use (`www.brevo.com/legal/termsofuse/`) can be verified.
4. Database migrations, application UI consumption, and public release of research profiles remain deferred.

Unrestricted execution of detailed product profiles, database provisioning, and automated extraction pipelines remain deferred.

## License

No open-source license has been selected. The repository is private and proprietary unless the owner explicitly chooses otherwise.
