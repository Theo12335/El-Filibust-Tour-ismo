"use client";

import { motion } from "framer-motion";

export default function GlobalDecorations() {
  return (
    <>
      {/* Fixed corner decorations */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Top-left corner accent */}
        <div className="absolute top-0 left-0 w-32 h-32 opacity-[0.03]">
          <svg viewBox="0 0 100 100" className="w-full h-full text-burgundy">
            <path
              d="M0 0 L100 0 L100 10 L10 10 L10 100 L0 100 Z"
              fill="currentColor"
            />
            <circle cx="5" cy="5" r="3" fill="currentColor" opacity="0.5" />
          </svg>
        </div>

        {/* Top-right corner accent */}
        <div className="absolute top-0 right-0 w-32 h-32 opacity-[0.03]">
          <svg viewBox="0 0 100 100" className="w-full h-full text-burgundy">
            <path
              d="M100 0 L0 0 L0 10 L90 10 L90 100 L100 100 Z"
              fill="currentColor"
            />
            <circle cx="95" cy="5" r="3" fill="currentColor" opacity="0.5" />
          </svg>
        </div>

        {/* Floating ambient orbs */}
        <motion.div
          className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-gold-accent/5 blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-10 w-80 h-80 rounded-full bg-burgundy/5 blur-3xl"
          animate={{
            x: [0, -40, 0],
            y: [0, -20, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 5,
          }}
        />

        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `
              linear-gradient(var(--burgundy) 1px, transparent 1px),
              linear-gradient(90deg, var(--burgundy) 1px, transparent 1px)
            `,
            backgroundSize: "100px 100px",
          }}
        />

        {/* Diagonal accent lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.02]"
          preserveAspectRatio="none"
        >
          <line
            x1="0%"
            y1="100%"
            x2="100%"
            y2="0%"
            stroke="var(--gold-accent)"
            strokeWidth="1"
          />
          <line
            x1="20%"
            y1="100%"
            x2="100%"
            y2="20%"
            stroke="var(--burgundy)"
            strokeWidth="0.5"
          />
        </svg>

        {/* Floating sparkles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold-accent rounded-full"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + ((i * 23) % 60)}%`,
            }}
            animate={{
              opacity: [0, 0.6, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 1.5,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Side decorative borders (visible on larger screens) */}
      <div className="fixed left-0 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-gold-accent/10 to-transparent pointer-events-none hidden lg:block" />
      <div className="fixed right-0 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-gold-accent/10 to-transparent pointer-events-none hidden lg:block" />
    </>
  );
}
