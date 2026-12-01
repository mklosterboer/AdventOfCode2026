import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import {
  existingDays,
  parseDay,
  problemName,
  problemsDir,
} from "../src/utilities/days.ts";

// Usage: pnpm new [day]   (defaults to the day after the highest existing one)
const dayArg = process.argv[2];
const day =
  dayArg !== undefined ? parseDay(dayArg) : (existingDays().at(-1) ?? 0) + 1;

const name = problemName(day);
const dir = join(problemsDir, name);

if (existsSync(dir)) {
  throw new Error(`${name} already exists at ${dir}`);
}

mkdirSync(dir, { recursive: true });

const template = `import { Problem } from "../../utilities/Problem.ts";

export class ${name} extends Problem {
    protected override readonly inputName = "Test";

    partOne() {
        return "Not implemented";
    }

    partTwo() {
        return "Not implemented";
    }
}
`;

writeFileSync(join(dir, `${name}.ts`), template);
writeFileSync(join(dir, "Test.txt"), "");
writeFileSync(join(dir, "Actual.txt"), "");

console.log(`Created ${relative(process.cwd(), dir)}`);
console.log(`  ${name}.ts`);
console.log("  Test.txt");
console.log("  Actual.txt (gitignored)");
