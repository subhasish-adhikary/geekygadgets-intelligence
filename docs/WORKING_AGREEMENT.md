# Development Working Agreement

Instructions for coding agents and contributors.

## Work style

- Start substantial tasks by inspecting the repository and relevant code.
- Do not assume framework, CMS, database, or existing website architecture.
- Produce an audit before proposing migration or rewrite.
- Reuse verified working functionality where appropriate.
- Do not invent existing functionality, data, APIs, pricing, or integrations.
- Implement only agreed scope.
- Work in small, reviewable changes.
- Report files changed, tests run, results, and remaining risks.

## Protect existing website

- This is a separate prototype.
- Do not modify existing production project, DNS, CMS, or deployment.
- Do not add production custom domain until explicitly approved.
- Do not migrate legacy content until audited and mapped.

## Engineering standards

- Use TypeScript when supported by selected framework.
- Validate all external and user input.
- Keep calculations in tested domain modules, not UI components.
- Keep product data separate from presentation.
- Make pricing assumptions explicit.
- Use accessible semantic HTML and keyboard-operable controls.
- Provide loading, empty, error, and success states.
- Avoid unnecessary dependencies.
- Do not commit secrets, tokens, service-role keys, private keys, or customer data.
- Document safe environment-variable placeholders in `.env.example`.

## Recommendation integrity

- Enforce hard constraints before scoring.
- Make prices traceable to plan records and evidence.
- Keep missing data unknown.
- Same inputs and versions must yield the same result.
- LLM output must not override deterministic engine.
- Display assumptions and reasons.

## Data integrity

- Material product claims require source and verification status.
- Keep original currency and billing basis.
- Distinguish native, API, webhook, and third-party integrations.
- Retain pricing history.
- Never label vendor-submitted data independently tested.
- Do not scrape at scale or bypass access controls.

## Quality gates

Before merge:
- Formatting and lint checks where configured.
- Type checks.
- Unit tests for affected business logic.
- Build.
- Relevant user-flow tests.
- Mobile and keyboard-accessibility review for UI changes.
- Secrets and environment review.
- Documentation updates where behaviour or architecture changes.

## Git workflow

- Keep `main` deployable.
- Use descriptive short-lived branches.
- Use focused commits.
- Use pull requests for review.
- Do not force-push shared branches.
- Do not merge failing builds.

## Required implementation report

1. Summary.
2. Files added/modified.
3. Behaviour implemented.
4. Tests and commands run.
5. Results.
6. Known limitations.
7. Deployment impact.
8. Next recommended task.
