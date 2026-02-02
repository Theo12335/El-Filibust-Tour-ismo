"use client";

import { motion } from "framer-motion";
import { MapPin, Calendar, Quote, Info } from "lucide-react";
import { MemoryCard as MemoryCardType } from "@/lib/memory-data";

interface MemoryCardProps {
  card: MemoryCardType;
  isFlipped: boolean;
  isMatched: boolean;
  isShaking: boolean;
  onClick: () => void;
  disabled: boolean;
  revealDelay?: number;
}

const typeIcons = {
  location: MapPin,
  date: Calendar,
  quote: Quote,
  fact: Info,
};

const typeColors = {
  location: "from-blue-500 to-blue-700",
  date: "from-green-500 to-green-700",
  quote: "from-purple-500 to-purple-700",
  fact: "from-orange-500 to-orange-700",
};

export default function MemoryCard({
  card,
  isFlipped,
  isMatched,
  isShaking,
  onClick,
  disabled,
  revealDelay = 0,
}: MemoryCardProps) {
  const Icon = typeIcons[card.type];
  const showFront = isFlipped || isMatched;
  const isBeingRevealed = revealDelay > 0;

  return (
    <motion.div
      className="aspect-square relative"
      style={{ perspective: "1000px" }}
      initial={{ scale: 1 }}
      animate={{
        scale: isBeingRevealed ? [1, 1.08, 1] : 1,
      }}
      transition={{
        scale: { delay: revealDelay, duration: 0.4, ease: "easeOut" }
      }}
    >
      {/* Glow effect during reveal */}
      {isBeingRevealed && (
        <motion.div
          className="absolute inset-0 rounded-xl pointer-events-none z-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: [0, 0.8, 0],
            scale: [0.8, 1.1, 1.2],
          }}
          transition={{
            delay: revealDelay,
            duration: 0.6,
            ease: "easeOut",
          }}
          style={{
            background: "radial-gradient(circle, rgba(201, 162, 39, 0.6) 0%, transparent 70%)",
            boxShadow: "0 0 30px rgba(201, 162, 39, 0.5)",
          }}
        />
      )}

      <motion.div
        className="w-full h-full relative cursor-pointer"
        animate={{
          rotateY: showFront ? 180 : 0,
          x: isShaking ? [-5, 5, -5, 5, 0] : 0,
        }}
        transition={{
          rotateY: { duration: 0.5, ease: "easeInOut" },
          x: { duration: 0.4 }
        }}
        style={{ transformStyle: "preserve-3d" }}
        onClick={disabled ? undefined : onClick}
        whileHover={!disabled && !showFront ? { scale: 1.05 } : {}}
        whileTap={!disabled && !showFront ? { scale: 0.95 } : {}}
      >
        {/* Card back */}
        <div
          className={`
            absolute inset-0 rounded-xl
            bg-gradient-to-br from-burgundy to-burgundy-dark
            border-4 border-gold-accent shadow-vintage
            flex items-center justify-center
            ${disabled ? "opacity-70" : "hover:shadow-glow"}
          `}
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-gold-accent/20 flex items-center justify-center">
              <span className="text-2xl font-display font-bold text-gold-accent">
                ?
              </span>
            </div>
            <span className="text-xs text-sepia-light/70">Click to reveal</span>
          </div>
        </div>

        {/* Card front */}
        <div
          className={`
            absolute inset-0 rounded-xl
            bg-parchment border-4 shadow-vintage
            flex flex-col items-center justify-center p-3
            ${isMatched ? "border-gold-accent bg-gold-accent/10" : "border-sepia"}
          `}
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          {/* Type indicator */}
          <div
            className={`
              w-8 h-8 rounded-full mb-2 flex items-center justify-center
              bg-gradient-to-br ${typeColors[card.type]}
            `}
          >
            <Icon size={16} className="text-white" />
          </div>

          {/* Content */}
          <p className="text-center text-sm font-semibold text-burgundy leading-tight">
            {card.content}
          </p>

          {/* Match indicator */}
          {isMatched && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-2 right-2 w-6 h-6 bg-gold-accent rounded-full flex items-center justify-center"
            >
              <span className="text-white text-xs">✓</span>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
