/**
 * Core Sudoku logic using a flat 81-element array.
 */

export const BOARD_SIZE = 81;
export const ROW_SIZE = 9;

/**
 * Checks if placing a value at a specific index is valid according to Sudoku rules.
 */
export const isValid = (
  board: number[],
  index: number,
  value: number,
): boolean => {
  if (value === 0) return true;

  const row = Math.floor(index / ROW_SIZE); 
  const col = index % ROW_SIZE;

  // Check row
  for (let i = 0; i < ROW_SIZE; i++) {
    const checkIndex = row * ROW_SIZE + i; 
    if (checkIndex !== index && board[checkIndex] === value) { 
      return false;
    }
  }

  // Check column
  for (let i = 0; i < ROW_SIZE; i++) {
    const checkIndex = i * ROW_SIZE + col;
    if (checkIndex !== index && board[checkIndex] === value) {
      return false;
    }
  }

  // Check 3x3 block
  const blockRow = Math.floor(row / 3) * 3;
  const blockCol = Math.floor(col / 3) * 3;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const checkIndex = (blockRow + r) * ROW_SIZE + (blockCol + c);
      if (checkIndex !== index && board[checkIndex] === value) {
        return false;
      }
    }
  }

  return true;
};

/**
 * Finds all indices that violate Sudoku rules.
 */
export const getInvalidIndices = (board: number[]): Set<number> => {
  const invalid = new Set<number>();
  for (let i = 0; i < BOARD_SIZE; i++) {
    if (board[i] !== 0 && !isValid(board, i, board[i])) {
      invalid.add(i);
    }
  }
  return invalid;
};

/**
 * Simple backtracking solver used for internal logic (not the visualization one).
 */
export const solveInternal = (board: number[]): boolean => {
  for (let i = 0; i < BOARD_SIZE; i++) {
    if (board[i] === 0) {
      const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(
        () => Math.random() - 0.5,
      );
      for (const num of numbers) {
        if (isValid(board, i, num)) {
          board[i] = num;
          if (solveInternal(board)) return true;
          board[i] = 0;
        }
      }
      return false;
    }
  }
  return true;
};

/**
 * Generates a full valid Sudoku board.
 */
export const generateSolvedBoard = (): number[] => {
  const board = new Array(BOARD_SIZE).fill(0);
  solveInternal(board);
  return board;
};

/**
 * Generates a Sudoku puzzle by removing numbers from a solved board.
 */
export const generatePuzzle = (cluesCount: number = 30): number[] => {
  const board = generateSolvedBoard();
  const indices = Array.from({ length: BOARD_SIZE }, (_, i) => i);
  indices.sort(() => Math.random() - 0.5);

  const spotsToRemove = BOARD_SIZE - cluesCount;
  for (let i = 0; i < spotsToRemove; i++) {
    board[indices[i]] = 0;
  }

  return board;
};
