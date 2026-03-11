import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const QuizTimer = ({ duration = 600, onTimeUp, paused = false }) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (paused) return;
    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          onTimeUp && onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [paused, onTimeUp]);

  const mins = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const secs = String(timeLeft % 60).padStart(2, '0');
  const pct = (timeLeft / duration) * 100;

  const color = timeLeft > duration * 0.5
    ? 'text-green-600 dark:text-green-400'
    : timeLeft > duration * 0.25
    ? 'text-yellow-600 dark:text-yellow-400'
    : 'text-red-600 dark:text-red-400';

  const strokeColor = timeLeft > duration * 0.5 ? '#22c55e' : timeLeft > duration * 0.25 ? '#f59e0b' : '#ef4444';
  const radius = 20;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="flex items-center gap-2">
      <div className="relative w-12 h-12">
        <svg className="rotate-[-90deg]" width="48" height="48">
          <circle cx="24" cy="24" r={radius} fill="none" stroke="currentColor" strokeWidth="3"
            className="text-gray-200 dark:text-gray-700" />
          <motion.circle
            cx="24" cy="24" r={radius} fill="none" stroke={strokeColor} strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - (pct / 100) * circumference}
            transition={{ duration: 0.5 }}
          />
        </svg>
        <span className={`absolute inset-0 flex items-center justify-center text-xs font-bold ${color}`}>
          {timeLeft < 10 ? `0:0${timeLeft}` : timeLeft < 60 ? `0:${secs}` : `${mins[1]}`}
        </span>
      </div>
      <div>
        <p className={`text-lg font-bold tabular-nums ${color}`}>{mins}:{secs}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">remaining</p>
      </div>
    </div>
  );
};

export default QuizTimer;
