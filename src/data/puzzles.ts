import type { NonogramPuzzle, Clue, Difficulty } from '@/types/nonogram';

const _ = false;
const X = true;

function cluesFromSolution(solution: boolean[][]): { rowClues: Clue[][]; colClues: Clue[][] } {
  const rows = solution.length;
  const cols = solution[0].length;
  const rowClues: Clue[][] = [];
  const colClues: Clue[][] = [];

  for (let r = 0; r < rows; r++) {
    const clue: Clue[] = [];
    let count = 0;
    for (let c = 0; c < cols; c++) {
      if (solution[r][c]) { count++; }
      else if (count > 0) { clue.push({ value: count, solved: false }); count = 0; }
    }
    if (count > 0) clue.push({ value: count, solved: false });
    rowClues.push(clue.length > 0 ? clue : [{ value: 0, solved: false }]);
  }

  for (let c = 0; c < cols; c++) {
    const clue: Clue[] = [];
    let count = 0;
    for (let r = 0; r < rows; r++) {
      if (solution[r][c]) { count++; }
      else if (count > 0) { clue.push({ value: count, solved: false }); count = 0; }
    }
    if (count > 0) clue.push({ value: count, solved: false });
    colClues.push(clue.length > 0 ? clue : [{ value: 0, solved: false }]);
  }

  return { rowClues, colClues };
}

function makePuzzle(
  id: string, title: string, titleKo: string,
  difficulty: Difficulty, category: string,
  solution: boolean[][],
): NonogramPuzzle {
  const { rowClues, colClues } = cluesFromSolution(solution);
  return { id, title, titleKo, size: solution.length, difficulty, solution, rowClues, colClues, category };
}

export const puzzles: NonogramPuzzle[] = [
  // === 5x5 Easy ===
  makePuzzle('heart', 'Heart', '하트', 'easy', 'shapes', [
    [_, X, _, X, _],
    [X, X, X, X, X],
    [X, X, X, X, X],
    [_, X, X, X, _],
    [_, _, X, _, _],
  ]),
  makePuzzle('star', 'Star', '별', 'easy', 'shapes', [
    [_, _, X, _, _],
    [_, X, X, X, _],
    [X, X, X, X, X],
    [_, X, _, X, _],
    [_, X, _, X, _],
  ]),
  makePuzzle('house', 'House', '집', 'easy', 'objects', [
    [_, _, X, _, _],
    [_, X, X, X, _],
    [X, X, X, X, X],
    [X, _, X, _, X],
    [X, X, X, X, X],
  ]),
  makePuzzle('fish', 'Fish', '물고기', 'easy', 'animals', [
    [_, X, _, _, _],
    [X, X, X, _, _],
    [X, X, X, X, X],
    [X, X, X, _, _],
    [_, X, _, _, _],
  ]),
  makePuzzle('flower', 'Flower', '꽃', 'easy', 'nature', [
    [_, _, X, _, _],
    [_, X, X, X, _],
    [X, X, _, X, X],
    [_, X, X, X, _],
    [_, _, X, _, _],
  ]),

  // === 10x10 Medium ===
  makePuzzle('cat-face', 'Cat Face', '고양이 얼굴', 'medium', 'animals', [
    [X, _, _, _, _, _, _, _, _, X],
    [X, X, _, _, _, _, _, _, X, X],
    [X, X, X, X, X, X, X, X, X, X],
    [X, _, X, _, _, _, _, X, _, X],
    [X, X, X, X, X, X, X, X, X, X],
    [X, _, _, X, _, _, X, _, _, X],
    [X, _, _, _, X, X, _, _, _, X],
    [_, X, _, _, _, _, _, _, X, _],
    [_, _, X, _, _, _, _, X, _, _],
    [_, _, _, X, X, X, X, _, _, _],
  ]),
  makePuzzle('rocket', 'Rocket', '로켓', 'medium', 'objects', [
    [_, _, _, _, X, _, _, _, _, _],
    [_, _, _, X, X, X, _, _, _, _],
    [_, _, _, X, X, X, _, _, _, _],
    [_, _, X, X, X, X, X, _, _, _],
    [_, _, X, X, X, X, X, _, _, _],
    [_, X, X, X, X, X, X, X, _, _],
    [_, X, _, X, X, X, _, X, _, _],
    [_, X, _, X, X, X, _, X, _, _],
    [X, _, _, _, X, _, _, _, X, _],
    [X, _, _, X, _, X, _, _, X, _],
  ]),
  makePuzzle('tree', 'Tree', '나무', 'medium', 'nature', [
    [_, _, _, _, X, _, _, _, _, _],
    [_, _, _, X, X, X, _, _, _, _],
    [_, _, X, X, X, X, X, _, _, _],
    [_, X, X, X, X, X, X, X, _, _],
    [_, _, X, X, X, X, X, _, _, _],
    [_, X, X, X, X, X, X, X, _, _],
    [X, X, X, X, X, X, X, X, X, _],
    [_, _, _, _, X, _, _, _, _, _],
    [_, _, _, _, X, _, _, _, _, _],
    [_, _, _, X, X, X, _, _, _, _],
  ]),
  makePuzzle('robot', 'Robot', '로봇', 'medium', 'objects', [
    [_, _, X, X, X, X, X, X, _, _],
    [_, _, X, _, _, _, _, X, _, _],
    [_, _, X, X, _, X, X, X, _, _],
    [_, _, X, _, _, _, _, X, _, _],
    [_, _, X, X, X, X, X, X, _, _],
    [_, _, _, X, X, X, X, _, _, _],
    [_, _, X, X, X, X, X, X, _, _],
    [_, _, X, _, _, _, _, X, _, _],
    [_, _, X, X, X, X, X, X, _, _],
    [_, _, X, _, _, _, _, X, _, _],
  ]),
  makePuzzle('crown', 'Crown', '왕관', 'medium', 'objects', [
    [_, X, _, _, _, _, _, _, X, _],
    [_, X, _, _, X, _, _, _, X, _],
    [_, X, X, _, X, _, _, X, X, _],
    [_, X, X, _, X, _, _, X, X, _],
    [_, X, X, X, X, X, X, X, X, _],
    [_, X, X, X, X, X, X, X, X, _],
    [_, X, X, X, X, X, X, X, X, _],
    [_, _, X, X, X, X, X, X, _, _],
    [_, _, _, X, X, X, X, _, _, _],
    [_, _, X, X, X, X, X, X, _, _],
  ]),

  // === 15x15 Hard ===
  makePuzzle('airplane', 'Airplane', '비행기', 'hard', 'objects', [
    [_, _, _, _, _, _, _, X, _, _, _, _, _, _, _],
    [_, _, _, _, _, _, X, X, _, _, _, _, _, _, _],
    [_, _, _, _, _, _, X, X, _, _, _, _, _, _, _],
    [_, _, _, _, _, X, X, X, X, _, _, _, _, _, _],
    [_, _, _, _, _, X, X, X, X, _, _, _, _, _, _],
    [X, X, _, _, X, X, X, X, X, X, _, _, _, _, _],
    [_, X, X, X, X, X, X, X, X, X, X, X, X, X, _],
    [_, _, X, X, X, X, X, X, X, X, X, X, X, X, X],
    [_, X, X, X, X, X, X, X, X, X, X, X, X, X, _],
    [X, X, _, _, X, X, X, X, X, X, _, _, _, _, _],
    [_, _, _, _, _, X, X, X, X, _, _, _, _, _, _],
    [_, _, _, _, _, X, X, X, X, _, _, _, _, _, _],
    [_, _, _, _, _, _, X, X, _, _, _, _, _, _, _],
    [_, _, _, _, _, _, X, X, _, _, _, _, _, _, _],
    [_, _, _, _, _, _, _, X, _, _, _, _, _, _, _],
  ]),
  makePuzzle('city', 'City', '도시', 'hard', 'places', [
    [_, _, _, _, _, _, _, _, _, _, _, X, _, _, _],
    [_, _, _, _, _, _, _, _, _, _, _, X, _, _, _],
    [_, _, _, _, _, _, _, _, _, _, X, X, X, _, _],
    [_, _, _, X, _, _, _, _, _, _, X, X, X, _, _],
    [_, _, _, X, _, _, _, X, _, _, X, X, X, _, _],
    [_, _, X, X, X, _, _, X, _, X, X, X, X, X, _],
    [_, _, X, X, X, _, X, X, X, X, X, X, X, X, _],
    [_, _, X, X, X, _, X, X, X, X, X, X, X, X, _],
    [_, X, X, X, X, X, X, X, X, X, X, X, X, X, _],
    [_, X, X, X, X, X, X, X, X, X, X, X, X, X, _],
    [_, X, X, X, X, X, X, X, X, X, X, X, X, X, _],
    [_, X, X, X, X, X, X, X, X, X, X, X, X, X, _],
    [_, X, X, X, X, X, X, X, X, X, X, X, X, X, _],
    [_, X, X, X, X, X, X, X, X, X, X, X, X, X, _],
    [X, X, X, X, X, X, X, X, X, X, X, X, X, X, X],
  ]),
  makePuzzle('dragon', 'Dragon', '용', 'hard', 'fantasy', [
    [_, _, _, _, X, X, _, _, _, _, _, _, _, _, _],
    [_, _, _, X, X, X, X, _, _, _, _, _, _, _, _],
    [_, _, X, X, X, X, _, _, _, _, _, _, _, _, _],
    [_, X, X, X, _, _, _, _, _, _, _, _, _, X, _],
    [X, X, X, _, _, _, _, _, _, _, _, _, X, X, _],
    [X, X, _, _, _, _, _, _, _, _, _, X, X, X, _],
    [_, X, _, _, _, _, _, _, _, _, X, X, X, _, _],
    [_, X, X, _, _, _, _, _, _, X, X, X, _, _, _],
    [_, _, X, X, _, _, _, _, X, X, X, _, _, _, _],
    [_, _, _, X, X, _, _, X, X, X, _, _, _, _, _],
    [_, _, _, _, X, X, X, X, X, _, _, _, _, _, _],
    [_, _, _, _, _, X, X, X, _, _, _, _, _, _, _],
    [_, _, _, _, X, X, X, X, X, _, _, _, _, _, _],
    [_, _, _, X, X, _, _, X, X, X, _, _, _, _, _],
    [_, _, X, X, _, _, _, _, X, X, _, _, _, _, _],
  ]),
  makePuzzle('castle', 'Castle', '성', 'hard', 'places', [
    [_, X, _, _, _, X, _, _, _, X, _, _, _, X, _],
    [_, X, _, _, _, X, _, _, _, X, _, _, _, X, _],
    [X, X, X, _, X, X, X, _, X, X, X, _, X, X, X],
    [X, X, X, _, X, X, X, _, X, X, X, _, X, X, X],
    [X, X, X, X, X, X, X, X, X, X, X, X, X, X, X],
    [X, X, X, X, X, X, X, X, X, X, X, X, X, X, X],
    [X, _, _, X, X, X, X, X, X, X, X, X, _, _, X],
    [X, _, _, X, _, _, _, X, _, _, _, X, _, _, X],
    [X, _, _, X, _, _, _, X, _, _, _, X, _, _, X],
    [X, X, X, X, _, _, _, X, _, _, _, X, X, X, X],
    [X, X, X, X, _, _, _, X, _, _, _, X, X, X, X],
    [X, X, X, X, X, X, X, X, X, X, X, X, X, X, X],
    [_, _, _, _, X, X, X, X, X, X, X, _, _, _, _],
    [_, _, _, _, X, _, _, _, _, _, X, _, _, _, _],
    [_, _, _, _, X, X, X, X, X, X, X, _, _, _, _],
  ]),
  makePuzzle('anchor', 'Anchor', '닻', 'hard', 'objects', [
    [_, _, _, _, _, _, X, _, _, _, _, _, _, _, _],
    [_, _, _, _, _, X, X, X, _, _, _, _, _, _, _],
    [_, _, _, _, _, X, X, X, _, _, _, _, _, _, _],
    [_, _, _, _, _, _, X, _, _, _, _, _, _, _, _],
    [_, _, X, X, X, X, X, X, X, X, X, _, _, _, _],
    [_, _, _, _, _, _, X, _, _, _, _, _, _, _, _],
    [_, _, _, _, _, _, X, _, _, _, _, _, _, _, _],
    [_, _, _, _, _, _, X, _, _, _, _, _, _, _, _],
    [_, _, _, _, _, _, X, _, _, _, _, _, _, _, _],
    [_, _, _, _, _, _, X, _, _, _, _, _, _, _, _],
    [_, _, _, _, _, _, X, _, _, _, _, _, _, _, _],
    [_, X, _, _, _, _, X, _, _, _, _, _, X, _, _],
    [_, _, X, _, _, _, X, _, _, _, _, X, _, _, _],
    [_, _, _, X, X, X, X, X, X, X, X, _, _, _, _],
    [_, _, _, _, _, X, X, X, _, _, _, _, _, _, _],
  ]),
];
