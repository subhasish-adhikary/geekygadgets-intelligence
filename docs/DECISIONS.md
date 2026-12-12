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

## D-016: WP-C1 Customer.io canonical documentation hostname registration
**Date:** 7 December 2026 | **Status:** Accepted

Include `docs.customer.io` in the registered hostname inventory (`docs/SOURCE_REGISTER.md`) and treat it as a canonical documentation hostname for future factual research where appropriate. Its terms and relevant provisions remain subject to the existing rights assessment (`ULQ-03` and related open factual questions preserved unchanged). Do not infer commercial republication permission or create publication clearance. Customer.io remains `PENDING` for individual rights clearance and `src/config/catalogue_governance.json` remains `clearances: []`.

## D-017: WP-C2 Zapier canonical documentation hostname preference
**Date:** 7 December 2026 | **Status:** Accepted

Keep `docs.zapier.com` registered as the canonical documentation hostname in `docs/SOURCE_REGISTER.md`. Prefer canonical documentation citations from `docs.zapier.com` and do not rely on `platform.zapier.com` redirect citations when the canonical documentation source is available. Preserve hostname provenance and existing source records; do not infer permission for automated extraction or commercial republication.

## D-018: WP-C3 Defer external counsel selection and engagement at prototype stage
**Date:** 7 December 2026 | **Status:** Accepted

Defer external counsel selection and engagement at the prototype stage and follow a proportionate public-source research approach:
- Consult current publicly available Indian laws, government notifications, official guidance, vendor terms, and official product documentation.
- Record source URLs and verification dates, use original wording for product descriptions and comparisons, and link to original vendor sources where practical.
- Avoid reproducing vendor marketing paragraphs, proprietary images, screenshots, or logos without an appropriate basis.
- Provide a public contact channel for factual corrections, rights concerns, and removal requests once supplied, and assess credible complaints to correct or remove disputed material where appropriate.

The Product Owner supplied **logicalnerds@aol.com** on 13 December 2026 as the public contact channel for factual corrections, rights concerns, and removal requests. The address is wired into the site footer as a `mailto:` link. This does not claim legal clearance, blanket permission, or immunity from claims, does not authorize external counsel engagement or vendor outreach, and does not authorize public release of currently restricted or pending records. This decision does not claim legal clearance, blanket permission, or immunity from claims, does not authorize external counsel engagement or vendor outreach, and does not authorize public release of currently restricted or pending records.

## D-019: WP-C4 Defer legal budget and engagement structure
**Date:** 7 December 2026 | **Status:** Accepted

Defer legal budget and engagement planning: no counsel shortlist, no legal budget exercise, no fee-cap analysis, and no procurement or engagement structure. Reopen only if a specific issue makes external counsel necessary.

## D-020: WP-C5 Private evidence archive retention and working prototype priority
**Date:** 7 December 2026 | **Status:** Accepted

Retain the existing private evidence archive internally (`WP-C5`). Do not share it externally, package it for counsel, or commission supplemental captures; revisit only if a concrete issue requires additional evidence.

Active execution priority shifts from extended governance clarification to building and validating an end-to-end working product prototype (`Discover. Evaluate. Build. Implement.` across `/software`, `/software/[slug]`, `/compare`, and `/stack-builder`). Public catalogue datasets (`src/data/catalogue/*.json`) must not be populated with restricted or pending internal research records; clearly labelled synthetic demonstration fixtures may power the prototype interface where verified cleared records are unavailable. Production domain (`geekygadgets.in`), DNS, WordPress, and formal production release changes remain unauthorized.
