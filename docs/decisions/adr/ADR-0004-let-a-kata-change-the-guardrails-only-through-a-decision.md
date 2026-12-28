---
type: "ADR"
title: "Let a kata change the guardrails only through a decision record"
summary: "A kata may change lint, formatting, architecture, hooks, or CI on its own branch, but only by adding a decision record that supersedes the decision it changes."
supersedes: []
related: ["ADR-0001","ADR-0002"]
id: "ADR-0004"
date: "2026-12-28"
status: "accepted"
superseded-by: []
approval: "Explicit user approval of the exact draft in the Copilot kata-base grilling session b41dc8ff-3763-4468-a062-968ac2d9cc1f, 2026-12-28"
content-sha256: "8da017a29227a439b34be35b7db570662b7572bbdbe69eb8517dcab8ef1cb8b6"
retirement-reason: ""
retirement-approval: ""
---

# ADR-0004: Let a kata change the guardrails only through a decision record

## Context

The repository enforces guardrails: ESLint import boundaries, Prettier, the code organization in ADR-0002, the stack in ADR-0001, git hooks, and CI. Some katas aim to change exactly those, for example by switching to another coding style or architecture. The project instructions treat accepted decisions as authoritative, so without a rule a kata could neither change them nor explain why it did.

## Decision

On its own branch, a kata may change any guardrail or accepted decision, but only by adding a decision record that supersedes the decision it changes, through the `decision-records` skill. A change with no previous decision adds a new record. `main` keeps the base guardrails.

## Alternatives

- **Fixed guardrails for every kata:** Keeps katas comparable on the same rules. It rules out katas about style or architecture.
- **A fixed core with optional rules:** Only commit conventions and passing tests are mandatory; each kata drops the rest freely. It is flexible, but the reasons for each change are lost.

## Consequences

- Each kata documents why it departs from the base, which makes katas easier to compare and turns decision records into part of the exercise.
- Changing a guardrail costs a record and its approval, which slows down katas that change many rules.
- Kata branches accumulate records that never reach `main`, so record numbers can collide between branches; they are never merged, so the collision stays harmless.

## Eligibility

### Cost of reversal

Once katas carry superseding records, dropping the rule leaves those records without purpose, and making guardrails fixed invalidates finished katas.

### Surprise without context

A contributor would reasonably either treat the guardrails as untouchable, or change them freely on a kata branch, and would not expect a decision record to be required.

### Trade-off

The decision favors traceable, comparable katas over speed. It sacrifices the ability to change a rule without writing down why.
