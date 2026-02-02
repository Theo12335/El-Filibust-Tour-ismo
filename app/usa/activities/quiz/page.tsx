"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PageTransition from "@/components/layout/PageTransition";
import QuizContainer from "@/components/quiz/QuizContainer";

export default function QuizPage() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-sepia-light py-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Back link */}
          <Link
            href="/usa"
            className="inline-flex items-center gap-2 text-burgundy hover:text-gold-accent transition-colors mb-8"
          >
            <ArrowLeft size={20} />
            <span className="font-medium">Back to USA Overview</span>
          </Link>

          <QuizContainer />
        </div>
      </div>
    </PageTransition>
  );
}
