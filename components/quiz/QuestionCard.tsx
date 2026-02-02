"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, ChevronRight } from "lucide-react";
import { QuizQuestion } from "@/lib/quiz-data";
import Button from "@/components/ui/Button";

interface QuestionCardProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (isCorrect: boolean) => void;
}

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
}: QuestionCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    setShowResult(true);
  };

  const handleNext = () => {
    onAnswer(selectedAnswer === question.correctIndex);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const isCorrect = selectedAnswer === question.correctIndex;

  const difficultyColors = {
    easy: "bg-green-100 text-green-800",
    medium: "bg-yellow-100 text-yellow-800",
    hard: "bg-red-100 text-red-800",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="vintage-card p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <span className="text-sm text-sepia-dark">
          Question {questionNumber} of {totalQuestions}
        </span>
        <span
          className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${
            difficultyColors[question.difficulty]
          }`}
        >
          {question.difficulty}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-sepia/20 rounded-full mb-6">
        <div
          className="h-full bg-burgundy rounded-full transition-all duration-300"
          style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
        />
      </div>

      {/* Question */}
      <h2 className="font-display text-xl font-bold text-burgundy mb-6">
        {question.question}
      </h2>

      {/* Options */}
      <div className="space-y-3 mb-6">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          const isCorrectAnswer = index === question.correctIndex;
          const showCorrect = showResult && isCorrectAnswer;
          const showWrong = showResult && isSelected && !isCorrectAnswer;

          return (
            <motion.button
              key={index}
              onClick={() => handleSelect(index)}
              disabled={showResult}
              whileHover={!showResult ? { scale: 1.02 } : {}}
              whileTap={!showResult ? { scale: 0.98 } : {}}
              className={`
                w-full p-4 rounded-lg text-left transition-all
                border-2 flex items-center gap-3
                ${
                  showCorrect
                    ? "border-green-500 bg-green-50"
                    : showWrong
                    ? "border-red-500 bg-red-50"
                    : isSelected
                    ? "border-burgundy bg-burgundy/5"
                    : "border-sepia/30 hover:border-gold-accent"
                }
                ${showResult ? "cursor-default" : "cursor-pointer"}
              `}
            >
              <span
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                  text-sm font-bold
                  ${
                    showCorrect
                      ? "bg-green-500 text-white"
                      : showWrong
                      ? "bg-red-500 text-white"
                      : isSelected
                      ? "bg-burgundy text-white"
                      : "bg-sepia/10 text-sepia-dark"
                  }
                `}
              >
                {showCorrect ? (
                  <Check size={16} />
                ) : showWrong ? (
                  <X size={16} />
                ) : (
                  String.fromCharCode(65 + index)
                )}
              </span>
              <span className="text-sepia-dark">{option}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Explanation */}
      <AnimatePresence>
        {showResult && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`p-4 rounded-lg mb-6 ${
              isCorrect ? "bg-green-50" : "bg-red-50"
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  isCorrect ? "bg-green-500" : "bg-red-500"
                }`}
              >
                {isCorrect ? (
                  <Check size={16} className="text-white" />
                ) : (
                  <X size={16} className="text-white" />
                )}
              </div>
              <div>
                <p
                  className={`font-semibold mb-1 ${
                    isCorrect ? "text-green-800" : "text-red-800"
                  }`}
                >
                  {isCorrect ? "Correct!" : "Not quite right"}
                </p>
                <p className="text-sm text-sepia-dark">{question.explanation}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Action button */}
      {!showResult ? (
        <Button
          onClick={handleSubmit}
          disabled={selectedAnswer === null}
          className="w-full"
        >
          Submit Answer
        </Button>
      ) : (
        <Button
          onClick={handleNext}
          className="w-full"
          rightIcon={<ChevronRight size={18} />}
        >
          {questionNumber === totalQuestions ? "See Results" : "Next Question"}
        </Button>
      )}
    </motion.div>
  );
}
