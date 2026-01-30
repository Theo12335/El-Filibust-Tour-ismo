"use client";

import { Plus, Minus } from "lucide-react";
import { motion } from "framer-motion";

interface ZoomControlsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  zoom: number;
  minZoom: number;
  maxZoom: number;
}

export default function ZoomControls({
  onZoomIn,
  onZoomOut,
  zoom,
  minZoom,
  maxZoom,
}: ZoomControlsProps) {
  return (
    <div className="absolute top-4 right-4 flex flex-col gap-1 z-10">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={onZoomIn}
        disabled={zoom >= maxZoom}
        className="w-10 h-10 bg-parchment/95 backdrop-blur-sm rounded-lg shadow-vintage flex items-center justify-center text-sepia-dark hover:bg-sepia-light disabled:opacity-40 disabled:cursor-not-allowed transition-colors border border-gold-accent/20"
        aria-label="Zoom in"
      >
        <Plus size={20} />
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={onZoomOut}
        disabled={zoom <= minZoom}
        className="w-10 h-10 bg-parchment/95 backdrop-blur-sm rounded-lg shadow-vintage flex items-center justify-center text-sepia-dark hover:bg-sepia-light disabled:opacity-40 disabled:cursor-not-allowed transition-colors border border-gold-accent/20"
        aria-label="Zoom out"
      >
        <Minus size={20} />
      </motion.button>
    </div>
  );
}
