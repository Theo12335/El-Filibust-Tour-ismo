"use client";

import { motion } from "framer-motion";

interface NumberedMarkerProps {
  number: number;
  isActive?: boolean;
  size?: "sm" | "md" | "lg";
}

export default function NumberedMarker({
  number,
  isActive = false,
  size = "md",
}: NumberedMarkerProps) {
  const dimensions = {
    sm: { r: 10, fontSize: 9 },
    md: { r: 12, fontSize: 11 },
    lg: { r: 14, fontSize: 12 },
  };

  const { r, fontSize } = dimensions[size];

  return (
    <motion.g
      animate={{
        scale: isActive ? [1, 1.15, 1] : 1,
      }}
      transition={{
        duration: 2,
        repeat: isActive ? Infinity : 0,
        ease: "easeInOut",
      }}
      style={{
        cursor: "pointer",
      }}
    >
      {/* Outer glow ring */}
      <motion.circle
        cx={0}
        cy={0}
        r={r + 4}
        fill="none"
        stroke="#c9a227"
        strokeWidth={2}
        opacity={0.4}
        animate={{
          r: isActive ? [r + 4, r + 8, r + 4] : r + 4,
          opacity: isActive ? [0.4, 0.7, 0.4] : 0.4,
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Main circle */}
      <circle
        cx={0}
        cy={0}
        r={r}
        fill="#722f37"
        stroke="#c9a227"
        strokeWidth={2}
        style={{
          filter: isActive
            ? "drop-shadow(0 0 8px rgba(201, 162, 39, 0.8))"
            : "drop-shadow(0 0 4px rgba(201, 162, 39, 0.5))",
        }}
      />

      {/* Number */}
      <text
        x={0}
        y={1}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#f5f0e1"
        fontSize={fontSize}
        fontFamily="Playfair Display, serif"
        fontWeight={700}
        style={{ pointerEvents: "none" }}
      >
        {number}
      </text>
    </motion.g>
  );
}
