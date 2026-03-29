interface CellProps {
  value: number;
  isInitial?: boolean;
  isSelected?: boolean;
  isBacktracking?: boolean;
  isValid?: boolean;
  mrvValue?: number;
  onClick: () => void;
}

export const Cell = ({
  value,
  isInitial = false,
  isSelected = false,
  isBacktracking = false,
  isValid = true,
  mrvValue,
  onClick,
}: CellProps) => {
  return (
    <div
      onClick={onClick}
      className={`relative flex aspect-square cursor-pointer items-center justify-center text-lg sm:text-xl hover:bg-bg-surface ${
        isBacktracking
          ? "bg-red-600/60! text-white! scale-90 z-20 font-bold shadow-xl"
          : isSelected
            ? "bg-primary/10 ring-2 ring-inset ring-primary z-10"
            : !isValid
              ? "bg-red-100 text-red-600"
              : "bg-white"
      } ${isInitial ? "font-bold text-text-primary" : "font-medium text-primary"}`}
    >
      {value !== 0 ? value : ""}

      {mrvValue !== undefined && value === 0 && (
        <span className="absolute top-1 right-1 text-[8px] font-mono text-text-secondary opacity-50">
          {mrvValue}
        </span>
      )}
    </div>
  );
};
