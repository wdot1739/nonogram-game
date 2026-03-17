import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface WinModalProps {
  seconds: number;
  mistakes: number;
  puzzleName: string;
  solution: boolean[][];
  onNewGame: () => void;
}

function Confetti() {
  const [particles] = useState(() =>
    Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 1.5 + Math.random() * 1.5,
      color: ['#14b8a6', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6'][Math.floor(Math.random() * 5)],
      size: 4 + Math.random() * 6,
    }))
  );

  return (
    <div className="confetti-container">
      {particles.map(p => (
        <motion.div
          key={p.id}
          className="confetti-particle"
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          }}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{
            y: '100vh',
            opacity: 0,
            rotate: 360 + Math.random() * 360,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeIn',
          }}
        />
      ))}
    </div>
  );
}

function CompletedArt({ solution }: { solution: boolean[][] }) {
  const size = solution.length;
  const cellSize = Math.max(6, Math.min(16, Math.floor(160 / size)));

  return (
    <div className="completed-art">
      {solution.map((row, r) =>
        row.map((filled, c) => (
          <motion.div
            key={`${r}-${c}`}
            style={{
              width: cellSize,
              height: cellSize,
              backgroundColor: filled ? '#14b8a6' : 'transparent',
              borderRadius: '1px',
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: (r * size + c) * 0.01, duration: 0.2 }}
          />
        ))
      )}
    </div>
  );
}

export function WinModal({ seconds, mistakes, puzzleName, solution, onNewGame }: WinModalProps) {
  const [show, setShow] = useState(false);
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const display = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="win-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <Confetti />
          <motion.div
            className="win-modal"
            initial={{ scale: 0.8, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25, delay: 0.1 }}
          >
            <h2 className="win-modal__title">퍼즐 완성! 🎉</h2>
            <p className="win-modal__puzzle-name">{puzzleName}</p>

            <div className="win-modal__art" style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${solution.length}, 1fr)`,
              justifyItems: 'center',
              gap: '0px',
            }}>
              <CompletedArt solution={solution} />
            </div>

            <div className="win-modal__stats">
              <div className="win-modal__stat">
                <span className="win-modal__stat-label">시간</span>
                <span className="win-modal__stat-value">{display}</span>
              </div>
              <div className="win-modal__stat">
                <span className="win-modal__stat-label">실수</span>
                <span className="win-modal__stat-value">{mistakes}</span>
              </div>
            </div>

            <button className="win-modal__btn" onClick={onNewGame}>
              다음 퍼즐 →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
