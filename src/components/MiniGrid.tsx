export const MiniGrid = ({
  clues,
  activeColor,
}: {
  clues: number;
  activeColor: string;
}) => {
  // Generate a deterministic pattern based on clue count
  const cells = Array.from({ length: 81 }, (_, i) => {
    // Pseudo-random distribution that looks like a Sudoku board
    const factor = ((i % 9) + 1) * (Math.floor(i / 9) + 1);
    return (factor * 7) % 10 < (clues / 81) * 10;
  });

  return (
    <div className="grid grid-cols-9 gap-0.5 rounded bg-bg-surface p-1 shadow-inner h-28 w-28 shrink-0">
      {cells.map((isClue, i) => (
        <div
          key={i}
          className={`rounded-[1px] ${
            isClue ? activeColor : 'bg-border-default/10'
          }`}
        />
      ))}
    </div>
  );
};
