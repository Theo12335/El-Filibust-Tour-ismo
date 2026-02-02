// Quiz questions about Rizal's USA journey

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: "arrival" | "quarantine" | "train" | "cities" | "departure" | "general";
  difficulty: "easy" | "medium" | "hard";
}

export const quizQuestions: QuizQuestion[] = [
  // Arrival & Quarantine Questions
  {
    id: "q1",
    question: "On what date did José Rizal first arrive in America?",
    options: [
      "April 28, 1888",
      "May 4, 1888",
      "April 15, 1888",
      "May 16, 1888",
    ],
    correctIndex: 0,
    explanation: "Rizal arrived in San Francisco aboard the SS Belgic on April 28, 1888, a Saturday morning.",
    category: "arrival",
    difficulty: "easy",
  },
  {
    id: "q2",
    question: "What was the name of the ship Rizal arrived on?",
    options: [
      "City of Rome",
      "SS Belgic",
      "RMS Oceanic",
      "SS Great Eastern",
    ],
    correctIndex: 1,
    explanation: "Rizal arrived aboard the SS Belgic from Japan. He later departed on the City of Rome.",
    category: "arrival",
    difficulty: "easy",
  },
  {
    id: "q3",
    question: "How many days was Rizal detained in quarantine in San Francisco?",
    options: [
      "3 days",
      "6 days",
      "10 days",
      "14 days",
    ],
    correctIndex: 1,
    explanation: "Rizal was quarantined for 6 days, from April 28 to May 4, 1888.",
    category: "quarantine",
    difficulty: "easy",
  },
  {
    id: "q4",
    question: "What was the real reason for the quarantine, according to Rizal?",
    options: [
      "A genuine cholera outbreak on the ship",
      "Standard procedure for all ships",
      "To prevent Chinese laborers from entering the US",
      "The captain requested it for safety",
    ],
    correctIndex: 2,
    explanation: "While officials claimed cholera concerns, Rizal recognized the quarantine was actually to enforce the Chinese Exclusion Act and prevent 643 Chinese laborers from entering.",
    category: "quarantine",
    difficulty: "medium",
  },
  {
    id: "q5",
    question: "What inconsistency did Rizal observe about the quarantine procedures?",
    options: [
      "White passengers were allowed to leave immediately",
      "700 bales of silk were unloaded without fumigation",
      "The ship was never actually inspected",
      "Both A and B",
    ],
    correctIndex: 3,
    explanation: "Rizal noted that while Asian passengers were detained, white passengers could leave, and valuable Chinese silk was unloaded without any fumigation—proving the quarantine wasn't really about disease.",
    category: "quarantine",
    difficulty: "medium",
  },
  // San Francisco Questions
  {
    id: "q6",
    question: "Where did Rizal stay in San Francisco?",
    options: [
      "St. Francis Hotel",
      "Palace Hotel",
      "Mark Hopkins Hotel",
      "Fairmont Hotel",
    ],
    correctIndex: 1,
    explanation: "Rizal stayed at the Palace Hotel, one of the finest hotels in America, at $4 per day.",
    category: "cities",
    difficulty: "easy",
  },
  {
    id: "q7",
    question: "How much did Rizal pay per day at his San Francisco hotel?",
    options: [
      "$2",
      "$4",
      "$6",
      "$10",
    ],
    correctIndex: 1,
    explanation: "The Palace Hotel cost $4 per day in 1888, which is approximately $130 in today's money.",
    category: "cities",
    difficulty: "medium",
  },
  {
    id: "q8",
    question: "What street did Rizal call 'the best street in the city'?",
    options: [
      "Broadway",
      "Fifth Avenue",
      "Market Street",
      "Lombard Street",
    ],
    correctIndex: 2,
    explanation: "Rizal walked down Market Street in San Francisco and described it as 'the best street in the city.'",
    category: "cities",
    difficulty: "medium",
  },
  // Train Journey Questions
  {
    id: "q9",
    question: "How did Rizal travel from San Francisco to Oakland?",
    options: [
      "By train",
      "By ferry",
      "By horse carriage",
      "By walking across a bridge",
    ],
    correctIndex: 1,
    explanation: "Rizal crossed San Francisco Bay by ferry to reach Oakland, where he boarded the transcontinental railroad. The Bay Bridge wasn't built until 1936.",
    category: "train",
    difficulty: "easy",
  },
  {
    id: "q10",
    question: "In which Nevada city did Rizal have breakfast, calling it 'The Biggest Little City in the World'?",
    options: [
      "Las Vegas",
      "Carson City",
      "Reno",
      "Elko",
    ],
    correctIndex: 2,
    explanation: "Rizal had breakfast in Reno, Nevada, and called it 'The Biggest Little City in the World'—a nickname that later became the city's official slogan.",
    category: "train",
    difficulty: "medium",
  },
  {
    id: "q11",
    question: "What impressed Rizal about Utah?",
    options: [
      "The Great Salt Lake",
      "The Mormon settlers' irrigation and industry",
      "The gold mines",
      "The wildlife",
    ],
    correctIndex: 1,
    explanation: "Rizal was impressed by what the Mormon settlers had accomplished, noting that with good irrigation, the desert 'could be a paradise.'",
    category: "train",
    difficulty: "medium",
  },
  {
    id: "q12",
    question: "What did Rizal compare the Missouri River to?",
    options: [
      "The Nile River",
      "The Thames River",
      "The Pasig River",
      "The Rhine River",
    ],
    correctIndex: 2,
    explanation: "Rizal described the Missouri River as 'twice as wide as the Pasig River,' consistently relating foreign places to familiar Philippine landmarks.",
    category: "train",
    difficulty: "easy",
  },
  {
    id: "q13",
    question: "What did Rizal observe outside tobacco stores in Chicago?",
    options: [
      "American flags",
      "Wooden Indian (Native American) figures",
      "Pictures of presidents",
      "Tobacco plants",
    ],
    correctIndex: 1,
    explanation: "Rizal noticed that every tobacco store in Chicago displayed a wooden Indian figure outside, and each one was different. He saw this as another example of American contradiction—commercializing Indigenous imagery while marginalizing Indigenous peoples.",
    category: "cities",
    difficulty: "medium",
  },
  // Niagara Falls Questions
  {
    id: "q14",
    question: "From which side did Rizal view Niagara Falls?",
    options: [
      "The American side",
      "The Canadian side",
      "Both sides equally",
      "From a boat in the river",
    ],
    correctIndex: 1,
    explanation: "Rizal crossed into Canada and spent several hours examining the falls from different viewpoints on the Canadian side.",
    category: "cities",
    difficulty: "easy",
  },
  {
    id: "q15",
    question: "How did Rizal describe Niagara Falls?",
    options: [
      "The most beautiful place on Earth",
      "The grandest cascade he had ever seen",
      "Disappointing compared to his expectations",
      "Similar to waterfalls in the Philippines",
    ],
    correctIndex: 1,
    explanation: "Rizal called Niagara Falls 'imposing' and 'majestic'—the grandest cascade he had ever seen.",
    category: "cities",
    difficulty: "easy",
  },
  {
    id: "q16",
    question: "What did Rizal say about the falls in Los Baños compared to Niagara?",
    options: [
      "They were much smaller",
      "They were 'prettier and more mysterious'",
      "They couldn't compare to Niagara",
      "He didn't make any comparison",
    ],
    correctIndex: 1,
    explanation: "Even while admiring Niagara, Rizal wrote that the falls in Los Baños, Philippines, were 'prettier and more mysterious'—showing his deep attachment to his homeland.",
    category: "cities",
    difficulty: "hard",
  },
  // New York Questions
  {
    id: "q17",
    question: "What did Rizal call New York City?",
    options: [
      "The City of Dreams",
      "The Big Apple",
      "The Big Town",
      "The Great Metropolis",
    ],
    correctIndex: 2,
    explanation: "Rizal referred to New York as 'the big town' when he arrived on May 13, 1888.",
    category: "cities",
    difficulty: "medium",
  },
  {
    id: "q18",
    question: "Where did Rizal stay in New York?",
    options: [
      "Waldorf Hotel",
      "Fifth Avenue Hotel",
      "Plaza Hotel",
      "Astor House",
    ],
    correctIndex: 1,
    explanation: "Rizal lodged at the Fifth Avenue Hotel, one of the most prestigious hotels in New York City at the time.",
    category: "cities",
    difficulty: "medium",
  },
  {
    id: "q19",
    question: "Which American historical figure did Rizal greatly admire?",
    options: [
      "Abraham Lincoln",
      "Benjamin Franklin",
      "George Washington",
      "Thomas Jefferson",
    ],
    correctIndex: 2,
    explanation: "Rizal visited Washington's memorial and wrote that Washington was 'a great man who, in my opinion, had no equal in this country.'",
    category: "cities",
    difficulty: "easy",
  },
  {
    id: "q20",
    question: "How old was the Statue of Liberty when Rizal saw it?",
    options: [
      "Brand new (just completed)",
      "2 years old",
      "10 years old",
      "20 years old",
    ],
    correctIndex: 1,
    explanation: "The Statue of Liberty was dedicated in October 1886, making it only about 2 years old when Rizal visited in May 1888.",
    category: "cities",
    difficulty: "hard",
  },
  // Departure Questions
  {
    id: "q21",
    question: "On what ship did Rizal depart from New York?",
    options: [
      "SS Belgic",
      "City of Rome",
      "RMS Britannic",
      "SS Amerika",
    ],
    correctIndex: 1,
    explanation: "Rizal sailed from New York to Liverpool aboard the City of Rome, then the second-largest ship in the world.",
    category: "departure",
    difficulty: "easy",
  },
  {
    id: "q22",
    question: "Where was Rizal headed when he left New York?",
    options: [
      "Paris, France",
      "Madrid, Spain",
      "Liverpool, England",
      "Hamburg, Germany",
    ],
    correctIndex: 2,
    explanation: "Rizal sailed to Liverpool, England, from where he would travel to London to research at the British Museum.",
    category: "departure",
    difficulty: "easy",
  },
  {
    id: "q23",
    question: "How many total days did Rizal spend in America?",
    options: [
      "12 days",
      "18 days",
      "21 days",
      "30 days",
    ],
    correctIndex: 1,
    explanation: "Rizal spent 18 days in America, from April 28 to May 16, 1888.",
    category: "general",
    difficulty: "easy",
  },
  // General Questions
  {
    id: "q24",
    question: "Who was the US President during Rizal's visit?",
    options: [
      "Chester Arthur",
      "Grover Cleveland",
      "Benjamin Harrison",
      "William McKinley",
    ],
    correctIndex: 1,
    explanation: "Grover Cleveland was the 22nd President of the United States during Rizal's 1888 visit.",
    category: "general",
    difficulty: "hard",
  },
  {
    id: "q25",
    question: "What famous quote did Rizal write about America?",
    options: [
      "America is the land of opportunity for all",
      "America is the land par excellence of freedom but only for the whites",
      "America shows the world what democracy can achieve",
      "America is a young nation with an old soul",
    ],
    correctIndex: 1,
    explanation: "This observation, shared in a letter to Mariano Ponce, captured Rizal's complex impression of American democracy and its limitations.",
    category: "general",
    difficulty: "easy",
  },
];

// Helper functions
export function getQuestionsByCategory(category: QuizQuestion["category"]): QuizQuestion[] {
  return quizQuestions.filter((q) => q.category === category);
}

export function getQuestionsByDifficulty(difficulty: QuizQuestion["difficulty"]): QuizQuestion[] {
  return quizQuestions.filter((q) => q.difficulty === difficulty);
}

export function getRandomQuestions(count: number): QuizQuestion[] {
  const shuffled = [...quizQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, quizQuestions.length));
}

export function getBalancedQuiz(count: number): QuizQuestion[] {
  // Get a mix of difficulties
  const easy = getQuestionsByDifficulty("easy").sort(() => Math.random() - 0.5);
  const medium = getQuestionsByDifficulty("medium").sort(() => Math.random() - 0.5);
  const hard = getQuestionsByDifficulty("hard").sort(() => Math.random() - 0.5);

  const result: QuizQuestion[] = [];
  const easyCount = Math.ceil(count * 0.4);
  const mediumCount = Math.ceil(count * 0.4);
  const hardCount = count - easyCount - mediumCount;

  result.push(...easy.slice(0, easyCount));
  result.push(...medium.slice(0, mediumCount));
  result.push(...hard.slice(0, hardCount));

  return result.sort(() => Math.random() - 0.5);
}
