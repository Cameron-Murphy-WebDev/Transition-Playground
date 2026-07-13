import { useState, useEffect } from 'react';
import { CSSTransition } from 'react-transition-group';
import './Grid.scss';

function Grid({ cellCount = 10, image }) {
  const rows = cellCount;
  const cols = cellCount;
  const boxes = Array.from({ length: rows }, () => Array(cols).fill(0));
  const [active, setActive] = useState(false);

  const [cellRefs] = useState(() =>
    Array.from({ length: rows * cols }, () => ({
      current: null,
    })),
  );

  useEffect(() => {
    setActive((prev) => prev + 1);
  }, [active, setActive]);

  setTimeout(() => {
    setActive(0);
  }, 1);

  return (
    <div
      className="Grid"
      style={{
        '--cell-count': cellCount,
        '--grid-image': `url(${image})`,
      }}
    >
      {boxes.map((row, rowIndex) => {
        return row.map((col, columnIndex) => {
          const cellID = rowIndex * cols + columnIndex;
          return (
            <CSSTransition
              nodeRef={cellRefs[cellID]}
              classNames={'Fade'}
              key={cellID}
              in={active === cellID}
              timeout={1000}
            >
              <div
                ref={cellRefs[cellID]}
                className={`Cell`}
                style={{ gridColumn: 'span 1', gridRow: 'span 1' }}
              />
            </CSSTransition>
          );
        });
      })}
    </div>
  );
}

export default Grid;
