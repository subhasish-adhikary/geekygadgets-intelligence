# Development Working Agreement

Instructions for Google Antigravity and contributors. Antigravity is the local coding/implementation agent; this conversation is used for product decisions, task prompts, and implementation review. See [ANTIGRAVITY_WORKFLOW.md](ANTIGRAVITY_WORKFLOW.md) for the operating protocol.

## Project boundary

- This is a complete greenfield application.
- Build from scratch in this repository.
- The current WordPress installation is a legacy system and is not a development dependency.
- Do not inspect, integrate with, reuse, migrate from, or depend on WordPress code, theme, plugins, page builder, CMS, database, hosting, or REST API.
- Do not modify the existing website, hosting, DNS, or WordPress installation during development.
- The only intended relationship is that the new application may receive the `geekygadgets.in` domain after it is approved.
- The legacy WordPress installation will be retired after successful main-domain cutover.

## Implementation agent

- Use Google Antigravity for local coding and implementation.
- Follow `docs/ANTIGRAVITY_WORKFLOW.md` for the inspect-plan-implement-test-report loop.
- Do not ask the agent to implement the entire product in one task.
- Bring completion reports, diffs, test output, and preview links back for review.

## Work style

- Start substantial tasks by inspecting this repository and relevant code.
- Do not assume an application framework or database has already been installed.
- Write an implementation plan before generating a large scaffold.
- Do not invent product functionality, vendor data, pricing, or integrations.
- Implement only agreed scope.
- Work in small, reviewable changes.
- Report files changed, tests run, results, and remaining risks.

## Engineering standards

- Use TypeScript where supported by the selected framework.
- Validate all external and user-provided input.
- Keep business calculations in tested domain modules, not UI components.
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
