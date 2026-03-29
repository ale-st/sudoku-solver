import { useState } from "react";

export function useTutorial() {
  const [showTutorial, setShowTutorial] = useState(
    () => !localStorage.getItem('sudoku_tutorial_seen')
  );
  const closeTutorial = () => {
    setShowTutorial(false);
    localStorage.setItem('sudoku_tutorial_seen', 'true');
  };
  return { showTutorial, closeTutorial };
}
