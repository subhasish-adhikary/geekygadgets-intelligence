# Product Roadmap

**Planning baseline:** 10 November 2026  
**Validation window:** 11 November 2026 – 8 February 2027  
Dates are planning targets, not delivery guarantees.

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
- [ ] Build a controlled public-source dataset covering candidate products, official pricing/docs, integration evidence, and India-market attributes (Phase 1.2.3 Batch 1 milestone completed on 13 November 2026 via PR #9 and merge commit `ac7847126cb085b2eab262aff56f446861efef08`, delivering verified profiles for 5 products and 44 pricing plans; broader 30-product universe dataset remains incomplete with 25 products pending future batches; see `docs/PHASE_1_2_3_BATCH_1_MANUAL_PRODUCT_PROFILES.md` and `data/research/batch-1/`).
- [x] Collect permitted public adoption signals from company-owned job pages, case studies, technical write-ups, and procurement records. Label signal types and limitations (Phase 1.3.1 Public Technology Adoption Signals Pilot completed on 14 November 2026 via PR #10 and merge commit `47d9cbb9610c28d85a54cf3d69a7bab8c527334d`, delivering 8 signals across 7 organisations and 7 sources; see `docs/PHASE_1_3_1_PUBLIC_ADOPTION_SIGNAL_PILOT.md` and `data/research/public-signals-pilot/`).
- [ ] Capture recurring buyer-pain and workflow signals from permitted public sources (Phase 1.3.2 Public Buyer-Pain Signals Pilot underway; delivering 30 verified signals across 4 approved Category C hostnames; see `docs/PHASE_1_3_2_PUBLIC_BUYER_PAIN_PILOT.md` and `data/research/buyer-pain-pilot/`).
- [ ] Produce an India B2B SaaS GTM Stack and Software Evidence Map with methodology and confidence labels.
- [ ] Obtain focused feedback and factual corrections from relevant practitioners using the research artifact.
- [ ] Offer a small number of concierge stack assessments to qualified people with an active decision need.
- [ ] Record evidence gaps, counterexamples, data-maintenance cost, and the proceed/narrow/pause decision.

**Exit:** A useful, source-backed research artifact; a tested evidence model; permitted sources that can be maintained; and enough market evidence to define or narrow the first buyer problem. Interviews and private company-stack disclosure are not prerequisites for beginning this phase.
## Phase 2: Data foundation
**Target:** 25 November–8 December
- [ ] Define categories and taxonomy.
- [ ] Define vendor, product, plan, integration, and evidence schema.
- [ ] Curate 30 products.
- [ ] Capture official sources and pricing dates.
- [ ] Create initial import and validation process.
- [ ] Agree data review and publication standards.

**Exit:** 30 usable product records with source and verification metadata.

## Phase 3: Catalogue and comparison MVP
**Target:** 9–22 December
- [ ] Build catalogue search and filters.
- [ ] Build structured product profiles.
- [ ] Build side-by-side comparison.
- [ ] Add pricing basis and evidence display.
- [ ] Add responsive and accessibility QA.
- [ ] Add product analytics events.

**Exit:** A user can discover, inspect, and compare the initial products.

## Phase 4: Stack Builder
**Target:** 23 December–5 January
- [ ] Implement business-context input.
- [ ] Implement hard constraints.
- [ ] Implement weighted suitability scoring.
- [ ] Implement cost calculations.
- [ ] Implement stack role assembly.
- [ ] Add three initial stack blueprints.
- [ ] Add explanations and alternatives.
- [ ] Unit-test recommendation and pricing logic.

**Exit:** Repeatable, explainable recommendations for initial validated use cases.

## Phase 5: Workflow intelligence
**Target:** 6–19 January
- [ ] Publish five tested workflow blueprints.
- [ ] Add architecture diagrams.
- [ ] Add implementation steps and failure modes.
- [ ] Link workflows to product records.
- [ ] Test documentation against actual product plans.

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

## Deferred

Do not build before validation: vendor self-service dashboard, subscriptions, public user reviews, startup revenue registry, acquisition marketplace, large-scale scraping, autonomous research agents, user accounts/saved stacks, public API/MCP, enterprise procurement workflows.
