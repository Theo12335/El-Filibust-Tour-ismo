"use client";

import { motion } from "framer-motion";
import {
  Compass,
  Shield,
  Train,
  Brain,
  Award,
  Trophy,
  Lock,
} from "lucide-react";
import { BADGES, BadgeId } from "@/store/journeyStore";

interface BadgeDisplayProps {
  earnedBadges: BadgeId[];
  showAll?: boolean;
  size?: "sm" | "md" | "lg";
}

const badgeIcons: Record<string, React.ElementType> = {
  compass: Compass,
  shield: Shield,
  train: Train,
  brain: Brain,
  award: Award,
  trophy: Trophy,
};

export default function BadgeDisplay({
  earnedBadges,
  showAll = true,
  size = "md",
}: BadgeDisplayProps) {
  const allBadgeIds = Object.keys(BADGES) as BadgeId[];
  const badgesToShow = showAll ? allBadgeIds : earnedBadges;

  const sizeClasses = {
    sm: "w-12 h-12",
    md: "w-16 h-16",
    lg: "w-20 h-20",
  };

  const iconSizes = {
    sm: 20,
    md: 28,
    lg: 36,
  };

  return (
    <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
      {badgesToShow.map((badgeId) => {
        const badge = BADGES[badgeId];
        const isEarned = earnedBadges.includes(badgeId);
        const Icon = badgeIcons[badge.icon] || Award;

        return (
          <motion.div
            key={badgeId}
            initial={isEarned ? { scale: 0 } : { scale: 1 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="flex flex-col items-center gap-2"
          >
            <div
              className={`
                ${sizeClasses[size]} rounded-full flex items-center justify-center
                transition-all duration-300 relative
                ${
                  isEarned
                    ? "bg-gradient-to-br from-gold-accent to-gold-dark shadow-glow"
                    : "bg-sepia/30"
                }
              `}
              title={isEarned ? badge.description : "Not yet earned"}
            >
              {isEarned ? (
                <Icon size={iconSizes[size]} className="text-white" />
              ) : (
                <Lock size={iconSizes[size]} className="text-sepia-dark/30" />
              )}
              {isEarned && (
                <motion.div
                  className="absolute -inset-1 rounded-full bg-gold-accent/20"
                  animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.2, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              )}
            </div>
            <div className="text-center">
              <p
                className={`text-xs font-semibold ${
                  isEarned ? "text-burgundy" : "text-sepia-dark/40"
                }`}
              >
                {badge.name}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
