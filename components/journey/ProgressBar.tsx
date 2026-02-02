"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface ProgressBarProps {
  currentDay: number;
  completedDays: number[];
  totalDays?: number;
  onDayClick?: (day: number) => void;
}

export default function ProgressBar({
  currentDay,
  completedDays,
  totalDays = 18,
  onDayClick,
}: ProgressBarProps) {
  const progressPercentage = (completedDays.length / totalDays) * 100;

  return (
    <div className="w-full">
      {/* Progress bar */}
      <div className="relative h-3 bg-sepia/30 rounded-full overflow-hidden mb-4">
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold-accent to-burgundy rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercentage}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>

      {/* Day markers */}
      <div className="flex justify-between items-center">
        {Array.from({ length: totalDays }, (_, i) => i + 1).map((day) => {
          const isCompleted = completedDays.includes(day);
          const isCurrent = day === currentDay;

          return (
            <button
              key={day}
              onClick={() => onDayClick?.(day)}
              disabled={!isCompleted && day !== currentDay && day > Math.max(...completedDays, 0) + 1}
              className={`
                relative w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center
                text-xs font-bold transition-all duration-300
                ${
                  isCompleted
                    ? "bg-gold-accent text-white"
                    : isCurrent
                    ? "bg-burgundy text-white ring-2 ring-gold-accent ring-offset-2"
                    : "bg-sepia/20 text-sepia-dark/50"
                }
                ${
                  !isCompleted && day !== currentDay && day > Math.max(...completedDays, 0) + 1
                    ? "cursor-not-allowed opacity-50"
                    : "cursor-pointer hover:scale-110"
                }
              `}
              title={`Day ${day}`}
            >
              {isCompleted ? (
                <Check size={14} />
              ) : (
                <span className="text-[10px] md:text-xs">{day}</span>
              )}
              {isCurrent && (
                <motion.div
                  className="absolute -inset-1 rounded-full border-2 border-burgundy"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Progress text */}
      <div className="mt-4 text-center">
        <span className="text-sm text-sepia-dark">
          Day {currentDay} of {totalDays} |{" "}
          <span className="text-burgundy font-semibold">
            {completedDays.length} days completed
          </span>
        </span>
      </div>
    </div>
  );
}
