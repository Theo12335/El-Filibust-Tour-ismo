"use client";

import { motion } from "framer-motion";
import { Train, Clock, MapPin, Calendar } from "lucide-react";
import { getJourneyDay, journeyPhases } from "@/lib/journey-data";
import RouteMap from "./RouteMap";

interface TrainJourneyProps {
  currentDay: number;
  completedDays: number[];
}

export default function TrainJourney({ currentDay, completedDays }: TrainJourneyProps) {
  const dayData = getJourneyDay(currentDay);
  const phaseInfo = dayData ? journeyPhases[dayData.phase] : null;

  // Calculate journey stats
  const daysCompleted = completedDays.length;
  const totalMilesTraveled = (() => {
    if (currentDay <= 7) return 0; // Still in SF
    if (currentDay <= 8) return 100; // To Sacramento
    if (currentDay <= 9) return 300; // To Reno
    if (currentDay <= 10) return 800; // To Salt Lake
    if (currentDay <= 11) return 1200; // To Cheyenne
    if (currentDay <= 12) return 1700; // To Omaha
    if (currentDay <= 13) return 2200; // To Chicago
    if (currentDay <= 14) return 2700; // To Niagara
    return 3000; // To NYC
  })();

  return (
    <div className="space-y-6">
      {/* Route map */}
      <RouteMap currentDay={currentDay} completedDays={completedDays} />

      {/* Journey stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="vintage-card p-4 text-center"
        >
          <Calendar size={24} className="mx-auto mb-2 text-burgundy" />
          <p className="text-2xl font-bold text-burgundy">{currentDay}</p>
          <p className="text-xs text-sepia-dark/70">Current Day</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="vintage-card p-4 text-center"
        >
          <MapPin size={24} className="mx-auto mb-2 text-gold-accent" />
          <p className="text-2xl font-bold text-gold-accent">{daysCompleted}</p>
          <p className="text-xs text-sepia-dark/70">Days Completed</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="vintage-card p-4 text-center"
        >
          <Train size={24} className="mx-auto mb-2 text-green-600" />
          <p className="text-2xl font-bold text-green-600">
            {totalMilesTraveled.toLocaleString()}
          </p>
          <p className="text-xs text-sepia-dark/70">Miles Traveled</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="vintage-card p-4 text-center"
        >
          <Clock size={24} className="mx-auto mb-2 text-purple-600" />
          <p className="text-2xl font-bold text-purple-600">
            {18 - daysCompleted}
          </p>
          <p className="text-xs text-sepia-dark/70">Days Remaining</p>
        </motion.div>
      </div>

      {/* Current phase info */}
      {phaseInfo && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="vintage-card p-6"
        >
          <h3 className="font-display text-lg font-bold text-burgundy mb-2">
            Current Phase: {phaseInfo.name}
          </h3>
          <p className="text-sepia-dark mb-4">{phaseInfo.description}</p>

          {/* Phase progress */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-2 bg-sepia/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-burgundy to-gold-accent transition-all duration-500"
                style={{
                  width: `${
                    (phaseInfo.days.filter((d) => completedDays.includes(d)).length /
                      phaseInfo.days.length) *
                    100
                  }%`,
                }}
              />
            </div>
            <span className="text-sm text-sepia-dark">
              {phaseInfo.days.filter((d) => completedDays.includes(d)).length}/
              {phaseInfo.days.length} days
            </span>
          </div>
        </motion.div>
      )}

      {/* Train animation (visual embellishment) */}
      <div className="relative h-16 bg-gradient-to-r from-sepia/10 via-parchment to-sepia/10 rounded-lg overflow-hidden">
        {/* Track */}
        <div className="absolute bottom-4 left-0 right-0 h-1 bg-sepia/30">
          {/* Track ties */}
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-3 bg-sepia/40 -top-1"
              style={{ left: `${i * 3.5}%` }}
            />
          ))}
        </div>

        {/* Moving train */}
        <motion.div
          className="absolute bottom-3"
          animate={{
            x: ["-10%", "110%"],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div className="flex items-end gap-0.5">
            {/* Engine */}
            <div className="w-8 h-6 bg-burgundy rounded-t-lg relative">
              <div className="absolute -top-2 left-1 w-3 h-3 bg-burgundy-dark rounded-full" />
              <Train size={16} className="absolute top-1 left-1 text-gold-accent" />
            </div>
            {/* Cars */}
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-6 h-4 bg-sepia-dark rounded-t"
              />
            ))}
          </div>
          {/* Smoke */}
          <motion.div
            className="absolute -top-4 left-2"
            animate={{ y: [-5, -15], opacity: [0.5, 0], scale: [1, 2] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <div className="w-2 h-2 bg-sepia/50 rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
