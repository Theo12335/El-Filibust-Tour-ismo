"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Radio,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  Lightbulb,
  Quote,
  Calendar,
  Users,
  Tv,
} from "lucide-react";
import {
  broadcastSegments,
  showTitle,
  showSubtitle,
  BroadcastSegment,
} from "@/lib/broadcast-data";
import Button from "@/components/ui/Button";

interface NewsBroadcastProps {
  onLocationChange?: (locationId: string) => void;
}

export default function NewsBroadcast({ onLocationChange }: NewsBroadcastProps) {
  const [currentSegmentIndex, setCurrentSegmentIndex] = useState(0);
  const [currentSpeakerIndex, setCurrentSpeakerIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showInsights, setShowInsights] = useState(false);

  const currentSegment = broadcastSegments[currentSegmentIndex];
  const currentSpeaker = currentSegment.speakers[currentSpeakerIndex];

  // Auto-advance speakers when playing
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setTimeout(() => {
      if (currentSpeakerIndex < currentSegment.speakers.length - 1) {
        setCurrentSpeakerIndex((prev) => prev + 1);
      } else if (currentSegmentIndex < broadcastSegments.length - 1) {
        setCurrentSegmentIndex((prev) => prev + 1);
        setCurrentSpeakerIndex(0);
      } else {
        setIsPlaying(false);
      }
    }, 8000); // 8 seconds per speaker

    return () => clearTimeout(timer);
  }, [isPlaying, currentSpeakerIndex, currentSegmentIndex, currentSegment.speakers.length]);

  // Notify parent of location changes
  useEffect(() => {
    if (onLocationChange && currentSegment.locationId) {
      onLocationChange(currentSegment.locationId);
    }
  }, [currentSegment.locationId, onLocationChange]);

  const goToNextSegment = () => {
    if (currentSegmentIndex < broadcastSegments.length - 1) {
      setCurrentSegmentIndex((prev) => prev + 1);
      setCurrentSpeakerIndex(0);
      setShowInsights(false);
    }
  };

  const goToPrevSegment = () => {
    if (currentSegmentIndex > 0) {
      setCurrentSegmentIndex((prev) => prev - 1);
      setCurrentSpeakerIndex(0);
      setShowInsights(false);
    }
  };

  const goToNextSpeaker = () => {
    if (currentSpeakerIndex < currentSegment.speakers.length - 1) {
      setCurrentSpeakerIndex((prev) => prev + 1);
    } else if (currentSegmentIndex < broadcastSegments.length - 1) {
      goToNextSegment();
    }
  };

  const goToPrevSpeaker = () => {
    if (currentSpeakerIndex > 0) {
      setCurrentSpeakerIndex((prev) => prev - 1);
    } else if (currentSegmentIndex > 0) {
      const prevSegment = broadcastSegments[currentSegmentIndex - 1];
      setCurrentSegmentIndex((prev) => prev - 1);
      setCurrentSpeakerIndex(prevSegment.speakers.length - 1);
    }
  };

  // Highlight emphasized words
  const renderDialogue = (dialogue: string, emphasis?: string[]) => {
    if (!emphasis || emphasis.length === 0) return dialogue;

    let result = dialogue;
    emphasis.forEach((word) => {
      const regex = new RegExp(`(${word})`, "gi");
      result = result.replace(regex, `<mark class="bg-gold-accent/30 text-burgundy font-semibold px-1 rounded">$1</mark>`);
    });
    return <span dangerouslySetInnerHTML={{ __html: result }} />;
  };

  const getSpeakerColor = (role: string) => {
    switch (role) {
      case "anchor1":
        return "from-burgundy to-burgundy-dark";
      case "anchor2":
        return "from-blue-700 to-blue-900";
      case "reporter1":
        return "from-emerald-600 to-emerald-800";
      case "reporter2":
        return "from-amber-600 to-amber-800";
      default:
        return "from-gray-600 to-gray-800";
    }
  };

  const getSpeakerLabel = (role: string) => {
    switch (role) {
      case "anchor1":
        return "Anchor";
      case "anchor2":
        return "Co-Anchor";
      case "reporter1":
        return "Field Reporter";
      case "reporter2":
        return "Field Reporter";
      default:
        return "Speaker";
    }
  };

  return (
    <div className="bg-gradient-to-b from-slate-900 to-slate-800 rounded-xl overflow-hidden shadow-2xl">
      {/* Broadcast Header - News Ticker Style */}
      <div className="bg-red-700 text-white px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Tv className="w-5 h-5" />
          <span className="font-bold tracking-wide">{showTitle}</span>
          <span className="text-red-200 text-sm hidden sm:inline">| {showSubtitle}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Radio className="w-4 h-4 animate-pulse" />
          <span className="hidden sm:inline">LIVE</span>
        </div>
      </div>

      {/* Segment Navigation */}
      <div className="bg-slate-800 border-b border-slate-700 px-4 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {broadcastSegments.map((segment, index) => (
              <button
                key={segment.id}
                onClick={() => {
                  setCurrentSegmentIndex(index);
                  setCurrentSpeakerIndex(0);
                  setShowInsights(false);
                }}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  index === currentSegmentIndex
                    ? "bg-red-600 text-white"
                    : index < currentSegmentIndex
                    ? "bg-slate-600 text-slate-300"
                    : "bg-slate-700 text-slate-400 hover:bg-slate-600"
                }`}
              >
                {segment.type === "intro"
                  ? "Intro"
                  : segment.type === "closing"
                  ? "Closing"
                  : segment.bureau?.replace(" Bureau", "")}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative">
        {/* Bureau/Segment Title Bar */}
        <div className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 px-6 py-4 border-b border-slate-600">
          <div className="flex items-start justify-between">
            <div>
              {currentSegment.bureau && (
                <div className="flex items-center gap-2 text-red-400 text-sm mb-1">
                  <MapPin className="w-4 h-4" />
                  <span>{currentSegment.bureau}</span>
                </div>
              )}
              <h2 className="text-white text-xl md:text-2xl font-bold">
                {currentSegment.title}
              </h2>
              {currentSegment.subtitle && (
                <p className="text-slate-400 text-sm mt-1">{currentSegment.subtitle}</p>
              )}
            </div>
            {currentSegment.dateRange && (
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Calendar className="w-4 h-4" />
                <span>{currentSegment.dateRange}</span>
              </div>
            )}
          </div>
        </div>

        {/* Speaker Section */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentSegmentIndex}-${currentSpeakerIndex}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="p-6"
          >
            {/* Speaker Card */}
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700">
              {/* Speaker Info */}
              <div className="flex items-center gap-4 mb-4">
                <div
                  className={`w-14 h-14 rounded-full bg-gradient-to-br ${getSpeakerColor(
                    currentSpeaker.role
                  )} flex items-center justify-center text-white font-bold text-lg shadow-lg`}
                >
                  {currentSpeaker.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg">
                    {currentSpeaker.name}
                  </h3>
                  <p className="text-slate-400 text-sm flex items-center gap-2">
                    <Users className="w-3 h-3" />
                    {getSpeakerLabel(currentSpeaker.role)}
                    {currentSegment.bureau && currentSpeaker.role.includes("reporter") && (
                      <span className="text-red-400">• {currentSegment.bureau}</span>
                    )}
                  </p>
                </div>
              </div>

              {/* Dialogue */}
              <div className="relative">
                <Quote className="absolute -top-2 -left-2 w-8 h-8 text-slate-600" />
                <p className="text-white text-lg leading-relaxed pl-6 italic">
                  {renderDialogue(currentSpeaker.dialogue, currentSpeaker.emphasis)}
                </p>
              </div>

              {/* Speaker Navigation Dots */}
              <div className="flex items-center justify-center gap-2 mt-6">
                {currentSegment.speakers.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSpeakerIndex(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      index === currentSpeakerIndex
                        ? "bg-red-500 w-6"
                        : "bg-slate-600 hover:bg-slate-500"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Key Insights Panel */}
        {currentSegment.keyInsights.length > 0 && (
          <div className="px-6 pb-4">
            <button
              onClick={() => setShowInsights(!showInsights)}
              className="flex items-center gap-2 text-amber-400 hover:text-amber-300 text-sm font-medium mb-3"
            >
              <Lightbulb className="w-4 h-4" />
              <span>Key Insights ({currentSegment.keyInsights.length})</span>
              <ChevronRight
                className={`w-4 h-4 transition-transform ${showInsights ? "rotate-90" : ""}`}
              />
            </button>

            <AnimatePresence>
              {showInsights && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {currentSegment.keyInsights.map((insight, index) => (
                      <div
                        key={index}
                        className="bg-slate-700/50 rounded-lg p-3 border border-slate-600"
                      >
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-xs font-medium mb-2 ${
                            insight.category === "Political Growth"
                              ? "bg-red-500/20 text-red-400"
                              : insight.category === "Intellectual Growth"
                              ? "bg-blue-500/20 text-blue-400"
                              : insight.category === "Personal Growth"
                              ? "bg-green-500/20 text-green-400"
                              : insight.category === "Nationalist Ideas"
                              ? "bg-purple-500/20 text-purple-400"
                              : insight.category === "Experience"
                              ? "bg-amber-500/20 text-amber-400"
                              : "bg-cyan-500/20 text-cyan-400"
                          }`}
                        >
                          {insight.category}
                        </span>
                        <p className="text-slate-300 text-sm">{insight.insight}</p>
                      </div>
                    ))}
                  </div>

                  {/* Historical Facts */}
                  {currentSegment.historicalFacts && currentSegment.historicalFacts.length > 0 && (
                    <div className="mt-4 bg-slate-700/30 rounded-lg p-4 border border-slate-600">
                      <h4 className="text-slate-400 text-sm font-medium mb-2">Historical Facts</h4>
                      <ul className="space-y-1">
                        {currentSegment.historicalFacts.map((fact, index) => (
                          <li key={index} className="text-slate-300 text-sm flex items-start gap-2">
                            <span className="text-red-400 mt-1">•</span>
                            {fact}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Interactive Prompt */}
        {currentSegment.interactivePrompt && (
          <div className="px-6 pb-4">
            <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-lg p-4 border border-amber-500/30">
              <p className="text-amber-300 text-sm font-medium flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                Think About It:
              </p>
              <p className="text-white mt-1">{currentSegment.interactivePrompt}</p>
            </div>
          </div>
        )}
      </div>

      {/* Playback Controls */}
      <div className="bg-slate-800 border-t border-slate-700 px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Prev/Next Segment */}
          <Button
            variant="ghost"
            size="sm"
            onClick={goToPrevSegment}
            disabled={currentSegmentIndex === 0}
            className="text-slate-400 hover:text-white disabled:opacity-30"
          >
            <ChevronLeft className="w-5 h-5 mr-1" />
            <span className="hidden sm:inline">Prev Segment</span>
          </Button>

          {/* Playback Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={goToPrevSpeaker}
              className="w-10 h-10 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-500 flex items-center justify-center text-white transition-colors shadow-lg"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
            </button>

            <button
              onClick={goToNextSpeaker}
              className="w-10 h-10 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-white transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Next Segment */}
          <Button
            variant="ghost"
            size="sm"
            onClick={goToNextSegment}
            disabled={currentSegmentIndex === broadcastSegments.length - 1}
            className="text-slate-400 hover:text-white disabled:opacity-30"
          >
            <span className="hidden sm:inline">Next Segment</span>
            <ChevronRight className="w-5 h-5 ml-1" />
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span>
              Speaker {currentSpeakerIndex + 1} of {currentSegment.speakers.length}
            </span>
            <span>
              Segment {currentSegmentIndex + 1} of {broadcastSegments.length}
            </span>
          </div>
          <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-red-600 transition-all duration-300"
              style={{
                width: `${((currentSegmentIndex + (currentSpeakerIndex + 1) / currentSegment.speakers.length) / broadcastSegments.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
