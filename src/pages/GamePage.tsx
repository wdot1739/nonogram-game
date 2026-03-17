import { useState } from 'react';
import { Board } from '@/components/Board.tsx';
import { Controls } from '@/components/Controls.tsx';
import { PuzzleSelector } from '@/components/PuzzleSelector.tsx';
import { Timer } from '@/components/Timer.tsx';
import { WinModal } from '@/components/WinModal.tsx';
import { useNonogram } from '@/hooks/useNonogram.ts';
import { useKeyboard } from '@/hooks/useKeyboard.ts';
import { puzzles } from '@/data/puzzles.ts';

const difficultyLabels: Record<string, string> = {
  easy: '쉬움',
  medium: '보통',
  hard: '어려움',
};

const difficultyColors: Record<string, string> = {
  easy: '#22c55e',
  medium: '#f59e0b',
  hard: '#ef4444',
};

export default function GamePage() {
  const game = useNonogram(puzzles[0]);
  const [selectorOpen, setSelectorOpen] = useState(false);

  useKeyboard({
    setSelectedTool: game.setSelectedTool,
    undoMove: game.undoMove,
  });

  const handleNextPuzzle = () => {
    const currentIndex = puzzles.findIndex(p => p.id === game.puzzle.id);
    const nextIndex = (currentIndex + 1) % puzzles.length;
    game.newPuzzle(puzzles[nextIndex]);
  };

  return (
    <div className="game">
      <header className="game-header">
        <div className="game-header__top">
          <h1 className="game-header__title">{game.puzzle.titleKo}</h1>
          <span
            className="game-header__badge"
            style={{
              backgroundColor: difficultyColors[game.puzzle.difficulty] + '20',
              color: difficultyColors[game.puzzle.difficulty],
            }}
          >
            {difficultyLabels[game.puzzle.difficulty]}
          </span>
        </div>
        <div className="game-header__meta">
          <Timer seconds={game.timer} mistakes={game.mistakes} />
          <button className="game-header__select-btn" onClick={() => setSelectorOpen(true)}>
            퍼즐 선택
          </button>
        </div>
      </header>

      <main className="game-main">
        <Board
          board={game.board}
          rowClues={game.rowClues}
          colClues={game.colClues}
          solution={game.puzzle.solution}
          onFill={game.fillCell}
          onMark={game.markCell}
        />
      </main>

      <Controls
        selectedTool={game.selectedTool}
        onSelectTool={game.setSelectedTool}
        onUndo={game.undoMove}
        onReset={game.resetBoard}
      />

      <footer className="game-footer">
        <p>좌클릭: 채우기 · 우클릭: 표시 · F/M: 도구 전환 · Ctrl+Z: 되돌리기</p>
      </footer>

      <PuzzleSelector
        puzzles={puzzles}
        currentId={game.puzzle.id}
        onSelect={game.newPuzzle}
        open={selectorOpen}
        onOpenChange={setSelectorOpen}
      />

      {game.status === 'won' && (
        <WinModal
          seconds={game.timer}
          mistakes={game.mistakes}
          puzzleName={game.puzzle.titleKo}
          solution={game.puzzle.solution}
          onNewGame={handleNextPuzzle}
        />
      )}
    </div>
  );
}
