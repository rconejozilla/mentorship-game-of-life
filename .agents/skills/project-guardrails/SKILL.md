---
name: project-guardrails
description: >
  Project-wide guardrails for this repository: pointers to the commit and
  language rules, plus the decision-record draft and main-branch rules and
  how they are enforced by git hooks.
  TRIGGER when: about to commit, or asked about this repository's guardrails.
---

## Guardrails

This project enforces four rules. Each lives in a single place; this skill
only names them and owns the rules that have no other home, plus the
mechanical enforcement shared by all of them.

1. **Commit messages** — see the `commit-conventions` skill.
2. **Language** — see the `auto-language-contract` skill.
3. **No unresolved decision-record drafts** — never commit while any file
   remains under the configured decision-records drafts directory (default
   `docs/decisions/drafts`). Resolve each draft first with the
   `decision-records` skill: `accept`, `supersede`, or `retire` it, then
   remove the original draft file (the CLI does not delete it automatically).
4. **No commits on `main`** — work on another branch; the branch model is in
   the Branches section of `CONTRIBUTING.md`.

## Mechanical enforcement

Rules 1, 3, and 4 are checked by git hooks committed in [`.githooks/`](../../../.githooks),
invoking the scripts bundled in [`scripts/`](scripts):

- `.githooks/pre-commit` runs `pnpm precommit`, which runs
  [`check-branch.mjs`](scripts/check-branch.mjs) and then `pnpm check`. The
  list of checks lives only in the `package.json` scripts, described in the
  Checks section of `CONTRIBUTING.md`; CI runs the same `check` script.
- `.githooks/commit-msg` runs [`check-commit-message.mjs`](scripts/check-commit-message.mjs).

Rule 2 (language) is a reasoning/response rule and has no mechanical check:
a git hook cannot reliably detect the language of a diff or message.

`pnpm install` points git at `.githooks/` through the `prepare` script. Both
hooks can be bypassed with `git commit --no-verify`; that is git's standard
escape hatch and is not worked around here. The GitHub rulesets and CI are
the effective guarantee on the shared repository.

Run the tests with:

```sh
pnpm test:scripts
```
