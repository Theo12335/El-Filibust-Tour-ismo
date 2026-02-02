// Memory game card pairs for Rizal's USA journey

export interface MemoryCard {
  id: string;
  type: "location" | "date" | "quote" | "fact";
  content: string;
  matchId: string;
  matchContent: string;
}

export interface MemoryPair {
  id: string;
  cardA: Omit<MemoryCard, "matchId" | "matchContent">;
  cardB: Omit<MemoryCard, "matchId" | "matchContent">;
  category: "cities" | "dates" | "observations" | "quotes";
}

// Memory pairs - each pair consists of two related cards
export const memoryPairs: MemoryPair[] = [
  // Cities and Observations
  {
    id: "pair-1",
    cardA: { id: "1a", type: "location", content: "San Francisco" },
    cardB: { id: "1b", type: "fact", content: "6-day quarantine" },
    category: "cities",
  },
  {
    id: "pair-2",
    cardA: { id: "2a", type: "location", content: "Palace Hotel" },
    cardB: { id: "2b", type: "fact", content: "$4 per day" },
    category: "cities",
  },
  {
    id: "pair-3",
    cardA: { id: "3a", type: "location", content: "Market Street" },
    cardB: { id: "3b", type: "quote", content: "Best street in the city" },
    category: "cities",
  },
  {
    id: "pair-4",
    cardA: { id: "4a", type: "location", content: "Reno, Nevada" },
    cardB: { id: "4b", type: "quote", content: "Biggest Little City" },
    category: "cities",
  },
  {
    id: "pair-5",
    cardA: { id: "5a", type: "location", content: "Utah" },
    cardB: { id: "5b", type: "fact", content: "Mormon irrigation" },
    category: "cities",
  },
  {
    id: "pair-6",
    cardA: { id: "6a", type: "location", content: "Missouri River" },
    cardB: { id: "6b", type: "quote", content: "Twice as wide as Pasig" },
    category: "observations",
  },
  {
    id: "pair-7",
    cardA: { id: "7a", type: "location", content: "Chicago" },
    cardB: { id: "7b", type: "fact", content: "Wooden Indian figures" },
    category: "cities",
  },
  {
    id: "pair-8",
    cardA: { id: "8a", type: "location", content: "Niagara Falls" },
    cardB: { id: "8b", type: "quote", content: "Grandest cascade" },
    category: "cities",
  },
  {
    id: "pair-9",
    cardA: { id: "9a", type: "location", content: "New York City" },
    cardB: { id: "9b", type: "quote", content: "The big town" },
    category: "cities",
  },
  {
    id: "pair-10",
    cardA: { id: "10a", type: "location", content: "Fifth Avenue Hotel" },
    cardB: { id: "10b", type: "fact", content: "NYC lodging" },
    category: "cities",
  },

  // Dates and Events
  {
    id: "pair-11",
    cardA: { id: "11a", type: "date", content: "April 28, 1888" },
    cardB: { id: "11b", type: "fact", content: "Arrived in San Francisco" },
    category: "dates",
  },
  {
    id: "pair-12",
    cardA: { id: "12a", type: "date", content: "May 4, 1888" },
    cardB: { id: "12b", type: "fact", content: "Released from quarantine" },
    category: "dates",
  },
  {
    id: "pair-13",
    cardA: { id: "13a", type: "date", content: "May 6, 1888" },
    cardB: { id: "13b", type: "fact", content: "Boarded train in Oakland" },
    category: "dates",
  },
  {
    id: "pair-14",
    cardA: { id: "14a", type: "date", content: "May 12, 1888" },
    cardB: { id: "14b", type: "fact", content: "Visited Niagara Falls" },
    category: "dates",
  },
  {
    id: "pair-15",
    cardA: { id: "15a", type: "date", content: "May 16, 1888" },
    cardB: { id: "15b", type: "fact", content: "Departed for Liverpool" },
    category: "dates",
  },

  // Historical Observations
  {
    id: "pair-16",
    cardA: { id: "16a", type: "fact", content: "Chinese Exclusion Act" },
    cardB: { id: "16b", type: "fact", content: "Reason for quarantine" },
    category: "observations",
  },
  {
    id: "pair-17",
    cardA: { id: "17a", type: "fact", content: "George Washington" },
    cardB: { id: "17b", type: "quote", content: "No equal in this country" },
    category: "observations",
  },
  {
    id: "pair-18",
    cardA: { id: "18a", type: "fact", content: "Statue of Liberty" },
    cardB: { id: "18b", type: "fact", content: "Only 2 years old" },
    category: "observations",
  },
  {
    id: "pair-19",
    cardA: { id: "19a", type: "fact", content: "SS Belgic" },
    cardB: { id: "19b", type: "fact", content: "Arrival ship" },
    category: "observations",
  },
  {
    id: "pair-20",
    cardA: { id: "20a", type: "fact", content: "City of Rome" },
    cardB: { id: "20b", type: "fact", content: "Departure ship" },
    category: "observations",
  },

  // Famous Quotes
  {
    id: "pair-21",
    cardA: { id: "21a", type: "quote", content: "Land of freedom" },
    cardB: { id: "21b", type: "quote", content: "Only for the whites" },
    category: "quotes",
  },
  {
    id: "pair-22",
    cardA: { id: "22a", type: "location", content: "Los Baños falls" },
    cardB: { id: "22b", type: "quote", content: "Prettier and more mysterious" },
    category: "quotes",
  },
  {
    id: "pair-23",
    cardA: { id: "23a", type: "location", content: "Hudson River" },
    cardB: { id: "23b", type: "quote", content: "Lonelier than the Pasig" },
    category: "quotes",
  },
  {
    id: "pair-24",
    cardA: { id: "24a", type: "fact", content: "Grover Cleveland" },
    cardB: { id: "24b", type: "fact", content: "US President in 1888" },
    category: "observations",
  },
];

// Convert pairs to game cards
export function generateGameCards(pairCount: number = 12): MemoryCard[] {
  // Select random pairs
  const shuffledPairs = [...memoryPairs].sort(() => Math.random() - 0.5);
  const selectedPairs = shuffledPairs.slice(0, Math.min(pairCount, memoryPairs.length));

  // Create cards from pairs
  const cards: MemoryCard[] = [];
  selectedPairs.forEach((pair) => {
    cards.push({
      ...pair.cardA,
      matchId: pair.cardB.id,
      matchContent: pair.cardB.content,
    });
    cards.push({
      ...pair.cardB,
      matchId: pair.cardA.id,
      matchContent: pair.cardA.content,
    });
  });

  // Shuffle cards
  return cards.sort(() => Math.random() - 0.5);
}

// Get pairs by category
export function getPairsByCategory(category: MemoryPair["category"]): MemoryPair[] {
  return memoryPairs.filter((p) => p.category === category);
}

// Difficulty levels
export const difficultySettings = {
  easy: {
    pairCount: 6,
    timeLimit: 120, // seconds
    label: "Easy (6 pairs)",
  },
  medium: {
    pairCount: 10,
    timeLimit: 180,
    label: "Medium (10 pairs)",
  },
  hard: {
    pairCount: 16,
    timeLimit: 240,
    label: "Hard (16 pairs)",
  },
};

export type DifficultyLevel = keyof typeof difficultySettings;
