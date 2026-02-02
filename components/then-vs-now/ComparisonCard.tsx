"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Info } from "lucide-react";
import ComparisonSlider from "./ComparisonSlider";

export interface ComparisonData {
  id: string;
  location: string;
  city: string;
  thenDescription: string;
  nowDescription: string;
  thenYear: string;
  thenImage: string;
  nowImage: string;
  rizalConnection: string;
}

interface ComparisonCardProps {
  comparison: ComparisonData;
  index?: number;
}

export default function ComparisonCard({
  comparison,
  index = 0,
}: ComparisonCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="vintage-card overflow-hidden"
    >
      {/* Slider */}
      <ComparisonSlider
        thenImage={comparison.thenImage}
        nowImage={comparison.nowImage}
        thenLabel={comparison.location}
        nowLabel={comparison.location}
        thenYear={comparison.thenYear}
        nowYear="Today"
      />

      {/* Content */}
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-display text-xl font-bold text-burgundy mb-1">
              {comparison.location}
            </h3>
            <div className="flex items-center gap-2 text-sm text-sepia-dark">
              <MapPin size={14} />
              <span>{comparison.city}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 px-2 py-1 bg-gold-accent/10 rounded-full">
            <Calendar size={14} className="text-gold-accent" />
            <span className="text-xs font-semibold text-gold-accent">
              {comparison.thenYear}
            </span>
          </div>
        </div>

        {/* Descriptions grid */}
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="p-4 bg-sepia/10 rounded-lg">
            <h4 className="font-semibold text-sepia-dark mb-2 text-sm">
              In Rizal&apos;s Time
            </h4>
            <p className="text-sm text-sepia-dark/80">
              {comparison.thenDescription}
            </p>
          </div>
          <div className="p-4 bg-burgundy/5 rounded-lg">
            <h4 className="font-semibold text-sepia-dark mb-2 text-sm">Today</h4>
            <p className="text-sm text-sepia-dark/80">
              {comparison.nowDescription}
            </p>
          </div>
        </div>

        {/* Rizal connection */}
        <div className="flex items-start gap-3 p-4 bg-gold-accent/10 rounded-lg">
          <Info size={18} className="text-gold-accent flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-burgundy text-sm mb-1">
              Rizal&apos;s Connection
            </h4>
            <p className="text-sm text-sepia-dark">{comparison.rizalConnection}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Comparison data with actual image paths from public folder
export const comparisonData: ComparisonData[] = [
  {
    id: "palace-hotel",
    location: "Palace Hotel",
    city: "San Francisco, California",
    thenDescription:
      "Built in 1875, the Palace Hotel was the largest hotel in the world with 755 rooms. It featured a grand central courtyard where carriages could drive in.",
    nowDescription:
      "The original Palace Hotel was destroyed in the 1906 earthquake. The current building, opened in 1909, maintains its luxurious reputation and historic character.",
    thenYear: "1888",
    thenImage: "/palacehotel1888.jpg",
    nowImage: "/palacehotelnow.jpg",
    rizalConnection:
      "Rizal stayed here for $4 per day after being released from quarantine. He appreciated the hotel's grandeur as evidence of American material progress.",
  },
  {
    id: "market-street",
    location: "Market Street",
    city: "San Francisco, California",
    thenDescription:
      "The main commercial artery of San Francisco, lined with shops, hotels, and bustling with horse-drawn carriages and cable cars.",
    nowDescription:
      "Still the main thoroughfare of San Francisco, now with modern transit, tech company headquarters, and a mix of historic and contemporary architecture.",
    thenYear: "1888",
    thenImage: "/marketstreet1888.png",
    nowImage: "/marketstreetnow.jpg",
    rizalConnection:
      "Rizal walked down Market Street and called it 'the best street in the city,' impressed by its commercial vitality.",
  },
  {
    id: "niagara-falls",
    location: "Niagara Falls",
    city: "Niagara Falls, NY/Ontario",
    thenDescription:
      "Already a famous tourist destination, though with less commercial development. Visitors could get closer to the falls than today.",
    nowDescription:
      "A major tourist attraction with extensive facilities, boat tours, and observation platforms. The falls themselves remain as majestic as ever.",
    thenYear: "1888",
    thenImage: "/vintage-niagara-falls-during-winter-19th-century-04.jpg",
    nowImage: "/niagrafallsnow.jpg",
    rizalConnection:
      "Rizal called Niagara 'the grandest cascade' he had ever seen, though he thought the falls in Los Baños were 'prettier and more mysterious.'",
  },
  {
    id: "statue-liberty",
    location: "Statue of Liberty",
    city: "New York Harbor",
    thenDescription:
      "Dedicated just two years earlier in 1886, the statue was a gift from France and a brand new symbol of American ideals.",
    nowDescription:
      "An iconic American landmark and UNESCO World Heritage Site, visited by millions annually and a symbol recognized worldwide.",
    thenYear: "1888",
    thenImage: "/Statueofliberty1888.jpg",
    nowImage: "/statueoflibertynow.jpg",
    rizalConnection:
      "Rizal saw the Statue of Liberty when it was only 2 years old. For him, it symbolized both American ideals and their contradictions.",
  },
  {
    id: "fifth-avenue-hotel",
    location: "Fifth Avenue Hotel",
    city: "New York City",
    thenDescription:
      "One of New York's most prestigious hotels, located at 23rd Street and Fifth Avenue. A favorite of politicians and celebrities.",
    nowDescription:
      "The original hotel was demolished in 1908. The site is now occupied by the Toy Building, part of the historic Flatiron District.",
    thenYear: "1888",
    thenImage: "/fifth-avenue-hotel-in-new-york-city-1888.jpg",
    nowImage: "/fifthavenuehotelnow.jpg",
    rizalConnection:
      "Rizal stayed at the Fifth Avenue Hotel during his three days in 'the big town,' exploring New York's historic sites.",
  },
];
