import { motion } from 'framer-motion';
import type { CellState } from '../data/types.ts';

interface CellProps {
  state: CellState;
  onFill: () => void;
  onMark: () => void;
  row: number;
  col: number;
  boardSize: number;
}

export function Cell({ state, onFill, onMark, row, col, boardSize }: CellProps) {
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    onMark();
  };

  const borderRight = (col + 1) % 5 === 0 && col + 1 < boardSize;
  const borderBottom = (row + 1) % 5 === 0 && row + 1 < boardSize;

  return (
    <motion.div
      className={`cell cell--${state}${borderRight ? ' cell--border-right' : ''}${borderBottom ? ' cell--border-bottom' : ''}`}
      onClick={onFill}
      onContextMenu={handleContextMenu}
      whileHover={{ scale: 1.05, backgroundColor: state === 'empty' ? 'rgba(20, 184, 166, 0.08)' : undefined }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
    >
      {state === 'filled' && (
        <motion.div
          className="cell__fill"
          initial={{ scale: 0, borderRadius: '50%' }}
          animate={{ scale: 1, borderRadius: '2px' }}
          transition={{ type: 'spring', stiffness: 600, damping: 25 }}
        />
      )}
      {state === 'marked' && (
        <motion.span
          className="cell__mark"
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 20 }}
        >
          ✕
        </motion.span>
      )}
    </motion.div>
  );
}
