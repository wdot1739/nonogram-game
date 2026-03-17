import { useState } from 'react';
import type { NonogramPuzzle, Difficulty } from '../data/types.ts';

interface PuzzleSelectorProps {
  puzzles: NonogramPuzzle[];
  currentId: string;
  onSelect: (puzzle: NonogramPuzzle) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const difficultyLabels: Record<Difficulty, string> = {
  easy: '쉬움',
  medium: '보통',
  hard: '어려움',
};

const difficultyColors: Record<Difficulty, string> = {
  easy: '#22c55e',
  medium: '#f59e0b',
  hard: '#ef4444',
};

type FilterTab = 'all' | 'easy' | 'medium' | 'hard';

export function PuzzleSelector({ puzzles, currentId, onSelect, open, onOpenChange }: PuzzleSelectorProps) {
  const [filter, setFilter] = useState<FilterTab>('all');

  if (!open) return null;

  const filtered = filter === 'all' ? puzzles : puzzles.filter(p => p.difficulty === filter);

  const tabs: { key: FilterTab; label: string }[] = [
    { key: 'all', label: '전체' },
    { key: 'easy', label: '쉬움' },
    { key: 'medium', label: '보통' },
    { key: 'hard', label: '어려움' },
  ];

  return (
    <div className="puzzle-overlay" onClick={() => onOpenChange(false)}>
      <div className="puzzle-dialog" onClick={e => e.stopPropagation()}>
        <div className="puzzle-dialog__header">
          <h2 className="puzzle-dialog__title">퍼즐 선택</h2>
          <button className="puzzle-dialog__close" onClick={() => onOpenChange(false)}>✕</button>
        </div>

        <div className="puzzle-dialog__tabs">
          {tabs.map(tab => (
            <button
              key={tab.key}
              className={`puzzle-dialog__tab${filter === tab.key ? ' puzzle-dialog__tab--active' : ''}`}
              onClick={() => setFilter(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="puzzle-dialog__grid">
          {filtered.map(p => (
            <button
              key={p.id}
              className={`puzzle-card${p.id === currentId ? ' puzzle-card--active' : ''}`}
              onClick={() => { onSelect(p); onOpenChange(false); }}
            >
              <div className="puzzle-card__preview">
                <MiniGrid solution={p.solution} size={p.size} />
              </div>
              <div className="puzzle-card__info">
                <span className="puzzle-card__name">{p.titleKo}</span>
                <div className="puzzle-card__meta">
                  <span
                    className="puzzle-card__difficulty"
                    style={{ color: difficultyColors[p.difficulty] }}
                  >
                    {difficultyLabels[p.difficulty]}
                  </span>
                  <span className="puzzle-card__size">{p.size}×{p.size}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function MiniGrid({ solution, size }: { solution: boolean[][]; size: number }) {
  const cellSize = Math.max(2, Math.min(4, Math.floor(48 / size)));
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${size}, ${cellSize}px)`,
        gridTemplateRows: `repeat(${size}, ${cellSize}px)`,
        gap: '0px',
      }}
    >
      {solution.map((row, r) =>
        row.map((filled, c) => (
          <div
            key={`${r}-${c}`}
            style={{
              width: cellSize,
              height: cellSize,
              backgroundColor: filled ? '#1e293b' : '#e2e8f0',
            }}
          />
        ))
      )}
    </div>
  );
}
