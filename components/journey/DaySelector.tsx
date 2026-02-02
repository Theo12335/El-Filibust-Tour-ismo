"use client";

import { motion } from "framer-motion";
import { Check, Lock, MapPin, Ship, Train, Building } from "lucide-react";
import { journeyDays, journeyPhases, JourneyDay } from "@/lib/journey-data";

interface DaySelectorProps {
  currentDay: number;
  completedDays: number[];
  onDaySelect: (day: number) => void;
}

const phaseIcons = {
  quarantine: Ship,
  "san-francisco": Building,
  train: Train,
  niagara: MapPin,
  "new-york": Building,
  departure: Ship,
};

const phaseColors = {
  quarantine: "border-red-400",
  "san-francisco": "border-blue-400",
  train: "border-green-400",
  niagara: "border-cyan-400",
  "new-york": "border-purple-400",
  departure: "border-orange-400",
};

export default function DaySelector({
  currentDay,
  completedDays,
  onDaySelect,
}: DaySelectorProps) {
  const phases = Object.entries(journeyPhases);

  const canAccessDay = (day: number) => {
    return completedDays.includes(day) || day === currentDay || day <= Math.max(...completedDays, 0) + 1;
  };

  return (
    <div className="space-y-4">
      {phases.map(([phaseKey, phaseInfo]) => {
        const PhaseIcon = phaseIcons[phaseKey as keyof typeof phaseIcons];
        const phaseDays = journeyDays.filter((d) => d.phase === phaseKey);
        const completedInPhase = phaseDays.filter((d) =>
          completedDays.includes(d.day)
        ).length;
        const isPhaseComplete = completedInPhase === phaseDays.length;

        return (
          <div key={phaseKey} className="vintage-card p-4">
            {/* Phase header */}
            <div className="flex items-center gap-3 mb-3">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  isPhaseComplete
                    ? "bg-gold-accent text-white"
                    : "bg-sepia/20 text-sepia-dark"
                }`}
              >
                {isPhaseComplete ? <Check size={16} /> : <PhaseIcon size={16} />}
              </div>
              <div className="flex-1">
                <h3 className="font-display font-bold text-burgundy text-sm">
                  {phaseInfo.name}
                </h3>
                <p className="text-xs text-sepia-dark/70">
                  {completedInPhase}/{phaseDays.length} days
                </p>
              </div>
            </div>

            {/* Day buttons */}
            <div className="grid grid-cols-3 gap-2">
              {phaseDays.map((day) => {
                const isCompleted = completedDays.includes(day.day);
                const isCurrent = day.day === currentDay;
                const isAccessible = canAccessDay(day.day);

                return (
                  <motion.button
                    key={day.day}
                    whileHover={isAccessible ? { scale: 1.05 } : {}}
                    whileTap={isAccessible ? { scale: 0.95 } : {}}
                    onClick={() => isAccessible && onDaySelect(day.day)}
                    disabled={!isAccessible}
                    className={`
                      relative p-2 rounded-lg text-left transition-all
                      border-l-4 ${phaseColors[day.phase]}
                      ${
                        isCurrent
                          ? "bg-burgundy/10 ring-2 ring-burgundy"
                          : isCompleted
                          ? "bg-gold-accent/10"
                          : isAccessible
                          ? "bg-white hover:bg-sepia/10"
                          : "bg-sepia/5 opacity-50 cursor-not-allowed"
                      }
                    `}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-burgundy">
                        Day {day.day}
                      </span>
                      {isCompleted && (
                        <Check size={12} className="text-gold-accent" />
                      )}
                      {!isAccessible && (
                        <Lock size={12} className="text-sepia-dark/30" />
                      )}
                    </div>
                    <p className="text-[10px] text-sepia-dark/70 truncate mt-1">
                      {day.location}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
