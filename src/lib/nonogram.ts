import type { Clue, CellState, Difficulty } from '@/types/nonogram';

export function generateClues(solution: boolean[][]): { rowClues: Clue[][]; colClues: Clue[][] } {
  const rows = solution.length;
  const cols = solution[0].length;
  const rowClues: Clue[][] = [];
  const colClues: Clue[][] = [];

  for (let r = 0; r < rows; r++) {
    const clue: Clue[] = [];
    let count = 0;
    for (let c = 0; c < cols; c++) {
      if (solution[r][c]) {
        count++;
      } else if (count > 0) {
        clue.push({ value: count, solved: false });
        count = 0;
      }
    }
    if (count > 0) clue.push({ value: count, solved: false });
    rowClues.push(clue.length > 0 ? clue : [{ value: 0, solved: false }]);
  }

  for (let c = 0; c < cols; c++) {
    const clue: Clue[] = [];
    let count = 0;
    for (let r = 0; r < rows; r++) {
      if (solution[r][c]) {
        count++;
      } else if (count > 0) {
        clue.push({ value: count, solved: false });
        count = 0;
      }
    }
    if (count > 0) clue.push({ value: count, solved: false });
    colClues.push(clue.length > 0 ? clue : [{ value: 0, solved: false }]);
  }

  return { rowClues, colClues };
}

export function validateBoard(board: CellState[][], solution: boolean[][]): boolean {
  for (let r = 0; r < solution.length; r++) {
    for (let c = 0; c < solution[0].length; c++) {
      const isFilled = board[r][c] === 'filled';
      if (isFilled !== solution[r][c]) return false;
    }
  }
  return true;
}

function getLineClues(line: boolean[]): number[] {
  const clues: number[] = [];
  let count = 0;
  for (const cell of line) {
    if (cell) {
      count++;
    } else if (count > 0) {
      clues.push(count);
      count = 0;
    }
  }
  if (count > 0) clues.push(count);
  return clues.length > 0 ? clues : [0];
}

function getFilledLineClues(line: CellState[]): number[] {
  const clues: number[] = [];
  let count = 0;
  for (const cell of line) {
    if (cell === 'filled') {
      count++;
    } else if (count > 0) {
      clues.push(count);
      count = 0;
    }
  }
  if (count > 0) clues.push(count);
  return clues.length > 0 ? clues : [0];
}

function arraysEqual(a: number[], b: number[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

export function checkRowClues(
  board: CellState[][],
  solution: boolean[][],
): { rowClues: Clue[][]; colClues: Clue[][] } {
  const rows = solution.length;
  const cols = solution[0].length;
  const rowClues: Clue[][] = [];
  const colClues: Clue[][] = [];

  for (let r = 0; r < rows; r++) {
    const expected = getLineClues(solution[r]);
    const actual = getFilledLineClues(board[r]);
    const solved = arraysEqual(expected, actual);
    rowClues.push(expected.map(v => ({ value: v, solved })));
  }

  for (let c = 0; c < cols; c++) {
    const solCol = solution.map(row => row[c]);
    const boardCol = board.map(row => row[c]);
    const expected = getLineClues(solCol);
    const actual = getFilledLineClues(boardCol);
    const solved = arraysEqual(expected, actual);
    colClues.push(expected.map(v => ({ value: v, solved })));
  }

  return { rowClues, colClues };
}

export function generateRandomPuzzle(size: number, difficulty: Difficulty) {
  const density = difficulty === 'easy' ? 0.4 : difficulty === 'medium' ? 0.5 : 0.6;
  const solution: boolean[][] = [];

  for (let r = 0; r < size; r++) {
    const row: boolean[] = [];
    for (let c = 0; c < size; c++) {
      row.push(Math.random() < density);
    }
    solution.push(row);
  }

  const { rowClues, colClues } = generateClues(solution);

  return {
    id: `random-${Date.now()}`,
    title: `Random ${size}×${size}`,
    titleKo: `랜덤 ${size}×${size}`,
    size,
    difficulty,
    solution,
    rowClues,
    colClues,
    category: 'random',
  };
}
