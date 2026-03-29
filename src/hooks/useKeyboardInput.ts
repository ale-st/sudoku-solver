import { useEffect } from "react";

interface UseKeyboardInputProps {
  selectedIndex: number | null;
  isSolving: boolean;
  setCellValue: (index: number, value: number) => void;
  setSelectedIndex: (index: number | null) => void;
}

export function useKeyboardInput({
  selectedIndex,
  isSolving,
  setCellValue,
  setSelectedIndex,
}: UseKeyboardInputProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null || isSolving) return;

      if (e.key >= "1" && e.key <= "9") {
        setCellValue(selectedIndex, parseInt(e.key, 10));
      } else if (e.key === "Backspace" || e.key === "0") {
        setCellValue(selectedIndex, 0);
      } else if (e.key === "ArrowUp" && selectedIndex >= 9) {
        setSelectedIndex(selectedIndex - 9);
      } else if (e.key === "ArrowDown" && selectedIndex <= 71) {
        setSelectedIndex(selectedIndex + 9);
      } else if (e.key === "ArrowLeft" && selectedIndex % 9 !== 0) {
        setSelectedIndex(selectedIndex - 1);
      } else if (e.key === "ArrowRight" && selectedIndex % 9 !== 8) {
        setSelectedIndex(selectedIndex + 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, setCellValue, setSelectedIndex, isSolving]);
}
