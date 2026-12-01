import { performance } from "node:perf_hooks";
import type { Answer, IProblem } from "./Problem.ts";
import { Problem } from "./Problem.ts";

export class Runner {
  private readonly problem: IProblem;
  private readonly problemName: string;
  private startTime = 0;

  constructor(problem: IProblem) {
    this.problem = problem;
    this.problemName = problem.constructor.name;
  }

  run(): void {
    const inputLabel =
      this.problem instanceof Problem
        ? ` (${this.problem.resolvedInputName})`
        : "";

    console.log(`Problem: ${this.problemName}${inputLabel}`);

    this.startStopwatch();

    const partOneOutput = this.problem.partOne();
    const partOneTime = this.getExecutionTime();

    this.startStopwatch();

    const partTwoOutput = this.problem.partTwo();
    const partTwoTime = this.getExecutionTime();

    console.log(`Part One - ${partOneTime} ms`);
    console.log(`    ${formatAnswer(partOneOutput)}`);

    console.log("");
    console.log(`Part Two - ${partTwoTime} ms`);
    console.log(`    ${formatAnswer(partTwoOutput)}`);
  }

  private startStopwatch(): void {
    this.startTime = performance.now();
  }

  private getExecutionTime(): string {
    return (performance.now() - this.startTime).toFixed(4);
  }
}

function formatAnswer(answer: Answer): string {
  return answer.toString();
}
