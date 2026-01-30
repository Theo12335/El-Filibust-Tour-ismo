"use client";

import Link from "next/link";
import { Github, BookOpen, Heart } from "lucide-react";
import { regions } from "@/lib/rizal-data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-sepia-dark text-sepia-light">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="font-display text-xl font-bold text-gold-accent mb-4">
              El Filibust-Tour-ismo
            </h3>
            <p className="text-sepia-light/80 text-sm leading-relaxed mb-4">
              An interactive digital museum exploring Jose Rizal&apos;s journeys
              across the globe. Discover the travels that shaped the Philippine
              national hero.
            </p>
            <div className="flex items-center gap-1 text-sm text-sepia-light/60">
              <span>Made with</span>
              <Heart size={14} className="text-burgundy-light fill-burgundy-light" />
              <span>for Philippine history</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold text-gold-accent mb-4">
              Explore Destinations
            </h4>
            <ul className="space-y-2">
              {regions.map((region) => (
                <li key={region.id}>
                  <Link
                    href={`/${region.slug}`}
                    className="text-sm text-sepia-light/80 hover:text-gold-accent transition-colors"
                  >
                    {region.name} ({region.period})
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-display text-lg font-semibold text-gold-accent mb-4">
              Resources
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://www.gutenberg.org/ebooks/6737"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-sepia-light/80 hover:text-gold-accent transition-colors"
                >
                  <BookOpen size={14} />
                  <span>Noli Me Tangere (Project Gutenberg)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.gutenberg.org/ebooks/10676"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-sepia-light/80 hover:text-gold-accent transition-colors"
                >
                  <BookOpen size={14} />
                  <span>El Filibusterismo (Project Gutenberg)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Theo12335/El-Filibust-Tour-ismo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-sepia-light/80 hover:text-gold-accent transition-colors"
                >
                  <Github size={14} />
                  <span>View Source Code</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-sepia-light/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-sepia-light/60">
            <p>
              &copy; {currentYear} El Filibust-Tour-ismo. Educational purposes
              only.
            </p>
            <p>
              Historical content based on documented records of Jose Rizal&apos;s
              travels.
            </p>
          </div>
        </div>
      </div>

      {/* Decorative Quote */}
      <div className="bg-burgundy/30 py-4">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="font-display italic text-sepia-light/90">
            &ldquo;He who does not know how to look back at where he came from
            will never get to his destination.&rdquo;
          </p>
          <p className="text-sm text-gold-accent mt-1">— Jose Rizal</p>
        </div>
      </div>
    </footer>
  );
}
