"use client";

import { motion } from "framer-motion";
import { MapMarkerProps } from "@/types";

const sizeClasses = {
  sm: "w-3 h-3",
  md: "w-4 h-4",
  lg: "w-5 h-5",
};

export default function MapMarker({
  coordinates,
  label,
  onClick,
  isActive = false,
  size = "md",
}: MapMarkerProps) {
  return (
    <motion.g
      style={{
        transform: `translate(${coordinates[0]}px, ${coordinates[1]}px)`,
      }}
      onClick={onClick}
      className="cursor-pointer"
      whileHover={{ scale: 1.3 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Outer glow ring */}
      <motion.circle
        cx={0}
        cy={0}
        r={size === "sm" ? 8 : size === "md" ? 10 : 12}
        fill="none"
        stroke="#c9a227"
        strokeWidth={2}
        opacity={0.3}
        animate={{
          r: isActive ? [10, 16, 10] : [8, 12, 8],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Main marker */}
      <motion.circle
        cx={0}
        cy={0}
        r={size === "sm" ? 5 : size === "md" ? 6 : 8}
        fill="#c9a227"
        stroke="#722f37"
        strokeWidth={2}
        animate={
          isActive
            ? {
                boxShadow: "0 0 20px rgba(201, 162, 39, 0.8)",
              }
            : {}
        }
        style={{
          filter: isActive
            ? "drop-shadow(0 0 8px rgba(201, 162, 39, 0.8))"
            : "drop-shadow(0 0 4px rgba(201, 162, 39, 0.5))",
        }}
      />

      {/* Label */}
      <text
        x={0}
        y={size === "sm" ? -12 : size === "md" ? -14 : -16}
        textAnchor="middle"
        fill="#3d3229"
        fontSize={size === "sm" ? 10 : size === "md" ? 12 : 14}
        fontFamily="Playfair Display, serif"
        fontWeight={600}
        style={{
          textShadow: "0 1px 2px rgba(255,255,255,0.8)",
          pointerEvents: "none",
        }}
      >
        {label}
      </text>
    </motion.g>
  );
}

// Simple circle marker for react-simple-maps Marker component
export function CircleMarker({
  isActive = false,
  size = "md",
}: {
  isActive?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const radius = size === "sm" ? 5 : size === "md" ? 6 : 8;

  return (
    <motion.circle
      r={radius}
      fill="#c9a227"
      stroke="#722f37"
      strokeWidth={2}
      animate={{
        scale: isActive ? [1, 1.2, 1] : 1,
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        filter: "drop-shadow(0 0 6px rgba(201, 162, 39, 0.6))",
        cursor: "pointer",
      }}
      whileHover={{
        scale: 1.4,
        filter: "drop-shadow(0 0 12px rgba(201, 162, 39, 0.9))",
      }}
    />
  );
}
