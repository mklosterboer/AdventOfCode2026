import { readFileSync } from "node:fs";

export type InputName = "Test" | "Actual";

export type Answer = string | number | bigint;

export interface IProblem {
  partOne(): Answer;
  partTwo(): Answer;
}

export abstract class Problem implements IProblem {
  /**
   * Set by the entry point from `--test` / `--actual` to override every
   * problem's `inputName` for a single run without editing code.
   */
  static inputNameOverride: InputName | undefined;

  protected abstract readonly inputName: InputName;

  private cachedInput: string[] | undefined;

  /** The input actually being used, taking any CLI override into account. */
  get resolvedInputName(): InputName {
    return Problem.inputNameOverride ?? this.inputName;
  }

  /** Path relative to `src/`: problems/<ClassName>/<InputName>.txt */
  private get inputFileUrl(): URL {
    const problemName = this.constructor.name;

    return new URL(
      `../problems/${problemName}/${this.resolvedInputName}.txt`,
      import.meta.url,
    );
  }

  /** All lines of the input file (a single trailing newline is ignored). */
  protected getInputValue(): string[] {
    if (this.cachedInput === undefined) {
      const raw = readFileSync(this.inputFileUrl, "utf8");
      const lines = raw.split(/\r?\n/);

      if (lines.length > 0 && lines[lines.length - 1] === "") {
        lines.pop();
      }

      this.cachedInput = lines;
    }

    return [...this.cachedInput];
  }

  /** Every line parsed as an integer; throws on a line that isn't one. */
  protected getInputNumberList(): number[] {
    return this.getInputValue().map((line, index) => {
      const value = Number.parseInt(line, 10);

      if (Number.isNaN(value)) {
        throw new Error(`Line ${index + 1} is not a number: "${line}"`);
      }

      return value;
    });
  }

  /** Every line with any stray `\r` / `\n` characters removed. */
  protected getInputStringList(): string[] {
    return this.getInputValue().map((line) => line.replace(/[\r\n]/g, ""));
  }

  protected getFirstRow(): string {
    const first = this.getInputValue()[0];

    if (first === undefined) {
      throw new Error("Input file is empty");
    }

    return first;
  }

  abstract partOne(): Answer;
  abstract partTwo(): Answer;
}
