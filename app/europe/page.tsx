"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { ArrowLeft, MapPin, Calendar, BookOpen } from "lucide-react";
import Link from "next/link";
import {
  regions,
  getLocationDetails,
  getTimelineForRegion,
} from "@/lib/rizal-data";
import PageTransition from "@/components/layout/PageTransition";
import HistorySection from "@/components/content/HistorySection";
import Timeline from "@/components/content/Timeline";
import Button from "@/components/ui/Button";
import { useScrollToSection } from "@/components/ui/ScrollToSection";

const EuropeMap = dynamic(() => import("@/components/maps/EuropeMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] md:h-[500px] bg-parchment rounded-xl flex items-center justify-center">
      <p className="text-sepia-dark">Loading map...</p>
    </div>
  ),
});

export default function EuropePage() {
  const [selectedCity, setSelectedCity] = useState<string>("");
  const scrollToSection = useScrollToSection(-100);
  const region = regions.find((r) => r.id === "europe")!;
  const timeline = getTimelineForRegion("europe");

  const handleCitySelect = useCallback(
    (cityId: string) => {
      setSelectedCity(cityId);
      scrollToSection(cityId);
    },
    [scrollToSection]
  );

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative py-16 px-4 bg-gradient-to-b from-burgundy/10 to-transparent">
        <div className="max-w-7xl mx-auto">
          {/* Back Button */}
          <Link href="/" className="inline-flex items-center gap-2 text-burgundy hover:text-gold-accent transition-colors mb-8">
            <ArrowLeft size={20} />
            <span className="font-medium">Back to World Map</span>
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-2 text-gold-accent mb-4">
                <Calendar size={18} />
                <span className="font-medium">{region.period}</span>
              </div>

              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-burgundy mb-6">
                {region.name}
              </h1>

              <p className="text-lg text-sepia-dark leading-relaxed mb-6">
                {region.shortDescription}
              </p>

              <p className="text-sepia-dark mb-8">
                Europe was the crucible of Rizal&apos;s intellectual and political
                awakening. In Madrid, he encountered liberal ideas that would
                shape his advocacy. In Paris, he mastered ophthalmology. In
                Berlin, he published the novel that would ignite Philippine
                nationalism.
              </p>

              {/* City Tags */}
              <div className="flex flex-wrap gap-2">
                {region.cities.map((city) => (
                  <button
                    key={city.id}
                    onClick={() => handleCitySelect(city.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedCity === city.id
                        ? "bg-burgundy text-sepia-light"
                        : "bg-parchment text-sepia-dark hover:bg-gold-accent/20"
                    }`}
                  >
                    <MapPin size={14} className="inline mr-1" />
                    {city.name}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <EuropeMap
                onCitySelect={handleCitySelect}
                selectedCity={selectedCity}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="py-12 px-4 bg-parchment/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: BookOpen,
                title: "Noli Me Tangere",
                description:
                  "Published in Berlin (1887), this novel exposed colonial abuses and ignited Philippine nationalism.",
              },
              {
                icon: MapPin,
                title: "5 Major Cities",
                description:
                  "Madrid, Barcelona, Paris, Heidelberg, and Berlin each played a role in Rizal's development.",
              },
              {
                icon: Calendar,
                title: "9 Years",
                description:
                  "Rizal spent nearly a decade in Europe, from 1882 to 1891, with brief returns to the Philippines.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="vintage-card p-6 text-center"
              >
                <item.icon className="w-10 h-10 mx-auto mb-4 text-gold-accent" />
                <h3 className="font-display text-xl font-bold text-burgundy mb-2">
                  {item.title}
                </h3>
                <p className="text-sepia-dark text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* City Sections */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-burgundy mb-8 text-center">
            Cities of Enlightenment
          </h2>

          {region.cities.map((city) => {
            const details = getLocationDetails(city.id);
            if (!details) return null;
            return <HistorySection key={city.id} details={details} />;
          })}
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12 px-4 bg-parchment/50">
        <div className="max-w-7xl mx-auto">
          <Timeline items={timeline} title="European Timeline" />
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="font-display text-2xl font-bold text-burgundy mb-6">
            Continue Exploring
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {regions
              .filter((r) => r.id !== "europe")
              .map((r) => (
                <Link key={r.id} href={`/${r.slug}`}>
                  <Button variant="outline">{r.name}</Button>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
