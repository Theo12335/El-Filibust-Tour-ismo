"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Quote, Lightbulb, ChevronRight, ChevronLeft } from "lucide-react";
import { JourneyDay } from "@/lib/journey-data";
import Button from "@/components/ui/Button";

interface DayContentProps {
  day: JourneyDay;
  onNext: () => void;
  onPrevious: () => void;
  isFirstDay: boolean;
  isLastDay: boolean;
}

export default function DayContent({
  day,
  onNext,
  onPrevious,
  isFirstDay,
  isLastDay,
}: DayContentProps) {
  return (
    <motion.div
      key={day.day}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="vintage-card p-6">
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <span className="px-3 py-1 bg-burgundy text-white text-sm font-bold rounded-full">
            Day {day.day}
          </span>
          <div className="flex items-center gap-2 text-sepia-dark">
            <Calendar size={16} />
            <span className="text-sm">{day.date}</span>
          </div>
          <div className="flex items-center gap-2 text-sepia-dark">
            <MapPin size={16} />
            <span className="text-sm">{day.location}</span>
          </div>
        </div>

        <h1 className="font-display text-3xl font-bold text-burgundy mb-2">
          {day.title}
        </h1>
        <p className="text-lg text-sepia-dark">{day.summary}</p>
      </div>

      {/* Narrative */}
      <div className="vintage-card p-6">
        <h2 className="font-display text-xl font-bold text-burgundy mb-4">
          The Story
        </h2>
        <div className="prose prose-sepia max-w-none">
          {day.narrative.split("\n\n").map((paragraph, index) => (
            <p key={index} className="text-sepia-dark leading-relaxed mb-4">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {/* Highlights */}
      <div className="vintage-card p-6">
        <h2 className="font-display text-xl font-bold text-burgundy mb-4">
          Key Highlights
        </h2>
        <ul className="space-y-3">
          {day.highlights.map((highlight, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-3"
            >
              <span className="w-6 h-6 bg-gold-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-gold-accent text-sm font-bold">
                  {index + 1}
                </span>
              </span>
              <span className="text-sepia-dark">{highlight}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Rizal's Quote */}
      {day.rizalQuote && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="vintage-card p-6 border-l-4 border-gold-accent"
        >
          <Quote size={24} className="text-gold-accent mb-3" />
          <blockquote className="font-display text-xl italic text-sepia-dark mb-3">
            &ldquo;{day.rizalQuote.text}&rdquo;
          </blockquote>
          <p className="text-sm text-sepia-dark/70">{day.rizalQuote.context}</p>
        </motion.div>
      )}

      {/* Historical Note */}
      {day.historicalNote && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="vintage-card p-6 bg-burgundy/5"
        >
          <div className="flex items-start gap-3">
            <Lightbulb size={24} className="text-burgundy flex-shrink-0" />
            <div>
              <h3 className="font-display font-bold text-burgundy mb-2">
                Historical Context
              </h3>
              <p className="text-sepia-dark">{day.historicalNote}</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Then vs Now preview */}
      {day.thenVsNow && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="vintage-card p-6 bg-gradient-to-r from-sepia/10 to-gold-accent/10"
        >
          <h3 className="font-display font-bold text-burgundy mb-2">
            Then vs Now: {day.thenVsNow.location}
          </h3>
          <p className="text-sepia-dark mb-4">{day.thenVsNow.description}</p>
          <Button variant="outline" size="sm">
            View Comparison
          </Button>
        </motion.div>
      )}

      {/* Navigation */}
      <div className="flex justify-between items-center pt-4">
        <Button
          variant="outline"
          onClick={onPrevious}
          disabled={isFirstDay}
          leftIcon={<ChevronLeft size={18} />}
        >
          Previous Day
        </Button>

        <Button
          onClick={onNext}
          rightIcon={<ChevronRight size={18} />}
        >
          {isLastDay ? "Complete Journey" : "Next Day"}
        </Button>
      </div>
    </motion.div>
  );
}
