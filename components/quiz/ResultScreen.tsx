"use client";

import { motion } from "framer-motion";
import { Trophy, Medal, Target, RefreshCw, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";

interface ResultScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

export default function ResultScreen({
  score,
  totalQuestions,
  onRestart,
}: ResultScreenProps) {
  const percentage = Math.round((score / totalQuestions) * 100);

  const getGrade = () => {
    if (percentage >= 90) return { label: "Excellent!", icon: Trophy, color: "text-gold-accent" };
    if (percentage >= 70) return { label: "Great Job!", icon: Medal, color: "text-green-600" };
    if (percentage >= 50) return { label: "Good Effort!", icon: Target, color: "text-blue-600" };
    return { label: "Keep Learning!", icon: Target, color: "text-sepia-dark" };
  };

  const grade = getGrade();
  const GradeIcon = grade.icon;

  const getMessage = () => {
    if (percentage === 100) {
      return "Perfect score! You're a true expert on Rizal's American journey!";
    }
    if (percentage >= 90) {
      return "Amazing! You really know your history about Rizal's time in America.";
    }
    if (percentage >= 70) {
      return "Well done! You have a solid understanding of Rizal's American experience.";
    }
    if (percentage >= 50) {
      return "Good start! Review the journey to learn more fascinating details.";
    }
    return "Don't worry! Each question is an opportunity to learn something new about Rizal.";
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="vintage-card p-8 max-w-md mx-auto text-center"
    >
      {/* Icon */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
        className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ${
          percentage >= 70
            ? "bg-gradient-to-br from-gold-accent to-gold-dark"
            : "bg-gradient-to-br from-sepia to-sepia-dark"
        }`}
      >
        <GradeIcon size={48} className="text-white" />
      </motion.div>

      {/* Grade label */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className={`font-display text-3xl font-bold mb-2 ${grade.color}`}
      >
        {grade.label}
      </motion.h2>

      {/* Score */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-6"
      >
        <div className="text-5xl font-bold text-burgundy mb-2">
          {score}/{totalQuestions}
        </div>
        <div className="text-lg text-sepia-dark">{percentage}% correct</div>
      </motion.div>

      {/* Progress ring */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="relative w-32 h-32 mx-auto mb-6"
      >
        <svg className="w-full h-full -rotate-90">
          <circle
            cx="64"
            cy="64"
            r="56"
            fill="none"
            stroke="#e8dcc4"
            strokeWidth="12"
          />
          <motion.circle
            cx="64"
            cy="64"
            r="56"
            fill="none"
            stroke={percentage >= 70 ? "#c9a227" : "#722f37"}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 56}`}
            initial={{ strokeDashoffset: 2 * Math.PI * 56 }}
            animate={{
              strokeDashoffset: 2 * Math.PI * 56 * (1 - percentage / 100),
            }}
            transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-burgundy">{percentage}%</span>
        </div>
      </motion.div>

      {/* Message */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-sepia-dark mb-8"
      >
        {getMessage()}
      </motion.p>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="flex flex-col gap-3"
      >
        <Button onClick={onRestart} leftIcon={<RefreshCw size={18} />}>
          Try Again
        </Button>
        <Link href="/usa/journey">
          <Button variant="outline" className="w-full" leftIcon={<ArrowLeft size={18} />}>
            Back to Journey
          </Button>
        </Link>
      </motion.div>
    </motion.div>
  );
}
