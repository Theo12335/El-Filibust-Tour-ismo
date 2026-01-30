"use client";

import { useState, useCallback } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup,
} from "react-simple-maps";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { regions } from "@/lib/rizal-data";
import { Region } from "@/types";
import LocationCard from "@/components/content/LocationCard";
import { CircleMarker } from "./MapMarker";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// Map region coordinates for markers
const regionMarkerCoordinates: Record<string, [number, number]> = {
  europe: [10, 48],
  "hong-kong-macao": [114, 22],
  usa: [-100, 40],
  japan: [139, 36],
  london: [-0.1, 51.5],
};

export default function WorldMap() {
  const router = useRouter();
  const [hoveredRegion, setHoveredRegion] = useState<Region | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  const handleRegionClick = useCallback(
    (region: Region) => {
      router.push(`/${region.slug}`);
    },
    [router]
  );

  const handleMarkerHover = useCallback(
    (region: Region, event: React.MouseEvent) => {
      setHoveredRegion(region);
      setTooltipPosition({ x: event.clientX, y: event.clientY });
    },
    []
  );

  const handleMarkerLeave = useCallback(() => {
    setHoveredRegion(null);
  }, []);

  return (
    <div className="relative w-full h-[600px] md:h-[700px] map-container">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 140,
          center: [20, 30],
        }}
        className="w-full h-full"
      >
        <ZoomableGroup zoom={1} minZoom={1} maxZoom={4}>
          {/* Background countries */}
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#e8dcc4"
                  stroke="#c9a227"
                  strokeWidth={0.5}
                  style={{
                    default: {
                      outline: "none",
                    },
                    hover: {
                      fill: "#ddd2bc",
                      outline: "none",
                    },
                    pressed: {
                      fill: "#d4c4a8",
                      outline: "none",
                    },
                  }}
                />
              ))
            }
          </Geographies>

          {/* Region Markers */}
          {regions.map((region) => {
            const coords = regionMarkerCoordinates[region.id];
            if (!coords) return null;

            return (
              <Marker
                key={region.id}
                coordinates={coords}
                onClick={() => handleRegionClick(region)}
                onMouseEnter={(e) =>
                  handleMarkerHover(region, e as unknown as React.MouseEvent)
                }
                onMouseLeave={handleMarkerLeave}
              >
                <CircleMarker
                  isActive={hoveredRegion?.id === region.id}
                  size="lg"
                />
                <text
                  textAnchor="middle"
                  y={-15}
                  style={{
                    fontFamily: "Playfair Display, serif",
                    fontSize: 12,
                    fontWeight: 600,
                    fill: "#3d3229",
                    textShadow: "0 1px 2px rgba(255,255,255,0.9)",
                    pointerEvents: "none",
                  }}
                >
                  {region.name}
                </text>
              </Marker>
            );
          })}
        </ZoomableGroup>
      </ComposableMap>

      {/* Tooltip Card */}
      <AnimatePresence>
        {hoveredRegion && (
          <LocationCard
            region={hoveredRegion}
            position={tooltipPosition}
            onNavigate={() => handleRegionClick(hoveredRegion)}
          />
        )}
      </AnimatePresence>

      {/* Map Legend */}
      <div className="absolute bottom-4 left-4 vintage-card p-3 text-sm">
        <div className="flex items-center gap-2 text-sepia-dark font-body">
          <span className="w-3 h-3 rounded-full bg-gold-accent animate-pulse-glow" />
          <span>Click markers to explore</span>
        </div>
      </div>
    </div>
  );
}
