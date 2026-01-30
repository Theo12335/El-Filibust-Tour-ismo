"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { ArrowLeft, MapPin, Calendar, BookOpen, Library, Pen } from "lucide-react";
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

const LondonMap = dynamic(() => import("@/components/maps/LondonMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] md:h-[500px] bg-parchment rounded-xl flex items-center justify-center">
      <p className="text-sepia-dark">Loading map...</p>
    </div>
  ),
});

export default function LondonPage() {
  const [selectedCity, setSelectedCity] = useState<string>("");
  const scrollToSection = useScrollToSection(-100);
  const region = regions.find((r) => r.id === "london")!;
  const timeline = getTimelineForRegion("london");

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
      <section className="relative py-16 px-4 bg-gradient-to-b from-blue-800/10 to-transparent">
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
                London transformed Rizal into a historian. Spending countless
                hours in the British Museum&apos;s Reading Room, he researched
                and annotated Antonio de Morga&apos;s &ldquo;Sucesos de las
                Islas Filipinas&rdquo; (1609). This scholarly work aimed to
                prove that Filipinos had a rich civilization before Spanish
                colonization.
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
              <LondonMap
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
                icon: Library,
                title: "British Museum",
                description:
                  "Spent over a year researching in the famous Reading Room, copying historical documents.",
              },
              {
                icon: BookOpen,
                title: "Morga's Sucesos",
                description:
                  "Annotated the 1609 account to prove Filipino civilization predated Spanish colonization.",
              },
              {
                icon: Pen,
                title: "La Solidaridad",
                description:
                  "Contributed articles to the reformist newspaper while conducting his research.",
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

      {/* Notable Quote */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="vintage-card p-8 text-center border-l-4 border-burgundy"
          >
            <p className="font-display text-xl md:text-2xl italic text-sepia-dark mb-4">
              &ldquo;I wish to show that we had our own civilization before the
              Spaniards came.&rdquo;
            </p>
            <footer className="text-burgundy font-semibold">
              — Jose Rizal, 1889
            </footer>
          </motion.blockquote>
        </div>
      </section>

      {/* The Morga Project */}
      <section className="py-12 px-4 bg-burgundy/5">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="vintage-card p-8"
          >
            <h3 className="font-display text-2xl font-bold text-burgundy mb-4">
              The Morga Project
            </h3>
            <p className="text-sepia-dark mb-4">
              Antonio de Morga was a Spanish official who wrote &ldquo;Sucesos
              de las Islas Filipinas&rdquo; in 1609, one of the earliest
              accounts of the Philippines. Rizal painstakingly copied and
              annotated this work to:
            </p>
            <ul className="space-y-2 text-sepia-dark mb-4">
              <li className="flex items-start gap-2">
                <span className="text-gold-accent mt-1">•</span>
                <span>
                  Prove that Filipinos had a sophisticated civilization before
                  Spanish arrival
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold-accent mt-1">•</span>
                <span>
                  Counter Spanish narratives that portrayed Filipinos as
                  primitive
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold-accent mt-1">•</span>
                <span>
                  Inspire national pride by showing the rich pre-colonial
                  heritage
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold-accent mt-1">•</span>
                <span>
                  Provide historical evidence for the reform movement
                </span>
              </li>
            </ul>
            <p className="text-sepia-dark/80 text-sm italic">
              The annotated edition was published in Paris in 1890 and remains a
              foundational text in Philippine historiography.
            </p>
          </motion.div>
        </div>
      </section>

      {/* City Sections */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-burgundy mb-8 text-center">
            The Historian&apos;s Workshop
          </h2>

          {region.cities.map((city) => {
            const details = getLocationDetails(city.id);
            if (!details) return null;
            return <HistorySection key={city.id} details={details} />;
          })}
        </div>
      </section>

      {/* Timeline */}
      {timeline.length > 0 && (
        <section className="py-12 px-4 bg-parchment/50">
          <div className="max-w-7xl mx-auto">
            <Timeline items={timeline} title="London Timeline" />
          </div>
        </section>
      )}

      {/* Navigation */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="font-display text-2xl font-bold text-burgundy mb-6">
            Continue Exploring
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {regions
              .filter((r) => r.id !== "london")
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
