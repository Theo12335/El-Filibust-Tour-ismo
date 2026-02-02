"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Award, Map, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useJourneyStore } from "@/store/journeyStore";
import { getJourneyDay } from "@/lib/journey-data";
import ProgressBar from "./ProgressBar";
import DaySelector from "./DaySelector";
import DayContent from "./DayContent";
import BadgeDisplay from "./BadgeDisplay";
import BadgeUnlockModal from "./BadgeUnlockModal";

export default function JourneyLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showBadges, setShowBadges] = useState(false);

  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const {
    currentDay,
    completedDays,
    earnedBadges,
    newlyUnlockedBadge,
    isJourneyStarted,
    setCurrentDay,
    goToNextDay,
    goToPreviousDay,
    startJourney,
    resetJourney,
    clearNewBadgeNotification,
  } = useJourneyStore();

  const handleReset = () => {
    resetJourney();
    setShowResetConfirm(false);
  };

  // Start journey if not started
  useEffect(() => {
    if (!isJourneyStarted) {
      startJourney();
    }
  }, [isJourneyStarted, startJourney]);

  const currentDayData = getJourneyDay(currentDay);

  if (!currentDayData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-sepia-dark">Loading journey...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sepia-light">
      {/* Mobile header */}
      <div className="lg:hidden sticky top-0 z-40 bg-parchment shadow-vintage p-4 flex items-center justify-between">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 text-burgundy hover:bg-burgundy/10 rounded-lg"
        >
          <Menu size={24} />
        </button>
        <span className="font-display font-bold text-burgundy">
          Day {currentDay}: {currentDayData.title}
        </span>
        <button
          onClick={() => setShowBadges(true)}
          className="p-2 text-gold-accent hover:bg-gold-accent/10 rounded-lg relative"
        >
          <Award size={24} />
          {earnedBadges.length > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-burgundy text-white text-xs rounded-full flex items-center justify-center">
              {earnedBadges.length}
            </span>
          )}
        </button>
      </div>

      <div className="flex">
        {/* Sidebar - Desktop */}
        <aside className="hidden lg:block w-80 min-h-screen bg-parchment shadow-vintage p-6 sticky top-0 overflow-y-auto">
          <div className="mb-6">
            <Link
              href="/usa"
              className="text-sm text-burgundy hover:text-gold-accent transition-colors flex items-center gap-2"
            >
              <Map size={16} />
              Back to USA Overview
            </Link>
          </div>

          <h2 className="font-display text-xl font-bold text-burgundy mb-4">
            Rizal&apos;s American Journey
          </h2>
          <p className="text-sm text-sepia-dark mb-6">
            April 28 - May 16, 1888
          </p>

          {/* Progress */}
          <div className="mb-6">
            <ProgressBar
              currentDay={currentDay}
              completedDays={completedDays}
              onDayClick={setCurrentDay}
            />
          </div>

          {/* Day selector */}
          <DaySelector
            currentDay={currentDay}
            completedDays={completedDays}
            onDaySelect={setCurrentDay}
          />

          {/* Badges section */}
          <div className="mt-6 pt-6 border-t border-sepia/20">
            <h3 className="font-display font-bold text-burgundy mb-4 flex items-center gap-2">
              <Award size={18} className="text-gold-accent" />
              Badges ({earnedBadges.length}/6)
            </h3>
            <BadgeDisplay earnedBadges={earnedBadges} size="sm" />
          </div>

          {/* Reset Button */}
          <div className="mt-6 pt-6 border-t border-sepia/20">
            <button
              onClick={() => setShowResetConfirm(true)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-sepia hover:bg-sepia-dark/10 text-sepia-dark rounded-lg border border-sepia-dark/20 transition-colors text-sm"
            >
              <RotateCcw size={16} />
              Reset Progress
            </button>
          </div>
        </aside>

        {/* Mobile sidebar overlay */}
        <AnimatePresence>
          {sidebarOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="lg:hidden fixed inset-0 bg-black/50 z-50"
                onClick={() => setSidebarOpen(false)}
              />
              <motion.aside
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", damping: 25 }}
                className="lg:hidden fixed inset-y-0 left-0 w-80 bg-parchment shadow-vintage-lg p-6 z-50 overflow-y-auto"
              >
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="absolute top-4 right-4 p-2 text-sepia-dark hover:text-burgundy"
                >
                  <X size={24} />
                </button>

                <h2 className="font-display text-xl font-bold text-burgundy mb-4">
                  Rizal&apos;s American Journey
                </h2>
                <p className="text-sm text-sepia-dark mb-6">
                  April 28 - May 16, 1888
                </p>

                <div className="mb-6">
                  <ProgressBar
                    currentDay={currentDay}
                    completedDays={completedDays}
                    onDayClick={(day) => {
                      setCurrentDay(day);
                      setSidebarOpen(false);
                    }}
                  />
                </div>

                <DaySelector
                  currentDay={currentDay}
                  completedDays={completedDays}
                  onDaySelect={(day) => {
                    setCurrentDay(day);
                    setSidebarOpen(false);
                  }}
                />

                {/* Reset Button - Mobile */}
                <div className="mt-6 pt-6 border-t border-sepia/20">
                  <button
                    onClick={() => {
                      setSidebarOpen(false);
                      setShowResetConfirm(true);
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-sepia hover:bg-sepia-dark/10 text-sepia-dark rounded-lg border border-sepia-dark/20 transition-colors text-sm"
                  >
                    <RotateCcw size={16} />
                    Reset Progress
                  </button>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Mobile badges modal */}
        <AnimatePresence>
          {showBadges && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="lg:hidden fixed inset-0 bg-black/50 z-50"
                onClick={() => setShowBadges(false)}
              />
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25 }}
                className="lg:hidden fixed inset-x-0 bottom-0 bg-parchment rounded-t-2xl shadow-vintage-lg p-6 z-50"
              >
                <button
                  onClick={() => setShowBadges(false)}
                  className="absolute top-4 right-4 p-2 text-sepia-dark hover:text-burgundy"
                >
                  <X size={24} />
                </button>

                <h3 className="font-display text-xl font-bold text-burgundy mb-4 flex items-center gap-2">
                  <Award size={20} className="text-gold-accent" />
                  Your Badges
                </h3>
                <BadgeDisplay earnedBadges={earnedBadges} size="md" />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Main content */}
        <main className="flex-1 p-4 md:p-8 max-w-4xl mx-auto">
          <DayContent
            day={currentDayData}
            onNext={goToNextDay}
            onPrevious={goToPreviousDay}
            isFirstDay={currentDay === 1}
            isLastDay={currentDay === 18}
          />
        </main>
      </div>

      {/* Badge unlock modal */}
      <BadgeUnlockModal
        badgeId={newlyUnlockedBadge}
        onClose={clearNewBadgeNotification}
      />

      {/* Reset confirmation modal */}
      <AnimatePresence>
        {showResetConfirm && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50"
              onClick={() => setShowResetConfirm(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="bg-parchment rounded-xl shadow-vintage-lg p-6 max-w-sm w-full">
                <h3 className="font-display text-xl font-bold text-burgundy mb-2">
                  Reset Progress?
                </h3>
                <p className="text-sepia-dark text-sm mb-6">
                  This will reset all your progress, including completed days and earned badges. This action cannot be undone.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowResetConfirm(false)}
                    className="flex-1 px-4 py-2 bg-sepia hover:bg-sepia-dark/10 text-sepia-dark rounded-lg border border-sepia-dark/20 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleReset}
                    className="flex-1 px-4 py-2 bg-burgundy hover:bg-burgundy-light text-sepia-light rounded-lg transition-colors"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
