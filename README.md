# AdventOfCode2026

TypeScript solutions for Advent of Code 2026, run with [tsx](https://tsx.is) on Node 24+.

## Setup

```sh
pnpm install
```

## Usage

| Command                 | What it does                                                     |
| ----------------------- | ---------------------------------------------------------------- |
| `pnpm start`            | Run the highest day that exists                                  |
| `pnpm start 7`          | Run Day07                                                        |
| `pnpm start 7 --test`   | Run Day07 against `Test.txt`, ignoring the class's `inputName`   |
| `pnpm start 7 --actual` | Run Day07 against `Actual.txt`                                   |
| `pnpm new [day]`        | Scaffold `src/problems/DayNNProblem/` (defaults to the next day) |
| `pnpm typecheck`        | `tsc --noEmit`                                                   |
| `pnpm lint`             | ESLint                                                           |
| `pnpm format`           | Prettier                                                         |

## Layout

```
src/
  index.ts                      entry point
  utilities/Problem.ts          base class + input helpers
  utilities/Runner.ts           times and prints each part
  problems/DayNNProblem/
    DayNNProblem.ts
    Test.txt
    Actual.txt                  gitignored
```

Each day extends `Problem`, sets `inputName` to `"Test"` or `"Actual"`, and implements `partOne()` / `partTwo()`.
Input helpers: `getInputValue()`, `getInputNumberList()`, `getInputStringList()`, `getFirstRow()`.
