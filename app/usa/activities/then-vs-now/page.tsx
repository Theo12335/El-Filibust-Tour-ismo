"use client";

import Link from "next/link";
import { ArrowLeft, Camera } from "lucide-react";
import PageTransition from "@/components/layout/PageTransition";
import ComparisonCard, { comparisonData } from "@/components/then-vs-now/ComparisonCard";

export default function ThenVsNowPage() {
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

          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-burgundy/10 flex items-center justify-center">
              <Camera size={32} className="text-burgundy" />
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-burgundy mb-4">
              Then vs Now
            </h1>
            <p className="text-sepia-dark max-w-2xl mx-auto">
              Compare the locations Rizal visited in 1888 with how they look today.
              Drag the slider to reveal the transformation over 135+ years.
            </p>
          </div>

          {/* Note about placeholder images */}
          <div className="mb-8 p-4 bg-gold-accent/10 rounded-lg text-center">
            <p className="text-sm text-sepia-dark">
              <strong>Note:</strong> Historical and modern photos will be added soon.
              Placeholder images show the concept of the comparison feature.
            </p>
          </div>

          {/* Comparison cards */}
          <div className="space-y-8">
            {comparisonData.map((comparison, index) => (
              <ComparisonCard
                key={comparison.id}
                comparison={comparison}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
