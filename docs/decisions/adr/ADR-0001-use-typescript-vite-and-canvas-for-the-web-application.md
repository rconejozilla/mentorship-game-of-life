---
type: "ADR"
title: "Use TypeScript, Vite, and Canvas for the web application"
summary: "Build the educational web game with TypeScript and Vite, render its grid on Canvas, and keep simulation logic independent of rendering."
supersedes: []
related: []
id: "ADR-0001"
date: "2026-12-09"
status: "accepted"
superseded-by: []
approval: "Explicit user approval in session fa9e6d4e-47f6-4a22-a413-4838359bd636, grilling session on project guardrails, 2026-12-09"
content-sha256: "2ae759f3f66fedc6e2373512903e4c9eff3a21417a9308f0c96299f56bffd5cc"
retirement-reason: ""
retirement-approval: ""
---

# ADR-0001: Use TypeScript, Vite, and Canvas for the web application

## Context

The project is an educational browser version of Conway's Game of Life. The README defines the cell rules but does not choose an implementation architecture. The initial product direction is a minimal, responsive web experience with direct cell editing, random board generation, and controls to play, pause, step, reset, and adjust simulation speed. No application implementation exists yet.

The implementation needs a rendering approach for a changing cell grid and a way to keep the rules testable independently of browser drawing. The technology direction selected for the project is TypeScript, Vite, and HTML Canvas.

## Decision

Use TypeScript with Vite for the browser application and HTML Canvas to render the cell grid. Keep the simulation in browser-independent TypeScript logic, separate from DOM interaction and drawing. Each generation must be calculated from the complete previous state before rendering the new state.

This decision selects the initial application architecture; it does not prescribe specific libraries, module paths, board dimensions, random density, or speed range.

## Alternatives

- **React with a DOM/CSS grid:** React provides declarative composition and semantic DOM elements, which can help with richer interfaces and accessibility. It adds a UI framework and represents cells as DOM elements, although the initial scope does not require that component model.
- **TypeScript with a DOM element for each cell:** This offers direct semantic and per-cell interaction, but creates and updates many elements as the board changes.
- **Canvas with simulation rules inside the renderer:** This keeps drawing straightforward, but couples domain behavior to browser APIs and makes rule-level testing harder.

The selected approach favors efficient grid drawing and a small browser stack while preserving a framework-independent simulation core. It gives up the semantics and declarative updates that a DOM-based renderer can provide.

## Consequences

- The simulation can be tested without a browser or Canvas.
- The renderer and input handling must translate between board coordinates and Canvas coordinates.
- Canvas does not expose each cell as a semantic DOM element. The interface will need accessible surrounding controls and a deliberate approach to cell interaction as that design is implemented.
- Replacing Canvas with a DOM renderer later remains possible, but requires replacing rendering and input integration.
- Board dimensions, random density, speed range, and detailed responsive layout remain open for implementation requirements.

## Eligibility

### Cost of reversal

Once the simulation model, Canvas renderer, coordinate-based input, and their tests are implemented, switching to per-cell DOM rendering or a component framework requires replacing renderer and input integration and updating related tests. Keeping the simulation independent limits the migration to the UI boundary but does not eliminate that work.

### Surprise without context

The README specifies only the game rules. A contributor could reasonably choose a component framework or a DOM grid, or place the transition rules directly in the drawing code. The selected stack and the explicit simulation/rendering boundary would otherwise be unexplained.

### Trade-off

Canvas favors efficient rendering of a changing grid and avoids a framework dependency, at the cost of built-in cell semantics and declarative DOM updates. The independent simulation core protects testability while accepting that accessibility and coordinate mapping need explicit UI work.
