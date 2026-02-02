"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Compass, Shield, Train, Brain, Award, Trophy } from "lucide-react";
import { BADGES, BadgeId } from "@/store/journeyStore";
import Button from "@/components/ui/Button";

interface BadgeUnlockModalProps {
  badgeId: BadgeId | null;
  onClose: () => void;
}

const badgeIcons: Record<string, React.ElementType> = {
  compass: Compass,
  shield: Shield,
  train: Train,
  brain: Brain,
  award: Award,
  trophy: Trophy,
};

export default function BadgeUnlockModal({
  badgeId,
  onClose,
}: BadgeUnlockModalProps) {
  if (!badgeId) return null;

  const badge = BADGES[badgeId];
  const Icon = badgeIcons[badge.icon] || Award;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

        {/* Confetti effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 rounded-full"
              style={{
                backgroundColor: ["#c9a227", "#722f37", "#d4af37", "#5a252c"][
                  i % 4
                ],
                left: `${Math.random() * 100}%`,
                top: "-10%",
              }}
              animate={{
                y: ["0vh", "110vh"],
                rotate: [0, 720],
                opacity: [1, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                delay: Math.random() * 0.5,
                ease: "easeIn",
              }}
            />
          ))}
        </div>

        {/* Modal */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0, rotate: 180 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="relative bg-parchment rounded-2xl p-8 max-w-sm w-full text-center shadow-vintage-lg border-4 border-gold-accent"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-sepia-dark/50 hover:text-sepia-dark transition-colors"
          >
            <X size={24} />
          </button>

          {/* Badge icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
            className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-gold-accent to-gold-dark flex items-center justify-center shadow-glow-lg"
          >
            <Icon size={48} className="text-white" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-gold-accent font-semibold text-sm mb-2">
              Badge Unlocked!
            </p>
            <h2 className="font-display text-2xl font-bold text-burgundy mb-2">
              {badge.name}
            </h2>
            <p className="text-sepia-dark mb-6">{badge.description}</p>

            <Button onClick={onClose} className="w-full">
              Continue Journey
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
