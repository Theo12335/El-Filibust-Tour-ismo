"use client";

import { motion } from "framer-motion";
import { ChevronDown, MapPin, BookOpen, Globe, Calendar } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { regions, masterTimeline } from "@/lib/rizal-data";
import PageTransition from "@/components/layout/PageTransition";
import Timeline from "@/components/content/Timeline";
import Button from "@/components/ui/Button";

// Dynamically import the map to avoid SSR issues
const WorldMap = dynamic(() => import("@/components/maps/WorldMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[600px] md:h-[700px] bg-parchment rounded-xl flex items-center justify-center">
      <div className="text-center">
        <Globe className="w-12 h-12 text-gold-accent animate-pulse mx-auto mb-4" />
        <p className="text-sepia-dark font-body">Loading interactive map...</p>
      </div>
    </div>
  ),
});

export default function HomePage() {
  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 py-16 overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-gold-accent/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-burgundy/5 rounded-full blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto relative z-10"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-burgundy/10 rounded-full text-burgundy text-sm font-medium mb-6"
          >
            <Globe size={16} />
            <span>Interactive Digital Museum</span>
          </motion.div>

          {/* Title */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-burgundy mb-4 vintage-text-shadow">
            El Filibust-Tour-ismo
          </h1>

          {/* Subtitle */}
          <p className="font-display text-xl md:text-2xl text-gold-accent mb-6">
            The World Travels of Jose Rizal
          </p>

          {/* Description */}
          <p className="text-lg md:text-xl text-sepia-dark max-w-2xl mx-auto mb-8 leading-relaxed">
            Journey through the destinations that shaped the Philippine national
            hero. From the universities of Europe to the temples of Japan,
            discover how Rizal&apos;s travels awakened a nation.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button
              variant="primary"
              size="lg"
              leftIcon={<MapPin size={20} />}
              onClick={() => {
                document
                  .getElementById("world-map")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Explore the Map
            </Button>
            <Button
              variant="outline"
              size="lg"
              leftIcon={<Calendar size={20} />}
              onClick={() => {
                document
                  .getElementById("timeline")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              View Timeline
            </Button>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-2xl mx-auto"
          >
            {[
              { value: "5", label: "Regions" },
              { value: "10+", label: "Cities" },
              { value: "10", label: "Years Abroad" },
              { value: "1861-1896", label: "Lifetime" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="font-display text-2xl md:text-3xl font-bold text-burgundy">
                  {stat.value}
                </p>
                <p className="text-sm text-sepia-dark/70">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-gold-accent"
          >
            <ChevronDown size={32} />
          </motion.div>
        </motion.div>
      </section>

      {/* World Map Section */}
      <section id="world-map" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-burgundy mb-4">
              Rizal&apos;s Global Journey
            </h2>
            <p className="text-lg text-sepia-dark max-w-2xl mx-auto">
              Click on the glowing markers to explore each region Rizal visited
              during his transformative years abroad.
            </p>
          </motion.div>

          <WorldMap />
        </div>
      </section>

      {/* Regions Grid */}
      <section className="py-16 px-4 bg-parchment/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-burgundy mb-4">
              Destinations
            </h2>
            <p className="text-lg text-sepia-dark max-w-2xl mx-auto">
              Each destination played a crucial role in shaping Rizal&apos;s
              worldview and revolutionary spirit.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regions.map((region, index) => (
              <motion.div
                key={region.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/${region.slug}`} className="block group">
                  <div className="vintage-card p-6 h-full transition-all duration-300 group-hover:shadow-vintage-lg group-hover:-translate-y-1">
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: region.color + "20" }}
                      >
                        <MapPin size={24} style={{ color: region.color }} />
                      </div>
                      <span className="text-sm text-gold-accent font-medium">
                        {region.period}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-burgundy mb-2 group-hover:text-gold-accent transition-colors">
                      {region.name}
                    </h3>

                    <p className="text-sepia-dark text-sm mb-4">
                      {region.shortDescription}
                    </p>

                    <div className="flex flex-wrap gap-1">
                      {region.cities.slice(0, 3).map((city) => (
                        <span
                          key={city.id}
                          className="text-xs px-2 py-1 bg-sepia-light rounded-full text-sepia-dark/70"
                        >
                          {city.name}
                        </span>
                      ))}
                      {region.cities.length > 3 && (
                        <span className="text-xs px-2 py-1 text-gold-accent">
                          +{region.cities.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="timeline" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-4"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-burgundy mb-4">
              A Life in Motion
            </h2>
            <p className="text-lg text-sepia-dark max-w-2xl mx-auto">
              Follow Rizal&apos;s journey through time, from his departure from
              Manila to his fateful return.
            </p>
          </motion.div>

          <Timeline items={masterTimeline} title="" />
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-16 px-4 bg-burgundy text-sepia-light">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <BookOpen size={48} className="mx-auto mb-6 text-gold-accent" />
            <blockquote className="font-display text-2xl md:text-3xl italic leading-relaxed mb-6">
              &ldquo;I have to believe much in God because I have lost my faith
              in man.&rdquo;
            </blockquote>
            <p className="text-gold-accent font-semibold">
              — Jose Rizal, Letter from London, 1889
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-burgundy mb-4">
              Begin Your Journey
            </h2>
            <p className="text-lg text-sepia-dark mb-8">
              Choose a destination and discover the stories behind Rizal&apos;s
              transformative travels.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {regions.map((region) => (
                <Link key={region.id} href={`/${region.slug}`}>
                  <Button variant="outline" size="md">
                    {region.name}
                  </Button>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
