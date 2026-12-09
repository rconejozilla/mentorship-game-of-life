---
type: "DDR"
title: "Treat cells beyond the finite board as dead"
summary: "Use a finite rectangular board and count every position outside its edges as a dead cell when applying the Game of Life rules."
supersedes: []
related: []
id: "DDR-0001"
date: "2026-12-09"
status: "accepted"
superseded-by: []
approval: "Explicit user approval in session fa9e6d4e-47f6-4a22-a413-4838359bd636, grilling session on project guardrails, 2026-12-09"
content-sha256: "c0d5a45c1705ebce747f77d90cb766890eeb664560fdb80946b81b9b41de1785"
retirement-reason: ""
retirement-approval: ""
---

# DDR-0001: Treat cells beyond the finite board as dead

## Context

The README defines the standard eight-neighbor rules and says that all cells change state simultaneously. It does not describe the extent of the board or the behavior of neighbors beyond its edges. The selected product is a browser-based educational demo with a finite board.

Boundary behavior changes neighbor counts and therefore changes visible patterns at the board edges. It must be explicit so the simulation, tests, and user expectations agree.

## Decision

Use a finite rectangular board. For every cell, consider the eight surrounding positions; any position outside the board is dead and contributes zero live neighbors. Do not connect opposite edges. Cells outside the board are not represented and cannot become alive.

For cells on the board, preserve the README's synchronous Conway rules: determine every next state from the previous generation, with survival at two or three live neighbors, death below two or above three, and birth at exactly three.

## Alternatives

- **Toroidal board:** Treat opposite edges as adjacent. This preserves a fixed board size and avoids dead edges, but makes distant edges interact and can surprise users tracing patterns.
- **Infinite sparse plane:** Represent only live cells on an unbounded plane. This is closest to the mathematical model of Conway's Game of Life and allows patterns to expand indefinitely, but needs more complex state, viewport, and rendering behavior than the selected educational demo requires.
- **Finite board with dead exterior (selected):** Gives a straightforward, bounded area and simple edge semantics. Patterns that reach an edge can evolve differently from those on the infinite plane and cannot continue beyond the board.

## Consequences

- Neighbor-counting logic must ignore out-of-bounds positions rather than wrap or expand the board.
- Tests should cover corners and edges as well as interior cells.
- Patterns near an edge may die or change earlier than they would on an infinite plane.
- Board dimensions and any user-facing resizing behavior remain unspecified.

## Eligibility

### Cost of reversal

Changing the boundary model changes neighbor counts for edge cells and can change every later generation of a pattern. It requires updating the simulation, edge and corner tests, and user expectations; any patterns or saved boards would also need reconsideration if persistence is added.

### Surprise without context

Conway's original game is defined on an unbounded plane, while this browser experience uses a finite board. Without an explicit decision, contributors may assume wrapping, an infinite world, or dead exterior and implement incompatible edge behavior.

### Trade-off

A finite board with a dead exterior is easier to understand and constrain in an educational interface than an infinite plane, but sacrifices the infinite model's ability to let patterns continue beyond the visible board. It also makes edge behavior more consequential than on a toroidal board.
