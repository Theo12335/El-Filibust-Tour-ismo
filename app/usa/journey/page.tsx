"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { BookOpen, Tv, Presentation, ArrowLeft } from "lucide-react";
import Link from "next/link";
import PageTransition from "@/components/layout/PageTransition";

// Dynamic imports to avoid SSR issues
const JourneyLayout = dynamic(
  () => import("@/components/journey/JourneyLayout"),
  {
    ssr: false,
    loading: () => <LoadingState message="Preparing your journey..." />,
  }
);

const VisualAid = dynamic(
  () => import("@/components/journey/VisualAid"),
  {
    ssr: false,
    loading: () => <LoadingState message="Loading presentation..." />,
  }
);

function LoadingState({ message }: { message: string }) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-parchment/50">
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-burgundy/20 flex items-center justify-center animate-pulse">
          <Tv className="w-8 h-8 text-burgundy" />
        </div>
        <p className="text-sepia-dark">{message}</p>
      </div>
    </div>
  );
}

type ViewMode = "presentation" | "explore";

export default function JourneyPage() {
  const [mode, setMode] = useState<ViewMode>("presentation");

  return (
    <PageTransition>
      <div className="min-h-screen bg-sepia-light">
        {/* Header */}
        <div className="bg-gradient-to-r from-burgundy-dark via-burgundy to-burgundy-dark text-sepia-light py-6 px-4">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            >
              <div>
                {/* Back link */}
                <Link
                  href="/"
                  className="inline-flex items-center gap-1 text-gold-accent hover:text-gold-light text-sm mb-2 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Home</span>
                </Link>

                <div className="flex items-center gap-2 mb-1">
                  <Tv className="w-5 h-5 text-gold-accent" />
                  <span className="text-sm font-medium tracking-widest uppercase text-gold-accent">
                    Interactive Journey
                  </span>
                </div>
                <h1 className="font-display text-2xl md:text-3xl font-bold">
                  The Rizal-ity Check
                </h1>
                <p className="text-sepia/80 text-sm mt-1">
                  Visual Aid for News Broadcast Presentation
                </p>
              </div>

              {/* Mode Toggle */}
              <div className="flex items-center gap-2">
                <span className="text-sepia/80 text-sm hidden sm:inline">Mode:</span>
                <div className="flex bg-burgundy-dark/50 rounded-lg p-1">
                  <button
                    onClick={() => setMode("presentation")}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      mode === "presentation"
                        ? "bg-gold-accent text-sepia-dark shadow-lg"
                        : "text-sepia/80 hover:text-sepia-light"
                    }`}
                  >
                    <Presentation className="w-4 h-4" />
                    <span>Presentation</span>
                  </button>
                  <button
                    onClick={() => setMode("explore")}
                    className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      mode === "explore"
                        ? "bg-gold-accent text-sepia-dark shadow-lg"
                        : "text-sepia/80 hover:text-sepia-light"
                    }`}
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Day-by-Day</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 py-6">
          {mode === "presentation" ? (
            <div>
              {/* Instructions for Presenters */}
              <div className="vintage-card p-4 mb-6">
                <p className="text-sepia-dark text-sm">
                  <strong className="text-burgundy">For Presenters:</strong> Use arrow keys (← →) or click Next/Previous to navigate.
                  Press <kbd className="px-2 py-0.5 bg-parchment rounded text-xs mx-1 border border-sepia/30">F</kbd> for fullscreen,
                  <kbd className="px-2 py-0.5 bg-parchment rounded text-xs mx-1 border border-sepia/30">Space</kbd> to reveal content,
                  <kbd className="px-2 py-0.5 bg-parchment rounded text-xs mx-1 border border-sepia/30">R</kbd> to reveal all.
                </p>
              </div>

              <VisualAid />
            </div>
          ) : (
            <div className="vintage-card rounded-xl overflow-hidden">
              <JourneyLayout />
            </div>
          )}
        </div>

        {/* Footer */}
        {mode === "presentation" && (
          <div className="bg-burgundy-dark py-8 px-4 mt-8">
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-sepia/60 text-sm">
                Dr. Jose Rizal&apos;s American Journey: April 28 - May 16, 1888
              </p>
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
