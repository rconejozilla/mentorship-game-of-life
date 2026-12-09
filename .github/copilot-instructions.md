# Repository instructions

## Language

Use English as the default language for all documentation and code in this repository: identifiers, comments, commit messages, and Markdown files (README, ADRs, DDRs, and any other docs). Only deviate from English when a task explicitly requires another language.

## Project context

See [README.md](../README.md) for the project context and game rules.

## Technology direction

- Use TypeScript, Vite, and HTML Canvas for the web application.
- Keep the simulation as DOM- and rendering-independent TypeScript logic. To compute a generation, read the entire previous generation's state before producing the new state.
- Use Canvas to render the grid; keep the automaton's rules out of the drawing layer.
- The README does not define whether the grid's edges wrap around each other, nor does it specify controls or UI features. Do not assume those decisions: follow each task's explicit requirements.
- Preserve existing dependencies and conventions. Add tools or features only when the requirements justify it.

## Guardrails

Follow the `project-guardrails` skill before committing: it names the commit
message rules, the language rule, and the decision-record draft rule, and
describes how they are enforced.
