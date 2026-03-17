import type { CellState, Clue } from '../data/types.ts';
import { Cell } from './Cell.tsx';
import { RowClues, ColClues } from './Clues.tsx';

interface BoardProps {
  board: CellState[][];
  rowClues: Clue[][];
  colClues: Clue[][];
  solution: boolean[][];
  onFill: (row: number, col: number) => void;
  onMark: (row: number, col: number) => void;
}

export function Board({ board, rowClues, colClues, onFill, onMark }: BoardProps) {
  const size = board.length;
  const cellSize = size <= 5 ? 48 : size <= 10 ? 36 : 28;

  return (
    <div className="board-wrapper" style={{ '--cell-size': `${cellSize}px` } as React.CSSProperties}>
      <div className="board-corner" />
      <ColClues clues={colClues} />
      <RowClues clues={rowClues} />
      <div
        className="board"
        style={{
          gridTemplateColumns: `repeat(${size}, var(--cell-size))`,
          gridTemplateRows: `repeat(${size}, var(--cell-size))`,
        }}
      >
        {board.map((row, r) =>
          row.map((cell, c) => (
            <Cell
              key={`${r}-${c}`}
              state={cell}
              row={r}
              col={c}
              boardSize={size}
              onFill={() => onFill(r, c)}
              onMark={() => onMark(r, c)}
            />
          ))
        )}
      </div>
    </div>
  );
}
