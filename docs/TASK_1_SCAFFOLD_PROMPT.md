# Task 1: Application Scaffold and CI Baseline

**Status:** Approved to execute after Task 0 architecture review  
**Goal:** Turn the documentation-only repository into a minimal, deployable Next.js application without building product modules yet.

## Mandatory pre-read

Read:
- `README.md`
- `docs/PRODUCT_REQUIREMENTS.md`
- `docs/TECHNICAL_ARCHITECTURE.md`
- `docs/ARCHITECTURE_REVIEW_TASK0.md`
- `docs/DECISIONS.md`
- `docs/WORKING_AGREEMENT.md`
- `docs/ANTIGRAVITY_WORKFLOW.md`

Follow the approved decisions in `docs/ARCHITECTURE_REVIEW_TASK0.md`. If a proposed implementation conflicts with it, stop and report rather than silently changing the architecture.

## Objective

Create the application foundation and deploy a minimal noindex placeholder to the already-connected Vercel project URL.

This is a scaffold task. Do not build the catalogue, GTM Stack Builder, comparison engine, workflow library, admin dashboard, or database integration yet.

## Approved stack

- Latest stable Next.js 16 App Router release at execution time. Do not use canary/experimental releases.
- React version compatible with the selected stable Next.js release.
- Node.js 22.x.
- npm; commit `package-lock.json`.
- TypeScript strict mode.
- Tailwind CSS 4.x.
- shadcn/ui current stable CLI.
- Zod 4.x.
- Vitest for baseline unit tests.
- React Testing Library and a DOM test environment where required.
- ESLint.
- GitHub Actions.

Defer Supabase provisioning, Supabase packages, Drizzle, authentication, Playwright E2E configuration, and all product functionality until later tasks.

## Task A: Repository and environment confirmation

1. Confirm repository and current branch.
2. Confirm Node and npm versions.
3. Confirm working tree state.
4. Inspect current Vercel project integration assumptions if visible from repository configuration.
5. Do not expose tokens or credentials in the report.

## Task B: Scaffold

Create a Next.js App Router application using `src/` directory and `@/*` import alias.

Configure:
- TypeScript strict mode.
- Tailwind CSS 4.
- ESLint using the supported Next.js configuration.
- npm scripts for `dev`, `build`, `start`, `lint`, `typecheck`, `test`, and `test:watch`.
- Zod 4.
- shadcn/ui initialisation.
- Minimal primitives only: Button, Card, Badge, Input, and Separator.
- One basic unit test proving Vitest runs.

Use supported create-next-app defaults where they match the approved architecture. Pin all resolved versions using the committed npm lockfile. Record exact installed versions in the completion report.

Do not install a package just because it appears in the proposed future architecture. Avoid unused dependencies.

## Task C: Minimal application route

Create a minimal root route for the prototype.

Requirements:
- Product name: GeekyGadgets Intelligence.
- Working description: India-first GTM technology intelligence for B2B teams.
- Basic accessible semantic page structure.
- No final homepage design or product feature implementation in this task.
- No fabricated customer logos, testimonials, product counts, metrics, pricing, or vendor claims.
- Explicitly mark the environment as a prototype.
- Set metadata to noindex/nofollow while the project remains on the temporary Vercel domain.
- Do not emit production canonical metadata pointing to `geekygadgets.in` yet.

The page can be visually minimal. The full design system and application shell are a separate task.

## Task D: Design tokens

Set up a small, reusable token foundation in global CSS:
- Light theme as default.
- White or soft-neutral surfaces.
- Dark charcoal text.
- Restrained blue/indigo primary accent.
- Neutral borders and muted text.
- Accessible focus styles.
- Consistent radius, spacing and typography basics.

Do not add dark-mode controls or elaborate decorative effects.

Avoid generic AI landing-page patterns: no gratuitous gradient meshes, glassmorphism, floating blobs, glowing orbs, oversized decorative illustrations, or excessive rounded cards.

## Task E: Testing and CI

Configure Vitest and add at least one meaningful smoke/unit test.

Create `.github/workflows/ci.yml` to run on pushes and pull requests:
1. Checkout.
2. Setup Node.js 22 with npm cache.
3. `npm ci`.
4. `npm run lint`.
5. `npm run typecheck`.
6. `npm run test` (non-watch / CI mode).
7. `npm run build`.

The CI workflow must not require Supabase or any production secret.

Do not create a Playwright deployment workflow yet. That comes after a real end-to-end journey exists.

## Task F: Vercel deployment

The repository is already associated with a Vercel project. Verify the framework/root/build settings if accessible; do not create duplicate projects.

Requirements:
- Framework: Next.js.
- Root directory: repository root.
- Install command: npm ci / Vercel default npm detection.
- Build command: npm run build / Vercel default Next.js build.
- Production branch: main.
- Feature branches / PRs: preview deployments.
- Temporary Vercel project domain only.
- No custom domain.
- No WordPress integration or DNS changes.

If Vercel project settings cannot be inspected or changed by the agent, report the exact manual setting the owner must check.

## Task G: Documentation

Update README with:
- Framework and package manager.
- Local setup commands.
- Required environment variables (if none, state that no environment variables are required for scaffold).
- Test, lint, typecheck, and build commands.
- Deployment workflow.

Add a short implementation note with the exact resolved versions and any deviations from the plan.

## Acceptance criteria

- [ ] Repository contains a valid Next.js App Router application.
- [ ] `npm ci` succeeds from a clean checkout.
- [ ] `npm run lint` passes.
- [ ] `npm run typecheck` passes.
- [ ] `npm run test` passes.
- [ ] `npm run build` passes without secrets or Supabase credentials.
- [ ] GitHub Actions CI workflow is valid.
- [ ] Temporary Vercel URL serves the minimal prototype page.
- [ ] Prototype route is noindex/nofollow.
- [ ] No production custom domain has been attached.
- [ ] No WordPress code, packages, APIs, themes, or dependencies are introduced.
- [ ] Final diff contains no secrets, unused dependencies, or generated build artifacts.

## Git instructions

- Use branch `feature/task-1-scaffold` if branch creation is available.
- Do not force-push.
- Do not merge to `main` unless the owner has explicitly requested it.
- Provide the branch and commit reference.

## Completion report

Return:
1. Repository/environment inspection results.
2. Exact framework and dependency versions.
3. Files added, modified, and deleted.
4. Scripts created.
5. CI workflow details.
6. Commands executed and exact outcomes.
7. Vercel deployment URL and deployment status.
8. Screenshots or route checks.
9. Any manual Vercel settings still required.
10. Known limitations and next recommended task.

Do not claim a check passed if it was not executed. Do not continue into Task 2.
