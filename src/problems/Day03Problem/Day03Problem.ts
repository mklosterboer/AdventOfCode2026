import { lines, type InputName } from "../../utilities/input.ts";

export const inputName: InputName = "Actual";

type Vector = { x: number; y: number };

type Node = {
  location: Vector;
  isTree: boolean;
};

type Grid = {
  nodes: Node[][];
  height: number;
  width: number;
};

type Direction = "right" | "down";

// Count the number of squares in the input
export function partOne(input: string) {
  const grid = parseGrid(lines(input));

  return countSquares(grid);
}

export function partTwo(_input: string) {
  return "Not implemented";
}

const parseGrid = (input: string[]): Grid => {
  const nodes = input.map((row, y) =>
    [...row].map((val, x) => ({ location: { x, y }, isTree: val === "#" })),
  );

  return {
    nodes,
    height: nodes.length,
    width: nodes[0].length,
  };
};

/** Traverses each node and checks if nodes at X distance are all trees */
const countSquares = (grid: Grid) => {
  let numFoundSquares = 0;

  for (let y = 0; y < grid.height; y++) {
    for (let x = 0; x < grid.width; x++) {
      for (let distance = 1; distance < grid.width; distance++) {
        if (checkNode(grid, { x, y }, distance)) {
          // All squares will be found by their top left corner,
          // so we don't need to de-dupe. Just add to the sum.
          numFoundSquares++;
        }
      }
    }
  }

  return numFoundSquares;
};

/** Returns the a lookup for the node at given distance, within bounds of grid */
const getRelativeNodeWith =
  (grid: Grid, distance: number) =>
  (location: Vector, direction: Direction) => {
    let locationToCheck: Vector;

    switch (direction) {
      case "down":
        locationToCheck = { x: location.x, y: location.y + distance };
        break;
      case "right":
        locationToCheck = { x: location.x + distance, y: location.y };
        break;
    }

    return grid.nodes[locationToCheck.y]?.[locationToCheck.x];
  };

/** Returns true if nodes to the right, across and down are all trees */
const checkNode = (grid: Grid, topLeftLocation: Vector, distance: number) => {
  const topLeftNode = grid.nodes[topLeftLocation.y]?.[topLeftLocation.x];

  if (!topLeftNode?.isTree) {
    return false;
  }

  const nodeAt = getRelativeNodeWith(grid, distance);

  const topRightNode = nodeAt(topLeftNode.location, "right");

  if (!topRightNode?.isTree) {
    return false;
  }

  const bottomRightNode = nodeAt(topRightNode.location, "down");

  if (!bottomRightNode?.isTree) {
    return false;
  }

  const bottomLeftNode = nodeAt(topLeftNode.location, "down");

  if (!bottomLeftNode?.isTree) {
    return false;
  }

  return true;
};
