import type { Clue } from '../data/types.ts';

interface RowCluesProps {
  clues: Clue[][];
}

export function RowClues({ clues }: RowCluesProps) {
  return (
    <div className="clues clues--row">
      {clues.map((clue, i) => {
        const solved = clue.length > 0 && clue[0].solved;
        return (
          <div key={i} className={`clue-group clue-group--row${solved ? ' clue-group--solved' : ''}`}>
            {clue.map((n, j) => (
              <span key={j} className="clue-number">{n.value}</span>
            ))}
          </div>
        );
      })}
    </div>
  );
}

interface ColCluesProps {
  clues: Clue[][];
}

export function ColClues({ clues }: ColCluesProps) {
  return (
    <div className="clues clues--col">
      {clues.map((clue, i) => {
        const solved = clue.length > 0 && clue[0].solved;
        return (
          <div key={i} className={`clue-group clue-group--col${solved ? ' clue-group--solved' : ''}`}>
            {clue.map((n, j) => (
              <span key={j} className="clue-number">{n.value}</span>
            ))}
          </div>
        );
      })}
    </div>
  );
}
