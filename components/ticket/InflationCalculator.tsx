"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, DollarSign, TrendingUp } from "lucide-react";
import {
  calculateModernPrice,
  formatCurrency,
  inflationData,
} from "@/lib/ticket-data";

interface InflationCalculatorProps {
  ticketPrice?: number;
}

export default function InflationCalculator({ ticketPrice }: InflationCalculatorProps) {
  const [amount1888, setAmount1888] = useState(ticketPrice || 4);

  // Update when ticket price changes
  useEffect(() => {
    if (ticketPrice !== undefined) {
      setAmount1888(ticketPrice);
    }
  }, [ticketPrice]);

  const modernAmount = calculateModernPrice(amount1888);

  return (
    <div className="vintage-card p-6">
      <h3 className="font-display text-xl font-bold text-burgundy mb-4 flex items-center gap-2">
        <TrendingUp size={20} className="text-gold-accent" />
        Inflation Calculator
      </h3>

      <p className="text-sm text-sepia-dark mb-6">
        See how prices from 1888 compare to today. $1 in Rizal&apos;s time is worth
        approximately ${inflationData.multiplier} today.
      </p>

      {/* Calculator */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1">
          <label className="block text-sm font-semibold text-sepia-dark mb-2">
            {ticketPrice !== undefined ? "Your Ticket Price (1888)" : "Amount in 1888"}
          </label>
          <div className="relative">
            <DollarSign
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-sepia-dark/50"
            />
            <input
              type="number"
              value={amount1888}
              onChange={(e) => setAmount1888(Number(e.target.value) || 0)}
              min={0}
              step={0.5}
              className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-sepia bg-parchment text-sepia-dark text-lg font-mono focus:border-gold-accent focus:outline-none"
            />
          </div>
        </div>

        <ArrowRight size={24} className="text-gold-accent mt-6" />

        <div className="flex-1">
          <label className="block text-sm font-semibold text-sepia-dark mb-2">
            Equivalent Today
          </label>
          <div className="w-full px-4 py-3 rounded-lg bg-gold-accent/10 border-2 border-gold-accent text-gold-accent text-lg font-mono font-bold">
            {formatCurrency(modernAmount)}
          </div>
        </div>
      </div>

      {/* Historical prices reference */}
      <div className="border-t border-sepia/20 pt-4">
        <h4 className="font-semibold text-sepia-dark mb-3 text-sm">
          Historical Price References
        </h4>
        <div className="grid grid-cols-2 gap-2">
          {inflationData.historicalPrices.map((item) => (
            <motion.button
              key={item.item}
              onClick={() => setAmount1888(item.price)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-3 text-left rounded-lg bg-sepia/10 hover:bg-sepia/20 transition-colors"
            >
              <p className="text-sm font-semibold text-burgundy">
                {formatCurrency(item.price, "1888")}
              </p>
              <p className="text-xs text-sepia-dark/70">{item.item}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
