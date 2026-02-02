"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { MapPin, Train } from "lucide-react";

interface RouteStop {
  id: string;
  name: string;
  day: number;
  x: number; // percentage position
  y: number;
}

interface RouteMapProps {
  currentDay: number;
  completedDays: number[];
}

// Simplified route stops positioned for a horizontal USA map representation
const routeStops: RouteStop[] = [
  { id: "san-francisco", name: "San Francisco", day: 1, x: 8, y: 45 },
  { id: "oakland", name: "Oakland", day: 8, x: 10, y: 45 },
  { id: "sacramento", name: "Sacramento", day: 8, x: 13, y: 42 },
  { id: "reno", name: "Reno", day: 9, x: 18, y: 40 },
  { id: "salt-lake", name: "Salt Lake City", day: 10, x: 28, y: 38 },
  { id: "cheyenne", name: "Cheyenne", day: 11, x: 40, y: 35 },
  { id: "omaha", name: "Omaha", day: 12, x: 52, y: 38 },
  { id: "chicago", name: "Chicago", day: 13, x: 65, y: 35 },
  { id: "niagara", name: "Niagara Falls", day: 14, x: 80, y: 28 },
  { id: "new-york", name: "New York", day: 15, x: 90, y: 35 },
];

export default function RouteMap({ currentDay, completedDays }: RouteMapProps) {
  // Find the current position based on day
  const currentStop = useMemo(() => {
    // Days 1-7: San Francisco area
    if (currentDay <= 7) return routeStops[0];
    // Days 8+: Progress through route
    const progressStops = routeStops.filter(s => s.day <= currentDay);
    return progressStops[progressStops.length - 1] || routeStops[0];
  }, [currentDay]);

  // Calculate train position (interpolate between stops)
  const trainPosition = useMemo(() => {
    if (currentDay <= 7) {
      return { x: routeStops[0].x, y: routeStops[0].y };
    }

    // Find current and next stop
    const currentIdx = routeStops.findIndex(s => s.day >= currentDay);
    if (currentIdx === -1) {
      return { x: routeStops[routeStops.length - 1].x, y: routeStops[routeStops.length - 1].y };
    }

    const current = routeStops[Math.max(0, currentIdx - 1)];
    const next = routeStops[currentIdx];

    // Simple interpolation
    const progress = (currentDay - current.day) / Math.max(1, next.day - current.day);
    return {
      x: current.x + (next.x - current.x) * Math.min(progress, 1),
      y: current.y + (next.y - current.y) * Math.min(progress, 1),
    };
  }, [currentDay]);

  return (
    <div className="vintage-card p-4 md:p-6">
      <h3 className="font-display text-lg font-bold text-burgundy mb-4 flex items-center gap-2">
        <Train size={20} />
        Journey Progress
      </h3>

      <div className="relative w-full aspect-[2/1] bg-gradient-to-b from-blue-100 to-green-50 rounded-lg overflow-hidden">
        {/* Simple USA outline shape */}
        <svg
          viewBox="0 0 100 50"
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="none"
        >
          {/* Simplified USA border */}
          <path
            d="M 5 25
               Q 10 15, 20 20
               L 25 15 Q 30 12, 35 15
               L 45 12 Q 55 10, 65 15
               L 75 12 Q 82 15, 88 20
               L 92 25 Q 95 30, 92 35
               L 88 40 Q 80 45, 70 42
               L 60 45 Q 50 48, 40 45
               L 30 48 Q 20 45, 15 42
               L 8 40 Q 3 35, 5 25 Z"
            fill="rgba(232, 220, 196, 0.5)"
            stroke="#c9a227"
            strokeWidth="0.5"
          />

          {/* Route line */}
          <path
            d={`M ${routeStops.map(s => `${s.x} ${s.y}`).join(' L ')}`}
            fill="none"
            stroke="#722f37"
            strokeWidth="0.8"
            strokeDasharray="2,1"
            className="opacity-50"
          />

          {/* Completed route */}
          <motion.path
            d={`M ${routeStops
              .filter(s => s.day <= currentDay)
              .map(s => `${s.x} ${s.y}`)
              .join(' L ')}`}
            fill="none"
            stroke="#722f37"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1 }}
          />
        </svg>

        {/* Stop markers */}
        {routeStops.map((stop) => {
          const isVisited = stop.day <= currentDay;
          const isCurrent = stop.id === currentStop.id;

          return (
            <div
              key={stop.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${stop.x}%`, top: `${stop.y}%` }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: stop.day * 0.05 }}
                className={`
                  w-3 h-3 md:w-4 md:h-4 rounded-full flex items-center justify-center
                  ${
                    isCurrent
                      ? "bg-burgundy ring-2 ring-gold-accent ring-offset-1"
                      : isVisited
                      ? "bg-gold-accent"
                      : "bg-sepia/30"
                  }
                `}
              >
                {isCurrent && (
                  <motion.div
                    className="absolute inset-0 rounded-full bg-burgundy"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
              </motion.div>

              {/* Label */}
              <div
                className={`
                  absolute whitespace-nowrap text-[8px] md:text-[10px] font-semibold
                  ${stop.y > 40 ? "-top-4" : "top-4"}
                  left-1/2 -translate-x-1/2
                  ${isCurrent ? "text-burgundy" : "text-sepia-dark/70"}
                `}
              >
                {stop.name}
              </div>
            </div>
          );
        })}

        {/* Animated train */}
        <motion.div
          className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
          animate={{
            left: `${trainPosition.x}%`,
            top: `${trainPosition.y}%`,
          }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <motion.div
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 0.5, repeat: Infinity }}
            className="w-6 h-6 md:w-8 md:h-8 bg-burgundy rounded-full flex items-center justify-center shadow-lg"
          >
            <Train size={14} className="text-white md:w-5 md:h-5" />
          </motion.div>
        </motion.div>

        {/* Legend */}
        <div className="absolute bottom-2 left-2 flex items-center gap-3 text-[8px] md:text-xs text-sepia-dark/70">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-gold-accent" />
            <span>Visited</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-burgundy" />
            <span>Current</span>
          </div>
        </div>
      </div>
    </div>
  );
}
