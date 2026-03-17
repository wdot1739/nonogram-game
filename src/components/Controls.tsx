import type { Tool } from '../data/types.ts';

interface ControlsProps {
  selectedTool: Tool;
  onSelectTool: (tool: Tool) => void;
  onUndo: () => void;
  onReset: () => void;
}

export function Controls({ selectedTool, onSelectTool, onUndo, onReset }: ControlsProps) {
  return (
    <div className="controls">
      <div className="controls__tools">
        <button
          className={`controls__btn controls__tool-btn${selectedTool === 'fill' ? ' controls__btn--active' : ''}`}
          onClick={() => onSelectTool('fill')}
          title="Fill (F)"
        >
          <span className="controls__icon">■</span>
          <span className="controls__label">채우기</span>
          <kbd className="controls__kbd">F</kbd>
        </button>
        <button
          className={`controls__btn controls__tool-btn${selectedTool === 'mark' ? ' controls__btn--active' : ''}`}
          onClick={() => onSelectTool('mark')}
          title="Mark (M)"
        >
          <span className="controls__icon">✕</span>
          <span className="controls__label">표시</span>
          <kbd className="controls__kbd">M</kbd>
        </button>
      </div>
      <div className="controls__actions">
        <button className="controls__btn controls__action-btn" onClick={onUndo} title="Undo (Ctrl+Z)">
          ↩ 되돌리기
        </button>
        <button className="controls__btn controls__action-btn controls__action-btn--danger" onClick={onReset} title="Reset">
          ↻ 초기화
        </button>
      </div>
    </div>
  );
}
