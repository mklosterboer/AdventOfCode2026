import { performance } from "node:perf_hooks";
import type { Answer, DayModule, InputName } from "./input.ts";

export function run(
  name: string,
  day: DayModule,
  input: string,
  inputName: InputName,
): void {
  console.log(`Problem: ${name} (${inputName})`);

  const partOne = time(() => day.partOne(input));
  const partTwo = time(() => day.partTwo(input));

  console.log(`Part One - ${partOne.ms} ms`);
  console.log(`    ${formatAnswer(partOne.value)}`);

  console.log("");
  console.log(`Part Two - ${partTwo.ms} ms`);
  console.log(`    ${formatAnswer(partTwo.value)}`);
}

function time<T>(fn: () => T): { value: T; ms: string } {
  const start = performance.now();
  const value = fn();

  return { value, ms: (performance.now() - start).toFixed(4) };
}

function formatAnswer(answer: Answer): string {
  return String(answer);
}
