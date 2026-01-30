"use client";

import { motion } from "framer-motion";
import { MapPin, Calendar, BookOpen, Users, Quote } from "lucide-react";
import { LocationDetails } from "@/types";

interface HistorySectionProps {
  details: LocationDetails;
}

export default function HistorySection({ details }: HistorySectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      className="py-12"
      id={details.cityId}
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-gold-accent mb-2">
            <Calendar size={18} />
            <span className="font-medium">{details.period}</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-burgundy mb-4">
            {details.title}
          </h2>
          <div className="section-divider" />
        </div>

        {/* Overview */}
        <div className="vintage-card p-6 md:p-8 mb-8">
          <p className="text-lg leading-relaxed text-sepia-dark">
            {details.overview}
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Activities */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="vintage-card p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <BookOpen size={20} className="text-gold-accent" />
              <h3 className="font-display text-xl font-bold text-burgundy">
                Activities & Pursuits
              </h3>
            </div>
            <ul className="space-y-3">
              {details.activities.map((activity, index) => (
                <li key={index} className="flex items-start gap-2 text-sepia-dark">
                  <span className="text-gold-accent mt-1">•</span>
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Key Figures */}
          {details.keyFigures.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="vintage-card p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <Users size={20} className="text-gold-accent" />
                <h3 className="font-display text-xl font-bold text-burgundy">
                  Key Figures
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {details.keyFigures.map((figure, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-sepia-light rounded-full text-sm text-sepia-dark border border-gold-accent/20"
                  >
                    {figure}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Significance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="bg-burgundy/10 rounded-lg p-6 md:p-8 mb-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <MapPin size={20} className="text-burgundy" />
            <h3 className="font-display text-xl font-bold text-burgundy">
              Historical Significance
            </h3>
          </div>
          <p className="text-sepia-dark leading-relaxed">
            {details.significance}
          </p>
        </motion.div>

        {/* Historical Events */}
        {details.historicalEvents.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mb-8"
          >
            <h3 className="font-display text-2xl font-bold text-burgundy mb-6">
              Key Events
            </h3>
            <div className="space-y-4">
              {details.historicalEvents.map((event) => (
                <div
                  key={event.id}
                  className="vintage-card p-5 border-l-4 border-gold-accent"
                >
                  <div className="flex items-center gap-2 text-gold-accent text-sm mb-2">
                    <Calendar size={14} />
                    <span className="font-medium">{event.date}</span>
                  </div>
                  <h4 className="font-display text-lg font-bold text-burgundy mb-2">
                    {event.title}
                  </h4>
                  <p className="text-sepia-dark mb-2">{event.description}</p>
                  <p className="text-sm text-sepia-dark/70 italic">
                    {event.significance}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Literary Works */}
        {details.literaryWorks && details.literaryWorks.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="vintage-card p-6 mb-8"
          >
            <div className="flex items-center gap-2 mb-4">
              <BookOpen size={20} className="text-gold-accent" />
              <h3 className="font-display text-xl font-bold text-burgundy">
                Literary Works
              </h3>
            </div>
            <ul className="space-y-2">
              {details.literaryWorks.map((work, index) => (
                <li key={index} className="flex items-center gap-2 text-sepia-dark">
                  <span className="text-gold-accent">✦</span>
                  <span className="italic">{work}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Quotes */}
        {details.quotes && details.quotes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
          >
            {details.quotes.map((quote, index) => (
              <blockquote
                key={index}
                className="relative p-6 md:p-8 bg-sepia-light/50 rounded-lg border-l-4 border-burgundy"
              >
                <Quote
                  size={32}
                  className="absolute top-4 left-4 text-burgundy/20"
                />
                <p className="text-lg md:text-xl italic text-sepia-dark leading-relaxed pl-8">
                  &ldquo;{quote.text}&rdquo;
                </p>
                <footer className="mt-4 text-right">
                  <cite className="text-burgundy font-display font-semibold not-italic">
                    — {quote.source}
                  </cite>
                  {quote.date && (
                    <span className="text-gold-accent ml-2">({quote.date})</span>
                  )}
                </footer>
              </blockquote>
            ))}
          </motion.div>
        )}
      </div>
    </motion.section>
  );
}
