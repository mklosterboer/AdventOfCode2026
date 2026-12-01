import { existsSync } from "node:fs";
import { performance } from "node:perf_hooks";
import { pathToFileURL } from "node:url";
import { join } from "node:path";
import {
  existingDays,
  parseDay,
  problemName,
  problemsDir,
} from "./utilities/days.ts";
import { Problem } from "./utilities/Problem.ts";
import { Runner } from "./utilities/Runner.ts";

// Usage: pnpm start [day] [--test | --actual]
const args = process.argv.slice(2);

if (args.includes("--test") && args.includes("--actual")) {
  throw new Error("Pass only one of --test / --actual");
}

if (args.includes("--test")) {
  Problem.inputNameOverride = "Test";
} else if (args.includes("--actual")) {
  Problem.inputNameOverride = "Actual";
}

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

const module = (await import(pathToFileURL(modulePath).href)) as Record<
  string,
  unknown
>;
const ProblemClass = module[name];

if (typeof ProblemClass !== "function") {
  throw new Error(`${modulePath} must export a class named ${name}`);
}

const problem = new (ProblemClass as new () => Problem)();

const runner = new Runner(problem);

runner.run();

console.log(
  `Total runtime: ${(performance.now() - stopwatchStart).toFixed(4)} ms`,
);
