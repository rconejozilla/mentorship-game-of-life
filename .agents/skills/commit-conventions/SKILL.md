---
name: commit-conventions
description: >
  Commit message rules for this repository: Conventional Commits format, single-line
  subject, breaking changes, and authorship trailers.
  TRIGGER when: about to write or create a git commit message.
---

## Commit message rules

1. **Format** — Use Conventional Commits: `<type>(<scope>): <description>` (scope
   optional; omit the parentheses when absent). Choose a type that fits the change:
   `feat`, `fix`, `docs`, `test`, `refactor`, `build`, `ci`, or `chore`. Use `agent`
   when the change touches agent configuration: skills, `copilot-instructions.md`,
   `AGENTS.md`/`CLAUDE.md`, or similar files.
2. **Single line** — Write the subject as one line that generically references every
   change in the commit, with no body, unless rule 3 applies.
3. **Breaking changes** — Mark with `!` after the type or scope, and add a
   `BREAKING CHANGE:` footer describing the impact. This is the only case where the
   message spans more than one line.
4. **Authorship** — Never append a `Co-authored-by: Copilot` trailer or any other
   AI-authorship trailer.

Examples:

- `feat: add generation controls`
- `fix(simulation): count diagonal neighbors`
- `docs: translate docs to English, tweak commit rules, swap language skill`
- `agent: add commit-conventions skill`
