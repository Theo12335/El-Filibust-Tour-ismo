"use client";

import { motion } from "framer-motion";
import { MapPin, Calendar, ArrowRight } from "lucide-react";
import { LocationCardProps } from "@/types";

export default function LocationCard({
  region,
  position,
  onNavigate,
}: LocationCardProps) {
  // Calculate position to keep card within viewport
  const cardWidth = 320;
  const cardHeight = 200;
  const padding = 20;

  let x = position.x + 15;
  let y = position.y + 15;

  // Adjust if card would overflow right edge
  if (typeof window !== "undefined") {
    if (x + cardWidth > window.innerWidth - padding) {
      x = position.x - cardWidth - 15;
    }
    // Adjust if card would overflow bottom edge
    if (y + cardHeight > window.innerHeight - padding) {
      y = position.y - cardHeight - 15;
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 10 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="fixed z-50 vintage-card p-5 w-80 pointer-events-auto"
      style={{
        left: x,
        top: y,
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-display text-xl font-bold text-burgundy">
            {region.name}
          </h3>
          <div className="flex items-center gap-1 text-gold-accent text-sm mt-1">
            <Calendar size={14} />
            <span className="font-medium">{region.period}</span>
          </div>
        </div>
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ backgroundColor: region.color + "20" }}
        >
          <MapPin size={20} style={{ color: region.color }} />
        </div>
      </div>

      {/* Description */}
      <p className="text-sepia-dark text-sm leading-relaxed mb-4">
        {region.shortDescription}
      </p>

      {/* Cities Preview */}
      <div className="mb-4">
        <p className="text-xs text-sepia-dark/70 uppercase tracking-wide mb-2">
          Key Locations
        </p>
        <div className="flex flex-wrap gap-1">
          {region.cities.slice(0, 4).map((city) => (
            <span
              key={city.id}
              className="text-xs px-2 py-1 bg-sepia-light rounded-full text-sepia-dark"
            >
              {city.name}
            </span>
          ))}
          {region.cities.length > 4 && (
            <span className="text-xs px-2 py-1 text-gold-accent">
              +{region.cities.length - 4} more
            </span>
          )}
        </div>
      </div>

      {/* CTA Button */}
      <button
        onClick={onNavigate}
        className="w-full btn-outline text-sm flex items-center justify-center gap-2 group"
      >
        <span>Explore {region.name}</span>
        <ArrowRight
          size={16}
          className="group-hover:translate-x-1 transition-transform"
        />
      </button>
    </motion.div>
  );
}
