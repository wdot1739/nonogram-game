import { useEffect } from 'react';
import type { Tool } from '../data/types.ts';

interface UseKeyboardOptions {
  setSelectedTool: (tool: Tool) => void;
  undoMove: () => void;
}

export function useKeyboard({ setSelectedTool, undoMove }: UseKeyboardOptions) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'f' || e.key === 'F') {
        setSelectedTool('fill');
      } else if (e.key === 'm' || e.key === 'M') {
        setSelectedTool('mark');
      } else if (e.key === 'z' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        undoMove();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setSelectedTool, undoMove]);
}
