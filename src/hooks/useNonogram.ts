import { useState, useEffect, useCallback, useRef } from 'react';
import type { CellState, NonogramPuzzle } from '@/types/nonogram';
import type { Tool, GameStatus, HistoryEntry } from '@/data/types';
import { checkRowClues, validateBoard } from '@/lib/nonogram';

function createEmptyBoard(size: number): CellState[][] {
  return Array.from({ length: size }, () =>
    Array.from({ length: size }, () => 'empty' as CellState)
  );
}

export function useNonogram(initialPuzzle: NonogramPuzzle) {
  const [puzzle, setPuzzle] = useState<NonogramPuzzle>(initialPuzzle);
  const [board, setBoard] = useState<CellState[][]>(() => createEmptyBoard(initialPuzzle.size));
  const [selectedTool, setSelectedTool] = useState<Tool>('fill');
  const [timer, setTimer] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [status, setStatus] = useState<GameStatus>('playing');
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [liveRowClues, setLiveRowClues] = useState(puzzle.rowClues);
  const [liveColClues, setLiveColClues] = useState(puzzle.colClues);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (status === 'playing') {
      timerRef.current = setInterval(() => {
        setTimer(t => t + 1);
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [status]);

  const updateClues = useCallback((currentBoard: CellState[][]) => {
    const { rowClues, colClues } = checkRowClues(currentBoard, puzzle.solution);
    setLiveRowClues(rowClues);
    setLiveColClues(colClues);
  }, [puzzle]);

  const fillCell = useCallback((row: number, col: number) => {
    if (status !== 'playing') return;
    setBoard(prev => {
      const next = prev.map(r => [...r]);
      const prevState = next[row][col];
      if (prevState === 'marked') return prev;
      const newState: CellState = prevState === 'filled' ? 'empty' : 'filled';
      next[row][col] = newState;

      if (newState === 'filled' && !puzzle.solution[row][col]) {
        setMistakes(m => m + 1);
      }

      setHistory(h => [...h, { row, col, prevState }]);
      updateClues(next);

      if (validateBoard(next, puzzle.solution)) {
        setStatus('won');
      }
      return next;
    });
  }, [status, puzzle, updateClues]);

  const markCell = useCallback((row: number, col: number) => {
    if (status !== 'playing') return;
    setBoard(prev => {
      const next = prev.map(r => [...r]);
      const prevState = next[row][col];
      if (prevState === 'filled') return prev;
      const newState: CellState = prevState === 'marked' ? 'empty' : 'marked';
      next[row][col] = newState;
      setHistory(h => [...h, { row, col, prevState }]);
      return next;
    });
  }, [status]);

  const undoMove = useCallback(() => {
    if (status !== 'playing' || history.length === 0) return;
    const last = history[history.length - 1];
    setBoard(prev => {
      const next = prev.map(r => [...r]);
      next[last.row][last.col] = last.prevState;
      updateClues(next);
      return next;
    });
    setHistory(h => h.slice(0, -1));
  }, [status, history, updateClues]);

  const resetBoard = useCallback(() => {
    setBoard(createEmptyBoard(puzzle.size));
    setMistakes(0);
    setTimer(0);
    setHistory([]);
    setStatus('playing');
    setLiveRowClues(puzzle.rowClues);
    setLiveColClues(puzzle.colClues);
  }, [puzzle]);

  const newPuzzle = useCallback((p: NonogramPuzzle) => {
    setPuzzle(p);
    setBoard(createEmptyBoard(p.size));
    setSelectedTool('fill');
    setTimer(0);
    setMistakes(0);
    setStatus('playing');
    setHistory([]);
    setLiveRowClues(p.rowClues);
    setLiveColClues(p.colClues);
  }, []);

  return {
    puzzle,
    board,
    selectedTool,
    setSelectedTool,
    timer,
    mistakes,
    status,
    rowClues: liveRowClues,
    colClues: liveColClues,
    fillCell,
    markCell,
    undoMove,
    resetBoard,
    newPuzzle,
  };
}
