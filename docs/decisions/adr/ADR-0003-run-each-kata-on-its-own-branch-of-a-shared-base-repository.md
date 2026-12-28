---
type: "ADR"
title: "Run each kata on its own branch of a shared base repository"
summary: "Keep main as the shared starting point, changed only through pull requests, and run each kata as a randori on a kata/NN-<approach> branch, with personal alternatives on kata/NN-<approach>-<user> and pull requests to kata branches never merged."
supersedes: []
related: []
id: "ADR-0003"
date: "2026-12-28"
status: "accepted"
superseded-by: []
approval: "Explicit user approval of the exact draft in the Copilot kata-base grilling session b41dc8ff-3763-4468-a062-968ac2d9cc1f, 2026-12-28"
content-sha256: "538afbc9a38a2c9f84b63d942931d35bb3f703be812bab28e346d924682cc493"
retirement-reason: ""
retirement-approval: ""
---

# ADR-0003: Run each kata on its own branch of a shared base repository

## Context

The repository becomes the base for code katas that explore the Game of Life in different directions, such as autonomous agents or another coding style. Katas are run as a randori: the group works together on one solution. Participants work either in this repository or in a fork. Mentors need to compare katas later, and `main` must stay a clean starting point that no kata modifies by accident.

## Decision

- `main` holds only the shared starting point. It changes only through pull requests with a passing CI check, and it cannot be force-pushed or deleted.
- Each kata lives on a branch named `kata/NN-<approach>`, where `NN` is a two-digit sequence number shared by all katas. The kata statement is in that branch's README; the README on `main` links to the kata branches on GitHub instead of listing them, and the contributing guide describes the branch rules.
- The randori commits directly to its kata branch, in this repository or in a fork. Kata branches cannot be force-pushed or deleted.
- A personal alternative lives on `kata/NN-<approach>-<user>`. Pull requests to kata branches are for discussion and are never merged.
- A local pre-commit check blocks commits on `main`. The GitHub rulesets, kept in `.github/rulesets/` and applied by `scripts/setup-repo.sh`, are the effective guarantee.

## Alternatives

- **Template repository:** Gives each participant a clean, independent copy. It loses the link to the original, so katas cannot be gathered or compared in one place, and settings such as rulesets are not copied.
- **Protected kata branches changed only through pull requests:** Keeps every change reviewed and checked by CI. It adds a working branch and a merge to every randori session, which slows down a group exercise.
- **Kata branches with per-user sub-branches (`kata/<approach>/<user>`):** Groups everything under one prefix. Git cannot store `kata/x` and `kata/x/y` at the same time, so the base branch would need another name.
- **Kata statements in a folder on `main`:** Keeps every statement in one place. Every new kata would change `main`, and a kata could not adapt its own statement.

## Consequences

- `main` stays clean and every kata starts from the same point; katas can be compared side by side.
- Kata branches accept direct pushes, so their history is not reviewed through pull requests, and CI on them only reports.
- Whoever creates a kata picks the next sequence number by hand from the existing branches; two people creating a kata at the same time could pick the same number.
- Rulesets protect only the repository they are applied to; a fork has to run the setup script itself.
- The local check can be bypassed with `--no-verify`.

## Eligibility

### Cost of reversal

Changing the model means renaming existing kata branches, rewriting the rulesets, the setup script, the README, and the contributing guide, and telling every participant with a fork.

### Surprise without context

A contributor would reasonably expect kata branches to be protected like `main`, or pull requests to them to be merged, and would find the branch names and the empty list of katas on `main` arbitrary.

### Trade-off

The decision favors a fast, low-ceremony randori and a clean shared base over reviewed history on kata branches. It sacrifices pull-request review and required CI on kata branches.
