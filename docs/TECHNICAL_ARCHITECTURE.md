# Technical Architecture

**Status:** Greenfield architecture proposal. No dependency on the existing WordPress installation.

## 1. Goals

- Build the entire application from scratch in this repository.
- Deploy it as an independent Vercel project.
- Keep product facts structured and source-backed.
- Make recommendation calculations deterministic and testable.
- Own the application, editorial, and product-data architecture.
- Avoid unnecessary services during validation.
- Keep the temporary prototype URL independent from the production domain.
- Support a deliberate eventual cutover to `geekygadgets.in`.

## 2. Explicit system boundary

The existing WordPress installation is a legacy system that will be retired after a successful migration/cutover.

It is **not** part of the new architecture.

Do not:
- Integrate with the WordPress REST API.
- Reuse its theme, plugins, page builder, CMS, database, or hosting.
- Depend on WordPress for authentication, content, product data, or APIs.
- Build a hybrid WordPress/Vercel frontend.
- Change the existing production website or DNS during development.

All new application functionality and content required for launch must be created and managed in this new project.

## 3. Deployment environments

### Source control
- GitHub: `subhasish-adhikary/geekygadgets-intelligence`
- Default branch: `main`, private.
- Use feature branches and pull requests.
- Keep `main` deployable.

### Vercel
- Import this repository as a dedicated Vercel project.
- Use preview deployments for branches and pull requests.
- Use the Vercel `*.vercel.app` URL for prototype development and validation.
- Keep environment variables separated between preview and production.
- Do not add `geekygadgets.in` as a production domain until the owner approves cutover.

### Final production
Once the application is complete, validated, and approved:
- Connect `geekygadgets.in` to this Vercel project.
- Connect `www.geekygadgets.in` according to the chosen canonical-host strategy.
- Configure DNS using the exact records shown by Vercel and the DNS provider.
- Preserve unrelated DNS records such as email authentication and mail routing.
- Retire WordPress hosting only after the new application is live, verified, backed up, and rollback requirements are satisfied.

## 4. Proposed application layers

1. **Presentation:** responsive pages, catalogue search, comparison, builder, workflows, research.
2. **Application services:** catalogue query, comparison assembly, recommendation orchestration, cost calculations.
3. **Domain logic:** product fit, hard constraints, ranking, stack completeness, pricing.
4. **Data access:** application database and application-owned content management.
5. **Evidence operations:** sources, fact states, verification dates, change history.
6. **Analytics:** consent-appropriate product events and aggregate usage.
7. **Admin:** authenticated operations for product, pricing, evidence, and editorial management.

## 5. Proposed technology choices

The initial stack should favour a maintainable, Vercel-compatible full-stack framework and a managed relational database.

Proposed:
- Next.js with TypeScript, subject to confirming the desired implementation approach.
- PostgreSQL for structured product and pricing data.
- Supabase may be used as managed PostgreSQL and supporting services after security and fit review.
- Application-owned content model for editorial and workflow material. A headless CMS can be introduced only if it materially improves editorial operations.
- Server-side validation for all public inputs and admin mutations.
- GA4 or a privacy-appropriate analytics provider for aggregate events.

These are architecture recommendations, not installed dependencies. Confirm the final stack before scaffold generation.

## 6. Domain boundaries

- **Catalogue:** vendors, products, categories, use cases, capabilities, plans, integrations, evidence.
- **Recommendation:** business context, hard constraints, suitability scoring, scenarios, costs, explanations, versioning.
- **Editorial:** comparisons, reviews, workflows, stack blueprints, research, authorship, publication state.
- **Admin:** controlled data entry, verification queues, evidence updates, audit logs.
- **Identity (later):** accounts and saved stacks only after user demand is validated.

## 7. Recommendation data flow

1. User submits business context and budget.
2. Server validates and normalises request.
3. Recommendation service retrieves eligible products and plans.
4. Hard constraints remove non-eligible candidates.
5. Deterministic scoring ranks remaining candidates.
6. Stack assembly checks category coverage and integration compatibility.
7. Cost engine calculates totals from stored pricing assumptions.
8. Response records engine and source-data versions.
9. UI displays choices, explanations, alternatives, costs, and caveats.

An LLM must not invent vendor details or calculate unsupported prices. It may later explain a result that has already been computed.

## 8. Security and privacy

- Do not commit secrets or real credentials.
- Separate preview and production environment variables.
- Enforce server-side admin access controls.
- Use least-privilege database policies.
- Keep privileged database keys server-side only.
- Validate and rate-limit public input endpoints.
- Avoid unnecessary personal data.
- Do not accept CRM exports, prospect lists, or customer databases in the first release.
- Define retention and deletion rules before adding accounts.
- Record consent and purpose where personal data is collected.
- Review applicable Indian privacy obligations before launch.

## 9. Quality and observability

- Lint and type-check.
- Unit-test scoring and cost logic.
- Integration-test product and pricing queries.
- End-to-end smoke-test search, compare, and builder.
- Avoid logging sensitive user inputs.
- Document analytics events.
- Review preview deployments before production promotion.

## 10. SEO and rendering

- Prefer server-rendered or statically rendered public product, comparison, and workflow pages.
- Use stable canonical URLs.
- Generate sitemap and robots directives for the temporary prototype host, with indexing policy explicitly configured.
- Apply structured data only when it accurately represents visible content.
- Do not publish thin generated filter combinations.
- Before launch, prepare URL mapping and redirects for any legacy URLs that will not have direct equivalents.
- Verify canonical, sitemap, robots, redirect, analytics, and structured-data behaviour on the production domain.

## 11. Eventual WordPress retirement

WordPress is not a runtime or data dependency. It will be decommissioned only after:
- New platform is approved and operating on the main domain.
- Required new content is available in the new system.
- Important legacy URL handling has been decided.
- A full backup/archive of the old site is retained if the owner wants it.
- DNS, email, SSL, analytics, and search-engine checks pass.
- Rollback path is understood and time-bounded.

See [Production Domain Cutover Plan](PRODUCTION_CUTOVER.md).


---

## 12. Task 0 review: implementation selections and overrides

The approved review is recorded in [ARCHITECTURE_REVIEW_TASK0.md](ARCHITECTURE_REVIEW_TASK0.md). This section supersedes conflicting earlier proposals in this document.

### Approved baseline
- Latest stable Next.js 16 App Router release at scaffold time. Do not use canary.
- Node.js 22.x and npm, with `package-lock.json` committed.
- TypeScript strict mode.
- Tailwind CSS 4.x.
- Current stable shadcn/ui CLI and customised components.
- Zod 4.x.
- Vitest for unit tests and Testing Library for component tests. Add Playwright when critical end-to-end flows exist.
- Supabase PostgreSQL as the intended relational database.
- Vercel as the application host.

### Database access
Defer Drizzle ORM for the first implementation. Start with Supabase JavaScript client, `@supabase/ssr` when session-aware Next.js access is needed, Supabase CLI migrations, and generated database types. This keeps the normal request path aligned with Supabase RLS. Reconsider Drizzle only with a concrete need and documented RLS-safe access pattern.

Do not use privileged direct database credentials for ordinary public or authenticated application reads. Service-role credentials, if ever required, remain server-only and outside normal user request paths.

### Rendering and mutation patterns
Use Server Components/server-side services for reads. Use Route Handlers for explicit HTTP APIs. Use Server Actions primarily for validated UI mutations, not as a universal read/query layer.

### Route convention
The public software catalogue uses `/software/` and `/software/[slug]`. Do not create both `/products` and `/software` as competing catalogue routes.

Core routes: `/`, `/software/`, `/software/[slug]`, `/compare/`, `/stack-builder/`, `/workflows/`, `/workflows/[slug]`, `/research/`, and protected `/admin/`.

### Security and evidence
- Public RLS policies expose only published product records and evidence specifically approved for public disclosure.
- Admin permission must be verified server-side and represented by a trusted role source; client-editable user metadata cannot grant admin.
- Pricing amount may be null when custom, unavailable, or unknown.
- GST invoice availability is separate from tax inclusion/exclusion.
- INR billing, GST invoicing, local support, and local data coverage are distinct evidence-backed facts.
- Native integrations, APIs, webhooks, and third-party connectors remain distinct.
- Do not expose internal curation notes through public evidence queries.

### Design baseline
Use light mode by default, neutral surfaces, dark charcoal text, and a restrained blue/indigo accent. The visual language should be minimal, professional, and data-oriented. Avoid generic AI landing-page tropes. Dark mode is not required for the initial scaffold.

### CI baseline
Task 1 must run `npm ci`, lint, type check, unit tests, and production build in GitHub Actions. The application shell must build without Supabase credentials. Add end-to-end Playwright automation after a meaningful user journey exists.

### Vercel deployment terminology
`main` is the Vercel Production Branch and may deploy to the project's default `*.vercel.app` domain during validation. Feature branches and pull requests use Preview Deployments. No custom production domain is configured until explicit approval.
