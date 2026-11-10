# Decision Log

Add new entries rather than silently rewriting earlier decisions.

## D-001: Separate GitHub repository and Vercel project
**Date:** 10 November 2026  
**Status:** Accepted

Build GeekyGadgets Intelligence in this repository and a dedicated Vercel project. Keep it independent from the existing site during development.

## D-002: Initial market wedge
**Date:** 10 November 2026  
**Status:** Accepted as validation hypothesis

Focus on India-based B2B SaaS companies and growth agencies selecting and implementing GTM technology. Include global software where relevant to Indian teams.

## D-003: Product positioning
**Date:** 10 November 2026  
**Status:** Working direction

Independent India-first GTM technology intelligence: software discovery, evaluation, stack design, and workflow implementation.

## D-004: Flagship capability
**Date:** 10 November 2026  
**Status:** Proposed

GTM Stack Builder is the intended flagship. Start with deterministic, explainable rules and structured data. An LLM must not invent product facts or prices.

## D-005: Prototype data scope
**Date:** 10 November 2026  
**Status:** Proposed

Start with 30 manually curated products across six GTM categories. Evidence quality and buyer usefulness take priority over catalogue size.

## D-006: Monetisation
**Date:** 10 November 2026  
**Status:** Proposed

Test free intelligence, affiliate relationships, qualified vendor enquiries, paid research, and implementation partnerships. Separate sponsored placement from independent recommendations.

## D-007: Greenfield technical implementation
**Date:** 10 November 2026  
**Status:** Accepted

Build the full application from scratch in this repository. Select and implement a new frontend, backend/application layer, database, content model, and deployment. No code, theme, plugin, CMS, database, hosting, or API integration from the existing WordPress installation is to be reused.

## D-008: Prototype deployment and eventual domain cutover
**Date:** 10 November 2026  
**Status:** Accepted

Use the Vercel deployment URL for development and validation. Once the new application is approved, connect the main domain `geekygadgets.in` to this Vercel project and retire the current WordPress installation after successful cutover checks.

## D-009: Privacy by default
**Date:** 10 November 2026  
**Status:** Accepted

Do not collect uploaded prospect/customer lists or CRM data in the initial release. Avoid user accounts until there is a validated need and privacy/retention design.

## D-010: Repository visibility and licensing
**Date:** 10 November 2026  
**Status:** Accepted

Repository remains private. No open-source license is granted unless the owner explicitly chooses otherwise.

## D-011: WordPress is a legacy system, not a dependency
**Date:** 10 November 2026  
**Status:** Accepted; supersedes any earlier integration/audit assumptions

The current self-hosted WordPress website is not part of the new architecture. No WordPress audit, connection, migration, content reuse, REST API integration, theme/plugin reuse, or hybrid rendering is required for prototype development. The WordPress installation will be let go after the new application is live on the main domain and the retirement checks are complete. Minimal legacy URL and DNS review may be performed at final cutover solely to avoid preventable domain, email, and search-discovery disruption; it does not create an integration dependency.


## D-012: Initial application stack
**Date:** 10 November 2026  
**Status:** Approved for Task 1

Use the latest stable Next.js 16 App Router, TypeScript strict mode, Tailwind CSS 4, shadcn/ui, Zod 4, npm, Node.js 22.x, Vitest, and GitHub Actions. Pin resolved dependencies through `package-lock.json`. Do not use canary/experimental releases in the baseline.

## D-013: Defer Drizzle and use Supabase-native access first
**Date:** 10 November 2026  
**Status:** Accepted

Start with Supabase PostgreSQL, Supabase JavaScript client, `@supabase/ssr` when session-aware server access is needed, Supabase CLI SQL migrations, and generated TypeScript types. Defer Drizzle until a concrete need and RLS-safe access plan are documented. Avoid privileged direct database access for ordinary application requests.

## D-014: Public catalogue route
**Date:** 10 November 2026  
**Status:** Accepted

Use `/software/` and `/software/[slug]` for software discovery and profiles. Do not create competing `/products` and `/software` catalogue routes.

## D-015: Task 1 scope
**Date:** 10 November 2026  
**Status:** Approved

Task 1 is limited to the application scaffold, design-token foundation, shadcn initialisation, validation/test setup, GitHub Actions CI, and a minimal noindex route deployed through the existing Vercel project URL. Do not provision Supabase, implement product modules, build the admin system, or connect `geekygadgets.in` in this task.
