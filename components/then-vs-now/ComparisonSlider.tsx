"use client";

import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { GripVertical } from "lucide-react";

interface ComparisonSliderProps {
  thenImage: string;
  nowImage: string;
  thenLabel?: string;
  nowLabel?: string;
  thenYear?: string;
  nowYear?: string;
}

export default function ComparisonSlider({
  thenImage,
  nowImage,
  thenLabel = "Then",
  nowLabel = "Now",
  thenYear = "1888",
  nowYear = "Today",
}: ComparisonSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100);
      setSliderPosition(percentage);
    },
    []
  );

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    },
    [isDragging, handleMove]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      handleMove(e.touches[0].clientX);
    },
    [handleMove]
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-video rounded-xl overflow-hidden cursor-ew-resize select-none shadow-vintage"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseUp}
    >
      {/* Now image (background) */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${nowImage})`,
        }}
      />

      {/* Then image (clipped) */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${thenImage})`,
          clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
        }}
      >
        {/* Sepia overlay for historical effect */}
        <div className="absolute inset-0 bg-sepia-dark/10 mix-blend-multiply" />
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 px-3 py-1 bg-sepia-dark/80 text-sepia-light rounded-full text-sm font-semibold">
        {thenLabel} ({thenYear})
      </div>
      <div className="absolute top-4 right-4 px-3 py-1 bg-burgundy/80 text-sepia-light rounded-full text-sm font-semibold">
        {nowLabel} ({nowYear})
      </div>

      {/* Slider handle */}
      <motion.div
        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize"
        style={{ left: `${sliderPosition}%` }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
        whileHover={{ scale: 1.1 }}
      >
        {/* Handle grip */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
          <GripVertical size={20} className="text-burgundy" />
        </div>

        {/* Percentage indicator */}
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-burgundy text-white text-xs rounded whitespace-nowrap">
          {Math.round(sliderPosition)}%
        </div>
      </motion.div>

      {/* Instructions */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/50 text-white text-sm rounded-full">
        Drag to compare
      </div>
    </div>
  );
}
