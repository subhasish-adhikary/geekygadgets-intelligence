# Task 2: Design System and Public Application Shell

**Status:** Ready to execute after Task 1 PR #1 was merged into `main`  
**Goal:** Replace the engineering placeholder with a coherent, responsive public application shell and establish the first usable visual system.  
**Implementation agent:** Google Antigravity  
**Scope:** Presentation and route structure only. No data layer or product functionality.

## 1. Mandatory pre-read

Read these files on the current `main` branch before changing code:

- `README.md`
- `docs/PRODUCT_REQUIREMENTS.md`
- `docs/TECHNICAL_ARCHITECTURE.md`
- `docs/ARCHITECTURE_REVIEW_TASK0.md`
- `docs/DECISIONS.md`
- `docs/WORKING_AGREEMENT.md`
- `docs/ANTIGRAVITY_WORKFLOW.md`
- `docs/ROADMAP.md`
- `docs/EDITORIAL_STANDARDS.md`

Respect the accepted architecture and product boundaries. If current code or documentation conflicts with this task, report the conflict before making a scope-changing decision.

## 2. Git and repository checks

1. Confirm the repository is `subhasish-adhikary/geekygadgets-intelligence`.
2. Fetch the latest remote references and update the local `main` with a fast-forward only.
3. Confirm the merged Task 1 scaffold is present on `main`.
4. Confirm the working tree is clean before creating a branch.
5. Create and work on `feature/task-2-app-shell`.
6. Do not work directly on `main`, force-push, or merge the branch.
7. Keep commits focused and push the branch for a Vercel Preview Deployment and pull request.

If the branch already exists, inspect it before reusing it. Do not discard uncommitted work.

## 3. Objective and boundaries

Create the public-facing application shell for GeekyGadgets Intelligence.

The task includes:
- A consistent global visual system based on the approved design direction.
- A responsive site header, desktop navigation, mobile navigation, and footer.
- Shared page layout and heading components.
- A credible homepage that communicates the product's actual purpose.
- Initial public route shells for the modules already defined in the PRD.
- Accessible navigation, active-route indication, keyboard behaviour, and focus states.
- Useful static empty/placeholder states until real product data and functionality are built.
- Route-level metadata that remains within the prototype's noindex policy.

This task does **not** include:
- Supabase provisioning, database schema, migrations, or data access.
- Authentication, user accounts, sessions, or the admin area.
- Product/vendor records, sample catalogue entries, pricing, comparisons, or integrations.
- Search/filter logic, a functional comparison tool, or GTM Stack Builder calculations.
- Workflow execution or a CMS.
- Forms that appear functional but do not submit to a real service.
- Analytics, paid plans, vendor submissions, scraping, AI features, or external APIs.
- Production-domain, DNS, or WordPress changes.

Do not create an `/admin` route yet. It is intended to be protected and must wait for the authentication and authorisation design.

## 4. Approved design direction

### Visual principles

Build a compact, high-quality B2B technology intelligence interface. It should feel closer to a serious software research and decision-support product than a generic SaaS landing-page template.

- Light theme only for this task. Do not add a dark-mode toggle.
- White and soft-neutral surfaces.
- Dark charcoal/slate text with strong readable contrast.
- Restrained blue/indigo accent, consistent with the existing token direction.
- Clear typographic hierarchy and deliberate whitespace.
- A consistent spacing scale, restrained border treatment, and modest corner radius.
- Strong alignment and a predictable responsive grid.
- Use the existing Geist font setup unless inspection reveals a concrete problem.
- Use Lucide icons only when they clarify meaning. Do not decorate every heading or card with an icon.
- Prefer typography, layout, and useful information structure over illustration.

Avoid:
- Gratuitous gradient backgrounds or gradient text.
- Glassmorphism, glowing orbs, floating blobs, and decorative mesh backgrounds.
- Excessive shadows, over-rounded cards, and oversized empty hero sections.
- Arbitrary animated effects, parallax, or scroll-triggered decoration.
- Fake dashboards, invented metrics, decorative charts, and fabricated social proof.
- Unnecessary external image assets or stock imagery.

### Design tokens

Inspect the existing Tailwind v4 CSS variables and reuse or refine them instead of adding a second token system.

Provide a documented and consistent foundation for:
- Background, surface, foreground, muted text, border, input, primary, secondary, accent, and destructive colours.
- Body, heading, and monospaced/metadata typography.
- Content widths and responsive page gutters.
- Spacing, radii, and focus-ring treatment.

Do not introduce a new styling library. Keep Tailwind CSS 4 and the existing shadcn/ui foundation.

### Layout guidance

- Use a central content container with a sensible maximum width, consistent page gutters, and no horizontal overflow.
- Header navigation should remain usable on desktop and mobile.
- Main content should have a clear reading width and consistent section spacing.
- Footer should contain only real navigation destinations and concise product positioning. Do not invent legal, social, or contact links.
- Use semantic HTML landmarks and a skip-to-content link.

## 5. Navigation and shared components

Create only the abstractions required by the actual UI. Suggested component responsibilities:

- `SiteHeader`: brand wordmark and primary navigation.
- `PrimaryNavigation`: navigation links for the public modules.
- `MobileNavigation`: accessible mobile menu with working open/close behaviour.
- `SiteFooter`: concise product description and valid internal links.
- `PageContainer`: consistent page width and horizontal gutters.
- `PageHeading`: reusable title, description, and optional eyebrow.
- `ModulePlaceholder` or equivalent: a consistent and honest empty state for modules that have not been implemented.

Navigation destinations:

| Label | Route |
|---|---|
| Software | `/software` |
| Compare | `/compare` |
| Stack Builder | `/stack-builder` |
| Workflows | `/workflows` |
| Research | `/research` |

Requirements:
- Use Next.js `Link` for internal navigation.
- Indicate the active route and active section accessibly.
- The mobile menu must expose its expanded/collapsed state and have an accessible name.
- Ensure it can be operated by keyboard and closes after a navigation selection.
- Do not add dead links, fake sign-in controls, or placeholder buttons without a real action.
- Keep client-side JavaScript limited to interactions that require it. Prefer Server Components for static page content.

## 6. Public route shells

Implement the following public routes using the shared shell. Use route-specific page titles and concise descriptions grounded in the PRD.

### `/` . Home

Communicate the product promise: **Discover. Evaluate. Build. Implement.**

Suggested content structure:
1. A concise hero explaining that GeekyGadgets Intelligence helps India-based B2B teams choose GTM software, understand fit and cost, and plan connected workflows.
2. Clear primary navigation into the product modules.
3. Four product-pillar sections/cards:
   - Software Intelligence.
   - Product Comparisons.
   - GTM Stack Builder.
   - Workflow Intelligence.
4. A short explanation of the India-aware evaluation lens, framed as evaluation dimensions rather than claims about products. Examples include billing currency, pricing basis, GST invoice availability, support region, local data coverage, and integration type.
5. A restrained footer.

Use original, factual copy. Do not add counts, savings claims, ratings, customer logos, testimonials, partner logos, or benchmark figures.

### `/software`

Create the software catalogue page shell with:
- A page title and description explaining the catalogue's purpose.
- An honest empty state stating that verified product profiles are being prepared.
- No fake product cards, filters, search box, categories with invented counts, or sample records.

### `/software/[slug]`

Create a reusable product-profile route structure, but do not invent a product or product facts. Since there is no catalogue data source yet, show a clear unavailable/not-yet-published state for the requested profile. Keep this page ready to accept structured data in a later task.

### `/compare`

Create the comparison module page shell with:
- A clear explanation of the intended comparison job.
- An honest empty state explaining that comparisons will be available once verified catalogue records exist.
- No pretend comparison controls or fabricated feature/pricing matrices.

### `/stack-builder`

Create the Stack Builder introduction page shell describing the intended inputs and outputs from the PRD: business context, GTM motion, budget, existing tools, constraints, tool fit, cost assumptions, alternatives, and implementation sequence.

Do not build a form, recommendation logic, or pretend result. Make the unavailability of the interactive builder explicit.

### `/workflows`

Create the workflow library page shell with an honest empty state. Do not publish fabricated workflow guides or tools.

### `/workflows/[slug]`

Create a reusable workflow detail page structure or an honest not-yet-published state. Do not invent a workflow, implementation instructions, tested outcome, or tool compatibility claim.

### `/research`

Create the research landing page shell. State that original research and India-relevant benchmarks will be published when supported by sufficient evidence. Do not invent reports, market statistics, survey findings, or benchmarks.

### Route consistency

- Use the same header, footer, content width, spacing, and heading patterns across all public routes.
- Use clear headings and useful explanatory copy, not a blank page with a generic "Coming soon" line.
- Make every route render without runtime errors.
- Use `not-found.tsx` for genuinely unknown routes.
- Do not create a route that implies an implemented function where only a static shell exists.

## 7. Metadata and indexing safeguards

The prototype must remain non-indexable.

- Preserve the root-level `noindex, nofollow` metadata.
- Preserve `robots.txt` access so crawlers can read the noindex directive.
- Do not add a sitemap.
- Do not emit a canonical pointing to `geekygadgets.in` or another production URL.
- Do not add structured data for products, reviews, software, or research that does not exist.
- Do not add Open Graph claims or share images that misrepresent the product.
- Keep metadata specific and accurate for each route while inheriting the noindex policy.

Do not change Vercel project settings, production branch settings, custom domains, DNS, or the legacy WordPress site.

## 8. Implementation and code-quality requirements

- Inspect the current app and existing components before adding new ones.
- Preserve Next.js 16 App Router, React, TypeScript strict mode, Tailwind CSS 4, shadcn/ui, and npm.
- Do not upgrade framework or dependency versions without a specific compatibility/security reason. Explain any required change.
- Use Server Components by default.
- Use a client component only for mobile-navigation behaviour or another demonstrated interaction.
- Avoid a global client-side state library.
- Avoid premature abstractions and empty module folders.
- Keep route components small and reusable without creating a generic page-rendering framework.
- Keep content data and presentation concerns separate.
- Use accessible labels, semantic headings, visible focus states, and sufficient contrast.
- Do not suppress TypeScript, ESLint, or test errors to make checks pass.

## 9. Tests and manual QA

Keep all existing tests and CI commands working.

Add focused tests for the new shared UI where practical, especially:
- Navigation renders the correct route links.
- Active navigation state is correct for nested routes.
- Mobile navigation exposes the correct accessible state and can open/close.
- Shared empty-state components render meaningful headings and descriptions.

Do not add Playwright or a deployment E2E pipeline in this task. The architecture review explicitly defers that until critical end-to-end flows exist.

Run and report:
1. `npm ci` when dependency files have changed, otherwise explain why it was not necessary.
2. `npm run lint`
3. `npm run typecheck`
4. `npm run test`
5. `npm run build`

Manual responsive and accessibility review:
- Desktop viewport: approximately 1440px wide.
- Tablet viewport: approximately 768px wide.
- Mobile viewport: approximately 375px wide.
- Confirm no horizontal overflow.
- Verify menu interaction using keyboard.
- Verify focus visibility and logical tab order.
- Verify all navigation destinations work.
- Verify placeholder pages do not imply real catalogue/research data exists.

Capture screenshots of the homepage and at least one module page at desktop and mobile sizes.

## 10. Documentation

Update documentation only to reflect implementation that actually exists.

- Update `README.md` current project state and next step.
- Update the Phase 0 checklist in `docs/ROADMAP.md` only for items genuinely completed by this task.
- Add a short Task 2 implementation note including the routes and shared components created.
- Do not mark database provisioning, catalogue, recommendation engine, authentication, or product validation as completed.

## 11. Acceptance criteria

- [ ] A feature branch is created from the latest merged `main`.
- [ ] A coherent light-mode design system is implemented using the existing Tailwind v4 setup.
- [ ] Responsive header, desktop navigation, mobile navigation, and footer are implemented.
- [ ] Skip link, semantic landmarks, active navigation states, keyboard operation, and visible focus states work.
- [ ] Homepage communicates the approved product positioning without unsupported claims.
- [ ] All eight public route patterns in Section 6 render through the shared shell.
- [ ] Static module states are honest and do not fabricate products, prices, comparisons, workflows, metrics, or research.
- [ ] No admin route, authentication, database, API, or product business logic is introduced.
- [ ] Prototype noindex and robots behaviour remain correct; no production canonical is introduced.
- [ ] Existing and new lint, typecheck, tests, and production build pass.
- [ ] Desktop, tablet, and mobile QA is completed with screenshots.
- [ ] No production domain, DNS, WordPress, or unrelated Vercel setting is changed.
- [ ] The PR diff contains no secrets, generated build artifacts, unnecessary dependencies, or unrelated refactors.

## 12. Completion report

Return a structured report containing:

1. Starting `main` SHA and new feature branch name.
2. Short implementation summary.
3. Exact route list and shared components.
4. Files added, modified, and deleted.
5. Design tokens and responsive behaviour implemented.
6. Accessibility checks performed and any limitations.
7. Tests and commands run with exact results.
8. Desktop/mobile screenshots and Vercel Preview URL.
9. Confirmation that noindex, no custom domain, and no WordPress dependency remain.
10. Documentation updates.
11. Known issues and next recommended task.

Stop after Task 2. Do not start the database, catalogue, comparison, Stack Builder, workflow content, authentication, or admin implementation.
