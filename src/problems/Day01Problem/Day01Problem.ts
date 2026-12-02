import type { InputName } from "../../utilities/input.ts";
import { numbers } from "../../utilities/input.ts";

export const inputName: InputName = "Test";

export function partOne(input: string) {
  return getFrequencyBy(numbers(input), "most");
}

export function partTwo(input: string) {
  return getFrequencyBy(numbers(input), "least");
}

type SetItem = [number, number];

function getFrequencyBy(
  numbers: number[],
  frequency: "most" | "least",
): number {
  const numberMap = new Map<number, number>();

  // Build unsorted map of frequency
  numbers.forEach((n) => {
    const curr = numberMap.get(n);

    if (curr !== undefined) {
      numberMap.set(n, curr + 1);
    } else {
      numberMap.set(n, 1);
    }
  });

  const sortAlg = frequency === "most" ? descendingSort : ascendingSort;

  // Sort map for given frequency requirement, take the top 3 and multiply them together for result
  const result = [...numberMap]
    .sort(sortAlg)
    .slice(0, 3)
    .reduce((agg, curr) => agg * curr[0], 1);

  return result;
}

function ascendingSort(a: SetItem, b: SetItem): number {
  return a[1] - b[1];
}

function descendingSort(a: SetItem, b: SetItem): number {
  return b[1] - a[1];
}
