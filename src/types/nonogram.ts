export type CellState = 'empty' | 'filled' | 'marked';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Clue {
  value: number;
  solved: boolean;
}

export interface NonogramPuzzle {
  id: string;
  title: string;
  titleKo: string;
  size: number;
  difficulty: Difficulty;
  solution: boolean[][];
  rowClues: Clue[][];
  colClues: Clue[][];
  category: string;
}

export interface GameState {
  puzzle: NonogramPuzzle;
  board: CellState[][];
  status: 'playing' | 'won' | 'paused';
  timer: number;
  mistakes: number;
  selectedTool: 'fill' | 'mark';
  history: CellState[][][];
}
