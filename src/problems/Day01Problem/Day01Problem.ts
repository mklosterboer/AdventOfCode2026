import { Problem } from "../../utilities/Problem.ts";

type SetItem = [number, number];

export class Day01Problem extends Problem {
  protected override readonly inputName = "Test";

  private numbers: number[];

  constructor() {
    super();

    this.numbers = this.getInputNumberList();
  }

  partOne() {
    return this.getFrequencyBy("most");
  }

  partTwo() {
    return this.getFrequencyBy("least");
  }

  private getFrequencyBy(frequency: "most" | "least"): number {
    const numberMap = new Map<number, number>();

    // Build unsorted map of frequency
    this.numbers.forEach((n) => {
      const curr = numberMap.get(n);

      if (curr !== undefined) {
        numberMap.set(n, curr + 1);
      } else {
        numberMap.set(n, 1);
      }
    });

    const sortAlg =
      frequency === "most" ? this.descendingSort : this.ascendingSort;

    // Sort map for given frequency requirement, take the top 3 and multiply them together for result
    const result = [...numberMap]
      .sort(sortAlg)
      .slice(0, 3)
      .reduce((agg, curr) => agg * curr[0], 1);

    return result;
  }

  private ascendingSort(a: SetItem, b: SetItem): number {
    return a[1] - b[1];
  }

  private descendingSort(a: SetItem, b: SetItem): number {
    return b[1] - a[1];
  }
}
