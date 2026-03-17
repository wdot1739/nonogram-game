// Re-export from canonical types
export type { CellState, Difficulty, Clue, NonogramPuzzle, GameState } from '@/types/nonogram';

// Alias for convenience
export type { NonogramPuzzle as Puzzle } from '@/types/nonogram';

export type Tool = 'fill' | 'mark';
export type GameStatus = 'playing' | 'won' | 'paused';

export interface HistoryEntry {
  row: number;
  col: number;
  prevState: import('@/types/nonogram').CellState;
}
