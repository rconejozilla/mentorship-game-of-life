# Contributing

## Development setup

Use the Node version in `.nvmrc` and the pnpm version in the `packageManager` field of `package.json` (for example, with `corepack enable`). Then install the dependencies and start the development server:

```sh
pnpm install
pnpm dev
```

`pnpm install` also enables the git hooks (see [Git hooks](#git-hooks)).

`pnpm-workspace.yaml` holds pnpm's supply-chain settings, such as installing only versions published at least one day ago.

## Branches

Never commit on `main`: it only changes through pull requests, and every kata lives on its own branch.

| Branch | Purpose | Rules on GitHub |
| --- | --- | --- |
| `main` | Shared starting point for every kata | Pull request with a passing `ci` check; no force-push or deletion |
| `kata/NN-<approach>` | One kata, worked on as a randori | Direct pushes allowed; no force-push or deletion |
| `kata/NN-<approach>-<user>` | A personal alternative to a kata | Same as `kata/*` |
| Any other name, such as `docs/<topic>` | A change proposed to `main` | None |

`NN` is a two-digit sequence number: take the next one after the existing kata branches. To start a kata, create its branch from an up-to-date `main`, write the kata statement at the top of `README.md`, commit, and push the branch. Pull requests to `kata/*` branches are for discussion and are never merged.

A kata may change the guardrails (lint, formatting, architecture, hooks, or CI) on its branch, but only by adding a decision record that supersedes the previous decision (see the `decision-records` skill).

## Commands

Run every command from the repository root.

| Task | Command |
| --- | --- |
| Install dependencies and enable the git hooks | `pnpm install` |
| Start the development server (http://localhost:5173) | `pnpm dev` |
| Build for production into `dist/` (type-checks first) | `pnpm build` |
| Serve the production build | `pnpm preview` |
| Run all tests once | `pnpm test` |
| Run one test file | `pnpm test src/simulation/board.test.ts` |
| Run tests in watch mode | `pnpm vitest` |
| Run the tests of the repository scripts and guardrails | `pnpm test:scripts` |
| Type-check with the strict compiler settings | `pnpm typecheck` |
| Lint the import boundaries | `pnpm lint` |
| Check formatting | `pnpm format:check` |
| Fix formatting | `pnpm format` |
| Run the checks shared by the hook and CI | `pnpm check` |
| Run every pre-commit check | `pnpm precommit` |
| Run every CI check | `pnpm run ci` |
| Validate decision records | `node .agents/skills/decision-records/scripts/decision-records.mjs validate` |

`pnpm ci` is a built-in pnpm command that reinstalls the dependencies, so the CI script needs `pnpm run ci`.

Tests are named `*.test.ts` and live next to the code in `src/`. They run in Node; a test that needs a simulated DOM starts with `// @vitest-environment jsdom`.

ESLint only checks the import boundaries from [ARCHITECTURE.md](docs/ARCHITECTURE.md): `typescript-eslint` does not support TypeScript 7, so `pnpm typecheck` is what enforces type safety.

## Checks

Every check is defined once, as a script in `package.json`:

- `check` runs the checks shared by the hook and CI: no unresolved decision-record drafts, type-check, lint, formatting, and tests.
- `precommit` blocks commits on `main`, then runs `check`. The pre-commit hook runs it.
- `ci` runs `check`, the production build, decision-record validation, and `pnpm audit --audit-level=moderate`. The [CI workflow](.github/workflows/ci.yml) runs it on every push and pull request.

The security audit runs only in CI, so that a newly published advisory does not block local commits.

## Git hooks

The hooks committed in `.githooks/` enforce the guardrails described in the `project-guardrails` skill. `pnpm install` points git at them through the `prepare` script. If you cloned without installing, run once:

```sh
git config core.hooksPath .githooks
```

## Repository settings

The GitHub settings and the branch rulesets in [`.github/rulesets/`](.github/rulesets) are applied with the GitHub CLI by a repository admin:

```sh
sh scripts/setup-repo.sh [owner/repo]
```

It enables discussions and branch deletion after merge, and creates or updates the rulesets. A fork that wants the same rules can run it against itself.
