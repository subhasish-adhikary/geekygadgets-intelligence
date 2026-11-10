# Task 0 Architecture Review

**Review date:** 10 November 2026  
**Reviewed artifact:** Antigravity Technical Implementation Plan & Repository Audit, v1.0.0  
**Decision:** Architecture direction approved with required revisions before Task 1.

## 1. Overall assessment

The report correctly identifies the repository as documentation-only, confirms the intended greenfield boundary, and proposes a modular Next.js/Supabase/Vercel architecture that fits a public software-intelligence product with a deterministic recommendation engine.

The proposed folder structure and test strategy are sound as a target architecture. They should be introduced progressively rather than created as empty abstractions in the first scaffold.

The technology section contains version ambiguity and a few security/data-access assumptions that must be resolved before implementation.

## 2. Approved decisions

- Next.js App Router for the public application and server-rendered content.
- TypeScript in strict mode.
- Tailwind CSS and shadcn/ui for a controlled component system.
- Supabase PostgreSQL for relational product, vendor, pricing, evidence, integration, workflow, and recommendation data.
- Zod for runtime validation.
- Vitest for unit tests and Playwright for end-to-end tests when critical flows exist.
- Vercel for hosting and deployment previews.
- GitHub Actions for CI.
- Deterministic recommendation logic isolated from UI components.
- Public anonymous browsing and stack recommendations; no public account requirement in the initial release.
- Protected internal administration for product and evidence curation when that module is implemented.

## 3. Required technology corrections

### Framework
Use the latest stable Next.js 16 App Router release available at scaffold time. Do not install Next.js 14 or 15 and do not use canary/experimental packages for the baseline.

The stable Next.js release observed during this review was 16.4.6. Pin exact resolved versions through the npm lockfile.

### Runtime and package manager
Use Node.js 22.x to match the reported local environment, subject to the Vercel runtime setting. Use npm and commit `package-lock.json`.

### Styling and components
Use Tailwind CSS 4.x, not an unresolved v3/v4 choice. Initialise shadcn/ui with its current stable CLI and keep the component theme customised to this product.

### Validation
Use Zod 4.x, not Zod 3.x.

### Database access and ORM
Defer Drizzle ORM for the initial scaffold.

Start with:
- Supabase PostgreSQL.
- Supabase JavaScript client.
- `@supabase/ssr` for Next.js server/client session-aware access when authentication is introduced.
- Supabase CLI and versioned SQL migrations for schema changes.
- Generated database TypeScript types.

Reason: a Supabase client using the user's JWT naturally participates in Postgres RLS. A direct privileged PostgreSQL connection/ORM path can bypass RLS if it is not deliberately configured. Avoid running two data-access patterns until query complexity demonstrates a need. Revisit Drizzle only with a concrete query/migration requirement and a written RLS plan.

### Server Components and Server Actions
Use Server Components and server-side service functions for read queries. Use Route Handlers for explicit HTTP endpoints. Use Server Actions primarily for validated mutations initiated by the UI. Do not use Server Actions as a general substitute for read/query architecture.

## 4. Security and data-model corrections

- Never rely on hiding admin routes in the UI as access control.
- Implement admin authorisation server-side and in database policies.
- A client-editable user metadata field must not grant admin access. Use trusted app metadata or a protected role table and corresponding RLS policy.
- Keep service-role credentials out of the browser and normal user request path.
- Public evidence queries must expose only evidence intended for publication. Internal notes, draft evidence, and unpublished claims must not become public by a broad SELECT policy.
- Keep pricing nullable where pricing is custom, hidden, or unknown. Do not force a numeric price for every plan.
- Separate GST invoice availability from tax-inclusive/exclusive pricing.
- Represent INR pricing, local support, local data coverage, and GST invoicing as separate evidence-backed facts, not an unsupported single India-fit flag.
- Avoid an unenforced polymorphic evidence foreign key without application validation or another integrity strategy.
- Treat third-party connectors, native integrations, APIs, and webhooks as different integration types.

## 5. Routing and SEO decisions

Use `/software/` and `/software/[slug]` for the public catalogue, rather than mixing `/products` and `/software` in different documents.

Recommended core routes:
- `/`
- `/software/`
- `/software/[slug]`
- `/compare/`
- `/stack-builder/`
- `/workflows/`
- `/workflows/[slug]`
- `/research/`
- `/admin/` (protected; implement after data/auth foundation)

Keep preview deployments noindex until a public launch is approved. Canonical URL configuration must be environment-aware. Do not bake a preview URL into production canonical metadata.

Public data pages can use static rendering/ISR when appropriate. Admin data and recommendations should use request-time authenticated/server-side logic as required.

## 6. CI and testing

For Task 1, establish a minimal GitHub Actions CI workflow that runs:
1. `npm ci`
2. lint
3. TypeScript type check
4. unit tests
5. production build

Set up Vitest and a small working test to prove the test runner. Add Playwright configuration when a real end-to-end journey exists; do not create a speculative preview-deployment E2E pipeline before there is a route to test.

The build must succeed without production Supabase credentials. No secrets are required for the initial application shell.

## 7. Initial design direction

- Light theme by default.
- Neutral white/off-white surfaces, dark charcoal text, restrained blue/indigo accent.
- Compact, professional B2B research interface.
- Strong typography and grid hierarchy.
- High information clarity for tables, filters, pricing, and comparisons.
- Avoid generic AI landing-page visual tropes, gratuitous gradients, glass effects, decorative blobs, and excessive rounded cards.
- Dark mode is not a Task 1 requirement.

## 8. Vercel terminology and deployment

- `main` should be the configured Vercel Production Branch.
- The production deployment may use the project's default `*.vercel.app` domain during prototype validation.
- Feature branches and pull requests receive Vercel Preview Deployments.
- Do not call the main deployment a "production preview".
- No custom production domain is to be configured until explicit launch approval.

## 9. Deferred items

Do not provision Supabase or implement authentication in Task 1 unless required to make the base scaffold function. Do not build the admin dashboard, catalogue, stack builder, full SEO system, vendor portal, subscriptions, or AI features in the scaffold task.

Do not add a strict Content Security Policy until the required scripts, fonts, analytics, and external origins are known and the policy can be tested. Basic security headers can be introduced with the application shell.

## 10. Approval

**Approved to proceed with Task 1**, subject to the revisions above.

Task 1 is limited to:
- Next.js 16 stable App Router scaffold.
- TypeScript strict configuration.
- Tailwind CSS 4.
- shadcn/ui initialisation and a minimal set of primitives.
- Zod 4.
- Vitest baseline and one passing smoke/unit test.
- ESLint and type-check scripts.
- GitHub Actions CI for lint, type-check, unit tests, and build.
- A minimal noindex placeholder route.
- Vercel deployment verification using the temporary project domain.
- Updated setup documentation.

No Supabase provisioning, production domain, WordPress integration, or complete product UI in Task 1.
