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
| `pnpm start 7 --test`   | Run Day07 against `Test.txt`, ignoring the module's `inputName`  |
| `pnpm start 7 --actual` | Run Day07 against `Actual.txt`                                   |
| `pnpm new [day]`        | Scaffold `src/problems/DayNNProblem/` (defaults to the next day) |
| `pnpm typecheck`        | `tsc --noEmit`                                                   |
| `pnpm lint`             | ESLint                                                           |
| `pnpm format`           | Prettier                                                         |

## Layout

```
src/
  index.ts                      entry point
  utilities/input.ts            input loading, parsing helpers, DayModule type
  utilities/runner.ts           times and prints each part
  utilities/days.ts             day numbering / discovery
  problems/DayNNProblem/
    DayNNProblem.ts
    Test.txt
    Actual.txt                  gitignored
```

Each day is a module that exports functions:

```ts
export const inputName: InputName = "Test"; // optional, defaults to "Test"
export function partOne(input: string) { ... }
export function partTwo(input: string) { ... }
```

Each part receives the raw input text and parses what it needs, so parsing is included in that part's time.
`utilities/input.ts` exports helpers that take that text: `lines()`, `numbers()` and `firstRow()`.
