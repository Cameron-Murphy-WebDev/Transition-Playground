import { useEffect, useState } from 'react';

// Pure math: given the current cell, return the next cell index for an
// arrow key, or null if the move would leave the grid.
export function getNextCell(key, active, rows, cols) {
  switch (key) {
    case 'ArrowRight':
      return (active + 1) % cols !== 0 ? active + 1 : null;
    case 'ArrowLeft':
      return active % cols !== 0 ? active - 1 : null;
    case 'ArrowDown':
      return active + cols < rows * cols ? active + cols : null;
    case 'ArrowUp':
      return active >= cols ? active - cols : null;
    default:
      return null;
  }
}

// Owns the active-cell state and the keyboard listener. Returns the
// active cell index for the grid to render against.
export function useArrowNavigation(rows, cols) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    function moveActive(event) {
      const newCell = getNextCell(event.key, active, rows, cols);
      if (newCell !== null) {
        setActive(newCell);
      }
    }
    window.addEventListener('keydown', moveActive);
    return () => window.removeEventListener('keydown', moveActive);
  }, [active, rows, cols]);

  return active;
}
