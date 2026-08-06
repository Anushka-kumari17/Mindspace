import React, { useEffect, useState, useRef, useCallback } from "react";
import { X, Pause, Play, RotateCcw } from "lucide-react";

const PHASES = [
  { key: "inhale", label: "Breathe In", seconds: 4, scale: 1.35 },
  { key: "hold1", label: "Hold", seconds: 4, scale: 1.35 },
  { key: "exhale", label: "Breathe Out", seconds: 4, scale: 0.8 },
  { key: "hold2", label: "Hold", seconds: 4, scale: 0.8 },
];
const TOTAL_CYCLES = 5;

export default function BreathingExercise({ onClose }) {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(PHASES[0].seconds);
  const [cycle, setCycle] = useState(1);
  const [running, setRunning] = useState(true);
  const [done, setDone] = useState(false);
  const intervalRef = useRef(null);

  const phase = PHASES[phaseIndex];

  const tick = useCallback(() => {
    setSecondsLeft((s) => {
      if (s > 1) return s - 1;

      // Move to next phase
      setPhaseIndex((pi) => {
        const nextIndex = (pi + 1) % PHASES.length;
        if (nextIndex === 0) {
          setCycle((c) => {
            const nextCycle = c + 1;
            if (nextCycle > TOTAL_CYCLES) {
              setDone(true);
              setRunning(false);
            }
            return nextCycle;
          });
        }
        return nextIndex;
      });
      return PHASES[(phaseIndex + 1) % PHASES.length].seconds;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phaseIndex]);

  useEffect(() => {
    if (!running || done) return;
    intervalRef.current = setInterval(tick, 1000);
    return () => clearInterval(intervalRef.current);
  }, [running, done, tick]);

  const restart = () => {
    setPhaseIndex(0);
    setSecondsLeft(PHASES[0].seconds);
    setCycle(1);
    setDone(false);
    setRunning(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
      <div className="card w-full max-w-sm text-center relative overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
        >
          <X size={20} />
        </button>

        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-1">Breathing Exercise</h2>
        <p className="text-xs text-gray-400 mb-6">
          {done ? "Nicely done" : `Cycle ${cycle} of ${TOTAL_CYCLES}`}
        </p>

        {/* Animated breathing character */}
        <div className="relative flex items-center justify-center h-56 mb-4">
          <div
            className="absolute rounded-full bg-mind-gradient shadow-glow flex items-center justify-center transition-transform ease-in-out"
            style={{
              width: 140,
              height: 140,
              transform: `scale(${done ? 1.1 : phase.scale})`,
              transitionDuration: `${phase.seconds}s`,
            }}
          >
            {/* Simple friendly face */}
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
              <circle cx="20" cy="26" r="4" fill="white" />
              <circle cx="40" cy="26" r="4" fill="white" />
              <path
                d={done ? "M18 38C24 44 36 44 42 38" : "M20 38C25 42 35 42 40 38"}
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>
        </div>

        {done ? (
          <div className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-gray-300">
              You completed {TOTAL_CYCLES} rounds of breathing. Notice how you feel right now.
            </p>
            <div className="flex gap-2 justify-center">
              <button onClick={restart} className="btn-secondary flex items-center gap-2 text-sm">
                <RotateCcw size={16} /> Do it again
              </button>
              <button onClick={onClose} className="btn-primary text-sm">
                Done
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <p className="text-2xl font-semibold text-mind-700 dark:text-mind-300">{phase.label}</p>
              <p className="text-4xl font-bold text-gray-800 dark:text-gray-100 mt-1">{secondsLeft}</p>
            </div>
            <button
              onClick={() => setRunning((r) => !r)}
              className="btn-secondary inline-flex items-center gap-2 text-sm"
            >
              {running ? <Pause size={16} /> : <Play size={16} />}
              {running ? "Pause" : "Resume"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
