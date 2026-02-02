"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Train, MapPin, Clock, Ticket, ArrowRight, RotateCcw } from "lucide-react";
import {
  trainRoutes,
  trainStations,
  ticketClasses,
  generateTicket,
  formatCurrency,
  calculateModernPrice,
  VintageTicket,
} from "@/lib/ticket-data";
import TicketPreview from "./TicketPreview";
import InflationCalculator from "./InflationCalculator";
import Button from "@/components/ui/Button";

export default function TicketBooking() {
  const [selectedRoute, setSelectedRoute] = useState(trainRoutes[0].id);
  const [selectedClass, setSelectedClass] = useState<"firstClass" | "secondClass" | "sleeper">("firstClass");
  const [passengerName, setPassengerName] = useState("José Rizal");
  const [generatedTicket, setGeneratedTicket] = useState<VintageTicket | null>(null);

  const currentRoute = trainRoutes.find((r) => r.id === selectedRoute)!;

  const handleBookTicket = () => {
    const ticket = generateTicket(
      passengerName,
      selectedRoute,
      selectedClass,
      "May 6, 1888"
    );
    setGeneratedTicket(ticket);
  };

  const handleReset = () => {
    setGeneratedTicket(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <AnimatePresence mode="wait">
        {!generatedTicket ? (
          <motion.div
            key="booking"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -50 }}
          >
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="font-display text-3xl font-bold text-burgundy mb-2">
                1888 Train Ticket Simulator
              </h1>
              <p className="text-sepia-dark">
                Book a transcontinental journey just like Rizal did
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Booking form */}
              <div className="space-y-6">
                {/* Passenger name */}
                <div className="vintage-card p-6">
                  <label className="block text-sm font-semibold text-sepia-dark mb-2">
                    Passenger Name
                  </label>
                  <input
                    type="text"
                    value={passengerName}
                    onChange={(e) => setPassengerName(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border-2 border-sepia bg-parchment text-sepia-dark focus:border-gold-accent focus:outline-none"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Route selection */}
                <div className="vintage-card p-6">
                  <label className="block text-sm font-semibold text-sepia-dark mb-3">
                    Select Route
                  </label>
                  <div className="space-y-3">
                    {trainRoutes.map((route) => (
                      <motion.button
                        key={route.id}
                        onClick={() => setSelectedRoute(route.id)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`
                          w-full p-4 rounded-lg text-left transition-all border-2
                          ${
                            selectedRoute === route.id
                              ? "border-burgundy bg-burgundy/5"
                              : "border-sepia/30 hover:border-gold-accent"
                          }
                        `}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-display font-bold text-burgundy">
                            {route.name}
                          </span>
                          <span className="text-sm text-gold-accent font-mono">
                            ${route.price1888.firstClass}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-sepia-dark/70">
                          <span className="flex items-center gap-1">
                            <MapPin size={14} />
                            {route.distance} miles
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock size={14} />
                            {route.duration}
                          </span>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Class selection */}
                <div className="vintage-card p-6">
                  <label className="block text-sm font-semibold text-sepia-dark mb-3">
                    Ticket Class
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {(Object.keys(ticketClasses) as Array<keyof typeof ticketClasses>).map(
                      (classKey) => {
                        const classInfo = ticketClasses[classKey];
                        const price = currentRoute.price1888[classKey];

                        return (
                          <motion.button
                            key={classKey}
                            onClick={() => setSelectedClass(classKey)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`
                              p-4 rounded-lg text-center transition-all border-2
                              ${
                                selectedClass === classKey
                                  ? "border-burgundy bg-burgundy/5"
                                  : "border-sepia/30 hover:border-gold-accent"
                              }
                            `}
                          >
                            <p className="font-semibold text-burgundy text-sm mb-1">
                              {classInfo.name}
                            </p>
                            <p className="text-lg font-bold text-gold-accent font-mono">
                              ${price}
                            </p>
                            <p className="text-xs text-sepia-dark/50">
                              ≈ ${calculateModernPrice(price).toLocaleString()} today
                            </p>
                          </motion.button>
                        );
                      }
                    )}
                  </div>

                  {/* Class amenities */}
                  <div className="mt-4 p-4 bg-sepia/10 rounded-lg">
                    <p className="text-sm font-semibold text-sepia-dark mb-2">
                      {ticketClasses[selectedClass].name} Includes:
                    </p>
                    <ul className="text-sm text-sepia-dark/70 space-y-1">
                      {ticketClasses[selectedClass].amenities.map((amenity, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold-accent" />
                          {amenity}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Book button */}
                <Button
                  onClick={handleBookTicket}
                  size="lg"
                  className="w-full"
                  leftIcon={<Ticket size={20} />}
                >
                  Book Your Journey
                </Button>
              </div>

              {/* Route details and calculator */}
              <div className="space-y-6">
                {/* Route map preview */}
                <div className="vintage-card p-6">
                  <h3 className="font-display text-lg font-bold text-burgundy mb-4 flex items-center gap-2">
                    <Train size={20} />
                    Route Details
                  </h3>

                  <p className="text-sm text-sepia-dark mb-4">
                    {currentRoute.description}
                  </p>

                  {/* Stops */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-sepia-dark uppercase tracking-wider">
                      Stops Along the Way
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {currentRoute.stops.map((stopId) => {
                        const station = trainStations.find((s) => s.id === stopId);
                        return (
                          <span
                            key={stopId}
                            className="px-2 py-1 bg-sepia/10 rounded-full text-xs text-sepia-dark"
                          >
                            {station?.city || stopId}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Inflation calculator */}
                <InflationCalculator ticketPrice={currentRoute.price1888[selectedClass]} />
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="ticket"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            <div className="text-center mb-4">
              <h2 className="font-display text-2xl font-bold text-burgundy mb-2">
                Your Ticket is Ready!
              </h2>
              <p className="text-sepia-dark">
                All aboard for the transcontinental journey!
              </p>
            </div>

            <TicketPreview ticket={generatedTicket} />

            <div className="flex justify-center gap-4">
              <Button
                variant="outline"
                onClick={handleReset}
                leftIcon={<RotateCcw size={18} />}
              >
                Book Another Journey
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
