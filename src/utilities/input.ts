import { readFileSync } from "node:fs";
import { join } from "node:path";
import { problemName, problemsDir } from "./days.ts";

export type InputName = "Test" | "Actual";

export type Answer = string | number | bigint;

/** What a day's module exports. Each part receives the raw input text. */
export interface DayModule {
  inputName?: InputName;
  partOne: (input: string) => Answer;
  partTwo: (input: string) => Answer;
}

/** Reads a day's input file as raw text. */
export function loadInput(day: number, inputName: InputName): string {
  return readFileSync(
    join(problemsDir, problemName(day), `${inputName}.txt`),
    "utf8",
  );
}

/** All lines of the input (CRLF-safe; a single trailing newline is ignored). */
export function lines(raw: string): string[] {
  const result = raw.split(/\r?\n/);

  if (result.length > 0 && result[result.length - 1] === "") {
    result.pop();
  }

  return result;
}

/** Every line parsed as an integer; throws on a line that isn't one. */
export function numbers(raw: string): number[] {
  return lines(raw).map((line, index) => {
    const value = Number.parseInt(line, 10);

    if (Number.isNaN(value)) {
      throw new Error(`Line ${index + 1} is not a number: "${line}"`);
    }

    return value;
  });
}

/** The first line; throws if the input is empty. */
export function firstRow(raw: string): string {
  const first = lines(raw)[0];

  if (first === undefined) {
    throw new Error("Input is empty");
  }

  return first;
}
