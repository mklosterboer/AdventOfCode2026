import { existsSync } from "node:fs";
import { join } from "node:path";
import { performance } from "node:perf_hooks";
import { pathToFileURL } from "node:url";
import {
  existingDays,
  parseDay,
  problemName,
  problemsDir,
} from "./utilities/days.ts";
import type { DayModule, InputName } from "./utilities/input.ts";
import { loadInput } from "./utilities/input.ts";
import { run } from "./utilities/runner.ts";

// Usage: pnpm start [day] [--test | --actual]
const args = process.argv.slice(2);

if (args.includes("--test") && args.includes("--actual")) {
  throw new Error("Pass only one of --test / --actual");
}

const inputOverride: InputName | undefined = args.includes("--test")
  ? "Test"
  : args.includes("--actual")
    ? "Actual"
    : undefined;

const dayArg = args.find((arg) => !arg.startsWith("--"));
const day = dayArg !== undefined ? parseDay(dayArg) : existingDays().at(-1);

if (day === undefined) {
  throw new Error("No problems found. Create one with: pnpm new <day>");
}

const name = problemName(day);
const modulePath = join(problemsDir, name, `${name}.ts`);

if (!existsSync(modulePath)) {
  throw new Error(`${name} doesn't exist yet. Create it with: pnpm new ${day}`);
}

const stopwatchStart = performance.now();

const dayModule = validateDayModule(
  (await import(pathToFileURL(modulePath).href)) as Record<string, unknown>,
  modulePath,
);

const inputName = inputOverride ?? dayModule.inputName ?? "Test";

run(name, dayModule, loadInput(day, inputName), inputName);

console.log(
  `Total runtime: ${(performance.now() - stopwatchStart).toFixed(4)} ms`,
);

/** Exports can't be type-checked through a dynamic import, so check here. */
function validateDayModule(
  module: Record<string, unknown>,
  path: string,
): DayModule {
  for (const fn of ["partOne", "partTwo"]) {
    if (typeof module[fn] !== "function") {
      throw new Error(`${path} must export a function named ${fn}`);
    }
  }

  if (
    module.inputName !== undefined &&
    module.inputName !== "Test" &&
    module.inputName !== "Actual"
  ) {
    throw new Error(`${path}: "inputName" must be "Test" or "Actual"`);
  }

  return module as unknown as DayModule;
}
