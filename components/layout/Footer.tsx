"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Github, BookOpen, Heart, MapPin, Compass, Ship } from "lucide-react";
import { regions } from "@/lib/rizal-data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-sepia-dark to-ink-black text-sepia-light overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-accent to-transparent" />

      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Compass in corner */}
        <motion.div
          className="absolute top-8 right-8 opacity-[0.03]"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          <Compass size={200} />
        </motion.div>
        {/* Ship silhouette */}
        <div className="absolute bottom-20 left-10 opacity-[0.03]">
          <Ship size={120} />
        </div>
        {/* Map pins scattered */}
        <div className="absolute top-1/4 left-1/4 opacity-[0.05]">
          <MapPin size={40} />
        </div>
        <div className="absolute top-1/2 right-1/3 opacity-[0.03]">
          <MapPin size={30} />
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <motion.div
                className="w-10 h-10 rounded-full bg-gradient-to-br from-burgundy to-burgundy-dark flex items-center justify-center"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <span className="text-sepia-light font-display font-bold">R</span>
              </motion.div>
              <h3 className="font-display text-xl font-bold text-gold-accent">
                El Filibust-Tour-ismo
              </h3>
            </div>
            <p className="text-sepia-light/80 text-sm leading-relaxed mb-4">
              An interactive digital museum exploring Jose Rizal&apos;s journeys
              across the globe. Discover the travels that shaped the Philippine
              national hero.
            </p>
            <motion.div
              className="flex items-center gap-1 text-sm text-sepia-light/60"
              whileHover={{ scale: 1.02 }}
            >
              <span>Made with</span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart size={14} className="text-burgundy-light fill-burgundy-light" />
              </motion.div>
              <span>for Philippine history</span>
            </motion.div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold text-gold-accent mb-4 flex items-center gap-2">
              <MapPin size={18} />
              Explore Destinations
            </h4>
            <ul className="space-y-2">
              {regions.map((region, index) => (
                <motion.li
                  key={region.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={`/${region.slug}`}
                    className="group flex items-center gap-2 text-sm text-sepia-light/80 hover:text-gold-accent transition-all duration-300"
                  >
                    <motion.span
                      className="w-1.5 h-1.5 rounded-full bg-gold-accent/50 group-hover:bg-gold-accent"
                      whileHover={{ scale: 1.5 }}
                    />
                    <span className="group-hover:translate-x-1 transition-transform">
                      {region.name} ({region.period})
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-display text-lg font-semibold text-gold-accent mb-4 flex items-center gap-2">
              <BookOpen size={18} />
              Resources
            </h4>
            <ul className="space-y-3">
              <motion.li whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                <a
                  href="https://www.gutenberg.org/ebooks/6737"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-sm text-sepia-light/80 hover:text-gold-accent transition-colors"
                >
                  <BookOpen size={14} className="group-hover:scale-110 transition-transform" />
                  <span>Noli Me Tangere (Project Gutenberg)</span>
                </a>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                <a
                  href="https://www.gutenberg.org/ebooks/10676"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-sm text-sepia-light/80 hover:text-gold-accent transition-colors"
                >
                  <BookOpen size={14} className="group-hover:scale-110 transition-transform" />
                  <span>El Filibusterismo (Project Gutenberg)</span>
                </a>
              </motion.li>
              <motion.li whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                <a
                  href="https://github.com/Theo12335/El-Filibust-Tour-ismo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-sm text-sepia-light/80 hover:text-gold-accent transition-colors"
                >
                  <Github size={14} className="group-hover:scale-110 group-hover:rotate-12 transition-transform" />
                  <span>View Source Code</span>
                </a>
              </motion.li>
            </ul>
          </div>
        </div>
      </div>

      {/* Decorative divider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px bg-gradient-to-r from-transparent via-gold-accent/30 to-transparent" />
      </div>

      {/* Bottom Bar */}
      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-sepia-light/60">
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gold-accent/50" />
              &copy; {currentYear} El Filibust-Tour-ismo. Educational purposes
              only.
            </p>
            <p>
              Historical content based on documented records of Jose Rizal&apos;s
              travels.
            </p>
          </div>
        </div>
      </div>

      {/* Decorative Quote */}
      <div className="relative bg-gradient-to-r from-burgundy/40 via-burgundy/50 to-burgundy/40 py-6 overflow-hidden">
        {/* Animated background pattern */}
        <motion.div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(201, 162, 39, 0.1) 10px, rgba(201, 162, 39, 0.1) 20px)`,
          }}
          animate={{ backgroundPosition: ["0px 0px", "40px 40px"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />

        <div className="max-w-4xl mx-auto px-4 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Quote marks */}
            <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-6xl text-gold-accent/20 font-display">
              &ldquo;
            </span>
            <p className="font-display italic text-sepia-light/90 text-lg relative z-10 pt-4">
              He who does not know how to look back at where he came from
              will never get to his destination.
            </p>
            <motion.p
              className="text-sm text-gold-accent mt-2 font-semibold"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              — Jose Rizal
            </motion.p>
          </motion.div>
        </div>

        {/* Bottom decorative line */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold-accent/50 to-transparent" />
      </div>
    </footer>
  );
}
