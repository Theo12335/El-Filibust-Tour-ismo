"use client";

import { motion } from "framer-motion";
import { Train, MapPin, Calendar, Ticket } from "lucide-react";
import { VintageTicket, ticketClasses, getStation } from "@/lib/ticket-data";

interface TicketPreviewProps {
  ticket: VintageTicket;
}

export default function TicketPreview({ ticket }: TicketPreviewProps) {
  const fromStation = getStation(ticket.route.from);
  const toStation = getStation(ticket.route.to);
  const ticketClass = ticketClasses[ticket.class];

  return (
    <motion.div
      initial={{ opacity: 0, rotateX: -20 }}
      animate={{ opacity: 1, rotateX: 0 }}
      className="relative"
    >
      {/* Ticket container */}
      <div className="relative bg-gradient-to-br from-parchment via-sepia-light to-parchment rounded-xl overflow-hidden shadow-vintage-lg border-4 border-gold-accent">
        {/* Decorative border pattern */}
        <div className="absolute inset-4 border-2 border-sepia/30 rounded-lg pointer-events-none" />
        <div className="absolute inset-6 border border-sepia/20 rounded-lg pointer-events-none" />

        {/* Content */}
        <div className="relative p-8">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Train size={24} className="text-burgundy" />
              <h2 className="font-display text-2xl font-bold text-burgundy">
                Transcontinental Railroad
              </h2>
            </div>
            <p className="text-sm text-sepia-dark/70 tracking-widest uppercase">
              {ticket.route.name}
            </p>
          </div>

          {/* Route */}
          <div className="flex items-center justify-between mb-6">
            <div className="text-center flex-1">
              <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-burgundy flex items-center justify-center">
                <MapPin size={20} className="text-white" />
              </div>
              <p className="font-display font-bold text-burgundy">
                {fromStation?.city || "Oakland"}
              </p>
              <p className="text-xs text-sepia-dark/70">
                {fromStation?.state || "CA"}
              </p>
            </div>

            {/* Line with train */}
            <div className="flex-1 flex items-center justify-center px-4">
              <div className="w-full h-0.5 bg-sepia/30 relative">
                <motion.div
                  animate={{ x: [0, 100, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-1/2 -translate-y-1/2"
                >
                  <Train size={16} className="text-burgundy" />
                </motion.div>
              </div>
            </div>

            <div className="text-center flex-1">
              <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-burgundy flex items-center justify-center">
                <MapPin size={20} className="text-white" />
              </div>
              <p className="font-display font-bold text-burgundy">
                {toStation?.city || "New York"}
              </p>
              <p className="text-xs text-sepia-dark/70">
                {toStation?.state || "NY"}
              </p>
            </div>
          </div>

          {/* Ticket details grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-sepia/10 rounded-lg">
            <div className="text-center">
              <p className="text-xs text-sepia-dark/70 uppercase tracking-wider">
                Passenger
              </p>
              <p className="font-display font-bold text-burgundy truncate">
                {ticket.passengerName}
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs text-sepia-dark/70 uppercase tracking-wider">
                Class
              </p>
              <p className="font-display font-bold text-burgundy">
                {ticketClass.name}
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs text-sepia-dark/70 uppercase tracking-wider">
                Duration
              </p>
              <p className="font-display font-bold text-burgundy">
                {ticket.route.duration}
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs text-sepia-dark/70 uppercase tracking-wider">
                Distance
              </p>
              <p className="font-display font-bold text-burgundy">
                {ticket.route.distance.toLocaleString()} mi
              </p>
            </div>
          </div>

          {/* Price comparison */}
          <div className="flex items-center justify-center gap-8 mb-6">
            <div className="text-center">
              <p className="text-xs text-sepia-dark/70 mb-1">1888 Price</p>
              <p className="text-2xl font-bold text-burgundy font-mono">
                ${ticket.price1888.toFixed(2)}
              </p>
            </div>
            <div className="text-4xl text-gold-accent">=</div>
            <div className="text-center">
              <p className="text-xs text-sepia-dark/70 mb-1">Today&apos;s Value</p>
              <p className="text-2xl font-bold text-gold-accent font-mono">
                ${ticket.priceToday.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Departure date */}
          <div className="flex items-center justify-center gap-2 text-sepia-dark">
            <Calendar size={16} />
            <span className="text-sm">Departure: {ticket.departureDate}</span>
          </div>

          {/* Ticket number */}
          <div className="mt-6 pt-4 border-t border-sepia/20 text-center">
            <div className="flex items-center justify-center gap-2 text-xs text-sepia-dark/50">
              <Ticket size={14} />
              <span className="font-mono">{ticket.ticketNumber}</span>
            </div>
          </div>
        </div>

        {/* Perforated edge effect */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-8 bg-sepia-light rounded-r-full" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-8 bg-sepia-light rounded-l-full" />
      </div>
    </motion.div>
  );
}
