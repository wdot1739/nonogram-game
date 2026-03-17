interface TimerProps {
  seconds: number;
  mistakes: number;
}

export function Timer({ seconds, mistakes }: TimerProps) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const display = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return (
    <div className="timer">
      <div className="timer__item">
        <span className="timer__icon">⏱</span>
        <span className="timer__value">{display}</span>
      </div>
      <div className="timer__item timer__item--mistakes">
        <span className="timer__icon">✕</span>
        <span className="timer__value">{mistakes}</span>
      </div>
    </div>
  );
}
