"use client";

import { useState, useCallback } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  Line,
  ZoomableGroup,
} from "react-simple-maps";
import { motion, AnimatePresence } from "framer-motion";
import { regions } from "@/lib/rizal-data";
import { City } from "@/types";
import NumberedMarker from "./NumberedMarker";
import ZoomControls from "./ZoomControls";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

interface USAMapProps {
  onCitySelect: (cityId: string) => void;
  selectedCity?: string;
}

// Chronological order of Rizal's US transit (April-May 1888)
const visitOrder: Record<string, number> = {
  "san-francisco": 1,  // April 1888 - Arrival, quarantine
  "oakland": 2,        // April 1888 - Boarded train
  "new-york": 3,       // May 1888 - Departure to Europe
};

export default function USAMap({ onCitySelect, selectedCity }: USAMapProps) {
  const [hoveredCity, setHoveredCity] = useState<City | null>(null);
  const [zoom, setZoom] = useState(1);
  const minZoom = 0.8;
  const maxZoom = 4;

  const usaRegion = regions.find((r) => r.id === "usa");
  const cities = usaRegion?.cities || [];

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

  // Route line coordinates (sorted by visit order)
  const sortedCities = [...cities].sort(
    (a, b) => (visitOrder[a.id] || 0) - (visitOrder[b.id] || 0)
  );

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
        projection="geoAlbersUsa"
        projectionConfig={{
          scale: 900,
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
              geographies
                .filter((geo) => geo.properties.name === "United States of America")
                .map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="#e8dcc4"
                    stroke="#c9a227"
                    strokeWidth={0.5}
                    style={{
                      default: { outline: "none" },
                      hover: { fill: "#ddd2bc", outline: "none" },
                      pressed: { fill: "#d4c4a8", outline: "none" },
                    }}
                  />
                ))
            }
          </Geographies>

          {/* Travel Route Lines */}
          {sortedCities.length > 1 &&
            sortedCities.slice(0, -1).map((city, index) => {
              const nextCity = sortedCities[index + 1];
              return (
                <Line
                  key={`${city.id}-${nextCity.id}`}
                  from={[city.coordinates.lng, city.coordinates.lat]}
                  to={[nextCity.coordinates.lng, nextCity.coordinates.lat]}
                  stroke="#722f37"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeDasharray="5,5"
                />
              );
            })}

          {cities.map((city) => (
            <Marker
              key={city.id}
              coordinates={[city.coordinates.lng, city.coordinates.lat]}
              onClick={() => handleCityClick(city)}
              onMouseEnter={() => setHoveredCity(city)}
              onMouseLeave={() => setHoveredCity(null)}
            >
              <NumberedMarker
                number={visitOrder[city.id] || 0}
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
        <p className="font-semibold text-burgundy mb-1">Rizal&apos;s Route (1888)</p>
        <div className="flex items-center gap-2 text-sepia-dark/70">
          <span className="w-4 h-0.5 border-t-2 border-dashed border-burgundy" />
          <span>Transcontinental journey</span>
        </div>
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
                {visitOrder[hoveredCity.id]}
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
