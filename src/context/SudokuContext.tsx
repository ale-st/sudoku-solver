import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { type SolverOptions } from "../logic/solver";
import { generatePuzzle, getInvalidIndices } from "../logic/sudokuLogic";

interface SudokuContextType {
  board: number[];
  initialIndices: Set<number>;
  selectedIndex: number | null;
  invalidIndices: Set<number>;
  backtrackingIndex: number | null;
  logs: string[];
  isSolving: boolean;
  options: SolverOptions;
  setSelectedIndex: (index: number | null) => void;
  setCellValue: (index: number, value: number) => void;
  loadPuzzle: (puzzleString: string) => void;
  generateGame: (clues: number) => void;
  solveBoard: () => void;
  clearBoard: () => void;
  stopSolver: () => void;
  setOptions: (options: Partial<SolverOptions>) => void;
}

const SudokuContext = createContext<SudokuContextType | undefined>(undefined);

export const SudokuProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [board, setBoard] = useState<number[]>(new Array(81).fill(0));
  const [initialIndices, setInitialIndices] = useState<Set<number>>(new Set());
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [backtrackingIndex, setBacktrackingIndex] = useState<number | null>(
    null,
  );
  const [logs, setLogs] = useState<string[]>([]);
  const [isSolving, setIsSolving] = useState<boolean>(false);
  const [options, setOptionsState] = useState<SolverOptions>({
    useMRV: true,
    useForwardChecking: true,
    speed: 50,
    difficulty: 32,
    showGraphView: false,
  });

  //worker to run the solver in a separate thread
  const workerRef = useRef<Worker | null>(null);

  //stop the solver
  const stopSolver = useCallback(() => {
    if (workerRef.current) {
      workerRef.current.terminate();
      workerRef.current = null;
    }
    setIsSolving(false);
    setSelectedIndex(null);
    setBacktrackingIndex(null);
  }, []);

  //change the solver settings
  const setOptions = useCallback((newOptions: Partial<SolverOptions>) => {
    setOptionsState((prev) => ({ ...prev, ...newOptions }));
  }, []);

  //get invalid indices
  const invalidIndices = useMemo(() => getInvalidIndices(board), [board]);

  //add log message to the previous logs
  const addLog = useCallback((msg: string) => {
    setLogs((prev) => [...prev.slice(-49), msg]);
  }, []);

  const setCellValue = useCallback(
    (index: number, value: number) => {
      if (initialIndices.has(index) || isSolving) return; //can't change initial values or while solving
      setBoard((prev) => {
        const newBoard = [...prev];
        newBoard[index] = value;
        return newBoard;
      });
      setSelectedIndex(index); //highlight the cell
    },
    [initialIndices, isSolving],
  );

  //load puzzle from string
  const loadPuzzle = useCallback(
    (puzzleString: string) => {
      stopSolver();
      const newBoard = new Array(81).fill(0);
      const newInitialIndices = new Set<number>();
      for (let i = 0; i < 81; i++) {
        const char = puzzleString[i];
        if (char && char !== "0" && char !== ".") {
          const val = parseInt(char, 10); //converts char to int
          if (!isNaN(val) && val >= 1 && val <= 9) {
            newBoard[i] = val;
            newInitialIndices.add(i);
          }
        }
      }
      setBoard(newBoard);
      setInitialIndices(newInitialIndices);
      setSelectedIndex(null);
      setBacktrackingIndex(null);
      setLogs(["[SYSTEM] Board Loaded"]);
    },
    [stopSolver],
  );

  //generate a new puzzle
  const generateGame = useCallback(
    (clues: number) => {
      stopSolver();
      const newBoard = generatePuzzle(clues);
      const newInitial = new Set<number>();
      for (let i = 0; i < 81; i++) {
        if (newBoard[i] !== 0) {
          newInitial.add(i);
        }
      }
      setBoard(newBoard);
      setInitialIndices(newInitial);
      setLogs([`[SYSTEM] New game generated with ${clues} clues.`]);
    },
    [stopSolver],
  );

  //clear the board
  const clearBoard = useCallback(() => {
    stopSolver();
    setBoard(new Array(81).fill(0));
    setInitialIndices(new Set());
    setSelectedIndex(null);
    setBacktrackingIndex(null);
    setLogs(["[SYSTEM] Board Cleared"]);
  }, [stopSolver]);

  //solve the board
  const solveBoard = useCallback(() => {
    if (isSolving) return; //can't solve if already solving
    stopSolver();
    setIsSolving(true);
    setBacktrackingIndex(null);
    setLogs(["[SYSTEM] Solving started..."]);

    workerRef.current = new Worker(
      new URL("../logic/solver.worker.ts", import.meta.url),
      { type: "module" },
    );

    //handle messages from the worker
    workerRef.current.onmessage = (e) => {
      const { board: updatedBoard, type, index, isBacktracking, log } = e.data;
      setBoard(updatedBoard); //update the board
      if (log) addLog(`[ALGO] ${log}`); //add log message
      if (index !== undefined) {
        setSelectedIndex(index);
        setBacktrackingIndex(isBacktracking ? index : null);
      }
      if (type === "solved" || type === "failed") {
        stopSolver();
      }
    };

    workerRef.current.postMessage({ board, options });
  }, [board, isSolving, stopSolver, addLog, options]);

  useEffect(() => {
    return () => {
      workerRef.current?.terminate(); //cleanup on unmount
    };
  }, []);

  const value = {
    board,
    initialIndices,
    selectedIndex,
    invalidIndices,
    backtrackingIndex,
    logs,
    isSolving,
    options,
    setSelectedIndex,
    setCellValue,
    loadPuzzle,
    generateGame,
    solveBoard,
    clearBoard,
    stopSolver,
    setOptions,
  };

  return (
    <SudokuContext.Provider value={value}>{children}</SudokuContext.Provider>
  );
};

export const useSudokuContext = () => {
  const context = useContext(SudokuContext);
  if (!context) {
    throw new Error("useSudoku must be used within SudokuProvider");
  }
  return context;
};
