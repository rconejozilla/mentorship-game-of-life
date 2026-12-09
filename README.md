# Game of Life

Project to build a version of the Game of Life, a cellular automaton devised by mathematician John Conway.

## Game rules

The game takes place on a grid of cells. Each cell can be alive or dead, and in every generation its state is determined by counting its eight neighbors (the cells surrounding it, including diagonals).

All cells change state at the same time, following these rules:

1. A live cell with fewer than two live neighbors dies of underpopulation.
2. A live cell with two or three live neighbors survives to the next generation.
3. A live cell with more than three live neighbors dies of overpopulation.
4. A dead cell with exactly three live neighbors becomes alive by reproduction.

The process repeats generation after generation. Although the rules are simple, the initial configurations can produce patterns that disappear, remain stable, or change over time.

## Development setup

This repository enforces its guardrails (commit message rules, no unresolved decision-record drafts) through git hooks committed in `.githooks/`. Git does not read hooks from there by default, so after cloning, run once:

```sh
git config core.hooksPath .githooks
```

See the `project-guardrails` skill for details.
