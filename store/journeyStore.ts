import { create } from "zustand";
import { persist } from "zustand/middleware";

// Badge definitions
export type BadgeId =
  | "fellow-traveler"
  | "quarantine-survivor"
  | "train-conductor"
  | "memory-master"
  | "quiz-whiz"
  | "journey-complete";

export interface Badge {
  id: BadgeId;
  name: string;
  description: string;
  icon: string;
  earnedAt?: Date;
}

export const BADGES: Record<BadgeId, Omit<Badge, "earnedAt">> = {
  "fellow-traveler": {
    id: "fellow-traveler",
    name: "Fellow Traveler",
    description: "Started the journey with Rizal",
    icon: "compass",
  },
  "quarantine-survivor": {
    id: "quarantine-survivor",
    name: "Quarantine Survivor",
    description: "Completed the San Francisco section (Days 1-5)",
    icon: "shield",
  },
  "train-conductor": {
    id: "train-conductor",
    name: "Train Conductor",
    description: "Completed the transcontinental train journey",
    icon: "train",
  },
  "memory-master": {
    id: "memory-master",
    name: "Memory Master",
    description: "Completed the memory game",
    icon: "brain",
  },
  "quiz-whiz": {
    id: "quiz-whiz",
    name: "Quiz Whiz",
    description: "Answered all quiz questions correctly",
    icon: "award",
  },
  "journey-complete": {
    id: "journey-complete",
    name: "Journey Complete",
    description: "Finished all 18 days of Rizal's American journey",
    icon: "trophy",
  },
};

// Journey state
export interface JourneyState {
  // Progress tracking
  currentDay: number;
  completedDays: number[];
  isJourneyStarted: boolean;
  isJourneyComplete: boolean;

  // Badges
  earnedBadges: BadgeId[];
  newlyUnlockedBadge: BadgeId | null;

  // Activity unlocks
  isMemoryGameUnlocked: boolean;
  isTicketSimUnlocked: boolean;
  isQuizUnlocked: boolean;

  // Game stats
  memoryGameCompleted: boolean;
  memoryGameBestTime: number | null;
  memoryGameBestMoves: number | null;
  quizHighScore: number;
  quizTotalQuestions: number;
}

export interface JourneyActions {
  // Day navigation
  setCurrentDay: (day: number) => void;
  completeDay: (day: number) => void;
  goToNextDay: () => void;
  goToPreviousDay: () => void;

  // Journey lifecycle
  startJourney: () => void;
  resetJourney: () => void;

  // Badge management
  unlockBadge: (badgeId: BadgeId) => void;
  clearNewBadgeNotification: () => void;
  checkAndUnlockBadges: () => void;

  // Activity management
  unlockMemoryGame: () => void;
  unlockTicketSim: () => void;
  unlockQuiz: () => void;

  // Game stats
  setMemoryGameComplete: (time: number, moves: number) => void;
  setQuizScore: (score: number, total: number) => void;
}

export type JourneyStore = JourneyState & JourneyActions;

const initialState: JourneyState = {
  currentDay: 1,
  completedDays: [],
  isJourneyStarted: false,
  isJourneyComplete: false,
  earnedBadges: [],
  newlyUnlockedBadge: null,
  isMemoryGameUnlocked: false,
  isTicketSimUnlocked: false,
  isQuizUnlocked: false,
  memoryGameCompleted: false,
  memoryGameBestTime: null,
  memoryGameBestMoves: null,
  quizHighScore: 0,
  quizTotalQuestions: 0,
};

export const useJourneyStore = create<JourneyStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      setCurrentDay: (day: number) => {
        if (day >= 1 && day <= 18) {
          set({ currentDay: day });
        }
      },

      completeDay: (day: number) => {
        const { completedDays, checkAndUnlockBadges } = get();
        if (!completedDays.includes(day)) {
          set({ completedDays: [...completedDays, day] });
          checkAndUnlockBadges();
        }
      },

      goToNextDay: () => {
        const { currentDay, completeDay } = get();
        if (currentDay < 18) {
          completeDay(currentDay);
          set({ currentDay: currentDay + 1 });
        } else if (currentDay === 18) {
          completeDay(18);
        }
      },

      goToPreviousDay: () => {
        const { currentDay } = get();
        if (currentDay > 1) {
          set({ currentDay: currentDay - 1 });
        }
      },

      startJourney: () => {
        const { unlockBadge, isJourneyStarted } = get();
        if (!isJourneyStarted) {
          set({ isJourneyStarted: true, currentDay: 1 });
          unlockBadge("fellow-traveler");
        }
      },

      resetJourney: () => {
        set(initialState);
      },

      unlockBadge: (badgeId: BadgeId) => {
        const { earnedBadges } = get();
        if (!earnedBadges.includes(badgeId)) {
          set({
            earnedBadges: [...earnedBadges, badgeId],
            newlyUnlockedBadge: badgeId,
          });
        }
      },

      clearNewBadgeNotification: () => {
        set({ newlyUnlockedBadge: null });
      },

      checkAndUnlockBadges: () => {
        const {
          completedDays,
          unlockBadge,
          earnedBadges,
          memoryGameCompleted,
          quizHighScore,
          quizTotalQuestions,
        } = get();

        // Quarantine Survivor: Days 1-5 complete (San Francisco)
        const sfDays = [1, 2, 3, 4, 5];
        if (
          sfDays.every((d) => completedDays.includes(d)) &&
          !earnedBadges.includes("quarantine-survivor")
        ) {
          unlockBadge("quarantine-survivor");
        }

        // Train Conductor: Days 6-12 complete (Train journey)
        const trainDays = [6, 7, 8, 9, 10, 11, 12];
        if (
          trainDays.every((d) => completedDays.includes(d)) &&
          !earnedBadges.includes("train-conductor")
        ) {
          unlockBadge("train-conductor");
        }

        // Journey Complete: All 18 days
        if (
          completedDays.length === 18 &&
          !earnedBadges.includes("journey-complete")
        ) {
          set({ isJourneyComplete: true });
          unlockBadge("journey-complete");
        }

        // Memory Master (checked separately when game completes)
        if (memoryGameCompleted && !earnedBadges.includes("memory-master")) {
          unlockBadge("memory-master");
        }

        // Quiz Whiz (perfect score)
        if (
          quizTotalQuestions > 0 &&
          quizHighScore === quizTotalQuestions &&
          !earnedBadges.includes("quiz-whiz")
        ) {
          unlockBadge("quiz-whiz");
        }
      },

      unlockMemoryGame: () => {
        set({ isMemoryGameUnlocked: true });
      },

      unlockTicketSim: () => {
        set({ isTicketSimUnlocked: true });
      },

      unlockQuiz: () => {
        set({ isQuizUnlocked: true });
      },

      setMemoryGameComplete: (time: number, moves: number) => {
        const { memoryGameBestTime, memoryGameBestMoves, unlockBadge, earnedBadges } = get();
        const newBestTime =
          memoryGameBestTime === null ? time : Math.min(memoryGameBestTime, time);
        const newBestMoves =
          memoryGameBestMoves === null ? moves : Math.min(memoryGameBestMoves, moves);

        set({
          memoryGameCompleted: true,
          memoryGameBestTime: newBestTime,
          memoryGameBestMoves: newBestMoves,
        });

        if (!earnedBadges.includes("memory-master")) {
          unlockBadge("memory-master");
        }
      },

      setQuizScore: (score: number, total: number) => {
        const { quizHighScore, unlockBadge, earnedBadges } = get();
        if (score > quizHighScore) {
          set({ quizHighScore: score, quizTotalQuestions: total });
        }
        if (score === total && !earnedBadges.includes("quiz-whiz")) {
          unlockBadge("quiz-whiz");
        }
      },
    }),
    {
      name: "rizal-journey-storage",
      partialize: (state) => ({
        currentDay: state.currentDay,
        completedDays: state.completedDays,
        isJourneyStarted: state.isJourneyStarted,
        isJourneyComplete: state.isJourneyComplete,
        earnedBadges: state.earnedBadges,
        isMemoryGameUnlocked: state.isMemoryGameUnlocked,
        isTicketSimUnlocked: state.isTicketSimUnlocked,
        isQuizUnlocked: state.isQuizUnlocked,
        memoryGameCompleted: state.memoryGameCompleted,
        memoryGameBestTime: state.memoryGameBestTime,
        memoryGameBestMoves: state.memoryGameBestMoves,
        quizHighScore: state.quizHighScore,
        quizTotalQuestions: state.quizTotalQuestions,
      }),
    }
  )
);

// Selector hooks
export const useCurrentDay = () => useJourneyStore((state) => state.currentDay);
export const useCompletedDays = () => useJourneyStore((state) => state.completedDays);
export const useEarnedBadges = () => useJourneyStore((state) => state.earnedBadges);
export const useNewBadge = () => useJourneyStore((state) => state.newlyUnlockedBadge);
export const useJourneyProgress = () =>
  useJourneyStore((state) => ({
    currentDay: state.currentDay,
    completedDays: state.completedDays,
    isStarted: state.isJourneyStarted,
    isComplete: state.isJourneyComplete,
  }));
