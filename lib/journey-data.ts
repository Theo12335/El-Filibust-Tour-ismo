// Day-by-day journey content for Rizal's 18-day USA transit
// April 28 - May 16, 1888

export interface JourneyDay {
  day: number;
  date: string;
  title: string;
  location: string;
  locationId: string;
  phase: "quarantine" | "san-francisco" | "train" | "niagara" | "new-york" | "departure";
  summary: string;
  narrative: string;
  highlights: string[];
  rizalQuote?: {
    text: string;
    context: string;
  };
  historicalNote?: string;
  thenVsNow?: {
    location: string;
    description: string;
  };
  quizQuestion?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export const journeyDays: JourneyDay[] = [
  // Days 1-5: San Francisco Quarantine
  {
    day: 1,
    date: "April 28, 1888 (Saturday)",
    title: "Arrival in America",
    location: "San Francisco Harbor",
    locationId: "san-francisco",
    phase: "quarantine",
    summary: "Rizal arrives aboard the SS Belgic, only to face an unexpected detention.",
    narrative: `On a Saturday morning, José Rizal first glimpsed the shores of America from the deck of the steamer SS Belgic. After weeks at sea from Japan, he expected to set foot on the famous "land of freedom and democracy." Instead, his hopes were quickly dampened.

The ship was immediately placed under quarantine. Officials claimed there was a cholera epidemic in the Far East, but Rizal, with his keen medical eye and sharp social awareness, saw through this pretense. The real reason became clear: there were 643 Chinese laborers ("coolies") aboard, and American authorities wanted to prevent them from entering the country to protect white workers' jobs.

What struck Rizal as particularly unjust was the obvious contradiction: while human passengers were detained, 700 bales of valuable Chinese silk were unloaded from the ship without any fumigation. Disease, it seemed, only traveled with people, not with profitable goods.`,
    highlights: [
      "Arrived aboard SS Belgic from Japan",
      "Ship placed under quarantine immediately",
      "643 Chinese laborers detained to protect white workers",
      "700 bales of silk unloaded without fumigation",
    ],
    rizalQuote: {
      text: "America is the land par excellence of freedom but only for the whites.",
      context: "This observation, shared later with Mariano Ponce, was formed during these first moments in America.",
    },
    historicalNote: "The Chinese Exclusion Act of 1882 was in full effect, the first US law to restrict immigration based on race.",
  },
  {
    day: 2,
    date: "April 29, 1888 (Sunday)",
    title: "A Sunday in Quarantine",
    location: "San Francisco Harbor",
    locationId: "san-francisco",
    phase: "quarantine",
    summary: "Rizal observes the irony of American freedom while confined aboard the ship.",
    narrative: `Sunday dawned with the SS Belgic still anchored in the harbor. While church bells rang across San Francisco, Rizal remained confined with the other Asian passengers. The contrast was not lost on him—a day of rest and worship in a nation founded on liberty, yet he was treated as a potential threat simply because of his race.

From the deck, Rizal could see the city sprawling across the hills. He noted the energy of the place, the ships coming and going, the evident prosperity. Yet he also saw the sharp division: some passengers were free to come and go while others remained detained.

He spent the day writing, observing, and conversing with fellow passengers about their experiences. Many of the Chinese laborers had come hoping for work and a better life, only to face rejection at the very shores of opportunity.`,
    highlights: [
      "Observed San Francisco from the ship's deck",
      "Noted the contradiction between American ideals and reality",
      "Spent time writing and observing fellow passengers",
      "Reflected on the Chinese Exclusion Act's impact",
    ],
  },
  {
    day: 3,
    date: "April 30, 1888 (Monday)",
    title: "The Politics of Disease",
    location: "San Francisco Harbor",
    locationId: "san-francisco",
    phase: "quarantine",
    summary: "Rizal realizes the quarantine is politically, not medically, motivated.",
    narrative: `By the third day, Rizal's initial disappointment had crystallized into a clear understanding of American racial politics. With his medical training, he knew that the quarantine procedures were inconsistent with genuine disease prevention.

If cholera were truly the concern, why were goods being unloaded freely? Why were white passengers from the same ship treated differently? The answers pointed not to public health but to public policy—specifically, the desire to enforce the Chinese Exclusion Act under the guise of medical necessity.

Rizal documented these observations carefully. He was not simply a tourist passing through; he was a scientist, a writer, and a reformer. Every injustice he witnessed added to his understanding of how colonial and racial systems operated worldwide.`,
    highlights: [
      "Used medical knowledge to assess the quarantine",
      "Identified the political motivations behind the detention",
      "Documented observations about American racial politics",
      "Compared the situation to colonial oppression in the Philippines",
    ],
    quizQuestion: {
      question: "Why was the SS Belgic placed under quarantine?",
      options: [
        "A genuine cholera outbreak on the ship",
        "To prevent Chinese laborers from entering the US",
        "Standard procedure for all ships from Asia",
        "The captain requested it for passenger safety",
      ],
      correctIndex: 1,
      explanation: "While officials claimed cholera concerns, Rizal recognized it was actually to enforce the Chinese Exclusion Act and protect white workers from competition.",
    },
  },
  {
    day: 4,
    date: "May 1, 1888 (Tuesday)",
    title: "May Day in Captivity",
    location: "San Francisco Harbor",
    locationId: "san-francisco",
    phase: "quarantine",
    summary: "International Workers' Day finds Rizal still detained, reflecting on labor and freedom.",
    narrative: `May Day—International Workers' Day—arrived with Rizal still aboard the ship. The irony was rich: a day celebrating workers' rights in a nation that was simultaneously denying Chinese workers the right to work at all.

Rizal thought about labor in all its forms. In the Philippines, his countrymen toiled under Spanish colonial rule, their labor enriching a foreign power. Here in America, Chinese workers had built the transcontinental railroad that had connected the nation, only to be banned once the work was done.

He reflected on the universal struggle for dignity and fair treatment. Whether in Manila, Madrid, or San Francisco, the patterns of oppression were disturbingly similar.`,
    highlights: [
      "Reflected on May Day's significance while detained",
      "Considered the plight of Chinese railroad workers",
      "Drew parallels between American racism and Spanish colonialism",
      "Continued documenting his observations",
    ],
  },
  {
    day: 5,
    date: "May 2-3, 1888 (Wednesday-Thursday)",
    title: "Waiting for Freedom",
    location: "San Francisco Harbor",
    locationId: "san-francisco",
    phase: "quarantine",
    summary: "The final days of quarantine as Rizal awaits release.",
    narrative: `The quarantine stretched on. Rizal used the time productively, writing letters and reflecting on his journey so far. He had left Japan just weeks ago, where he had found much to admire in the Meiji reforms and Japanese culture. Now he faced a different kind of society—one that proclaimed liberty while practicing discrimination.

By May 3, word came that the quarantine would soon be lifted for passengers who were not Chinese laborers. The selective nature of the release only confirmed what Rizal had observed: this was never about disease but about excluding certain people while welcoming others.

Rizal prepared for his release, curious to see what America would show him once he walked its streets freely.`,
    highlights: [
      "Final days of the six-day quarantine",
      "Prepared for release to San Francisco",
      "Contrasted American treatment with his positive experiences in Japan",
      "Anticipated exploring the city",
    ],
    historicalNote: "The Palace Hotel, where Rizal would stay, was built in 1875 and was considered the largest hotel in the world at the time.",
  },
  {
    day: 6,
    date: "May 4, 1888 (Friday)",
    title: "Freedom in San Francisco",
    location: "San Francisco, Palace Hotel",
    locationId: "san-francisco",
    phase: "san-francisco",
    summary: "Released from quarantine, Rizal explores the city and stays at the famous Palace Hotel.",
    narrative: `On Friday afternoon, after six days of detention, Rizal was finally allowed to go ashore. He registered at the Palace Hotel, one of the finest hotels in America at $4 per day—a substantial sum that reflected his appreciation for comfort despite his limited resources.

The Palace Hotel was a marvel of modern engineering, with 755 rooms and a grand central courtyard. Rizal explored its opulent interiors, appreciating the material progress that America represented. But even as he admired the architecture, his recent experience remained fresh in his mind.

He walked down Market Street, which he called "the best street in the city." The energy of San Francisco impressed him—the commerce, the diversity, the evident ambition of its people. He observed Americans of all backgrounds going about their daily lives, though he also noted the clear social divisions.

The President of the United States at this time was Grover Cleveland, a Democrat who would later play a role in American expansionism.`,
    highlights: [
      "Released from quarantine on Friday afternoon",
      "Registered at the Palace Hotel ($4/day)",
      "Walked down Market Street, calling it 'the best street in the city'",
      "Observed American society and material progress",
    ],
    thenVsNow: {
      location: "Palace Hotel, San Francisco",
      description: "The Palace Hotel still stands today, rebuilt in 1909 after the earthquake, and remains a luxury landmark on Market Street.",
    },
    rizalQuote: {
      text: "Market Street is the best street in the city.",
      context: "Rizal's observation during his first day exploring San Francisco.",
    },
  },
  {
    day: 7,
    date: "May 5, 1888 (Saturday)",
    title: "Exploring San Francisco",
    location: "San Francisco",
    locationId: "san-francisco",
    phase: "san-francisco",
    summary: "A full day of exploration in San Francisco before the transcontinental journey.",
    narrative: `Rizal's second day in San Francisco was devoted to exploration. He walked the city's famous hills, observed the diverse neighborhoods, and marveled at the scale of American urban development.

He noted the energy and drive of the American people—their entrepreneurial spirit, their confidence, their material ambitions. The city was bustling with commerce, innovation, and possibility. It was easy to see why so many immigrants had crossed oceans to reach this place.

Yet Rizal also saw the other side: the treatment of non-whites, the segregation, the sharp inequalities that existed alongside the wealth. He observed how Chinese residents, despite contributing to the city's growth, were confined to their own quarter and treated as perpetual outsiders.

As evening approached, Rizal prepared for the next leg of his journey. Tomorrow he would board a train and cross the vast American continent, seeing sights that few Filipinos of his time would ever witness.`,
    highlights: [
      "Explored San Francisco's hills and neighborhoods",
      "Observed American entrepreneurial spirit",
      "Noted the treatment of Chinese residents",
      "Prepared for the transcontinental journey",
    ],
  },
  {
    day: 8,
    date: "May 6, 1888 (Sunday)",
    title: "Journey Begins",
    location: "Oakland to Sacramento",
    locationId: "oakland",
    phase: "train",
    summary: "Rizal begins his transcontinental rail journey from Oakland.",
    narrative: `On Sunday, May 6, Rizal left San Francisco, taking a ferry across the bay to Oakland. From there, he boarded the transcontinental railroad—one of the great engineering achievements of the 19th century—for his journey across America.

The train journey itself was a marvel. The transcontinental railroad had been completed just 19 years earlier in 1869, connecting the nation from coast to coast and opening up the vast interior to settlement and commerce. Rizal would experience firsthand what this engineering feat made possible.

That evening, he had supper in Sacramento, the capital of California, for 75 cents. As night fell, he settled into his coach seat for sleep, the train carrying him eastward through the darkness toward the Sierra Nevada mountains.`,
    highlights: [
      "Crossed San Francisco Bay by ferry to Oakland",
      "Boarded the transcontinental railroad",
      "Had 75-cent supper in Sacramento",
      "Slept in the train coach overnight",
    ],
    quizQuestion: {
      question: "How did Rizal travel from San Francisco to Oakland?",
      options: [
        "He walked across a bridge",
        "He took a ferry across the bay",
        "He rode in a horse-drawn carriage",
        "He took a smaller train connection",
      ],
      correctIndex: 1,
      explanation: "The Bay Bridge wasn't built until 1936. In 1888, travelers crossed San Francisco Bay by ferry to reach Oakland and the transcontinental railroad.",
    },
  },
  {
    day: 9,
    date: "May 7, 1888 (Monday)",
    title: "The Biggest Little City",
    location: "Reno, Nevada",
    locationId: "oakland",
    phase: "train",
    summary: "Rizal has breakfast in Reno as the train crosses Nevada's desert landscape.",
    narrative: `Monday morning found the train in Nevada, having crossed the Sierra Nevada mountains overnight. Rizal had breakfast in Reno, which he called "The Biggest Little City in the World"—a name that would later become the city's official slogan.

The Nevada landscape was starkly different from anything Rizal had seen before. The vast desert stretched to the horizon, punctuated by rugged mountains and sage brush. It was a land of extremes—hot days, cold nights, and an immensity that dwarfed human presence.

As the train continued eastward, Rizal observed the small settlements that dotted the landscape, outposts of civilization in the wilderness. He marveled at the ambition that had driven people to build a railroad through such challenging terrain.`,
    highlights: [
      "Breakfast in Reno, Nevada",
      "Called it 'The Biggest Little City in the World'",
      "Observed the vast Nevada desert",
      "Marveled at the railroad's engineering achievement",
    ],
  },
  {
    day: 10,
    date: "May 8, 1888 (Tuesday)",
    title: "Mormon Country",
    location: "Ogden & Salt Lake City, Utah",
    locationId: "oakland",
    phase: "train",
    summary: "Rizal passes through Utah, impressed by Mormon industry and irrigation.",
    narrative: `On Tuesday, the train reached Utah Territory. Rizal passed through Ogden and glimpsed Salt Lake City in the distance. He was impressed by what the Mormon settlers had accomplished—transforming a desert into productive farmland through systematic irrigation and hard work.

Rizal noted that with good irrigation, the desert could be "a paradise." This observation reflected his scientific mind and his interest in agricultural development—something he believed could also transform the Philippines if colonial policies allowed it.

The Mormon experience also interested him as an example of a persecuted religious community that had built their own society in the wilderness. Like Filipinos under Spanish rule, they had faced discrimination and sought a place where they could live according to their own beliefs.`,
    highlights: [
      "Passed through Ogden and Salt Lake City",
      "Impressed by Mormon irrigation and industry",
      "Noted that with irrigation, the desert 'could be a paradise'",
      "Observed how a persecuted community built their own society",
    ],
    rizalQuote: {
      text: "With good irrigation, this desert could be a paradise.",
      context: "Rizal's observation on Utah's potential, reflecting his interest in agricultural development.",
    },
  },
  {
    day: 11,
    date: "May 9, 1888 (Wednesday)",
    title: "Colorado Contrasts",
    location: "Colorado",
    locationId: "oakland",
    phase: "train",
    summary: "Rizal wakes to snow and pine trees in Colorado, but has a negative encounter.",
    narrative: `Wednesday morning brought a dramatic change in landscape. Rizal woke to find the train passing through Colorado's mountains, with snow on the ground and pine trees covering the slopes. It was a stark contrast to the deserts of Nevada and Utah.

The natural beauty impressed him, but his experience in Colorado was marred by an unpleasant encounter. A porter attempted to overcharge him—a common scam practiced on foreign travelers. The incident reminded Rizal that exploitation was not limited to colonial systems; it existed wherever people saw an opportunity to take advantage of others.

Despite this negative experience, Rizal continued to document the changing landscapes and his observations of American society. The journey was providing him with a comprehensive view of this vast nation.`,
    highlights: [
      "Woke to snow and pine trees in Colorado",
      "Admired the mountain scenery",
      "Had negative experience with an overcharging porter",
      "Observed how travelers could be exploited",
    ],
  },
  {
    day: 12,
    date: "May 10, 1888 (Thursday)",
    title: "The Great Plains",
    location: "Nebraska & Omaha",
    locationId: "oakland",
    phase: "train",
    summary: "Rizal crosses Nebraska and compares the Missouri River to the Pasig.",
    narrative: `The train continued eastward across Nebraska, which Rizal described as "a vast and plain country." The landscape was dramatically different from the mountains—an endless expanse of grassland stretching to the horizon.

When the train crossed the Missouri River at Omaha, Rizal made one of his characteristic comparisons to home: the river was "twice as wide as the Pasig River." Throughout his travels, he consistently related foreign places to familiar Philippine landmarks, showing how his homeland was never far from his thoughts.

Omaha was a bustling frontier city, a gateway to the West. Rizal observed the commercial activity, the cattle industry, and the general energy of American expansion. The nation was growing rapidly, its population moving westward, its industries expanding.`,
    highlights: [
      "Crossed Nebraska's 'vast and plain country'",
      "Reached Omaha and crossed the Missouri River",
      "Compared Missouri to Pasig: 'twice as wide'",
      "Observed the bustle of a frontier city",
    ],
    rizalQuote: {
      text: "The Missouri River is twice as wide as the Pasig River.",
      context: "Rizal consistently related his foreign experiences to familiar Philippine references.",
    },
  },
  {
    day: 13,
    date: "May 11, 1888 (Friday)",
    title: "The Windy City",
    location: "Chicago",
    locationId: "chicago",
    phase: "train",
    summary: "Rizal passes through Chicago, observing the wooden Indian figures at tobacco stores.",
    narrative: `Friday brought the train to Chicago, the great industrial city of the Midwest. Rizal passed through during what would prove to be a transformative era for the city—just five years later, it would host the World's Columbian Exposition.

What caught Rizal's attention were the wooden Indian (Native American) figures displayed outside every tobacco store, each one different from the others. These "cigar store Indians" were a common sight in 19th-century America, used as advertisements for tobacco shops.

The ubiquity of these figures struck Rizal as another American contradiction. Native Americans had been displaced, confined to reservations, and largely marginalized from mainstream society, yet their images were everywhere, commercialized and turned into advertising tools. It was another example of how America both celebrated and exploited the peoples it had dispossessed.`,
    highlights: [
      "Passed through Chicago on the train",
      "Observed wooden Indian figures at tobacco stores",
      "Each figure was different from the others",
      "Noted the commercialization of Native American imagery",
    ],
    quizQuestion: {
      question: "What did Rizal particularly notice outside tobacco stores in Chicago?",
      options: [
        "Large American flags",
        "Wooden Indian (Native American) figures",
        "Pictures of the President",
        "Advertisements for train travel",
      ],
      correctIndex: 1,
      explanation: "'Cigar store Indians' were common advertising fixtures in 19th-century America. Rizal noted that each one was different and saw it as another contradiction in American treatment of Indigenous peoples.",
    },
  },
  {
    day: 14,
    date: "May 12, 1888 (Saturday)",
    title: "The Grandest Cascade",
    location: "Niagara Falls",
    locationId: "niagara-falls",
    phase: "niagara",
    summary: "Rizal visits Niagara Falls and is deeply impressed, though he thinks of home.",
    narrative: `On Saturday, Rizal left the train to visit Niagara Falls, crossing into Canada for the experience. He spent several hours examining the falls from different viewpoints on the Canadian side, and the experience left a deep impression.

Rizal described Niagara as "imposing" and "majestic"—the grandest cascade he had ever seen. The power of the water, the mist rising into the air, the thundering sound that filled the surroundings—all of it spoke to him of nature's sublime force.

Yet even in the face of such grandeur, Rizal's thoughts turned to home. He wrote that the falls in Los Baños, Philippines, were "prettier and more mysterious." This was not simply homesickness but a genuine appreciation for his homeland's natural beauty. For Rizal, no foreign wonder could entirely eclipse the Philippines in his heart.`,
    highlights: [
      "Crossed into Canada to view Niagara Falls",
      "Spent several hours at different viewpoints",
      "Called it 'imposing' and 'majestic'",
      "Said Los Baños falls were 'prettier and more mysterious'",
    ],
    thenVsNow: {
      location: "Niagara Falls",
      description: "Niagara Falls remains one of North America's most visited natural wonders, though tourism infrastructure has expanded dramatically since 1888.",
    },
    rizalQuote: {
      text: "Niagara Falls is the grandest cascade I have ever seen, though the falls in Los Baños are prettier and more mysterious.",
      context: "Even while admiring foreign wonders, Rizal's heart remained with the Philippines.",
    },
  },
  {
    day: 15,
    date: "May 13, 1888 (Sunday)",
    title: "The Big Town",
    location: "New York City",
    locationId: "new-york",
    phase: "new-york",
    summary: "Rizal arrives in New York City, which he calls 'the big town.'",
    narrative: `On Sunday morning, May 13, 1888, José Rizal arrived in New York City—"the big town," as he called it. He had traveled through Albany along the Hudson River, which he thought was beautiful but "lonelier than the Pasig."

Rizal checked into the Fifth Avenue Hotel, one of the most prestigious hotels in the city at the time. From here, he would spend the next three days exploring America's largest city before sailing to Europe.

New York was overwhelming in its scale and energy. The city was a forest of buildings, a maze of streets, a cacophony of commerce and culture. It represented everything America aspired to be—wealthy, powerful, modern, and ambitious. For Rizal, it was the culmination of his transcontinental journey.`,
    highlights: [
      "Arrived in New York on Sunday morning",
      "Called it 'the big town'",
      "Stayed at the Fifth Avenue Hotel",
      "Found the Hudson River 'lonelier than the Pasig'",
    ],
  },
  {
    day: 16,
    date: "May 14, 1888 (Monday)",
    title: "Washington's Memorial",
    location: "New York City",
    locationId: "new-york",
    phase: "new-york",
    summary: "Rizal visits the Washington memorial and reflects on American independence.",
    narrative: `Monday was devoted to sightseeing in New York. Rizal visited the memorial to George Washington, the founding father who had led the American Revolution and became the first President. The experience moved him deeply.

Rizal wrote to his friend Mariano Ponce that Washington was "a great man who, in my opinion, had no equal in this country." For Rizal, Washington represented the ideal of leadership—someone who fought for his country's freedom yet refused to become a tyrant when he had the power to do so.

The comparison to the Philippines was implicit but clear. Rizal dreamed of Filipino independence, and Washington's example showed what principled leadership could achieve. The American Revolution proved that colonial powers could be resisted, that independence was possible.`,
    highlights: [
      "Visited George Washington's memorial",
      "Deeply impressed by Washington's leadership",
      "Called him 'a great man who had no equal in this country'",
      "Reflected on lessons for Philippine independence",
    ],
    rizalQuote: {
      text: "Washington was a great man who, in my opinion, had no equal in this country.",
      context: "Rizal's admiration for Washington reflected his own dreams for Philippine independence.",
    },
  },
  {
    day: 17,
    date: "May 15, 1888 (Tuesday)",
    title: "Liberty's Light",
    location: "New York City",
    locationId: "new-york",
    phase: "new-york",
    summary: "Rizal sees the Statue of Liberty, only two years old at the time.",
    narrative: `On Tuesday, Rizal visited one of America's newest and most symbolic landmarks: the Statue of Liberty. The statue had been dedicated only two years earlier, in October 1886, making it a fresh symbol of American ideals.

Standing before Lady Liberty, Rizal would have seen the inscription (though not yet the famous poem by Emma Lazarus, which wasn't added until 1903): "Liberty Enlightening the World." The statue was a gift from France, commemorating the alliance between the two nations during the American Revolution.

For Rizal, the statue was both inspiring and ironic. America proclaimed liberty while practicing discrimination. The statue welcomed immigrants while Chinese were being excluded. Yet the ideal itself—freedom as a universal aspiration—resonated deeply with his own hopes for the Philippines.

This was Rizal's last full day in America. Tomorrow he would sail for Europe, carrying with him a complex portrait of this young nation.`,
    highlights: [
      "Visited the Statue of Liberty (only 2 years old)",
      "Reflected on American ideals vs. reality",
      "Prepared for departure to Europe",
      "Final exploration of New York City",
    ],
    thenVsNow: {
      location: "Statue of Liberty",
      description: "The Statue of Liberty remains America's most iconic symbol of freedom. When Rizal saw it in 1888, it was brand new, standing only since 1886.",
    },
  },
  {
    day: 18,
    date: "May 16, 1888 (Wednesday)",
    title: "Farewell to America",
    location: "New York Harbor",
    locationId: "new-york",
    phase: "departure",
    summary: "Rizal departs New York aboard the City of Rome, bound for Liverpool.",
    narrative: `On Wednesday, May 16, 1888, José Rizal's 18-day American journey came to an end. He boarded the City of Rome, then the second-largest ship in the world, bound for Liverpool, England.

As the ship pulled away from New York Harbor, Rizal would have seen the Statue of Liberty receding in the distance. He was leaving behind a nation of contradictions—a land that proclaimed freedom while practicing discrimination, that welcomed some immigrants while excluding others, that celebrated progress while dispossessing native peoples.

Yet Rizal also carried positive impressions: the material progress, the energy of the people, the natural beauty of the land, the inspiring example of George Washington. America was neither simply good nor bad; it was complex, like all nations.

His next destination was London, where he would spend months in the British Museum researching Philippine history. The American chapter was closed, but its lessons would inform his thinking for years to come.`,
    highlights: [
      "Departed on the City of Rome (second-largest ship in the world)",
      "Sailed for Liverpool, England",
      "Concluded 18-day American transit",
      "Carried complex impressions of America",
    ],
    quizQuestion: {
      question: "What was the name of the ship Rizal took from New York to Liverpool?",
      options: [
        "SS Belgic",
        "City of Rome",
        "RMS Oceanic",
        "SS Great Eastern",
      ],
      correctIndex: 1,
      explanation: "The City of Rome was then the second-largest ship in the world. Rizal arrived in America on the SS Belgic but departed on the larger City of Rome.",
    },
  },
];

// Phase information for grouping
export const journeyPhases = {
  quarantine: {
    name: "San Francisco Quarantine",
    days: [1, 2, 3, 4, 5],
    description: "Six days of detention while authorities enforced the Chinese Exclusion Act under the guise of health concerns.",
  },
  "san-francisco": {
    name: "San Francisco Freedom",
    days: [6, 7],
    description: "Two days exploring the city after release from quarantine.",
  },
  train: {
    name: "Transcontinental Journey",
    days: [8, 9, 10, 11, 12, 13],
    description: "Week-long train journey across America from Oakland to New York.",
  },
  niagara: {
    name: "Niagara Falls",
    days: [14],
    description: "A day trip to see 'the grandest cascade' from the Canadian side.",
  },
  "new-york": {
    name: "New York City",
    days: [15, 16, 17],
    description: "Three days in 'the big town,' visiting Washington's memorial and the Statue of Liberty.",
  },
  departure: {
    name: "Departure",
    days: [18],
    description: "Sailing from New York to Liverpool aboard the City of Rome.",
  },
};

// Helper function to get day by number
export function getJourneyDay(dayNumber: number): JourneyDay | undefined {
  return journeyDays.find((d) => d.day === dayNumber);
}

// Helper function to get days by phase
export function getDaysByPhase(phase: JourneyDay["phase"]): JourneyDay[] {
  return journeyDays.filter((d) => d.phase === phase);
}

// Helper function to get phase info
export function getPhaseInfo(phase: JourneyDay["phase"]) {
  return journeyPhases[phase];
}
