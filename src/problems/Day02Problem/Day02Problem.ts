import { firstRow, type InputName } from "../../utilities/input.ts";

const WAYPOINT_ORDER = ["r", "o", "y", "g", "b", "v"] as const;
const NUM_WAYPOINTS = WAYPOINT_ORDER.length;

type Waypoint = (typeof WAYPOINT_ORDER)[number];

export const inputName: InputName = "Actual";

// Find the total distance traveled by following the instructions to the next waypoint.
export function partOne(input: string) {
  const instructions = parseInstructions(input);

  let currentWaypoint: Waypoint = "r";
  let distanceTraveled = 0;

  instructions.forEach((nextWaypoint) => {
    distanceTraveled += getDistanceToTravel(currentWaypoint, nextWaypoint);
    currentWaypoint = nextWaypoint;
  });

  return distanceTraveled;
}

// Maximize the distance traveled on each step by using the set of instructions in any order.
export function partTwo(input: string) {
  const instructions = parseInstructions(input);

  // Get a count of the number of each instruction
  const instructionCounts = getInstructionCounts(instructions);

  let currentWaypoint: Waypoint = "r";
  let distanceTraveled = 0;

  // Each pass uses up exactly one instruction
  for (let step = 0; step < instructions.length; step++) {
    const furthestDistances = FURTHEST_FIRST.get(currentWaypoint);

    for (const [nextWaypoint, nextDistance] of furthestDistances!) {
      const nextRemainingCount = instructionCounts.get(nextWaypoint) ?? 0;

      if (nextRemainingCount > 0) {
        currentWaypoint = nextWaypoint;
        distanceTraveled += nextDistance;

        instructionCounts.set(nextWaypoint, nextRemainingCount - 1);

        break;
      }
    }
  }

  return distanceTraveled;
}

/** Each character of input is an instruction: the next waypoint to visit. */
const parseInstructions = (input: string) => [...firstRow(input)] as Waypoint[];

const getInstructionCounts = (instructions: Waypoint[]) => {
  const instructionCounts = new Map<Waypoint, number>();

  instructions.forEach((instruction) => {
    instructionCounts.set(
      instruction,
      (instructionCounts.get(instruction) ?? 0) + 1,
    );
  });

  return instructionCounts;
};

/** Return distance to travel from currentWaypoint to nextWaypoint */
const getDistanceToTravel = (
  currentWaypoint: Waypoint,
  nextWaypoint: Waypoint,
) => {
  const currentIndex = WAYPOINT_ORDER.indexOf(currentWaypoint);
  const nextIndex = WAYPOINT_ORDER.indexOf(nextWaypoint);

  return nextIndex > currentIndex
    ? nextIndex - currentIndex
    : // Distance to get to the end + distance to next waypoint
      NUM_WAYPOINTS - currentIndex + nextIndex;
};

const getFurthestDistances = (from: Waypoint) =>
  WAYPOINT_ORDER.map((to) => [to, getDistanceToTravel(from, to)] as const).sort(
    (a, b) => b[1] - a[1],
  );

/** Pre-calculated map of the furthest possible distances from a given starting Waypoint. */
const FURTHEST_FIRST = new Map(
  WAYPOINT_ORDER.map((from) => [from, getFurthestDistances(from)]),
);
