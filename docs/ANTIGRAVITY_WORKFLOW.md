# Google Antigravity Development Workflow

**Role of Antigravity:** Local coding and implementation agent.  
**Role of product owner:** Approves scope, design direction, and changes before they are merged.  
**Role of ChatGPT:** Product strategy, architecture decisions, task decomposition, prompt preparation, implementation review, and debugging support.

## 1. Sources of truth

Use these in order:
1. Current user-approved direction in the project conversation.
2. Repository documentation, especially `README.md`, `docs/PRODUCT_REQUIREMENTS.md`, `docs/TECHNICAL_ARCHITECTURE.md`, and `docs/WORKING_AGREEMENT.md`.
3. Existing code and tests in this repository.
4. External documentation from official technology providers when a version-sensitive implementation detail needs verification.

If instructions conflict, stop and report the conflict rather than silently choosing.

## 2. Operating model

Work in small, bounded tasks. Do not ask Antigravity to build the entire product in one prompt.

For each task:
1. Inspect the repository and current branch.
2. Read relevant project documents.
3. Summarise current state and identify files likely to change.
4. Propose a short implementation plan.
5. Implement only the requested scope.
6. Run relevant lint, type-check, test, and build commands.
7. Inspect the final diff for unintended changes and secrets.
8. Report exact results and remaining risks.

Do not claim a test passed unless the command was actually run and its exit status was observed.

## 3. Git and deployment discipline

- GitHub repository: `subhasish-adhikary/geekygadgets-intelligence`.
- Keep `main` deployable.
- Use a feature branch for meaningful implementation work.
- Prefer focused commits with clear messages.
- Do not force-push.
- Do not commit generated build output, dependencies, credentials, or local environment files.
- Vercel is the deployment target.
- Use preview deployments for review.
- Do not add `geekygadgets.in` as a Vercel production domain until explicit launch approval.
- Do not alter the existing WordPress installation, its hosting, or DNS.
- Do not attempt to integrate with or reuse WordPress.

## 4. Scope control

- One prompt should have one main deliverable.
- Begin with discovery and an implementation plan before large code changes.
- Do not invent vendor products, pricing, integrations, testimonials, research, or functionality.
- Use clearly marked mock data only when needed for UI development.
- Keep mock data separate from verified production data.
- Do not build deferred features just because they seem useful.
- Ask for a product decision only when it blocks implementation. Otherwise record the assumption and proceed conservatively.

## 5. Engineering requirements

- Use TypeScript where supported by the chosen framework.
- Keep recommendation and pricing calculations outside UI components.
- Validate inputs at system boundaries.
- Enforce hard recommendation constraints before weighted scoring.
- Preserve unknown and unverified states.
- Keep original currency, billing basis, and pricing source.
- Add unit tests for business calculations.
- Provide loading, empty, error, and success states.
- Build responsive and accessible interfaces.
- Keep privileged keys server-side.
- Document required environment variables in `.env.example` using placeholders only.

## 6. Design requirements

- Build a credible professional B2B intelligence product, not a generic AI-generated landing page.
- Use a consistent design system, typographic hierarchy, spacing scale, and grid.
- Prioritise clarity, information density, and useful data visualisation.
- Avoid unnecessary gradients, glassmorphism, decorative blobs, excessive rounded cards, and generic AI illustrations.
- Design for desktop and mobile.
- Ensure forms, tables, filters, comparison views, and result explanations are usable.
- Use real product data only after it has been sourced and verified. Clearly label demo content.

## 7. Required completion report

Every implementation task must report:
1. What was inspected.
2. What changed.
3. Files created, modified, and deleted.
4. Commands run.
5. Exact test/build outcomes.
6. Screens or routes manually checked.
7. Known gaps and assumptions.
8. Deployment impact.
9. Recommended next bounded task.

Include a concise diff summary. Do not paste huge source files into the report unless requested.

## 8. How to collaborate on prompts

ChatGPT will provide a task-specific implementation prompt. The owner runs it in Antigravity and brings back:
- Antigravity's completion report.
- Relevant screenshots or preview URL for UI tasks.
- Test output for logic or infrastructure tasks.
- A diff summary or commit reference.

The next prompt will be based on the observed implementation, not on assumed completion.

## 9. Prompt template

Use this structure for substantial Antigravity tasks:

```text
Read README.md and the relevant documents in docs/ before acting.

Task:
[One specific outcome.]

Context:
[Why this task is being done and which product decision it implements.]

Constraints:
[What must not change; explicit exclusions.]

Process:
1. Inspect the current code and report relevant findings.
2. Propose a bounded implementation plan.
3. Implement only the agreed task.
4. Run relevant checks and inspect the final diff.

Acceptance criteria:
[Observable behaviours and testable requirements.]

Do not:
[Prohibited shortcuts, assumptions, or scope expansion.]

Completion report:
[Required structured report.]
```

## 10. First implementation sequence

1. Repository inspection and application scaffold plan.
2. Scaffold the agreed framework and verify Vercel deployment.
3. Implement the application shell and design system.
4. Implement the initial software catalogue using clearly marked seed data.
5. Establish the database schema and evidence model.
6. Build product detail and comparison experiences.
7. Implement recommendation logic and tests.
8. Connect the Stack Builder UI to the real deterministic engine.
9. Add workflows and admin data operations.
10. Run launch readiness and security checks.

The sequence can change when discovery identifies a blocker, but do not skip the initial repository inspection.
