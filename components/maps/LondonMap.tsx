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
import NumberedMarker from "./NumberedMarker";
import ZoomControls from "./ZoomControls";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

interface LondonMapProps {
  onCitySelect: (cityId: string) => void;
  selectedCity?: string;
}

// Key locations in London that Rizal visited (in order)
const londonLocations = [
  {
    id: "british-museum",
    name: "British Museum",
    coordinates: { lng: -0.127, lat: 51.5194 },
    description: "Where Rizal researched and annotated Morga's Sucesos",
    order: 1,
  },
  {
    id: "primrose-hill",
    name: "Primrose Hill",
    coordinates: { lng: -0.1615, lat: 51.539 },
    description: "Rizal's residence area during his London stay",
    order: 2,
  },
];

export default function LondonMap({ onCitySelect, selectedCity }: LondonMapProps) {
  const [hoveredLocation, setHoveredLocation] = useState<(typeof londonLocations)[0] | null>(null);
  const [zoom, setZoom] = useState(1);
  const minZoom = 0.8;
  const maxZoom = 4;

  const londonRegion = regions.find((r) => r.id === "london");
  const mainCity = londonRegion?.cities[0];

  const handleCityClick = useCallback(
    (cityId: string) => {
      onCitySelect(cityId);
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
          scale: 30000,
          center: [-0.12, 51.51],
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
                  strokeWidth={0.1}
                  style={{
                    default: { outline: "none" },
                    hover: { fill: "#ddd2bc", outline: "none" },
                    pressed: { fill: "#d4c4a8", outline: "none" },
                  }}
                />
              ))
            }
          </Geographies>

          {/* Main London marker */}
          {mainCity && (
            <Marker
              coordinates={[mainCity.coordinates.lng, mainCity.coordinates.lat]}
              onClick={() => handleCityClick(mainCity.id)}
            >
              <NumberedMarker
                number={1}
                isActive={selectedCity === mainCity.id}
                size="lg"
              />
              <text
                textAnchor="middle"
                y={-22}
                style={{
                  fontFamily: "Playfair Display, serif",
                  fontSize: 14,
                  fontWeight: 700,
                  fill: "#3d3229",
                  textShadow: "0 1px 2px rgba(255,255,255,0.9)",
                  pointerEvents: "none",
                }}
              >
                London
              </text>
            </Marker>
          )}

          {/* Key locations */}
          {londonLocations.map((location) => (
            <Marker
              key={location.id}
              coordinates={[location.coordinates.lng, location.coordinates.lat]}
              onMouseEnter={() => setHoveredLocation(location)}
              onMouseLeave={() => setHoveredLocation(null)}
            >
              <NumberedMarker
                number={location.order}
                isActive={hoveredLocation?.id === location.id}
                size="sm"
              />
              <text
                textAnchor="middle"
                y={-14}
                style={{
                  fontFamily: "Playfair Display, serif",
                  fontSize: 9,
                  fontWeight: 500,
                  fill: "#722f37",
                  textShadow: "0 1px 2px rgba(255,255,255,0.9)",
                  pointerEvents: "none",
                }}
              >
                {location.name}
              </text>
            </Marker>
          ))}
        </ZoomableGroup>
      </ComposableMap>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 vintage-card p-3 text-xs">
        <p className="font-semibold text-burgundy mb-1">Key Locations</p>
        <p className="text-sepia-dark/70">1888-1889: Research period</p>
      </div>

      {/* Location Tooltip */}
      <AnimatePresence>
        {hoveredLocation && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-4 right-4 vintage-card p-4 max-w-xs"
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="w-6 h-6 rounded-full bg-burgundy text-sepia-light flex items-center justify-center text-xs font-bold">
                {hoveredLocation.order}
              </span>
              <h4 className="font-display font-bold text-burgundy">
                {hoveredLocation.name}
              </h4>
            </div>
            <p className="text-sm text-sepia-dark mt-1">
              {hoveredLocation.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
