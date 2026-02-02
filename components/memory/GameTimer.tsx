"use client";

import { useEffect, useState } from "react";
import { Clock, MousePointer } from "lucide-react";

interface GameTimerProps {
  isRunning: boolean;
  onTimeUpdate?: (seconds: number) => void;
  moves: number;
  matchedPairs: number;
  totalPairs: number;
  resetKey?: number;
}

export default function GameTimer({
  isRunning,
  onTimeUpdate,
  moves,
  matchedPairs,
  totalPairs,
  resetKey,
}: GameTimerProps) {
  const [seconds, setSeconds] = useState(0);

  // Reset timer when resetKey changes
  useEffect(() => {
    setSeconds(0);
    onTimeUpdate?.(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => {
          const newTime = prev + 1;
          onTimeUpdate?.(newTime);
          return newTime;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, onTimeUpdate]);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-6 p-4 bg-parchment rounded-xl shadow-vintage">
      {/* Timer */}
      <div className="flex items-center gap-2">
        <Clock size={20} className="text-burgundy" />
        <span className="font-mono text-2xl font-bold text-burgundy">
          {formatTime(seconds)}
        </span>
      </div>

      {/* Moves */}
      <div className="flex items-center gap-2">
        <MousePointer size={20} className="text-gold-accent" />
        <span className="text-lg text-sepia-dark">
          <span className="font-bold">{moves}</span> moves
        </span>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-2">
        <div className="w-32 h-3 bg-sepia/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-gold-accent to-burgundy transition-all duration-300"
            style={{ width: `${(matchedPairs / totalPairs) * 100}%` }}
          />
        </div>
        <span className="text-sm text-sepia-dark">
          {matchedPairs}/{totalPairs}
        </span>
      </div>
    </div>
  );
}
