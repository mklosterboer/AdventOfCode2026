import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const problemsDir = fileURLToPath(
  new URL("../problems/", import.meta.url),
);

export function padDay(day: number): string {
  return day.toString().padStart(2, "0");
}

export function problemName(day: number): string {
  return `Day${padDay(day)}Problem`;
}

/** Day numbers that have a `DayNNProblem` folder, sorted ascending. */
export function existingDays(): number[] {
  let entries: string[];

  try {
    entries = readdirSync(problemsDir);
  } catch {
    return [];
  }

  return entries
    .map((name) => /^Day(\d{2})Problem$/.exec(name)?.[1])
    .filter((n): n is string => n !== undefined)
    .map(Number)
    .sort((a, b) => a - b);
}

export function parseDay(arg: string): number {
  const day = Number(arg);

  if (!Number.isInteger(day) || day < 1 || day > 25) {
    throw new Error(`Invalid day "${arg}" (expected 1-25)`);
  }

  return day;
}
