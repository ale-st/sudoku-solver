import { Cell } from './Cell';

interface SudokuGridProps {
  board: number[];
  initialIndices?: Set<number>;
  selectedIndex?: number | null;
  backtrackingIndex?: number | null;
  invalidIndices?: Set<number>;
  mrvMap?: Record<number, number>;
  onCellClick: (index: number) => void;
}

export const SudokuGrid: React.FC<SudokuGridProps> = ({
  board,
  initialIndices = new Set(),
  selectedIndex = null,
  backtrackingIndex = null,
  invalidIndices = new Set(),
  mrvMap = {},
  onCellClick,
}: SudokuGridProps) => {
  // Helper to get 3x3 blocks
  const getBlocks = () => {
    const blocks = [];
    for (let br = 0; br < 3; br++) {
      for (let bc = 0; bc < 3; bc++) {
        const block = [];
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            block.push((br * 3 + r) * 9 + (bc * 3 + c));
          }
        }
        blocks.push(block);
      }
    }
    return blocks;
  };
 return (
    <div className="grid aspect-square w-full max-w-full mx-auto grid-cols-3 grid-rows-3 gap-0.5 border-2 border-text-primary bg-text-primary shadow-xl">
      {getBlocks().map((blockIndices, blockIdx) => (
        <div
          key={blockIdx}
          className="grid grid-cols-3 grid-rows-3 gap-px bg-border-default"
        >
          {blockIndices.map((idx) => (
            <Cell
              key={idx}
              value={board[idx]}
              isInitial={initialIndices.has(idx)}
              isSelected={selectedIndex === idx}
              isBacktracking={backtrackingIndex === idx}
              isValid={!invalidIndices.has(idx)}
              mrvValue={mrvMap[idx]}
              onClick={() => onCellClick(idx)}
            />
          ))}
        </div>
      ))}
    </div>
  );
};
