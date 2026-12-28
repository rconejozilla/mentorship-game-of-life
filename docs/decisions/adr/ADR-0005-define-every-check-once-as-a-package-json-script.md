---
type: "ADR"
title: "Define every check once as a package.json script"
summary: "Define the shared checks in a check script, run it through a precommit script from the git hook and through a ci script from GitHub Actions, and run the security audit only in CI."
supersedes: []
related: ["ADR-0002"]
id: "ADR-0005"
date: "2026-12-28"
status: "accepted"
superseded-by: []
approval: "Explicit user approval of the exact draft in the Copilot kata-base grilling session b41dc8ff-3763-4468-a062-968ac2d9cc1f, 2026-12-28"
content-sha256: "9cc2aa26a28a7e5b25e2cd2b5452eee55c6a9a99280e9c5ae68ea68bbd3f434e"
retirement-reason: ""
retirement-approval: ""
---

# ADR-0005: Define every check once as a package.json script

## Context

ADR-0002 requires its import rules to run in the pre-commit hook and in CI. The hook listed its checks in a shell script, and the repository had no CI. Two separate lists of checks drift apart, and katas that change a guardrail need a single place to change it. Git does not read the committed hooks unless each clone configures them.

## Decision

- `package.json` defines the checks:
  - `check`: no unresolved decision-record drafts, type-check, lint, formatting, and tests, including the tests of the repository scripts.
  - `precommit`: blocks commits on `main`, then runs `check`.
  - `ci`: runs `check`, the production build, decision-record validation, and `pnpm audit --audit-level=moderate`.
- `.githooks/pre-commit` only runs `pnpm precommit`. The CI workflow only runs `pnpm run ci` on every push and pull request, because `pnpm ci` is a built-in pnpm command.
- The `prepare` script points git at `.githooks/` on `pnpm install`.
- The security audit runs only in CI, so a newly published advisory does not block local commits. There is no automated dependency update bot.

## Alternatives

- **Separate lists in the hook and the workflow:** Each step is visible in its own file and in the CI interface. The lists drift apart.
- **`lint-staged` or a lighter pre-commit with a pre-push hook:** Faster commits. It adds a dependency or a second hook, and a commit could contain code that fails the tests.
- **Audit in the pre-commit hook:** Catches vulnerabilities earlier. It needs network access and can block every commit, including in the middle of a randori, when an advisory is published.
- **Dependabot:** Keeps `main` up to date. It opens pull requests that someone has to review regularly.
- **Husky:** Installs hooks automatically, at the cost of a dependency for a single git setting.

## Consequences

- The hook and CI cannot drift apart, and a kata changes a check in one place.
- A newcomer gets the hooks by running `pnpm install`.
- The script named `ci` must be run as `pnpm run ci`; `pnpm ci` reinstalls the dependencies instead.
- Vulnerabilities are reported only in CI, and dependencies are updated by hand.
- The pre-commit hook still runs every check on the whole project, which grows slower as the code grows.

## Eligibility

### Cost of reversal

The hook, the workflow, the contributing guide, and the guardrails skill all depend on these script names; changing them means updating each of them and every kata branch that copied them.

### Surprise without context

A contributor would reasonably expect the checks in the hook or the workflow file, an audit before each commit, or `pnpm ci` to run the CI checks.

### Trade-off

The decision favors one source of truth and uninterrupted local commits over a readable step list in CI and earlier vulnerability warnings. It sacrifices both.
