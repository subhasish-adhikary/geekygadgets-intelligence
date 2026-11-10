# GeekyGadgets Intelligence

**India-first GTM technology intelligence for B2B teams.**

GeekyGadgets Intelligence helps Indian B2B SaaS companies, growth teams, and agencies discover software, evaluate total cost and fit, design practical GTM stacks, and implement connected workflows.

## Product promise

**Discover. Evaluate. Build. Implement.**

This is not intended to be another generic AI tools directory or a broad startup listing site. The initial wedge is practical technology decision support for Indian B2B teams, especially teams selling to global markets.

## Initial audience

1. **Primary:** India-based B2B SaaS companies, initially around 10–200 employees, selling domestically and/or internationally.
2. **Secondary:** Growth and demand-generation agencies that standardise technology across client accounts.
3. **Later:** Early-stage technology startups building their first repeatable revenue operations.

## Product pillars

- **Software Intelligence:** Structured profiles for CRM, prospecting, enrichment, sales engagement, marketing automation, workflow automation, and analytics products.
- **GTM Stack Builder:** Rules-based, explainable stack recommendations based on company context, GTM motion, requirements, existing tools, and budget.
- **Comparisons:** Evidence-backed product comparisons with pricing assumptions, trade-offs, integrations, and use-case fit.
- **Workflow Intelligence:** Practical implementation blueprints showing tools, data flow, dependencies, setup effort, costs, and failure modes.
- **Research:** Original India-relevant benchmarks and technology research as evidence and audience develop.

## Prototype scope

The first validated prototype should contain:

- 30 manually curated product records across six GTM categories.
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

## Repository status

This repository is currently documentation-first. No application framework has been selected or implemented. The existing GeekyGadgets website and its production domain must remain untouched while the prototype is developed separately.

## Documentation

- [Product requirements](docs/PRODUCT_REQUIREMENTS.md)
- [Technical architecture](docs/TECHNICAL_ARCHITECTURE.md)
- [Data model](docs/DATA_MODEL.md)
- [Recommendation engine](docs/RECOMMENDATION_ENGINE.md)
- [MVP roadmap](docs/ROADMAP.md)
- [Validation plan](docs/VALIDATION_PLAN.md)
- [Editorial and evidence standards](docs/EDITORIAL_STANDARDS.md)
- [Decision log](docs/DECISIONS.md)
- [Development working agreement](docs/WORKING_AGREEMENT.md)
- [Existing WordPress site audit](docs/EXISTING_SITE_AUDIT.md)

## Development workflow

- Keep `main` deployable.
- Build features on short-lived branches.
- Use Vercel preview deployments for review.
- Merge only after type checks, tests, and manual QA pass.
- Do not connect the production custom domain until the prototype is approved.

## Current project state

**Stage:** Discovery and product specification.

**Next step:** Audit the existing GeekyGadgets website and hosting/CMS setup, then choose the application framework and build the first UI shell.

## License

No open-source license has been selected. The repository is private and proprietary unless the owner explicitly chooses otherwise.
