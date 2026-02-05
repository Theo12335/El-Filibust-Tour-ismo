"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import {
  MapPin,
  Calendar,
  Train,
  Eye,
  AlertTriangle,
  Play,
  Gamepad2,
  Brain,
  Ticket,
  Camera,
  HelpCircle,
  ChevronDown,
  Ship,
} from "lucide-react";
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

const USAMap = dynamic(() => import("@/components/maps/USAMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] md:h-[500px] bg-parchment rounded-xl flex items-center justify-center">
      <p className="text-sepia-dark">Loading map...</p>
    </div>
  ),
});

export default function HomePage() {
  const [selectedCity, setSelectedCity] = useState<string>("");
  const scrollToSection = useScrollToSection(-100);
  const region = regions.find((r) => r.id === "usa")!;
  const timeline = getTimelineForRegion("usa");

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
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 py-16 overflow-hidden">
        {/* Rich Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-burgundy/15 via-transparent to-gold-accent/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-gold-accent/10 via-transparent to-burgundy/10" />

        {/* Radial Sunburst */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            className="w-[150%] h-[150%] opacity-[0.04]"
            animate={{ rotate: 360 }}
            transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
            style={{
              background: `repeating-conic-gradient(from 0deg, var(--gold-accent) 0deg 2deg, transparent 2deg 15deg)`,
            }}
          />
        </div>

        {/* Vintage Paper Texture Overlay */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Animated Vignette */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background: `radial-gradient(ellipse at center, transparent 30%, rgba(114, 47, 55, 0.15) 100%)`,
          }}
        />

        {/* Decorative Map Lines with Animated Journey */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
          <defs>
            <pattern id="mapGrid" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 100 0 L 0 0 0 100" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-burgundy" opacity="0.07" />
            </pattern>
            <linearGradient id="journeyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--gold-accent)" />
              <stop offset="50%" stopColor="var(--burgundy)" />
              <stop offset="100%" stopColor="var(--gold-accent)" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#mapGrid)" />
          {/* Main journey path */}
          <motion.path
            d="M 80 420 Q 200 380 400 350 T 700 300 T 1000 280 T 1300 250"
            fill="none"
            stroke="url(#journeyGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, ease: "easeInOut" }}
          />
          {/* Animated dot traveling along path */}
          <circle r="6" fill="var(--gold-accent)">
            <animateMotion
              dur="8s"
              repeatCount="indefinite"
              path="M 80 420 Q 200 380 400 350 T 700 300 T 1000 280 T 1300 250"
            />
            <animate attributeName="opacity" values="1;0.5;1" dur="1s" repeatCount="indefinite" />
          </circle>
        </svg>

        {/* Sparkles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            aria-hidden="true"
            className="absolute w-1 h-1 bg-gold-accent rounded-full"
            style={{
              left: `${10 + (i * 7.5)}%`,
              top: `${15 + ((i * 17) % 70)}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 2 + (i * 0.3),
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Compass Rose - Top Right */}
        <motion.div
          aria-hidden="true"
          className="absolute top-16 right-8 md:right-16 w-36 h-36 md:w-56 md:h-56"
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full text-burgundy opacity-[0.12]">
            <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="0.3" />
            {/* 8-point star */}
            <path d="M50 2 L52 45 L50 50 L48 45 Z" fill="currentColor" />
            <path d="M50 98 L48 55 L50 50 L52 55 Z" fill="currentColor" opacity="0.5" />
            <path d="M2 50 L45 48 L50 50 L45 52 Z" fill="currentColor" opacity="0.5" />
            <path d="M98 50 L55 52 L50 50 L55 48 Z" fill="currentColor" opacity="0.5" />
            <path d="M15 15 L47 47 L50 50 L45 47 Z" fill="currentColor" opacity="0.3" />
            <path d="M85 85 L53 53 L50 50 L55 53 Z" fill="currentColor" opacity="0.3" />
            <path d="M85 15 L53 47 L50 50 L53 45 Z" fill="currentColor" opacity="0.3" />
            <path d="M15 85 L47 53 L50 50 L45 53 Z" fill="currentColor" opacity="0.3" />
            <text x="50" y="8" textAnchor="middle" fontSize="5" fill="currentColor" fontWeight="bold">N</text>
            <text x="50" y="97" textAnchor="middle" fontSize="5" fill="currentColor">S</text>
            <text x="5" y="51" textAnchor="middle" fontSize="5" fill="currentColor">W</text>
            <text x="95" y="51" textAnchor="middle" fontSize="5" fill="currentColor">E</text>
          </svg>
          {/* Glowing center */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-gold-accent rounded-full"
            animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ boxShadow: "0 0 20px var(--gold-accent)" }}
          />
        </motion.div>

        {/* Ship Silhouette - Bottom Left */}
        <motion.div
          aria-hidden="true"
          className="absolute bottom-28 left-5 md:left-12 w-28 md:w-48 opacity-[0.12]"
          animate={{ y: [0, -15, 0], x: [0, 8, 0], rotate: [0, 2, 0, -2, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 120 60" className="w-full text-burgundy">
            {/* Hull */}
            <path d="M10 50 Q60 60 110 50 L100 40 L20 40 Z" fill="currentColor" />
            {/* Main mast and sail */}
            <path d="M60 40 L60 8 L62 8 L62 40 Z" fill="currentColor" />
            <path d="M62 10 L95 35 L62 35 Z" fill="currentColor" opacity="0.8" />
            {/* Secondary mast */}
            <path d="M35 40 L35 18 L37 18 L37 40 Z" fill="currentColor" />
            <path d="M37 20 L20 35 L37 35 Z" fill="currentColor" opacity="0.6" />
            {/* Flag */}
            <motion.path
              d="M60 8 L60 5 L75 6.5 L60 8"
              fill="var(--gold-accent)"
              animate={{ d: ["M60 8 L60 5 L75 6.5 L60 8", "M60 8 L60 5 L73 7 L60 8", "M60 8 L60 5 L75 6.5 L60 8"] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            {/* Waves */}
            <motion.path
              d="M0 55 Q15 52 30 55 T60 55 T90 55 T120 55"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              opacity="0.4"
              animate={{ d: ["M0 55 Q15 52 30 55 T60 55 T90 55 T120 55", "M0 55 Q15 58 30 55 T60 55 T90 55 T120 55"] }}
              transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
            />
          </svg>
        </motion.div>

        {/* Vintage Stamp - Top Left */}
        <motion.div
          aria-hidden="true"
          className="absolute top-24 left-8 md:left-20 opacity-[0.15]"
          animate={{ rotate: [-5, -3, -5] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <div className="w-20 h-24 md:w-24 md:h-28 border-2 border-dashed border-burgundy rounded-sm flex flex-col items-center justify-center bg-parchment/30 p-2">
            <div className="text-[8px] md:text-[10px] text-burgundy font-bold mb-1">USA 1888</div>
            <Ship size={20} className="text-burgundy mb-1" />
            <div className="text-[6px] md:text-[8px] text-burgundy">TRANSIT</div>
          </div>
        </motion.div>

        {/* Train Silhouette - Right Side */}
        <motion.div
          aria-hidden="true"
          className="absolute top-1/2 -right-10 md:right-5 w-32 md:w-48 opacity-[0.08] -translate-y-1/2"
          animate={{ x: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 150 50" className="w-full text-burgundy">
            {/* Engine */}
            <rect x="100" y="20" width="40" height="25" rx="3" fill="currentColor" />
            <rect x="130" y="10" width="15" height="15" rx="2" fill="currentColor" />
            <circle cx="110" cy="45" r="8" fill="currentColor" />
            <circle cx="130" cy="45" r="8" fill="currentColor" />
            {/* Smoke */}
            <motion.circle cx="140" cy="5" r="4" fill="currentColor" opacity="0.3" animate={{ cy: [5, -5, 5], opacity: [0.3, 0, 0.3] }} transition={{ duration: 2, repeat: Infinity }} />
            <motion.circle cx="135" cy="8" r="3" fill="currentColor" opacity="0.2" animate={{ cy: [8, 0, 8], opacity: [0.2, 0, 0.2] }} transition={{ duration: 2, repeat: Infinity, delay: 0.3 }} />
            {/* Cars */}
            <rect x="55" y="25" width="40" height="20" rx="2" fill="currentColor" opacity="0.8" />
            <circle cx="65" cy="45" r="6" fill="currentColor" />
            <circle cx="85" cy="45" r="6" fill="currentColor" />
            <rect x="10" y="25" width="40" height="20" rx="2" fill="currentColor" opacity="0.6" />
            <circle cx="20" cy="45" r="6" fill="currentColor" />
            <circle cx="40" cy="45" r="6" fill="currentColor" />
          </svg>
        </motion.div>

        {/* Floating Decorative Elements */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Glowing orbs */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-72 h-72 bg-gold-accent/15 rounded-full blur-3xl"
            animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.25, 0.15] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-burgundy/15 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.2, 0.15] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-accent/5 rounded-full blur-3xl"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Floating map pins */}
          <motion.div
            className="absolute top-1/3 left-[12%] text-gold-accent/25"
            animate={{ y: [0, -25, 0], rotate: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <MapPin size={36} />
          </motion.div>
          <motion.div
            className="absolute top-[45%] right-[12%] text-burgundy/25"
            animate={{ y: [0, -20, 0], rotate: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          >
            <MapPin size={28} />
          </motion.div>
          <motion.div
            className="absolute bottom-[35%] left-[25%] text-gold-accent/20"
            animate={{ y: [0, -30, 0], x: [0, 10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          >
            <Train size={32} />
          </motion.div>
          <motion.div
            className="absolute top-[25%] left-[60%] text-burgundy/15"
            animate={{ y: [0, -20, 0], rotate: [0, 360] }}
            transition={{ y: { duration: 4, repeat: Infinity, ease: "easeInOut" }, rotate: { duration: 20, repeat: Infinity, ease: "linear" } }}
          >
            <Calendar size={24} />
          </motion.div>
        </div>

        {/* Animated Corner Frames */}
        <motion.div
          aria-hidden="true"
          className="hidden sm:block absolute top-6 left-6 w-28 h-28"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-gold-accent to-transparent" />
          <div className="absolute top-0 left-0 h-full w-0.5 bg-gradient-to-b from-gold-accent to-transparent" />
          <motion.div
            className="absolute top-0 left-0 w-2 h-2 bg-gold-accent rounded-full"
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
        <motion.div
          aria-hidden="true"
          className="hidden sm:block absolute top-6 right-6 w-28 h-28"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="absolute top-0 right-0 w-full h-0.5 bg-gradient-to-l from-gold-accent to-transparent" />
          <div className="absolute top-0 right-0 h-full w-0.5 bg-gradient-to-b from-gold-accent to-transparent" />
          <motion.div
            className="absolute top-0 right-0 w-2 h-2 bg-gold-accent rounded-full"
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
        </motion.div>
        <motion.div
          aria-hidden="true"
          className="hidden sm:block absolute bottom-6 left-6 w-28 h-28"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
        >
          <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-gold-accent to-transparent" />
          <div className="absolute bottom-0 left-0 h-full w-0.5 bg-gradient-to-t from-gold-accent to-transparent" />
          <motion.div
            className="absolute bottom-0 left-0 w-2 h-2 bg-gold-accent rounded-full"
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          />
        </motion.div>
        <motion.div
          aria-hidden="true"
          className="hidden sm:block absolute bottom-6 right-6 w-28 h-28"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="absolute bottom-0 right-0 w-full h-0.5 bg-gradient-to-l from-gold-accent to-transparent" />
          <div className="absolute bottom-0 right-0 h-full w-0.5 bg-gradient-to-t from-gold-accent to-transparent" />
          <motion.div
            className="absolute bottom-0 right-0 w-2 h-2 bg-gold-accent rounded-full"
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto relative z-10"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-burgundy/20 via-burgundy/10 to-burgundy/20 rounded-full text-burgundy text-sm font-medium mb-6 border border-burgundy/20 shadow-lg backdrop-blur-sm"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Ship size={18} />
            </motion.div>
            <span>Interactive Digital Museum</span>
            <motion.span
              className="w-2 h-2 rounded-full bg-gold-accent"
              animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.div>

          {/* Title with Glow Effect */}
          <div className="relative mb-4">
            {/* Glow behind title */}
            <motion.div
              className="absolute inset-0 blur-3xl bg-gradient-to-r from-gold-accent/20 via-burgundy/20 to-gold-accent/20 -z-10"
              animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ transform: "translateY(10px)" }}
            />
            <motion.h1
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-burgundy vintage-text-shadow relative"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              {/* Shimmer overlay */}
              <span className="relative">
                El Filibust-Tour-ismo
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-accent/30 to-transparent -skew-x-12"
                  animate={{ x: ["-200%", "200%"] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}
                  style={{ WebkitBackgroundClip: "text" }}
                />
              </span>
            </motion.h1>
          </div>

          {/* Subtitle with animated underline */}
          <div className="relative inline-block mb-4">
            <motion.h2
              className="font-display text-xl md:text-2xl text-gold-accent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Rizal&apos;s American Journey
            </motion.h2>
            <motion.div
              className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-transparent via-gold-accent to-transparent"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 0.8, duration: 0.8 }}
            />
          </div>

          {/* Period */}
          <div className="flex items-center justify-center gap-2 text-sepia-dark mb-6">
            <Calendar size={18} />
            <span className="font-medium">{region.period}</span>
          </div>

          {/* Description */}
          <p className="text-lg md:text-xl text-sepia-dark max-w-2xl mx-auto mb-8 leading-relaxed">
            José Rizal first saw America on April 28, 1888, while traveling
            from Japan to Europe. His 18-day transit was brief but eye-opening—
            he witnessed both the promise of democracy and the reality of
            racial discrimination firsthand.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link href="/usa/journey">
              <Button size="lg" leftIcon={<Play size={20} />}>
                Start Interactive Journey
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              leftIcon={<MapPin size={20} />}
              onClick={() => {
                document
                  .getElementById("usa-map")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Explore the Map
            </Button>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-3xl mx-auto"
          >
            {[
              { value: "18", label: "Days in America", icon: Calendar },
              { value: "5", label: "Major Locations", icon: MapPin },
              { value: "3,000", label: "Miles Traveled", icon: Train },
              { value: "1888", label: "Year of Visit", icon: Ship },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="relative group"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="relative p-4 rounded-xl bg-gradient-to-br from-parchment/80 to-parchment/40 backdrop-blur-sm border border-gold-accent/20 shadow-lg overflow-hidden">
                  {/* Hover glow effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-gold-accent/10 to-burgundy/10 opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                  {/* Icon background */}
                  <div className="absolute -right-2 -top-2 opacity-10 group-hover:opacity-20 transition-opacity">
                    <stat.icon size={48} className="text-burgundy" />
                  </div>
                  <motion.p
                    className="font-display text-3xl md:text-4xl font-bold text-burgundy relative"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                  >
                    {stat.value}
                  </motion.p>
                  <p className="text-xs md:text-sm text-sepia-dark/70 relative">{stat.label}</p>
                  {/* Bottom accent line */}
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-gold-accent via-burgundy to-gold-accent"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.span
            className="text-xs text-sepia-dark/60 tracking-widest uppercase"
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Scroll to explore
          </motion.span>
          <div className="relative">
            {/* Glow ring */}
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-gold-accent/30"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="w-10 h-14 rounded-full border-2 border-gold-accent/50 flex items-start justify-center p-2"
            >
              <motion.div
                className="w-1.5 h-3 bg-gold-accent rounded-full"
                animate={{ y: [0, 16, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          </div>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="text-gold-accent"
          >
            <ChevronDown size={24} />
          </motion.div>
        </motion.div>
      </section>

      {/* Decorative Section Divider */}
      <div className="relative h-24 overflow-hidden">
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 100">
          <path d="M0 100 L0 60 Q300 20 600 50 T1200 30 L1200 100 Z" fill="rgba(114, 47, 55, 0.03)" />
          <path d="M0 100 L0 70 Q400 40 800 60 T1200 50 L1200 100 Z" fill="rgba(201, 162, 39, 0.03)" />
        </svg>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <motion.div
            className="w-3 h-3 bg-gold-accent rounded-full"
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </div>

      {/* Interactive Activities */}
      <section className="py-16 px-4 bg-gradient-to-b from-burgundy/5 via-transparent to-gold-accent/5 relative">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-10 right-10 w-64 h-64 bg-gold-accent/5 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-48 h-48 bg-burgundy/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gold-accent/10 rounded-full text-gold-accent mb-4"
            >
              <Gamepad2 size={20} />
              <span className="font-semibold text-sm">Interactive Activities</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-3xl md:text-4xl font-bold text-burgundy mb-4"
            >
              Experience Rizal&apos;s Journey
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-sepia-dark max-w-2xl mx-auto"
            >
              Explore interactive features that bring Rizal&apos;s 18-day American transit to life.
            </motion.p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              {
                icon: Play,
                title: "Journey Simulator",
                description: "Day-by-day animated experience from SF to NY",
                href: "/usa/journey",
                color: "from-burgundy to-burgundy-dark",
                badge: "Featured",
              },
              {
                icon: Brain,
                title: "Memory Game",
                description: "Match cities with observations and dates",
                href: "/usa/activities/memory",
                color: "from-purple-600 to-purple-800",
              },
              {
                icon: HelpCircle,
                title: "Journey Quiz",
                description: "Test your knowledge of the journey",
                href: "/usa/activities/quiz",
                color: "from-green-600 to-green-800",
              },
              {
                icon: Ticket,
                title: "Ticket Simulator",
                description: "Book an 1888 train journey",
                href: "/usa/activities/ticket",
                color: "from-blue-600 to-blue-800",
              },
              {
                icon: Camera,
                title: "Then vs Now",
                description: "Compare historical locations",
                href: "/usa/activities/then-vs-now",
                color: "from-orange-600 to-orange-800",
              },
            ].map((activity, index) => (
              <motion.div
                key={activity.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={activity.href}>
                  <div className="vintage-card p-6 h-full hover:shadow-vintage-lg transition-all duration-300 group cursor-pointer relative overflow-hidden">
                    {activity.badge && (
                      <span className="absolute top-3 right-3 px-2 py-1 bg-gold-accent text-white text-xs font-bold rounded-full">
                        {activity.badge}
                      </span>
                    )}
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${activity.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                    >
                      <activity.icon size={24} className="text-white" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-burgundy mb-2">
                      {activity.title}
                    </h3>
                    <p className="text-sepia-dark text-sm">{activity.description}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Route Preview Banner */}
      <section className="py-8 px-4 bg-gradient-to-r from-burgundy via-burgundy-dark to-burgundy overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center gap-4 md:gap-8 text-sepia-light">
            <motion.div
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Ship size={24} className="text-gold-accent" />
              <span className="text-sm md:text-base font-medium">San Francisco</span>
            </motion.div>

            <motion.div
              className="flex-1 max-w-xs relative h-1"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <div className="absolute inset-0 bg-gold-accent/30 rounded-full" />
              <motion.div
                className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-gold-accent rounded-full"
                animate={{ x: [0, 200, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              <Train size={16} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gold-accent" />
            </motion.div>

            <motion.div
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <span className="text-sm md:text-base font-medium">New York</span>
              <Ship size={24} className="text-gold-accent" />
            </motion.div>
          </div>
          <p className="text-center text-sepia-light/60 text-xs mt-2">
            3,000+ miles across the American continent
          </p>
        </div>
      </section>

      {/* USA Map Section */}
      <section id="usa-map" className="py-16 px-4 relative">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, var(--burgundy) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />

        <div className="max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-burgundy/10 rounded-full text-burgundy text-sm mb-4">
                <MapPin size={14} />
                <span>Interactive Map</span>
              </div>

              <h2 className="font-display text-3xl md:text-4xl font-bold text-burgundy mb-6">
                The Transcontinental Route
              </h2>

              <p className="text-sepia-dark mb-6 text-lg leading-relaxed">
                From the moment his ship was quarantined in San Francisco to his
                departure from New York Harbor, Rizal observed American society
                with the keen eye of a scientist and the heart of a reformer.
              </p>

              {/* Quick facts */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-parchment/50 rounded-lg border border-gold-accent/20">
                  <p className="text-2xl font-bold text-burgundy">6 Days</p>
                  <p className="text-xs text-sepia-dark/70">Train journey coast to coast</p>
                </div>
                <div className="p-4 bg-parchment/50 rounded-lg border border-gold-accent/20">
                  <p className="text-2xl font-bold text-burgundy">$72</p>
                  <p className="text-xs text-sepia-dark/70">First class ticket fare</p>
                </div>
              </div>

              {/* City Tags */}
              <p className="text-sm text-sepia-dark/70 mb-3">Click a city to learn more:</p>
              <div className="flex flex-wrap gap-2">
                {region.cities.map((city, index) => (
                  <motion.button
                    key={city.id}
                    onClick={() => handleCitySelect(city.id)}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all shadow-sm ${selectedCity === city.id
                      ? "bg-burgundy text-sepia-light shadow-lg"
                      : "bg-parchment text-sepia-dark hover:bg-gold-accent/20 hover:shadow-md"
                      }`}
                  >
                    <MapPin size={14} className="inline mr-1" />
                    {city.name}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              {/* Decorative frame around map */}
              <div className="absolute -inset-4 border-2 border-dashed border-gold-accent/20 rounded-2xl pointer-events-none" />
              <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-gold-accent rounded-tl-lg" />
              <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-gold-accent rounded-tr-lg" />
              <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-gold-accent rounded-bl-lg" />
              <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-gold-accent rounded-br-lg" />

              <USAMap
                onCitySelect={handleCitySelect}
                selectedCity={selectedCity}
              />

              {/* Map legend */}
              <div className="absolute bottom-4 right-4 bg-parchment/90 backdrop-blur-sm p-3 rounded-lg shadow-lg text-xs">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-3 h-3 bg-gold-accent rounded-full animate-pulse" />
                  <span className="text-sepia-dark">Major Stop</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-0.5 bg-burgundy" />
                  <span className="text-sepia-dark">Rail Route</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Decorative Wave Divider */}
      <div className="h-16 bg-gradient-to-b from-transparent to-parchment/50 relative">
        <svg className="absolute bottom-0 w-full h-8" viewBox="0 0 1200 40" preserveAspectRatio="none">
          <path d="M0 40 L0 20 Q300 0 600 20 T1200 20 L1200 40 Z" fill="rgba(232, 220, 196, 0.5)" />
        </svg>
      </div>

      {/* Key Highlights */}
      <section className="py-16 px-4 bg-parchment/50 relative overflow-hidden">
        {/* Background accents */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-burgundy/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-40 h-40 bg-gold-accent/5 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl font-bold text-burgundy mb-3">
              Journey Highlights
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold-accent to-transparent mx-auto" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: AlertTriangle,
                title: "Quarantine Experience",
                description:
                  "Asian passengers were detained in San Francisco while white passengers disembarked freely.",
                color: "from-amber-500 to-amber-700",
                stat: "6 Days",
                statLabel: "Detained",
              },
              {
                icon: Train,
                title: "Transcontinental Journey",
                description:
                  "Crossed America by rail from Oakland to New York, observing the vast nation.",
                color: "from-burgundy to-burgundy-dark",
                stat: "3,000+",
                statLabel: "Miles",
              },
              {
                icon: Eye,
                title: "Critical Observer",
                description:
                  "Documented American society's contradictions between democratic ideals and racial reality.",
                color: "from-blue-600 to-blue-800",
                stat: "1888",
                statLabel: "Year",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="vintage-card p-6 h-full relative overflow-hidden transition-all duration-300 group-hover:shadow-vintage-lg">
                  {/* Top accent */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color}`} />

                  {/* Icon */}
                  <div className={`w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="font-display text-xl font-bold text-burgundy mb-3 text-center">
                    {item.title}
                  </h3>
                  <p className="text-sepia-dark text-sm text-center mb-4">{item.description}</p>

                  {/* Stat badge */}
                  <div className="text-center pt-4 border-t border-gold-accent/20">
                    <p className="text-2xl font-bold text-burgundy">{item.stat}</p>
                    <p className="text-xs text-sepia-dark/60">{item.statLabel}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Notable Quote */}
      <section className="py-16 px-4 bg-gradient-to-br from-burgundy via-burgundy-dark to-burgundy text-sepia-light relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle at 20% 50%, rgba(201, 162, 39, 0.3) 0%, transparent 50%),
                               radial-gradient(circle at 80% 50%, rgba(201, 162, 39, 0.3) 0%, transparent 50%)`,
            }}
          />
          {/* Quote marks */}
          <div className="absolute top-8 left-1/4 text-gold-accent/10 text-[150px] font-display leading-none">
            &ldquo;
          </div>
          <div className="absolute bottom-8 right-1/4 text-gold-accent/10 text-[150px] font-display leading-none rotate-180">
            &ldquo;
          </div>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.p
              className="font-display text-2xl md:text-4xl italic mb-6 leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              America is the land par excellence of freedom but only for
              the whites.
            </motion.p>
            <motion.footer
              className="flex flex-col items-center gap-2"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <div className="w-16 h-0.5 bg-gold-accent mb-2" />
              <span className="text-gold-accent font-semibold text-lg">Jose Rizal</span>
              <span className="text-sepia-light/60 text-sm">Letter to Mariano Ponce, July 27, 1888</span>
            </motion.footer>
          </motion.blockquote>
        </div>
      </section>

      {/* Rizal's Impressions */}
      <section className="py-12 px-4 bg-parchment/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-burgundy mb-8 text-center">
            Rizal&apos;s Impressions of America
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Good Impressions */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="vintage-card p-6"
            >
              <h3 className="font-display text-xl font-bold text-green-700 mb-4">
                Good Impressions
              </h3>
              <ul className="space-y-3 text-sepia-dark">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>The material progress of the country as shown in the great cities, huge farms, flourishing industries, and busy factories</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>The drive and energy of the American people</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>The natural beauty of the land</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>The high standard of living</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>The opportunities for better life offered to poor immigrants</span>
                </li>
              </ul>
            </motion.div>

            {/* Bad Impressions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="vintage-card p-6"
            >
              <h3 className="font-display text-xl font-bold text-red-700 mb-4">
                Bad Impressions
              </h3>
              <ul className="space-y-3 text-sepia-dark">
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">✗</span>
                  <span>The lack of racial equality — discrimination against Chinese, Black people, and other non-whites</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">✗</span>
                  <span>The quarantine was a political move disguised as health policy to stop Chinese laborers</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">✗</span>
                  <span>The contradiction between democratic ideals and racist practices</span>
                </li>
              </ul>
              <p className="mt-4 text-sm italic text-sepia-dark/80">
                Two years after Rizal&apos;s visit (1890), Jose Alejandro, who was studying engineering in Belgium, roomed with him and recalled Rizal&apos;s assessment: America &ldquo;is the land par excellence of freedom but only for the whites.&rdquo;
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* City Sections */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-burgundy mb-8 text-center">
            American Transit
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
            <Timeline items={timeline} title="American Journey Timeline" />
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-accent/5 rounded-full blur-3xl" />
          <motion.div
            className="absolute top-10 left-10 text-gold-accent/10"
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          >
            <Ship size={60} />
          </motion.div>
          <motion.div
            className="absolute bottom-10 right-10 text-burgundy/10"
            animate={{ x: [-10, 10, -10] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Train size={60} />
          </motion.div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="vintage-card p-8 md:p-12 border-2 border-gold-accent/30"
          >
            {/* Top decorative element */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-parchment">
              <motion.div
                className="flex items-center gap-2 text-gold-accent"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="w-2 h-2 bg-gold-accent rounded-full" />
                <MapPin size={20} />
                <div className="w-2 h-2 bg-gold-accent rounded-full" />
              </motion.div>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-3xl md:text-5xl font-bold text-burgundy mb-4"
            >
              Ready to Begin?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-sepia-dark mb-8 max-w-xl mx-auto"
            >
              Step into 1888 and experience Rizal&apos;s 18-day American journey through our immersive interactive simulator.
            </motion.p>

            {/* Journey preview */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="flex items-center justify-center gap-3 mb-8 text-sm text-sepia-dark/70"
            >
              <span className="font-medium">San Francisco</span>
              <div className="flex-1 max-w-32 h-px bg-gradient-to-r from-gold-accent via-burgundy to-gold-accent" />
              <Train size={16} className="text-gold-accent" />
              <div className="flex-1 max-w-32 h-px bg-gradient-to-r from-gold-accent via-burgundy to-gold-accent" />
              <span className="font-medium">New York</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Link href="/usa/journey">
                <Button size="lg" leftIcon={<Play size={20} />} className="shadow-lg hover:shadow-xl">
                  Start the Journey
                </Button>
              </Link>
            </motion.div>

            {/* Bottom stats */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex justify-center gap-8 mt-8 pt-6 border-t border-gold-accent/20 text-sm"
            >
              <div className="text-center">
                <p className="font-bold text-burgundy">18</p>
                <p className="text-sepia-dark/60">Days</p>
              </div>
              <div className="text-center">
                <p className="font-bold text-burgundy">5</p>
                <p className="text-sepia-dark/60">Cities</p>
              </div>
              <div className="text-center">
                <p className="font-bold text-burgundy">100+</p>
                <p className="text-sepia-dark/60">Facts</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
