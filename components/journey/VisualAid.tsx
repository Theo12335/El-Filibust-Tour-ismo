"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Lightbulb,
  Calendar,
  Maximize2,
  Minimize2,
  History,
  Eye,
  EyeOff,
  Sparkles,
  Target,
  MessageCircle,
} from "lucide-react";
import dynamic from "next/dynamic";
import {
  broadcastSegments,
  BroadcastSegment,
} from "@/lib/broadcast-data";

const USAMap = dynamic(() => import("@/components/maps/USAMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-parchment rounded-xl flex items-center justify-center">
      <div className="animate-pulse text-sepia-dark">Loading map...</div>
    </div>
  ),
});

export default function VisualAid() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [revealedInsights, setRevealedInsights] = useState<Set<number>>(new Set());
  const [revealedFacts, setRevealedFacts] = useState<Set<number>>(new Set());
  const [showAllInsights, setShowAllInsights] = useState(false);
  const [showAllFacts, setShowAllFacts] = useState(false);
  const [activeTab, setActiveTab] = useState<"insights" | "facts" | "prompt">("insights");
  const [isRevealingAll, setIsRevealingAll] = useState(false);

  const currentSegment = broadcastSegments[currentIndex];
  const previousSegment = previousIndex !== null ? broadcastSegments[previousIndex] : null;

  // Reset reveals when segment changes
  useEffect(() => {
    setRevealedInsights(new Set());
    setRevealedFacts(new Set());
    setShowAllInsights(false);
    setShowAllFacts(false);
    setIsRevealingAll(false);
    setActiveTab("insights");
  }, [currentIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't capture shortcuts when typing in an input or textarea
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || (e.target as HTMLElement)?.isContentEditable) {
        return;
      }

      if (e.key === "ArrowRight") {
        goNext();
      } else if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key === "f" || e.key === "F") {
        toggleFullscreen();
      } else if (e.key === " ") {
        e.preventDefault();
        revealNext();
      } else if (e.key === "r" || e.key === "R") {
        revealAll();
      } else if (e.key === "1") {
        setActiveTab("insights");
      } else if (e.key === "2") {
        setActiveTab("facts");
      } else if (e.key === "3") {
        setActiveTab("prompt");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, revealedInsights, revealedFacts, activeTab]);

  const goNext = useCallback(() => {
    if (currentIndex < broadcastSegments.length - 1) {
      setPreviousIndex(currentIndex);
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentIndex]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      setPreviousIndex(currentIndex);
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  const revealNext = () => {
    if (activeTab === "insights" && currentSegment.keyInsights.length > 0) {
      const nextIndex = revealedInsights.size;
      if (nextIndex < currentSegment.keyInsights.length) {
        setRevealedInsights((prev) => new Set([...Array.from(prev), nextIndex]));
      }
    } else if (activeTab === "facts" && currentSegment.historicalFacts) {
      const nextIndex = revealedFacts.size;
      if (nextIndex < currentSegment.historicalFacts.length) {
        setRevealedFacts((prev) => new Set([...Array.from(prev), nextIndex]));
      }
    }
  };

  const revealAll = () => {
    if (isRevealingAll) return;

    if (activeTab === "insights") {
      if (showAllInsights) {
        // Hide all with staggered animation
        setIsRevealingAll(true);
        const count = currentSegment.keyInsights.length;
        for (let i = 0; i < count; i++) {
          const index = count - 1 - i; // reverse order
          setTimeout(() => {
            setRevealedInsights((prev) => {
              const newSet = new Set(prev);
              newSet.delete(index);
              return newSet;
            });
            if (i === count - 1) {
              setShowAllInsights(false);
              setIsRevealingAll(false);
            }
          }, i * 100);
        }
      } else {
        // Reveal all with staggered animation
        setIsRevealingAll(true);
        currentSegment.keyInsights.forEach((_, index) => {
          setTimeout(() => {
            setRevealedInsights((prev) => {
              const arr = Array.from(prev);
              return new Set([...arr, index]);
            });
            if (index === currentSegment.keyInsights.length - 1) {
              setShowAllInsights(true);
              setIsRevealingAll(false);
            }
          }, index * 150);
        });
      }
    } else if (activeTab === "facts" && currentSegment.historicalFacts) {
      if (showAllFacts) {
        // Hide all with staggered animation
        setIsRevealingAll(true);
        const count = currentSegment.historicalFacts.length;
        for (let i = 0; i < count; i++) {
          const index = count - 1 - i; // reverse order
          setTimeout(() => {
            setRevealedFacts((prev) => {
              const newSet = new Set(prev);
              newSet.delete(index);
              return newSet;
            });
            if (i === count - 1) {
              setShowAllFacts(false);
              setIsRevealingAll(false);
            }
          }, i * 80);
        }
      } else {
        // Reveal all with staggered animation
        setIsRevealingAll(true);
        currentSegment.historicalFacts.forEach((_, index) => {
          setTimeout(() => {
            setRevealedFacts((prev) => {
              const arr = Array.from(prev);
              return new Set([...arr, index]);
            });
            if (index === currentSegment.historicalFacts!.length - 1) {
              setShowAllFacts(true);
              setIsRevealingAll(false);
            }
          }, index * 120);
        });
      }
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const toggleInsight = (index: number) => {
    setRevealedInsights((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const toggleFact = (index: number) => {
    setRevealedFacts((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const getBureauColor = (bureau?: string) => {
    switch (bureau) {
      case "California Bureau": return { bg: "bg-orange-700", text: "text-orange-700", border: "border-orange-700" };
      case "Heartland Bureau": return { bg: "bg-amber-700", text: "text-amber-700", border: "border-amber-700" };
      case "Chicago Bureau": return { bg: "bg-blue-800", text: "text-blue-800", border: "border-blue-800" };
      case "Niagara Bureau": return { bg: "bg-cyan-700", text: "text-cyan-700", border: "border-cyan-700" };
      case "New York Bureau": return { bg: "bg-emerald-700", text: "text-emerald-700", border: "border-emerald-700" };
      default: return { bg: "bg-burgundy", text: "text-burgundy", border: "border-burgundy" };
    }
  };

  const getInsightColor = (category: string) => {
    switch (category) {
      case "Political Growth": return "from-burgundy to-burgundy-dark border-burgundy";
      case "Intellectual Growth": return "from-blue-700 to-blue-900 border-blue-700";
      case "Personal Growth": return "from-emerald-700 to-emerald-900 border-emerald-700";
      case "Nationalist Ideas": return "from-purple-700 to-purple-900 border-purple-700";
      case "Experience": return "from-amber-700 to-amber-900 border-amber-700";
      case "Idea": return "from-cyan-700 to-cyan-900 border-cyan-700";
      default: return "from-sepia-dark to-ink-black border-sepia-dark";
    }
  };

  const bureauColors = getBureauColor(currentSegment.bureau);

  return (
    <div className={`bg-sepia flex flex-col shadow-vintage ${isFullscreen ? "fixed inset-0 z-50" : "rounded-xl overflow-hidden h-[85vh]"}`}>
      {/* Top Bar */}
      <div className="flex-shrink-0 bg-gradient-to-r from-burgundy-dark via-burgundy to-burgundy-dark border-b border-burgundy-dark/50 px-4 py-2">
        <div className="flex items-center justify-between">
          {/* Timeline Navigation */}
          <div className="flex items-center gap-1 overflow-x-auto">
            {broadcastSegments.map((segment, index) => (
              <button
                key={segment.id}
                onClick={() => {
                  setPreviousIndex(currentIndex);
                  setCurrentIndex(index);
                }}
                className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                  index === currentIndex
                    ? "bg-gold-accent text-sepia-dark shadow-lg"
                    : index < currentIndex
                    ? "bg-burgundy-light/50 text-sepia-light/80"
                    : "bg-burgundy-dark/50 text-sepia-light/60 hover:bg-burgundy-light/30"
                }`}
              >
                {segment.type === "intro" ? "INTRO" :
                 segment.type === "closing" ? "CLOSE" :
                 segment.bureau?.replace(" Bureau", "").toUpperCase()}
              </button>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 ml-2">
            <button
              onClick={toggleFullscreen}
              className="p-2 text-sepia-light/80 hover:text-gold-accent hover:bg-burgundy-light/30 rounded-lg transition-colors"
              title="Fullscreen (F)"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content - No Scroll */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        {/* Left Panel - Map & Info */}
        <div className="w-full lg:w-2/5 flex flex-col border-b lg:border-b-0 lg:border-r border-sepia-dark/20">
          {/* Map */}
          <div className="h-48 sm:h-64 lg:flex-1 p-4 min-h-0 bg-parchment/50">
            <div className="h-full rounded-xl overflow-hidden shadow-vintage">
              <USAMap
                onCitySelect={(cityId) => {
                  const segmentIndex = broadcastSegments.findIndex(
                    (s) => s.locationId === cityId && s.type === "bureau"
                  );
                  if (segmentIndex !== -1) {
                    setPreviousIndex(currentIndex);
                    setCurrentIndex(segmentIndex);
                  }
                }}
                selectedCity={currentSegment.locationId}
                focusedCity={currentSegment.locationId}
                autoZoom={true}
                showTravelAnimation={true}
                previousCity={previousSegment?.locationId}
              />
            </div>
          </div>

          {/* Segment Info */}
          <div className="flex-shrink-0 p-4 bg-parchment border-t border-sepia-dark/10">
            {currentSegment.bureau && (
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${bureauColors.bg} text-sepia-light text-xs font-bold mb-2`}>
                <MapPin className="w-3 h-3" />
                {currentSegment.bureau}
              </div>
            )}
            <h2 className="font-display text-2xl font-bold text-burgundy">{currentSegment.title}</h2>
            {currentSegment.subtitle && (
              <p className="text-sepia-dark/80 text-sm mt-1">{currentSegment.subtitle}</p>
            )}
            {currentSegment.dateRange && (
              <div className="flex items-center gap-2 text-gold-accent text-sm mt-2 font-medium">
                <Calendar className="w-4 h-4" />
                {currentSegment.dateRange}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Interactive Content */}
        <div className="w-full lg:w-3/5 flex-1 flex flex-col min-h-0 bg-sepia-light">
          {/* Tabs */}
          <div className="flex-shrink-0 flex border-b border-sepia-dark/20">
            <button
              onClick={() => setActiveTab("insights")}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === "insights"
                  ? "bg-parchment text-burgundy border-b-2 border-burgundy"
                  : "text-sepia-dark/70 hover:text-burgundy hover:bg-parchment/50"
              }`}
            >
              <Lightbulb className="w-4 h-4" />
              Key Insights
              {currentSegment.keyInsights.length > 0 && (
                <span className="bg-burgundy text-sepia-light text-xs px-2 py-0.5 rounded-full">
                  {currentSegment.keyInsights.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("facts")}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === "facts"
                  ? "bg-parchment text-burgundy border-b-2 border-gold-accent"
                  : "text-sepia-dark/70 hover:text-burgundy hover:bg-parchment/50"
              }`}
            >
              <History className="w-4 h-4" />
              Historical Facts
              {currentSegment.historicalFacts && (
                <span className="bg-gold-accent text-sepia-dark text-xs px-2 py-0.5 rounded-full">
                  {currentSegment.historicalFacts.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("prompt")}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === "prompt"
                  ? "bg-parchment text-burgundy border-b-2 border-purple-700"
                  : "text-sepia-dark/70 hover:text-burgundy hover:bg-parchment/50"
              }`}
            >
              <MessageCircle className="w-4 h-4" />
              Reflection
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 p-4 overflow-hidden bg-parchment/30">
            <AnimatePresence mode="wait">
              {activeTab === "insights" && (
                <motion.div
                  key="insights"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full flex flex-col"
                >
                  {currentSegment.keyInsights.length > 0 ? (
                    <>
                      {/* Reveal Controls */}
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-sepia-dark/70 text-sm">
                          Click cards to reveal • Press <kbd className="px-1.5 py-0.5 bg-parchment rounded text-xs border border-sepia/30">R</kbd> for all
                        </p>
                        <motion.button
                          onClick={revealAll}
                          disabled={isRevealingAll}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                            isRevealingAll
                              ? "bg-burgundy/30 text-burgundy cursor-wait"
                              : showAllInsights
                              ? "bg-burgundy text-white hover:bg-burgundy-dark"
                              : "bg-burgundy/10 hover:bg-burgundy/20 text-burgundy"
                          }`}
                        >
                          <motion.div
                            animate={isRevealingAll ? { rotate: 360 } : { rotate: 0 }}
                            transition={isRevealingAll ? { duration: 1, repeat: Infinity, ease: "linear" } : {}}
                          >
                            {showAllInsights ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </motion.div>
                          {isRevealingAll ? "Revealing..." : showAllInsights ? "Hide All" : "Reveal All"}
                        </motion.button>
                      </div>

                      {/* Insight Cards */}
                      <div className="grid gap-3 overflow-y-auto">
                        {currentSegment.keyInsights.map((insight, index) => {
                          const isRevealed = revealedInsights.has(index) || showAllInsights;
                          return (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{
                                opacity: 1,
                                scale: isRevealed ? [1, 1.02, 1] : 1,
                              }}
                              transition={{
                                opacity: { delay: index * 0.1 },
                                scale: { duration: 0.4, ease: "easeOut" }
                              }}
                              className="relative"
                            >
                              {/* Glow effect on reveal */}
                              <AnimatePresence>
                                {isRevealed && (
                                  <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: [0, 0.5, 0], scale: [0.8, 1.1, 1.2] }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.6 }}
                                    className="absolute inset-0 rounded-xl pointer-events-none"
                                    style={{
                                      background: "radial-gradient(circle, rgba(201, 162, 39, 0.4) 0%, transparent 70%)",
                                    }}
                                  />
                                )}
                              </AnimatePresence>

                              <motion.button
                                onClick={() => !isRevealingAll && toggleInsight(index)}
                                disabled={isRevealingAll}
                                animate={{
                                  boxShadow: isRevealed
                                    ? "0 4px 20px rgba(114, 47, 55, 0.3)"
                                    : "0 1px 3px rgba(0,0,0,0.1)",
                                }}
                                className={`w-full text-left rounded-xl overflow-hidden transition-all duration-300 ${
                                  isRevealed
                                    ? `bg-gradient-to-r ${getInsightColor(insight.category)} border-l-4`
                                    : "bg-sepia border border-sepia-dark/20 hover:border-sepia-dark/40"
                                } ${isRevealingAll ? "cursor-wait" : ""}`}
                              >
                                <div className="p-4">
                                  <div className="flex items-center justify-between mb-2">
                                    <motion.span
                                      animate={{ scale: isRevealed ? [1, 1.1, 1] : 1 }}
                                      transition={{ duration: 0.3 }}
                                      className={`text-xs font-bold uppercase tracking-wider ${
                                        isRevealed ? "text-white/80" : "text-sepia-dark/60"
                                      }`}
                                    >
                                      {insight.category}
                                    </motion.span>
                                    <motion.div
                                      animate={{
                                        rotate: isRevealed ? 360 : 0,
                                        scale: isRevealed ? [1, 1.3, 0] : 1,
                                      }}
                                      transition={{ duration: 0.4 }}
                                    >
                                      {!isRevealed && (
                                        <Sparkles className="w-4 h-4 text-gold-accent" />
                                      )}
                                    </motion.div>
                                  </div>
                                  <motion.p
                                    animate={{
                                      filter: isRevealed ? "blur(0px)" : "blur(4px)",
                                      opacity: isRevealed ? 1 : 0.4,
                                    }}
                                    transition={{ duration: 0.3 }}
                                    className={`text-lg font-medium font-body ${
                                      isRevealed ? "text-white" : "text-sepia-dark select-none"
                                    }`}
                                  >
                                    {insight.insight}
                                  </motion.p>
                                </div>
                              </motion.button>
                            </motion.div>
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    <div className="h-full flex items-center justify-center text-sepia-dark/60">
                      <p>No key insights for this segment</p>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "facts" && (
                <motion.div
                  key="facts"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full flex flex-col"
                >
                  {currentSegment.historicalFacts && currentSegment.historicalFacts.length > 0 ? (
                    <>
                      {/* Reveal Controls */}
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-sepia-dark/70 text-sm">
                          Click to reveal • Press <kbd className="px-1.5 py-0.5 bg-parchment rounded text-xs border border-sepia/30">R</kbd> for all
                        </p>
                        <motion.button
                          onClick={revealAll}
                          disabled={isRevealingAll}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                            isRevealingAll
                              ? "bg-gold-accent/40 text-gold-dark cursor-wait"
                              : showAllFacts
                              ? "bg-gold-accent text-sepia-dark hover:bg-gold-dark"
                              : "bg-gold-accent/20 hover:bg-gold-accent/30 text-gold-dark"
                          }`}
                        >
                          <motion.div
                            animate={isRevealingAll ? { rotate: 360 } : { rotate: 0 }}
                            transition={isRevealingAll ? { duration: 1, repeat: Infinity, ease: "linear" } : {}}
                          >
                            {showAllFacts ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </motion.div>
                          {isRevealingAll ? "Revealing..." : showAllFacts ? "Hide All" : "Reveal All"}
                        </motion.button>
                      </div>

                      {/* Fact Cards */}
                      <div className="space-y-3 overflow-y-auto">
                        {currentSegment.historicalFacts.map((fact, index) => {
                          const isRevealed = revealedFacts.has(index) || showAllFacts;
                          return (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{
                                opacity: 1,
                                y: 0,
                                scale: isRevealed ? [1, 1.01, 1] : 1,
                              }}
                              transition={{
                                opacity: { delay: index * 0.05 },
                                scale: { duration: 0.3 }
                              }}
                              className="relative"
                            >
                              {/* Glow effect on reveal */}
                              <AnimatePresence>
                                {isRevealed && (
                                  <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: [0, 0.6, 0], scale: [0.9, 1.05, 1.1] }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="absolute inset-0 rounded-xl pointer-events-none"
                                    style={{
                                      background: "radial-gradient(circle, rgba(201, 162, 39, 0.5) 0%, transparent 70%)",
                                    }}
                                  />
                                )}
                              </AnimatePresence>

                              <motion.button
                                onClick={() => !isRevealingAll && toggleFact(index)}
                                disabled={isRevealingAll}
                                animate={{
                                  boxShadow: isRevealed
                                    ? "0 4px 15px rgba(201, 162, 39, 0.25)"
                                    : "0 1px 3px rgba(0,0,0,0.05)",
                                }}
                                className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                                  isRevealed
                                    ? "bg-gold-accent/20 border border-gold-accent/50"
                                    : "bg-sepia border border-sepia-dark/20 hover:border-sepia-dark/40"
                                } ${isRevealingAll ? "cursor-wait" : ""}`}
                              >
                                <div className="flex items-start gap-3">
                                  <motion.div
                                    animate={{
                                      scale: isRevealed ? [1, 1.2, 1] : 1,
                                      rotate: isRevealed ? [0, 10, 0] : 0,
                                    }}
                                    transition={{ duration: 0.4 }}
                                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${
                                      isRevealed ? "bg-gold-accent text-sepia-dark" : "bg-sepia-dark/10 text-sepia-dark/50"
                                    }`}
                                  >
                                    <AnimatePresence mode="wait">
                                      {isRevealed ? (
                                        <motion.div
                                          key="target"
                                          initial={{ scale: 0, rotate: -180 }}
                                          animate={{ scale: 1, rotate: 0 }}
                                          exit={{ scale: 0 }}
                                          transition={{ duration: 0.3 }}
                                        >
                                          <Target className="w-4 h-4" />
                                        </motion.div>
                                      ) : (
                                        <motion.span
                                          key="number"
                                          initial={{ scale: 0 }}
                                          animate={{ scale: 1 }}
                                          exit={{ scale: 0 }}
                                          className="text-sm font-bold"
                                        >
                                          {index + 1}
                                        </motion.span>
                                      )}
                                    </AnimatePresence>
                                  </motion.div>
                                  <motion.p
                                    animate={{
                                      filter: isRevealed ? "blur(0px)" : "blur(4px)",
                                      opacity: isRevealed ? 1 : 0.3,
                                    }}
                                    transition={{ duration: 0.3 }}
                                    className={`text-base font-body ${
                                      isRevealed ? "text-sepia-dark" : "text-sepia-dark select-none"
                                    }`}
                                  >
                                    {fact}
                                  </motion.p>
                                </div>
                              </motion.button>
                            </motion.div>
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    <div className="h-full flex items-center justify-center text-sepia-dark/60">
                      <p>No historical facts for this segment</p>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === "prompt" && (
                <motion.div
                  key="prompt"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full flex items-center justify-center"
                >
                  {currentSegment.interactivePrompt ? (
                    <div className="max-w-lg text-center">
                      <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-purple-700/20 flex items-center justify-center">
                        <MessageCircle className="w-8 h-8 text-purple-700" />
                      </div>
                      <p className="text-purple-700 text-sm font-bold uppercase tracking-wider mb-4">
                        Reflection Question
                      </p>
                      <p className="font-display text-2xl md:text-3xl font-medium text-burgundy leading-relaxed">
                        {currentSegment.interactivePrompt}
                      </p>
                    </div>
                  ) : (
                    <div className="text-sepia-dark/60">
                      <p>No reflection question for this segment</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Bar */}
      <div className="flex-shrink-0 bg-parchment border-t border-sepia-dark/20 px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Prev Button */}
          <button
            onClick={goPrev}
            disabled={currentIndex === 0}
            className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 bg-sepia hover:bg-sepia-dark/10 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg text-sepia-dark font-medium transition-colors border border-sepia-dark/20"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Previous</span>
          </button>

          {/* Progress */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              {broadcastSegments.map((_, index) => (
                <div
                  key={index}
                  className={`h-1.5 rounded-full transition-all ${
                    index === currentIndex
                      ? "w-8 bg-burgundy"
                      : index < currentIndex
                      ? "w-3 bg-gold-accent"
                      : "w-3 bg-sepia-dark/20"
                  }`}
                />
              ))}
            </div>
            <span className="text-sepia-dark/70 text-sm">
              {currentIndex + 1} / {broadcastSegments.length}
            </span>
          </div>

          {/* Next Button */}
          <button
            onClick={goNext}
            disabled={currentIndex === broadcastSegments.length - 1}
            className="flex items-center gap-1 sm:gap-2 px-3 sm:px-6 py-2 bg-burgundy hover:bg-burgundy-light disabled:opacity-30 disabled:cursor-not-allowed rounded-lg text-sepia-light font-medium transition-colors shadow-vintage"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
