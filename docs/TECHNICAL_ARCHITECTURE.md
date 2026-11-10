# Technical Architecture

**Status:** Proposed. Final framework selection is blocked on the existing GeekyGadgets website and repository audit.

## Goals

- Build a separate prototype without changing existing production.
- Deploy through GitHub and Vercel.
- Keep product facts structured and source-backed.
- Make recommendation calculations deterministic and testable.
- Separate editorial content from product data while allowing cross-linking.
- Avoid unnecessary services during validation.
- Support a future custom subdomain without forcing root-domain migration.

## Deployment

- GitHub: `subhasish-adhikary/geekygadgets-intelligence`
- Default branch: `main`, private.
- Use feature branches and pull requests.
- Import as a separate Vercel project.
- Use preview deployments for branches and pull requests.
- Keep a temporary `*.vercel.app` URL during validation.
- Add `intelligence.geekygadgets.in` only after approval.
- Do not change apex-domain or existing mail DNS records during prototype setup.

## Application layers

1. Presentation: responsive pages, catalogue search, comparison, builder, workflows.
2. Application services: catalogue query, comparison, recommendation orchestration, cost calculations.
3. Domain logic: product fit, hard constraints, ranking, stack completeness, pricing.
4. Data access: relational database and editorial CMS adapters.
5. Evidence operations: sources, fact states, verification dates, change history.
6. Analytics: consent-appropriate product events and aggregate usage.

## Proposed technology choices

Do not select a frontend framework until the existing site audit is complete. Prefer a maintainable framework already used or familiar to the owner where practical.

Proposed:
- PostgreSQL for structured product and pricing data.
- Supabase may be used as managed PostgreSQL if its security and operational fit are verified.
- Retain the existing editorial CMS if it supports the required content model.
- TypeScript for application and recommendation logic where compatible.
- Server-side validation for inputs and admin mutations.
- GA4 or a privacy-appropriate analytics provider for aggregate events.

These are recommendations, not installed dependencies.

## Domain boundaries

- Catalogue: vendors, products, categories, use cases, capabilities, plans, integrations, evidence.
- Recommendation: business context, hard constraints, suitability scoring, scenarios, costs, explanations, versioning.
- Editorial: comparisons, reviews, workflows, stack blueprints, research, authorship, publication state.
- Admin: controlled data entry, verification queues, evidence updates, audit logs.

## Recommendation data flow

1. User submits business context and budget.
2. Server validates and normalises request.
3. Recommendation service retrieves eligible products and plans.
4. Hard constraints remove non-eligible candidates.
5. Deterministic scoring ranks remaining candidates.
6. Stack assembly checks category coverage and integration compatibility.
7. Cost engine calculates totals from stored pricing assumptions.
8. Response records engine and source-data versions.
9. UI displays choices, explanations, alternatives, costs, and caveats.

An LLM must not invent vendor details or calculate prices. It may later explain an already-computed result.

## Security and privacy

- Do not commit secrets or real credentials.
- Separate preview and production environment variables.
- Enforce server-side admin access controls.
- Use least-privilege database policies.
- Keep service-role keys server-side.
- Validate and rate-limit public input endpoints.
- Avoid unnecessary personal data.
- Do not accept CRM exports, prospect lists, or customer databases in the first release.
- Define retention and deletion rules before adding accounts.
- Record consent and purpose where personal data is collected.
- Review applicable Indian privacy obligations before launch.

## Quality and observability

- Lint and type-check.
- Unit-test scoring and cost logic.
- Integration-test product and pricing queries.
- End-to-end smoke-test search, compare, builder.
- Avoid logging sensitive user inputs.
- Document analytics events.
- Review preview deployments before production promotion.

## SEO and rendering

- Prefer server-rendered or statically rendered public product, comparison, and workflow pages where supported.
- Use stable canonical URLs.
- Generate sitemap and robots directives for prototype domain.
- Apply structured data only when it accurately matches visible content.
- Do not publish thin generated filter combinations.
- Keep prototype noindex until launch approval if content is not ready.
- Audit canonical and sitemap behaviour before custom-domain launch.

## Open architecture decision

Audit the existing website framework, CMS, hosting, DNS, analytics, and SEO before selecting the application framework or migrating data.
