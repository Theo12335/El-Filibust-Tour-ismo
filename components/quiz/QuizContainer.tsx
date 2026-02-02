"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Settings } from "lucide-react";
import { getBalancedQuiz, QuizQuestion } from "@/lib/quiz-data";
import { useJourneyStore } from "@/store/journeyStore";
import QuestionCard from "./QuestionCard";
import ResultScreen from "./ResultScreen";
import Button from "@/components/ui/Button";

interface QuizContainerProps {
  questionCount?: number;
  onComplete?: (score: number, total: number) => void;
}

export default function QuizContainer({
  questionCount = 10,
  onComplete,
}: QuizContainerProps) {
  const [gameState, setGameState] = useState<"setup" | "playing" | "results">("setup");
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedCount, setSelectedCount] = useState(questionCount);

  const { setQuizScore, quizHighScore } = useJourneyStore();

  const startQuiz = useCallback(() => {
    const newQuestions = getBalancedQuiz(selectedCount);
    setQuestions(newQuestions);
    setCurrentIndex(0);
    setScore(0);
    setGameState("playing");
  }, [selectedCount]);

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    if (currentIndex + 1 >= questions.length) {
      // Quiz complete
      const finalScore = isCorrect ? score + 1 : score;
      setGameState("results");
      setQuizScore(finalScore, questions.length);
      onComplete?.(finalScore, questions.length);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleRestart = () => {
    setGameState("setup");
  };

  return (
    <div className="max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {gameState === "setup" && (
          <motion.div
            key="setup"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="vintage-card p-8 text-center"
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-burgundy/10 flex items-center justify-center">
              <Settings size={40} className="text-burgundy" />
            </div>

            <h1 className="font-display text-3xl font-bold text-burgundy mb-4">
              Journey Quiz
            </h1>
            <p className="text-sepia-dark mb-8">
              Test your knowledge of José Rizal&apos;s American journey. Questions cover
              his arrival, quarantine experience, transcontinental journey, and
              observations.
            </p>

            {quizHighScore > 0 && (
              <div className="mb-6 p-4 bg-gold-accent/10 rounded-lg">
                <p className="text-sm text-sepia-dark">
                  Your best score:{" "}
                  <span className="font-bold text-burgundy">
                    {quizHighScore} correct
                  </span>
                </p>
              </div>
            )}

            {/* Question count selector */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-sepia-dark mb-3">
                Number of Questions
              </label>
              <div className="flex justify-center gap-3">
                {[5, 10, 15, 25].map((count) => (
                  <button
                    key={count}
                    onClick={() => setSelectedCount(count)}
                    className={`
                      px-4 py-2 rounded-lg font-semibold transition-all
                      ${
                        selectedCount === count
                          ? "bg-burgundy text-white"
                          : "bg-sepia/20 text-sepia-dark hover:bg-sepia/30"
                      }
                    `}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>

            <Button
              onClick={startQuiz}
              size="lg"
              leftIcon={<Play size={20} />}
              className="w-full"
            >
              Start Quiz
            </Button>
          </motion.div>
        )}

        {gameState === "playing" && questions[currentIndex] && (
          <motion.div
            key={`question-${currentIndex}`}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
          >
            <QuestionCard
              question={questions[currentIndex]}
              questionNumber={currentIndex + 1}
              totalQuestions={questions.length}
              onAnswer={handleAnswer}
            />
          </motion.div>
        )}

        {gameState === "results" && (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <ResultScreen
              score={score}
              totalQuestions={questions.length}
              onRestart={handleRestart}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
