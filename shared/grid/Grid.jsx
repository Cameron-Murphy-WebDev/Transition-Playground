import PropTypes from 'prop-types';
import './Grid.scss';

function Grid({ cellCount = 10, element }) {
  const rows = cellCount;
  const cols = cellCount;
  const cells = Array.from({ length: rows }, () => Array(cols).fill(0));

  return (
    <div
      className="Grid"
      style={{
        '--cell-count': cellCount,
      }}
    >
      {cells.map((row, rowIndex) => {
        return row.map((col, columnIndex) => {
          const cellID = rowIndex * cols + columnIndex;
          return { ...element, key: cellID };
        });
      })}
    </div>
  );
}

Grid.propTypes = {
  cellCount: PropTypes.number.isRequired,
  element: PropTypes.element.isRequired,
};

export default Grid;
