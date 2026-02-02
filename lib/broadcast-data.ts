// News Broadcast Script: "The Rizal-ity Check"
// A news reporting format for Rizal's American journey

export interface Anchor {
  id: string;
  name: string;
  role: "anchor1" | "anchor2";
  avatar?: string;
}

export interface Reporter {
  id: string;
  name: string;
  bureau: string;
  location: string;
  avatar?: string;
}

export interface BroadcastSegment {
  id: string;
  type: "intro" | "bureau" | "transition" | "closing";
  bureau?: string;
  title: string;
  subtitle?: string;
  focus?: string;
  locationId: string;
  speakers: {
    role: "anchor1" | "anchor2" | "reporter1" | "reporter2";
    name: string;
    dialogue: string;
    emphasis?: string[]; // Words to highlight
  }[];
  keyInsights: {
    category: "Political Growth" | "Intellectual Growth" | "Personal Growth" | "Nationalist Ideas" | "Experience" | "Idea";
    insight: string;
  }[];
  historicalFacts?: string[];
  dateRange?: string;
  interactivePrompt?: string;
}

export const showTitle = "The Rizal-ity Check";
export const showSubtitle = "A Special Report on Dr. Jose Rizal's 1888 American Tour";
export const showTagline = "19 Days That Shaped a Revolutionary";

export const anchors: Anchor[] = [
  {
    id: "anchor1",
    name: "Maria Santos",
    role: "anchor1",
  },
  {
    id: "anchor2",
    name: "Juan dela Cruz",
    role: "anchor2",
  },
];

export const reporters: Reporter[] = [
  {
    id: "reporter1-ca",
    name: "Ana Reyes",
    bureau: "California Bureau",
    location: "San Francisco",
  },
  {
    id: "reporter2-ca",
    name: "Carlos Mendoza",
    bureau: "California Bureau",
    location: "San Francisco",
  },
  {
    id: "reporter3-heartland",
    name: "Elena Torres",
    bureau: "Heartland Bureau",
    location: "Nevada to Nebraska",
  },
  {
    id: "reporter4-heartland",
    name: "Miguel Santos",
    bureau: "Heartland Bureau",
    location: "Nevada to Nebraska",
  },
  {
    id: "reporter5-chicago",
    name: "Rosa Fernandez",
    bureau: "Chicago Bureau",
    location: "Chicago",
  },
  {
    id: "reporter6-chicago",
    name: "Pedro Villanueva",
    bureau: "Chicago Bureau",
    location: "Chicago",
  },
  {
    id: "reporter7-niagara",
    name: "Carmen Delgado",
    bureau: "Niagara Bureau",
    location: "Niagara Falls",
  },
  {
    id: "reporter8-niagara",
    name: "Jose Martinez",
    bureau: "Niagara Bureau",
    location: "Niagara Falls",
  },
  {
    id: "reporter9-ny",
    name: "Isabel Cruz",
    bureau: "New York Bureau",
    location: "New York City",
  },
  {
    id: "reporter10-ny",
    name: "Antonio Ramos",
    bureau: "New York Bureau",
    location: "New York City",
  },
];

export const broadcastSegments: BroadcastSegment[] = [
  // INTRO
  {
    id: "intro",
    type: "intro",
    title: "Opening",
    subtitle: "The Rizal-ity Check",
    locationId: "san-francisco",
    speakers: [
      {
        role: "anchor1",
        name: "Maria Santos",
        dialogue: "Good evening. Tonight we analyze Dr. Jose Rizal's 1888 American tour—not just as a vacation, but as a political awakening. Although the United States was known as a land of freedom and democracy, Rizal's first impression would be marked by a harsh reality.",
        emphasis: ["political awakening", "land of freedom"],
      },
      {
        role: "anchor2",
        name: "Juan dela Cruz",
        dialogue: "From April 28 to May 16, 1888, Rizal crossed the American continent. As a man who valued truth, he faithfully recorded what he saw and personally experienced. We now go to our field reporters to see how these 19 days transformed the man who would inspire a revolution.",
        emphasis: ["19 days", "valued truth", "revolution"],
      },
    ],
    keyInsights: [],
    dateRange: "April 28 - May 16, 1888",
  },

  // BUREAU 1: CALIFORNIA - SAN FRANCISCO
  {
    id: "bureau-california",
    type: "bureau",
    bureau: "California Bureau",
    title: "The Political Awakening",
    subtitle: "Quarantine, Discrimination, and First Impressions",
    focus: "The Belgic Quarantine and San Francisco Stay",
    locationId: "san-francisco",
    speakers: [
      {
        role: "reporter1",
        name: "Ana Reyes",
        dialogue: "Reporting from San Francisco. On April 28, 1888, Rizal arrived aboard the steamer Belgic—but his first experience wasn't the city. The ship was placed under quarantine for six days. Officials claimed there was a cholera epidemic, but Rizal discovered the truth: it was a political move to block 643 Chinese 'coolies' from entering America. While passengers were stuck, 700 bales of silk were unloaded without fumigation.",
        emphasis: ["April 28, 1888", "six days", "643 Chinese", "700 bales of silk"],
      },
      {
        role: "reporter2",
        name: "Carlos Mendoza",
        dialogue: "On May 4, Rizal was finally allowed ashore. He stayed at the Palace Hotel—$4 a day—and walked down Market Street, which he called 'the best street in the city.' He observed the material progress, the energy of the people. But this Political Awakening shaped him: even in this 'free' country, law could be weaponized for exclusion. He later wrote: 'America is the land par excellence of freedom but only for the whites.'",
        emphasis: ["May 4", "Palace Hotel", "Political Awakening", "freedom but only for the whites"],
      },
    ],
    keyInsights: [
      {
        category: "Political Growth",
        insight: "Democracy can be corrupted by racial prejudice",
      },
      {
        category: "Experience",
        insight: "Six-day quarantine, then Palace Hotel ($4/day)",
      },
      {
        category: "Idea",
        insight: "Law can be weaponized for exclusion",
      },
      {
        category: "Nationalist Ideas",
        insight: "\"America is the land par excellence of freedom but only for the whites\"",
      },
    ],
    historicalFacts: [
      "The Chinese Exclusion Act of 1882 was in full effect",
      "643 Chinese laborers ('coolies') were detained on the ship",
      "700 bales of silk were unloaded without fumigation",
      "Grover Cleveland was President of the United States",
      "Palace Hotel cost $4/day (about $130 today)",
      "Market Street was 'the best street in the city'",
    ],
    dateRange: "April 28 - May 6, 1888",
    interactivePrompt: "How would you feel if you were detained based on your race while valuable cargo was freely accepted?",
  },

  // BUREAU 2: THE HEARTLAND - TRANSCONTINENTAL JOURNEY
  {
    id: "bureau-heartland",
    type: "bureau",
    bureau: "Heartland Bureau",
    title: "The Intellectual Observer",
    subtitle: "Crossing the American Continent by Train",
    focus: "Comparing America's resources to the Philippines",
    locationId: "oakland",
    speakers: [
      {
        role: "reporter1",
        name: "Elena Torres",
        dialogue: "On Sunday, May 6, 1888, Rizal left San Francisco for Oakland by ferry, crossing San Francisco Bay. From Oakland, he boarded a train for the transcontinental journey. The next morning, May 7, he had breakfast in Reno, Nevada—a meal he recorded in his diary. On May 8, he passed through Utah, impressed by the Mormon settlements and beautiful scenery.",
        emphasis: ["May 6", "Oakland", "Reno, Nevada", "Utah"],
      },
      {
        role: "reporter2",
        name: "Miguel Santos",
        dialogue: "This journey shaped his Intellectual Growth. In Utah, he noted that with good irrigation, 'the desert could be a paradise.' On May 9 in Colorado, he woke to snow and pine trees—but also experienced a white porter who overcharged him, calling him 'a sort of thief.' By May 10, he reached Omaha, Nebraska, noting the Missouri River was 'twice as wide as the Pasig River.' He constantly compared foreign places to his homeland.",
        emphasis: ["Intellectual Growth", "desert could be a paradise", "thief", "twice as wide as the Pasig"],
      },
    ],
    keyInsights: [
      {
        category: "Intellectual Growth",
        insight: "A nation's strength lies in harnessing natural resources",
      },
      {
        category: "Experience",
        insight: "Overcharged by a 'thieving' white porter in Colorado",
      },
      {
        category: "Personal Growth",
        insight: "Individual character doesn't always match national image",
      },
      {
        category: "Idea",
        insight: "With proper development, any land can prosper",
      },
    ],
    historicalFacts: [
      "Rizal took a ferry from San Francisco to Oakland to board the train",
      "Breakfast in Reno cost about 75 cents",
      "He was impressed by Utah's Mormon irrigation: 'the desert a paradise'",
      "The Missouri River was 'twice as wide as the Pasig River'",
      "The transcontinental railroad was completed in 1869",
      "In Colorado, a white porter overcharged him",
    ],
    dateRange: "May 6 - May 10, 1888",
    interactivePrompt: "What natural resources does your country have, and how well are they being used?",
  },

  // BUREAU 3: CHICAGO
  {
    id: "bureau-chicago",
    type: "bureau",
    bureau: "Chicago Bureau",
    title: "The Social Critic",
    subtitle: "Materialism and the Indian Figures",
    focus: "Material progress vs. respect for all peoples",
    locationId: "chicago",
    speakers: [
      {
        role: "reporter1",
        name: "Rosa Fernandez",
        dialogue: "On May 11, 1888, Rizal passed through Chicago. He was fascinated by the city's commercial life—the endless bustle of factories and businesses. But one observation stood out: every tobacco store displayed an Indian figure outside, and each one was different.",
        emphasis: ["May 11, 1888", "commercial life", "Indian figure"],
      },
      {
        role: "reporter2",
        name: "Pedro Villanueva",
        dialogue: "This sparked his Personal Growth and social critique. America had displaced Native Americans, yet commercialized their images for trade. It was a contradiction: using the imagery of a people you had mistreated. Rizal saw what self-governance could achieve, but questioned the cost. He began forming the Idea that progress needs a social foundation that respects all people—not just the wealthy or the majority.",
        emphasis: ["displaced Native Americans", "commercialized their images", "social foundation", "respects all people"],
      },
    ],
    keyInsights: [
      {
        category: "Personal Growth",
        insight: "Envy of what self-governance could achieve",
      },
      {
        category: "Idea",
        insight: "Progress requires social foundation, not just industry",
      },
      {
        category: "Experience",
        insight: "Witnessed commercialization of Native American imagery",
      },
      {
        category: "Political Growth",
        insight: "A nation's treatment of minorities reveals its true character",
      },
    ],
    historicalFacts: [
      "Wooden Indian figures stood outside every tobacco store",
      "Each Indian figure was different—mass production hadn't standardized them yet",
      "Chicago would host the World's Columbian Exposition in 1893",
      "The city was a major industrial and commercial hub",
      "Native Americans had been displaced but their images were commercialized",
    ],
    dateRange: "May 11, 1888",
    interactivePrompt: "Can a nation be truly great if it doesn't respect all its people?",
  },

  // BUREAU 4: NIAGARA FALLS
  {
    id: "bureau-niagara",
    type: "bureau",
    bureau: "Niagara Bureau",
    title: "Nature's Grandeur",
    subtitle: "The Grandest Cascade and Thoughts of Home",
    focus: "Natural beauty and longing for the Philippines",
    locationId: "niagara-falls",
    speakers: [
      {
        role: "reporter1",
        name: "Carmen Delgado",
        dialogue: "On May 12, 1888, Rizal crossed into Canada to visit the famous Niagara Falls. He spent several hours examining the falls from different viewpoints on the Canadian side. The power of the water, the mist rising into the air, the thundering sound—all of it spoke to him of nature's sublime force.",
        emphasis: ["May 12, 1888", "Canada", "Niagara Falls", "sublime force"],
      },
      {
        role: "reporter2",
        name: "Jose Martinez",
        dialogue: "Rizal described Niagara Falls as 'imposing' and 'majestic'—the grandest cascade he had ever seen. But even here, surrounded by this natural wonder, his thoughts turned to home. He wrote that the falls in Los Banos, Philippines, were 'prettier and more mysterious.' This moment of Personal Growth revealed his deep attachment to his homeland, even while admiring foreign wonders.",
        emphasis: ["imposing", "majestic", "grandest cascade", "Los Banos", "prettier and more mysterious"],
      },
    ],
    keyInsights: [
      {
        category: "Experience",
        insight: "Visited Niagara Falls from the Canadian side",
      },
      {
        category: "Personal Growth",
        insight: "Even amid foreign wonders, his heart remained with the Philippines",
      },
      {
        category: "Intellectual Growth",
        insight: "Natural beauty exists everywhere—including at home",
      },
      {
        category: "Nationalist Ideas",
        insight: "Philippine landscapes can rival the world's greatest wonders",
      },
    ],
    historicalFacts: [
      "Rizal viewed the falls from the Canadian side",
      "He spent several hours examining the falls from different viewpoints",
      "He called Niagara 'the grandest cascade' he had ever seen",
      "He compared it to the falls in Los Banos, calling them 'prettier and more mysterious'",
      "On May 13, he traveled through Albany along the Hudson River",
      "He noted the Hudson was beautiful but 'lonelier than the Pasig'",
    ],
    dateRange: "May 12, 1888",
    interactivePrompt: "What natural wonder in your homeland would you compare to the world's most famous sites?",
  },

  // BUREAU 5: NEW YORK
  {
    id: "bureau-newyork",
    type: "bureau",
    bureau: "New York Bureau",
    title: "The Final Verdict",
    subtitle: "Liberty, Washington, and the Freedom Paradox",
    focus: "The contradiction of American freedom",
    locationId: "new-york",
    speakers: [
      {
        role: "reporter1",
        name: "Isabel Cruz",
        dialogue: "On Sunday morning, May 13, 1888, Rizal arrived in New York City—which he called 'the big town.' He stayed at the Fifth Avenue Hotel and spent three days visiting scenic and historical places. He was deeply moved by the memorial to George Washington, whom he admired greatly.",
        emphasis: ["May 13, 1888", "New York City", "Fifth Avenue Hotel", "George Washington"],
      },
      {
        role: "reporter2",
        name: "Antonio Ramos",
        dialogue: "Rizal wrote to his friend Ponce that Washington was 'a great man who, in his opinion, had no equal in this country.' He also saw the Statue of Liberty—only 2 years old at the time. On May 16, he departed for Liverpool on the City of Rome, then the second-largest ship in the world. His Final Verdict: America had the most advanced laws, but had not solved the problem of racial equality. True freedom must be for everyone, or it is not freedom at all.",
        emphasis: ["no equal in this country", "Statue of Liberty", "City of Rome", "racial equality", "true freedom must be for everyone"],
      },
    ],
    keyInsights: [
      {
        category: "Nationalist Ideas",
        insight: "Philippines should not simply copy America",
      },
      {
        category: "Idea",
        insight: "True freedom must be for everyone, or it is not freedom at all",
      },
      {
        category: "Experience",
        insight: "Deep admiration for Washington; disappointment in racial inequality",
      },
      {
        category: "Political Growth",
        insight: "Advanced laws mean nothing without justice for all",
      },
    ],
    historicalFacts: [
      "Rizal arrived in New York on Sunday morning, May 13, 1888",
      "He stayed at the Fifth Avenue Hotel",
      "The Statue of Liberty was only 2 years old (dedicated in 1886)",
      "He called Washington 'a great man who had no equal in this country'",
      "He departed on May 16 on the City of Rome to Liverpool",
      "The City of Rome was then the second-largest ship in the world",
      "His next destination was London to research Philippine history",
    ],
    dateRange: "May 13 - May 16, 1888",
    interactivePrompt: "What does true freedom mean to you?",
  },

  // CLOSING
  {
    id: "closing",
    type: "closing",
    title: "Closing Remarks",
    subtitle: "The Legacy of 19 Days",
    locationId: "new-york",
    speakers: [
      {
        role: "anchor1",
        name: "Maria Santos",
        dialogue: "And there you have it—19 days that shaped the thinking of a national hero. Rizal arrived in America with hope, experienced its contradictions firsthand, and left with a clearer vision. His good impressions: the material progress, the drive and energy of Americans, the natural beauty, and the opportunities for immigrants. But overshadowing all of this was one bad impression: the lack of racial equality.",
        emphasis: ["19 days", "material progress", "lack of racial equality"],
      },
      {
        role: "anchor2",
        name: "Juan dela Cruz",
        dialogue: "Two years later, in 1890, Rizal told Jose Alejandro his final verdict: 'America is the land par excellence of freedom but only for the whites.' His American journey taught him that no nation is perfect, that freedom must be fought for and protected, and that true independence means building a society that respects all its people. For The Rizal-ity Check, this has been a special report. Good night.",
        emphasis: ["only for the whites", "no nation is perfect", "freedom must be fought for", "respects all its people"],
      },
    ],
    keyInsights: [
      {
        category: "Political Growth",
        insight: "Freedom must be fought for and protected",
      },
      {
        category: "Nationalist Ideas",
        insight: "Build a society that respects all its people",
      },
      {
        category: "Idea",
        insight: "A country's greatness is hollow if it doesn't treat all races equally",
      },
    ],
    historicalFacts: [
      "In 1890, Rizal told Jose Alejandro his verdict on America",
      "Good impressions: material progress, American energy, natural beauty, opportunities",
      "Bad impression: lack of racial equality",
      "His famous quote: 'America is the land par excellence of freedom but only for the whites'",
    ],
  },
];

// Helper functions
export function getSegmentById(id: string): BroadcastSegment | undefined {
  return broadcastSegments.find((s) => s.id === id);
}

export function getBureauSegments(): BroadcastSegment[] {
  return broadcastSegments.filter((s) => s.type === "bureau");
}

export function getSegmentByLocation(locationId: string): BroadcastSegment | undefined {
  return broadcastSegments.find((s) => s.locationId === locationId && s.type === "bureau");
}
