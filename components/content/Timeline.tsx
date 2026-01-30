"use client";

import { motion } from "framer-motion";
import { MapPin, BookOpen, Ship, Calendar, Users } from "lucide-react";
import { TimelineItem } from "@/types";

interface TimelineProps {
  items: TimelineItem[];
  title?: string;
}

const typeIcons = {
  arrival: Ship,
  departure: Ship,
  event: Calendar,
  publication: BookOpen,
  meeting: Users,
};

const typeColors = {
  arrival: "bg-green-600",
  departure: "bg-blue-600",
  event: "bg-gold-accent",
  publication: "bg-burgundy",
  meeting: "bg-purple-600",
};

export default function Timeline({ items, title = "Timeline" }: TimelineProps) {
  return (
    <section className="py-12">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-display text-3xl font-bold text-burgundy mb-8 text-center">
          {title}
        </h2>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 timeline-line transform md:-translate-x-1/2" />

          {/* Timeline Items */}
          <div className="space-y-8">
            {items.map((item, index) => {
              const Icon = typeIcons[item.type];
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={`${item.year}-${item.title}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative flex items-center ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content Card */}
                  <div
                    className={`ml-12 md:ml-0 md:w-5/12 ${
                      isEven ? "md:pr-8 md:text-right" : "md:pl-8 md:text-left"
                    }`}
                  >
                    <div className="vintage-card p-4 md:p-5 hover:shadow-vintage-lg transition-shadow">
                      {/* Year Badge */}
                      <div
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs text-white mb-2 ${
                          typeColors[item.type]
                        }`}
                      >
                        <span className="font-semibold">
                          {item.year}
                          {item.month && `, ${item.month}`}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-burgundy mb-2">
                        {item.title}
                      </h3>

                      <p className="text-sm text-sepia-dark mb-2">
                        {item.description}
                      </p>

                      <div className="flex items-center gap-1 text-xs text-gold-accent">
                        <MapPin size={12} />
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Center Dot */}
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className={`w-8 h-8 rounded-full flex items-center justify-center shadow-glow ${typeColors[item.type]}`}
                    >
                      <Icon size={16} className="text-white" />
                    </motion.div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block md:w-5/12" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-12 flex flex-wrap justify-center gap-4 text-sm">
          {Object.entries(typeColors).map(([type, color]) => (
            <div key={type} className="flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${color}`} />
              <span className="capitalize text-sepia-dark">{type}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
