import { BOARD_SIZE, isValid } from './sudokuLogic';

export interface SolverState {
  board: number[];
  type: 'step' | 'solved' | 'failed';
  index?: number;
  isBacktracking?: boolean;
  log?: string;
}

/**
 * Gets the possible values for a cell at given index.
 */
export const getPossibleValues = (board: number[], index: number): number[] => {
  const possible = [];
  for (let val = 1; val <= 9; val++) {
    if (isValid(board, index, val)) {
      possible.push(val);
    }
  }
  return possible;
};

export interface SolverOptions {
  useMRV: boolean;
  useForwardChecking: boolean;
  speed: number;
  difficulty: number;
  showGraphView: boolean;
}

/**
 * CSP Solver with configurable heuristics.
 * Yields intermediate states for visualization.
 */
export function* solveGenerator(
  board: number[],
  options: SolverOptions = {
    useMRV: true,
    useForwardChecking: true,
    speed: 50,
    difficulty: 32,
    showGraphView: false,
  },
): Generator<SolverState, boolean> {
  const currentBoard = [...board];

  // Find the best cell to fill
  let bestIndex = -1;
  let minValues = 10;

  for (let i = 0; i < BOARD_SIZE; i++) {
    if (currentBoard[i] === 0) {
      if (!options.useMRV) {
        bestIndex = i;
        break; // Just pick the first empty cell
      }

      const possible = getPossibleValues(currentBoard, i);

      // Forward Checking: if any empty cell has 0 possible values, this path is invalid
      if (options.useForwardChecking && possible.length === 0) return false;

      if (possible.length < minValues) {
        minValues = possible.length;
        bestIndex = i;
      }
    }
  }

  // Double check forward checking for all other cells if MRV is off
  if (!options.useMRV && options.useForwardChecking) {
    for (let i = 0; i < BOARD_SIZE; i++) {
      if (currentBoard[i] === 0) {
        if (getPossibleValues(currentBoard, i).length === 0) return false;
      }
    }
  }

  // No empty cells left - solved!
  if (bestIndex === -1) {
    yield {
      board: currentBoard,
      type: 'solved',
      log: 'Puzzle solved successfully!',
    };
    return true;
  }

  const possibleValues = getPossibleValues(currentBoard, bestIndex);
  const row = Math.floor(bestIndex / 9) + 1;
  const col = (bestIndex % 9) + 1;

  yield {
    board: currentBoard,
    type: 'step',
    index: bestIndex,
    log: `Selected Cell (${row}, ${col}) with ${possibleValues.length} possible values.`,
  };

  for (const val of possibleValues) {
    currentBoard[bestIndex] = val;
    yield {
      board: [...currentBoard],
      type: 'step',
      index: bestIndex,
      isBacktracking: false,
      log: `Trying ${val} at (${row}, ${col}).`,
    };

    const result = yield* solveGenerator(currentBoard, options);
    if (result) return true;

    // Backtrack
    currentBoard[bestIndex] = 0;
    yield {
      board: [...currentBoard],
      type: 'step',
      index: bestIndex,
      isBacktracking: true,
      log: `Dead end at (${row}, ${col}), backtracking...`,
    };
  }

  return false;
}
