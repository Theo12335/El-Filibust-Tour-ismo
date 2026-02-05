"use client";

import { useState, useCallback, memo, useEffect, useRef } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  Line,
  ZoomableGroup,
} from "react-simple-maps";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { regions } from "@/lib/rizal-data";
import { City } from "@/types";

interface USAMapProps {
  onCitySelect: (cityId: string) => void;
  selectedCity?: string;
  focusedCity?: string; // City to zoom/pan to
  autoZoom?: boolean; // Whether to auto-zoom to focused city
  showTravelAnimation?: boolean; // Show travel line animation
  previousCity?: string; // For travel animation
}

const visitOrder: Record<string, number> = {
  "san-francisco": 1,
  "oakland": 2,
  "chicago": 3,
  "niagara-falls": 4,
  "new-york": 5,
};

// Actual coordinates for each city
const cityCoordinates: Record<string, [number, number]> = {
  "san-francisco": [-122.4194, 37.7749],
  "oakland": [-122.2712, 37.8044],
  "chicago": [-87.6298, 41.8781],
  "niagara-falls": [-79.0377, 43.0962],
  "new-york": [-74.006, 40.7128],
};

// Waypoints for smooth train route animation (follows actual transcontinental railroad path)
const routeWaypoints: Record<string, [number, number][]> = {
  // San Francisco to Oakland (short, direct)
  "san-francisco->oakland": [
    [-122.4194, 37.7749], // SF
    [-122.2712, 37.8044], // Oakland
  ],
  // Oakland to Chicago (follows transcontinental railroad)
  "oakland->san-francisco": [
    [-122.2712, 37.8044], // Oakland
    [-122.4194, 37.7749], // SF
  ],
  "oakland->chicago": [
    [-122.2712, 37.8044], // Oakland
    [-121.4944, 38.5816], // Sacramento
    [-119.8138, 39.5296], // Reno
    [-111.8910, 40.7608], // Salt Lake City
    [-104.9903, 39.7392], // Denver area
    [-95.9345, 41.2565],  // Omaha
    [-87.6298, 41.8781],  // Chicago
  ],
  "chicago->oakland": [
    [-87.6298, 41.8781],  // Chicago
    [-95.9345, 41.2565],  // Omaha
    [-104.9903, 39.7392], // Denver area
    [-111.8910, 40.7608], // Salt Lake City
    [-119.8138, 39.5296], // Reno
    [-121.4944, 38.5816], // Sacramento
    [-122.2712, 37.8044], // Oakland
  ],
  // Chicago to Niagara Falls
  "chicago->niagara-falls": [
    [-87.6298, 41.8781],  // Chicago
    [-84.3880, 42.3314],  // Toledo area
    [-81.6944, 41.4993],  // Cleveland
    [-79.0377, 43.0962],  // Niagara Falls
  ],
  "niagara-falls->chicago": [
    [-79.0377, 43.0962],  // Niagara Falls
    [-81.6944, 41.4993],  // Cleveland
    [-84.3880, 42.3314],  // Toledo area
    [-87.6298, 41.8781],  // Chicago
  ],
  // Niagara Falls to New York
  "niagara-falls->new-york": [
    [-79.0377, 43.0962],  // Niagara Falls
    [-76.1474, 43.0481],  // Syracuse
    [-73.7562, 42.6526],  // Albany
    [-74.006, 40.7128],   // New York
  ],
  "new-york->niagara-falls": [
    [-74.006, 40.7128],   // New York
    [-73.7562, 42.6526],  // Albany
    [-76.1474, 43.0481],  // Syracuse
    [-79.0377, 43.0962],  // Niagara Falls
  ],
};

// Get waypoints for a route, or create direct route if not defined
function getRouteWaypoints(from: string, to: string): [number, number][] {
  const key = `${from}->${to}`;
  if (routeWaypoints[key]) {
    return routeWaypoints[key];
  }
  // Default: direct route
  const fromCoords = cityCoordinates[from];
  const toCoords = cityCoordinates[to];
  if (fromCoords && toCoords) {
    return [fromCoords, toCoords];
  }
  return [];
}

// Calculate position along a multi-waypoint path
function getPositionAlongPath(waypoints: [number, number][], progress: number): [number, number] {
  if (waypoints.length < 2) return waypoints[0] || [0, 0];

  // Calculate total path length (simplified as sum of segment lengths)
  const segments: number[] = [];
  let totalLength = 0;

  for (let i = 0; i < waypoints.length - 1; i++) {
    const dx = waypoints[i + 1][0] - waypoints[i][0];
    const dy = waypoints[i + 1][1] - waypoints[i][1];
    const length = Math.sqrt(dx * dx + dy * dy);
    segments.push(length);
    totalLength += length;
  }

  // Find which segment we're on
  const targetDistance = progress * totalLength;
  let coveredDistance = 0;

  for (let i = 0; i < segments.length; i++) {
    if (coveredDistance + segments[i] >= targetDistance) {
      // We're on this segment
      const segmentProgress = (targetDistance - coveredDistance) / segments[i];
      const x = waypoints[i][0] + (waypoints[i + 1][0] - waypoints[i][0]) * segmentProgress;
      const y = waypoints[i][1] + (waypoints[i + 1][1] - waypoints[i][1]) * segmentProgress;
      return [x, y];
    }
    coveredDistance += segments[i];
  }

  // Return end point
  return waypoints[waypoints.length - 1];
}

// Get all waypoints up to current progress (for drawing the trail)
function getTrailWaypoints(waypoints: [number, number][], progress: number): [number, number][] {
  if (waypoints.length < 2) return waypoints;

  const result: [number, number][] = [waypoints[0]];

  // Calculate total path length
  const segments: number[] = [];
  let totalLength = 0;

  for (let i = 0; i < waypoints.length - 1; i++) {
    const dx = waypoints[i + 1][0] - waypoints[i][0];
    const dy = waypoints[i + 1][1] - waypoints[i][1];
    const length = Math.sqrt(dx * dx + dy * dy);
    segments.push(length);
    totalLength += length;
  }

  const targetDistance = progress * totalLength;
  let coveredDistance = 0;

  for (let i = 0; i < segments.length; i++) {
    if (coveredDistance + segments[i] >= targetDistance) {
      // Add partial point on this segment
      const segmentProgress = (targetDistance - coveredDistance) / segments[i];
      const x = waypoints[i][0] + (waypoints[i + 1][0] - waypoints[i][0]) * segmentProgress;
      const y = waypoints[i][1] + (waypoints[i + 1][1] - waypoints[i][1]) * segmentProgress;
      result.push([x, y]);
      break;
    }
    // Add the full waypoint
    result.push(waypoints[i + 1]);
    coveredDistance += segments[i];
  }

  return result;
}

// USA TopoJSON - using a reliable CDN source
const geoUrl = "https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json";

const USAMap = memo(function USAMap({
  onCitySelect,
  selectedCity,
  focusedCity,
  autoZoom = false,
  showTravelAnimation = false,
  previousCity,
}: USAMapProps) {
  const [hoveredCity, setHoveredCity] = useState<City | null>(null);
  const [zoom, setZoom] = useState(1);
  const [center, setCenter] = useState<[number, number]>([-96, 38]);
  const [travelProgress, setTravelProgress] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showTrail, setShowTrail] = useState(false);
  const animationRef = useRef<number | null>(null);

  const usaRegion = regions.find((r) => r.id === "usa");
  const cities = usaRegion?.cities || [];

  // Cleanup animation on unmount
  useEffect(() => {
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  // Auto-zoom and pan to focused city
  useEffect(() => {
    if (autoZoom && focusedCity) {
      const coords = cityCoordinates[focusedCity];
      if (coords) {
        // Cancel any running animation
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
          animationRef.current = null;
        }

        // If there's a previous city, animate the travel
        if (showTravelAnimation && previousCity && previousCity !== focusedCity) {
          setIsAnimating(true);
          setShowTrail(true);
          setTravelProgress(0);

          const waypoints = getRouteWaypoints(previousCity, focusedCity);

          // Calculate appropriate zoom based on route length
          const isLongRoute = waypoints.length > 3;
          const travelZoom = isLongRoute ? 1.2 : 1.5;
          const destinationZoom = 2.5;

          // Phase 1: Travel along route
          // Phase 2: Smooth zoom into destination
          const travelDuration = isLongRoute ? 2500 : 1800;
          const zoomDuration = 800;
          const totalDuration = travelDuration + zoomDuration;
          const startTime = Date.now();

          // Easing: cubic ease-in-out
          const easeInOut = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

          const animate = () => {
            const elapsed = Date.now() - startTime;
            const totalProgress = Math.min(elapsed / totalDuration, 1);

            if (elapsed <= travelDuration) {
              // Phase 1: Travel along the route
              const travelT = Math.min(elapsed / travelDuration, 1);
              const eased = easeInOut(travelT);
              setTravelProgress(eased);

              if (waypoints.length >= 2) {
                const currentPos = getPositionAlongPath(waypoints, eased);
                setCenter(currentPos);
              }

              // Slightly zoom in as we travel (subtle)
              const midTravelZoom = travelZoom + (destinationZoom - travelZoom) * 0.15 * eased;
              setZoom(midTravelZoom);
            } else {
              // Phase 2: Smooth zoom into destination
              const zoomElapsed = elapsed - travelDuration;
              const zoomT = Math.min(zoomElapsed / zoomDuration, 1);
              const zoomEased = easeInOut(zoomT);

              setTravelProgress(1);

              // Smoothly interpolate zoom
              const currentZoomBase = travelZoom + (destinationZoom - travelZoom) * 0.15;
              const finalZoom = currentZoomBase + (destinationZoom - currentZoomBase) * zoomEased;
              setZoom(finalZoom);

              // Keep center on destination
              setCenter(coords);
            }

            if (totalProgress < 1) {
              animationRef.current = requestAnimationFrame(animate);
            } else {
              // Animation complete
              setIsAnimating(false);
              setTravelProgress(1);
              setCenter(coords);
              setZoom(destinationZoom);

              // Fade out trail after a brief pause
              setTimeout(() => setShowTrail(false), 600);
            }
          };

          // Start zoomed out to see the route
          setZoom(travelZoom);
          if (waypoints.length >= 2) {
            // Start centered between origin and destination for a better overview
            const startCoords = waypoints[0];
            setCenter(startCoords);
          }

          animationRef.current = requestAnimationFrame(animate);
        } else {
          // No animation, smoothly zoom to destination
          setShowTrail(false);
          setIsAnimating(false);
          setCenter(coords);
          setZoom(2.5);
        }
      }
    }
  }, [focusedCity, autoZoom, showTravelAnimation, previousCity]);

  const handleCityClick = useCallback(
    (city: City) => {
      onCitySelect(city.id);
      // Zoom to city when clicked
      const coords = cityCoordinates[city.id];
      if (coords) {
        setCenter(coords);
        setZoom(3);
      }
    },
    [onCitySelect]
  );

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev * 1.5, 8));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev / 1.5, 1));
  };

  const handleReset = () => {
    setZoom(1);
    setCenter([-96, 38]);
  };

  // Sort cities by visit order for the route line
  const sortedCities = [...cities]
    .filter((c) => cityCoordinates[c.id])
    .sort((a, b) => (visitOrder[a.id] || 99) - (visitOrder[b.id] || 99));

  // Create route coordinates
  const routeCoordinates = sortedCities.map((city) => cityCoordinates[city.id]);

  // Scale markers based on zoom
  const markerScale = Math.max(1 / zoom, 0.3);

  return (
    <div className="relative w-full h-[400px] md:h-[500px] bg-gradient-to-b from-sky-100 to-emerald-50 rounded-xl overflow-hidden shadow-vintage">
      {/* Zoom Controls */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
        <button
          onClick={handleZoomIn}
          className="w-10 h-10 bg-white/90 hover:bg-white rounded-lg shadow-md flex items-center justify-center text-burgundy hover:text-gold-accent transition-colors"
          title="Zoom In"
        >
          <ZoomIn size={20} />
        </button>
        <button
          onClick={handleZoomOut}
          className="w-10 h-10 bg-white/90 hover:bg-white rounded-lg shadow-md flex items-center justify-center text-burgundy hover:text-gold-accent transition-colors"
          title="Zoom Out"
        >
          <ZoomOut size={20} />
        </button>
        <button
          onClick={handleReset}
          className="w-10 h-10 bg-white/90 hover:bg-white rounded-lg shadow-md flex items-center justify-center text-burgundy hover:text-gold-accent transition-colors"
          title="Reset View"
        >
          <RotateCcw size={18} />
        </button>
      </div>

      {/* Zoom Level Indicator */}
      <div className="absolute top-4 left-4 z-10 bg-white/90 rounded-lg px-3 py-1.5 shadow-md text-xs font-medium text-sepia-dark">
        {zoom.toFixed(1)}x
      </div>

      <ComposableMap
        projection="geoAlbersUsa"
        projectionConfig={{
          scale: 1000,
        }}
        style={{
          width: "100%",
          height: "100%",
        }}
      >
        <ZoomableGroup
          zoom={zoom}
          center={center}
          onMoveEnd={({ coordinates, zoom: newZoom }) => {
            setCenter(coordinates);
            setZoom(newZoom);
          }}
          minZoom={1}
          maxZoom={8}
        >
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#e8dcc4"
                  stroke="#b8860b"
                  strokeWidth={0.5}
                  style={{
                    default: { outline: "none" },
                    hover: { outline: "none", fill: "#ddd0b8" },
                    pressed: { outline: "none" },
                  }}
                />
              ))
            }
          </Geographies>

          {/* Route Lines */}
          {routeCoordinates.length > 1 &&
            routeCoordinates.slice(0, -1).map((coord, index) => {
              const nextCoord = routeCoordinates[index + 1];
              if (!coord || !nextCoord) return null;
              return (
                <Line
                  key={`route-${index}`}
                  from={coord}
                  to={nextCoord}
                  stroke="#722f37"
                  strokeWidth={3 * markerScale}
                  strokeLinecap="round"
                  strokeDasharray="8,4"
                />
              );
            })}

          {/* Travel Animation Line */}
          {showTravelAnimation && (isAnimating || showTrail) && previousCity && focusedCity && (
            (() => {
              const waypoints = getRouteWaypoints(previousCity, focusedCity);
              if (waypoints.length < 2) return null;

              // Get current position along the waypoint path
              const currentPos = getPositionAlongPath(waypoints, travelProgress);

              // Get trail waypoints (all points up to current position)
              const trailPoints = getTrailWaypoints(waypoints, travelProgress);

              // Fade out trail opacity when not actively animating
              const trailOpacity = isAnimating ? 1 : 0.6;

              return (
                <>
                  {/* Animated travel line (trail) - draw segments along waypoints */}
                  {trailPoints.length > 1 && trailPoints.slice(0, -1).map((point, index) => (
                    <Line
                      key={`trail-${index}`}
                      from={point}
                      to={trailPoints[index + 1]}
                      stroke="#c9a227"
                      strokeWidth={4 * markerScale}
                      strokeLinecap="round"
                      strokeOpacity={trailOpacity}
                    />
                  ))}
                  {/* Traveling marker - only show during active travel */}
                  {isAnimating && travelProgress < 1 && (
                    <Marker coordinates={currentPos}>
                      <g>
                        {/* Glow effect */}
                        <circle
                          r={16 * markerScale}
                          fill="#c9a227"
                          opacity={0.3}
                        />
                        <circle
                          r={10 * markerScale}
                          fill="#c9a227"
                          stroke="#fff"
                          strokeWidth={2 * markerScale}
                        />
                        {/* Train icon shape */}
                        <rect
                          x={-4 * markerScale}
                          y={-3 * markerScale}
                          width={8 * markerScale}
                          height={6 * markerScale}
                          fill="#fff"
                          rx={1 * markerScale}
                        />
                      </g>
                    </Marker>
                  )}
                </>
              );
            })()
          )}

          {/* City Markers */}
          {cities.map((city) => {
            const coordinates = cityCoordinates[city.id];
            if (!coordinates) return null;

            const isSelected = selectedCity === city.id;
            const isHovered = hoveredCity?.id === city.id;
            const order = visitOrder[city.id] || 0;

            return (
              <Marker
                key={city.id}
                coordinates={coordinates}
              >
                <g
                  role="button"
                  tabIndex={0}
                  aria-label={`Visit ${city.name}, stop ${order}`}
                  onClick={() => handleCityClick(city)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleCityClick(city);
                    }
                  }}
                  onMouseEnter={() => setHoveredCity(city)}
                  onMouseLeave={() => setHoveredCity(null)}
                  style={{ cursor: "pointer" }}
                >
                {/* Pulse ring */}
                {(isSelected || isHovered) && (
                  <circle
                    r={18 * markerScale}
                    fill="none"
                    stroke="#c9a227"
                    strokeWidth={2 * markerScale}
                    opacity={0.6}
                  />
                )}

                {/* Main marker */}
                <circle
                  r={(isSelected || isHovered ? 14 : 11) * markerScale}
                  fill={isSelected ? "#c9a227" : "#722f37"}
                  stroke="#fff"
                  strokeWidth={2 * markerScale}
                />

                {/* Order number */}
                <text
                  textAnchor="middle"
                  y={4 * markerScale}
                  style={{
                    fontFamily: "system-ui",
                    fontSize: `${11 * markerScale}px`,
                    fontWeight: "bold",
                    fill: "#fff",
                    pointerEvents: "none",
                  }}
                >
                  {order}
                </text>

                {/* City name - only show when zoomed in enough */}
                {zoom >= 1.5 && (
                  <text
                    textAnchor="middle"
                    y={-20 * markerScale}
                    style={{
                      fontFamily: "system-ui",
                      fontSize: `${11 * markerScale}px`,
                      fontWeight: "600",
                      fill: "#3d3229",
                      pointerEvents: "none",
                    }}
                  >
                    {city.name}
                  </text>
                )}
                </g>
              </Marker>
            );
          })}
        </ZoomableGroup>
      </ComposableMap>

      {/* Instructions */}
      <div className="absolute bottom-16 left-4 text-xs text-sepia-dark/60">
        Drag to pan • Scroll to zoom • Click city to focus
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 vintage-card p-3 text-xs">
        <p className="font-semibold text-burgundy mb-1">Rizal&apos;s Route (1888)</p>
        <div className="flex items-center gap-2 text-sepia-dark/70">
          <span className="w-4 h-0.5 border-t-2 border-dashed border-burgundy" />
          <span>Transcontinental journey</span>
        </div>
      </div>

      {/* Tooltip */}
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
              <h4 className="font-display font-bold text-burgundy">{hoveredCity.name}</h4>
            </div>
            <p className="text-sm text-gold-accent font-medium">{hoveredCity.period}</p>
            <p className="text-sm text-sepia-dark mt-1">{hoveredCity.shortDescription}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

export default USAMap;
