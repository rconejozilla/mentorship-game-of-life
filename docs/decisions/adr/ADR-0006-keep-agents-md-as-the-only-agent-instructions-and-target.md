---
type: "ADR"
title: "Keep AGENTS.md as the only agent instructions and target only Copilot"
summary: "Keep AGENTS.md as the single source of agent instructions, generate agent skills only for GitHub Copilot, and add files for other agents only when a kata needs them."
supersedes: []
related: []
id: "ADR-0006"
date: "2026-12-28"
status: "accepted"
superseded-by: []
approval: "Explicit user approval of the exact draft in the Copilot kata-base grilling session b41dc8ff-3763-4468-a062-968ac2d9cc1f, 2026-12-28"
content-sha256: "5087e17f86b0931d90b77197712d040a6dcc07062e774089d461db1259e3539b"
retirement-reason: ""
retirement-approval: ""
---

# ADR-0006: Keep AGENTS.md as the only agent instructions and target only Copilot

## Context

Agents read instructions from different files, such as `AGENTS.md`, `CLAUDE.md`, or `.github/copilot-instructions.md`, and APM can deploy skills for several agents. Katas with autonomous agents may use different tools. Duplicated instructions drift apart, and the documentation rules of this repository require each fact to live in one place.

## Decision

`AGENTS.md` is the only file with agent instructions. APM deploys skills only for GitHub Copilot. No other agent instruction file is added on `main`; a kata that needs another agent adds its adapter on its own branch, pointing to `AGENTS.md`.

## Alternatives

- **Copilot and Claude Code:** A one-line `CLAUDE.md` importing `AGENTS.md` and a second APM target. More agents work out of the box, at the cost of files and skills to maintain that nobody uses yet.
- **Every agent supported by APM:** The widest support, with the most generated files and the most drift risk.

## Consequences

- One instruction file to keep consistent, and fewer generated files.
- Agents other than Copilot may miss the skills until a kata adds them.
- An agent that creates its own instruction file is going against this decision and should point to `AGENTS.md` instead.

## Eligibility

### Cost of reversal

Supporting more agents later means adding targets, regenerating skills, and checking every instruction file for duplicates; removing them later means finding every kata that relies on them.

### Surprise without context

A contributor using another agent would reasonably expect its instruction file to exist and might create one, duplicating `AGENTS.md`.

### Trade-off

The decision favors a single, consistent source over broad agent support. It sacrifices out-of-the-box support for agents other than Copilot.
