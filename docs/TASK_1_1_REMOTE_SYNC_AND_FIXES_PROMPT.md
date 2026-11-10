# Task 1.1: Remote Branch Synchronisation and Scaffold Review Fixes

**Status:** Required before Task 1 acceptance  
**Do not proceed to Task 2.**

Read:
- `README.md`
- `docs/ARCHITECTURE_REVIEW_TASK0.md`
- `docs/ARCHITECTURE_REVIEW_TASK1.md`
- `docs/TASK_1_SCAFFOLD_PROMPT.md`
- `docs/TECHNICAL_ARCHITECTURE.md`
- `docs/WORKING_AGREEMENT.md`

## Context

Your Task 1 completion report states:
- Branch: `feature/task-1-scaffold`
- Commit: `32b73c7)
- Local checks passed.
- Vercel deployment succeeded.

However, the connected GitHub repository currently exposes only `main`. The reported branch and commit could not be resolved remotely. The implementation must be pushed to the intended repository before it can be reviewed.

## Task A: Diagnose local Git state

Run and report the exact output of:
```bash
git status --short --branch
git remote -v
git branch --show-current
git branch -vv
git log -5 --oneline --decorate
git show --stat --oneline HEAD
```

Verify:
- The working directory is the intended local repository.
- `origin` points to `https://github.com/subhasish-adhikary/geekygadgets-intelligence.git`.
- The Task 1 implementation commit exists locally.
- The branch contains the intended scaffold files.
- There are no uncommitted changes or untracked implementation files omitted from the report.

If the local branch is absent, the commit is not in this repository, or origin is different, **stop and report the discrepancy. Do not copy, cherry-pick, rebase, or push an uncertain repository state.**

## Task B: Push the existing branch safely

If Task A confirms the intended branch and commit:
1. Keep the branch name `feature/task-1-scaffold`.
2. Push it with upstream tracking:
   ```bash
   git push -u origin feature/task-1-scaffold
   ```
3. Do not force-push.
4. Do not merge into `main`.
5. Verify the remote branch and commit through GitHub.
6. Confirm the commit SHA and changed file list.

If Git reports a non-fast-forward or authentication error, stop and report the exact error. Do not use force-push as a workaround.

## Task C: Inspect Tailwind CSS 4 integration

The Task 1 report lists `@tailwindcss/turbopack`. Inspect:
- `package.json`
- `postcss.config.mjs` or equivalent PostCSS configuration
- `next.config.ts`
- `src/app/globals.css)

The current official Tailwind CSS Next.js setup uses:
- `tailwindcss`
- `@tailwindcss/postcss`
- `postcss`
- PostCSS configuration registering `@tailwindcss/postcss`
- `@import "tailwindcss";` in global CSS.

Official guide: https://tailwindcss.com/docs/installation/framework-guides/nextjs

If the existing configuration follows the supported official setup and styles compile correctly, retain it. If it depends on an unnecessary or unsupported Turbopack Tailwind package, replace it with the supported PostCSS integration. Do not change the Next.js bundler configuration without a demonstrated need.

Run lint, typecheck, tests, and production build after any change.

## Task D: Correct the temporary-domain robots policy

The report states the app uses:
- Metadata `noindex,nofollow`.
- `robots.txt` with `Disallow: /`.

This is contradictory for the stated goal: a crawler blocked by robots.txt cannot fetch the HTML to read the noindex meta directive.

For the temporary Vercel prototype:
- Allow crawlers to request the page.
- Retain `noindex,nofollow` metadata.
- Do not publish a sitemap at this stage.
- Do not emit a production canonical URL pointing at `geekygadgets.in`.
- Confirm `/robots.txt` no longer disallows the entire site.

Reference: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots  
Reference: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Robots-Tag

Do not attach or change any custom domain.

## Task E: Verify CI

After the branch is pushed:
1. Confirm GitHub Actions sees the branch.
2. Confirm the CI workflow runs on the pushed commit.
3. Inspect each job and result.
4. Fix only errors within Task 1 scope.
5. Run all checks locally again.
6. Report the GitHub Actions run URL and status.

Do not report CI as verified based only on local command success.

## Task F: Verify Vercel deployment

Inspect the Vercel project and determine whether a deployment is associated with the pushed Task 1 commit.

Verify:
- The URL is `https://geekygadgets-intelligence.vercel.app/`.
- Framework preset is Next.js.
- Root directory is repository root.
- Install/build commands are correct.
- Node runtime is 22.x.
- The deployment references the intended commit or branch.
- No custom domain is attached.

Capture a screenshot or provide a browser-verifiable route check. If Vercel cannot be accessed from this environment, report the exact manual check needed. Do not claim success without evidence.

## Acceptance criteria

- [ ] Intended local repository and origin confirmed.
- [ ] Task 1 branch pushed to GitHub.
- [ ] Remote branch and commit are visible.
- [ ] No force-push or main-branch merge.
- [ ] Tailwind 4 configuration follows supported setup and production build proves it.
- [ ] Robots policy allows crawling so noindex can be read.
- [ ] No sitemap or production canonical is emitted for the prototype.
- [ ] GitHub Actions workflow is green on the pushed commit.
- [ ] Vercel deployment is linked to the intended code state, or manual verification gap is explicitly reported.
- [ ] No production domain or WordPress integration.
- [ ] Final diff contains no secrets or unrelated changes.

## Completion report

Provide:
1. Git diagnostic results.
2. Remote branch and full commit SHA.
3. Exact files changed in this follow-up.
4. Tailwind configuration decision.
5. Robots policy before and after.
6. Local test results.
7. GitHub Actions run URL/status.
8. Vercel deployment URL, deployment commit, and verification evidence.
9. Any unresolved issue.

Do not implement Task 2. Stop after Task 1.1 and submit the report for review.
