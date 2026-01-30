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
import { regions } from "@/lib/rizal-data";
import { City } from "@/types";
import NumberedMarker from "./NumberedMarker";
import ZoomControls from "./ZoomControls";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

interface AsiaMapProps {
  regionId: "hong-kong-macao" | "japan";
  onCitySelect: (cityId: string) => void;
  selectedCity?: string;
}

const mapConfigs = {
  "hong-kong-macao": {
    scale: 3000,
    center: [114, 22.2] as [number, number],
  },
  japan: {
    scale: 1200,
    center: [138, 36] as [number, number],
  },
};

// Chronological order of visits
const visitOrder: Record<string, Record<string, number>> = {
  "hong-kong-macao": {
    "hong-kong": 1,  // 1888, then 1891-1892
    "macao": 2,      // 1888 - Brief visit
  },
  japan: {
    "yokohama": 1,   // February 1888 - Arrival port
    "tokyo": 2,      // February-April 1888 - Main stay
  },
};

export default function AsiaMap({
  regionId,
  onCitySelect,
  selectedCity,
}: AsiaMapProps) {
  const [hoveredCity, setHoveredCity] = useState<City | null>(null);
  const [zoom, setZoom] = useState(1);
  const minZoom = 0.8;
  const maxZoom = 4;

  const region = regions.find((r) => r.id === regionId);
  const cities = region?.cities || [];
  const config = mapConfigs[regionId];
  const orderMap = visitOrder[regionId] || {};

  const handleCityClick = useCallback(
    (city: City) => {
      onCitySelect(city.id);
    },
    [onCitySelect]
  );

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev * 1.5, maxZoom));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev / 1.5, minZoom));
  };

  return (
    <div className="relative w-full h-[400px] md:h-[500px] map-container">
      <ZoomControls
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        zoom={zoom}
        minZoom={minZoom}
        maxZoom={maxZoom}
      />

      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: config.scale,
          center: config.center,
        }}
        className="w-full h-full"
      >
        <ZoomableGroup
          zoom={zoom}
          onMoveEnd={({ zoom: newZoom }) => setZoom(newZoom)}
          minZoom={minZoom}
          maxZoom={maxZoom}
        >
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#e8dcc4"
                  stroke="#c9a227"
                  strokeWidth={0.3}
                  style={{
                    default: { outline: "none" },
                    hover: { fill: "#ddd2bc", outline: "none" },
                    pressed: { fill: "#d4c4a8", outline: "none" },
                  }}
                />
              ))
            }
          </Geographies>

          {cities.map((city) => (
            <Marker
              key={city.id}
              coordinates={[city.coordinates.lng, city.coordinates.lat]}
              onClick={() => handleCityClick(city)}
              onMouseEnter={() => setHoveredCity(city)}
              onMouseLeave={() => setHoveredCity(null)}
            >
              <NumberedMarker
                number={orderMap[city.id] || 0}
                isActive={selectedCity === city.id || hoveredCity?.id === city.id}
                size="md"
              />
              <text
                textAnchor="middle"
                y={-18}
                style={{
                  fontFamily: "Playfair Display, serif",
                  fontSize: 11,
                  fontWeight: 600,
                  fill: "#3d3229",
                  textShadow: "0 1px 2px rgba(255,255,255,0.9)",
                  pointerEvents: "none",
                }}
              >
                {city.name}
              </text>
            </Marker>
          ))}
        </ZoomableGroup>
      </ComposableMap>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 vintage-card p-3 text-xs">
        <p className="font-semibold text-burgundy mb-1">Visit Order</p>
        <p className="text-sepia-dark/70">Numbers show chronological order</p>
      </div>

      {/* City Tooltip */}
      <AnimatePresence>
        {hoveredCity && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-4 right-4 vintage-card p-4 max-w-xs"
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="w-6 h-6 rounded-full bg-burgundy text-sepia-light flex items-center justify-center text-xs font-bold">
                {orderMap[hoveredCity.id]}
              </span>
              <h4 className="font-display font-bold text-burgundy">
                {hoveredCity.name}
              </h4>
            </div>
            <p className="text-sm text-gold-accent font-medium">
              {hoveredCity.period}
            </p>
            <p className="text-sm text-sepia-dark mt-1">
              {hoveredCity.shortDescription}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
