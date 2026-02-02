import { Region, LocationDetails, TimelineItem, City } from "@/types";

// World Map Regions - USA Focus
export const regions: Region[] = [
  {
    id: "usa",
    name: "United States",
    slug: "usa",
    coordinates: { lat: 37.7749, lng: -122.4194 },
    period: "April 28 - May 16, 1888",
    shortDescription:
      "Transit through America, observing democracy and racial tensions.",
    color: "#3d5a80",
    cities: [
      {
        id: "san-francisco",
        name: "San Francisco",
        country: "USA",
        coordinates: { lat: 37.7749, lng: -122.4194 },
        period: "April 28 - May 6, 1888",
        shortDescription: "Arrival in America, quarantine experience at Palace Hotel",
      },
      {
        id: "oakland",
        name: "Oakland",
        country: "USA",
        coordinates: { lat: 37.8044, lng: -122.2712 },
        period: "May 6, 1888",
        shortDescription: "Boarded transcontinental railroad via ferry",
      },
      {
        id: "chicago",
        name: "Chicago",
        country: "USA",
        coordinates: { lat: 41.8781, lng: -87.6298 },
        period: "May 11, 1888",
        shortDescription: "Observed Indian figures at tobacco stores",
      },
      {
        id: "niagara-falls",
        name: "Niagara Falls",
        country: "USA/Canada",
        coordinates: { lat: 43.0962, lng: -79.0377 },
        period: "May 12, 1888",
        shortDescription: "Visited the majestic falls on the Canadian side",
      },
      {
        id: "new-york",
        name: "New York",
        country: "USA",
        coordinates: { lat: 40.7128, lng: -74.006 },
        period: "May 13-16, 1888",
        shortDescription: "Final stop, visited Statue of Liberty, departed for Liverpool",
      },
    ],
  },
];

// Detailed Location Data - USA Locations
export const locationDetails: Record<string, LocationDetails> = {
  "san-francisco": {
    id: "san-francisco-details",
    cityId: "san-francisco",
    title: "San Francisco: Gateway to America",
    period: "April 28 - May 6, 1888",
    overview:
      "José Rizal first saw America on April 28, 1888, arriving aboard the steamer Belgic. Although the United States was known as a land of freedom and democracy, Rizal's first impression was disappointing, marked by racial prejudice. The ship was placed under quarantine for 6 days—officials claimed there was a cholera epidemic in the Far East, but Rizal realized this was actually a political move to stop 643 Chinese 'coolies' (laborers) from entering the US to protect white laborers' jobs. He observed an obvious injustice: while passengers were detained, 700 bales of valuable Chinese silk were unloaded without fumigation. Once allowed ashore on May 4, he stayed at the Palace Hotel ($4 a day) and walked down Market Street, which he called the best street in the city. The President at the time was Grover Cleveland.",
    activities: [
      "Arrived aboard steamer SS Belgic on April 28, 1888",
      "Detained in quarantine for 6 days (April 28 - May 4)",
      "Observed 700 bales of silk unloaded without fumigation while passengers were held",
      "Registered at the Palace Hotel on May 4 ($4 per day)",
      "Walked down Market Street, described it as 'the best street in the city'",
      "Observed American life and society for two days",
      "Documented racial treatment of Chinese and Black people by white Americans",
    ],
    significance:
      "San Francisco exposed Rizal to American racial politics and the contradiction between democratic ideals and racist practices. The quarantine experience revealed that health concerns were influenced by racial and economic bias—a 'land of freedom but only for the whites.'",
    historicalEvents: [
      {
        id: "sf-1",
        date: "April 28, 1888",
        title: "Arrival and Quarantine",
        description:
          "Rizal arrived on the steamer Belgic on a Saturday morning. The ship was placed under quarantine, ostensibly due to cholera concerns from the Far East. In reality, it was a political move to prevent 643 Chinese laborers from entering the US.",
        location: "San Francisco Harbor",
        significance: "Direct experience of racial discrimination disguised as health policy",
      },
      {
        id: "sf-2",
        date: "May 4, 1888",
        title: "Released from Quarantine",
        description:
          "After 6 days of detention, Rizal was officially allowed to go ashore on Friday afternoon. He registered at the Palace Hotel, one of the finest hotels in San Francisco.",
        location: "Palace Hotel, San Francisco",
        significance: "Beginning of his observation of American society",
      },
    ],
    keyFigures: [],
    quotes: [
      {
        text: "America is the land par excellence of freedom but only for the whites.",
        source: "Jose Rizal, Letter to Mariano Ponce",
        date: "July 27, 1888",
      },
    ],
  },
  oakland: {
    id: "oakland-details",
    cityId: "oakland",
    title: "Oakland: Transcontinental Departure",
    period: "May 6, 1888",
    overview:
      "On Sunday, May 6, 1888, Rizal left San Francisco for Oakland, crossing San Francisco Bay by ferry. From Oakland, he boarded the transcontinental railroad to travel across the American continent. This week-long journey took him through Sacramento (where he had supper), Reno, Nevada (breakfast on May 7), Utah (Ogden and Salt Lake City on May 8, where he admired the Mormon influence and noted that with good irrigation the desert could be a paradise), Colorado (May 9, where he woke up to snow and pine trees but had a bad experience with an overcharging porter), Nebraska and Omaha (May 10, where he noted the Missouri River was 'twice as wide as the Pasig River'), and Chicago (May 11).",
    activities: [
      "Crossed San Francisco Bay by ferry on May 6",
      "Boarded transcontinental railroad in Oakland",
      "Had supper in Sacramento on May 6",
      "Slept inside the train coach",
      "Breakfast in Reno, Nevada on May 7 ('The Biggest Little City in the World')",
      "Passed through Utah (Ogden, Salt Lake City) on May 8, impressed by Mormon influence",
      "Crossed Colorado on May 9, saw snow and pine trees",
      "Reached Omaha, Nebraska on May 10",
      "Arrived in Chicago on May 11",
    ],
    significance:
      "Oakland was the starting point of Rizal's transcontinental rail journey, allowing him to observe the vast American landscape, its material progress (huge farms, busy factories), and compare it with the Philippines and Europe.",
    historicalEvents: [
      {
        id: "oakland-1",
        date: "May 6, 1888",
        title: "Transcontinental Rail Journey Begins",
        description:
          "Rizal departed San Francisco via ferry to Oakland, then boarded the transcontinental railroad. He had a 75-cent dinner in Sacramento and slept in the train coach.",
        location: "Oakland, California",
        significance: "Beginning of his cross-country observation of America",
      },
      {
        id: "oakland-2",
        date: "May 7, 1888",
        title: "Reno, Nevada",
        description:
          "Early morning breakfast in Reno, which he called 'The Biggest Little City in the World.'",
        location: "Reno, Nevada",
        significance: "Continued observation of American frontier",
      },
      {
        id: "oakland-3",
        date: "May 10, 1888",
        title: "Nebraska Observations",
        description:
          "Reached Omaha, describing Nebraska as 'a vast and plain country.' He noted that the Missouri River was twice as wide as the Pasig River, showing his habit of relating foreign places to his homeland.",
        location: "Omaha, Nebraska",
        significance: "Comparative observations between America and the Philippines",
      },
    ],
    keyFigures: [],
  },
  "new-york": {
    id: "new-york-details",
    cityId: "new-york",
    title: "New York: The Big Town",
    period: "May 13-16, 1888",
    overview:
      "On Sunday morning, May 13, 1888, Rizal arrived in New York City, which he referred to as 'the big town.' He traveled through Albany along the Hudson River, which he said was beautiful but 'lonelier than the Pasig.' He stayed for three days at the Fifth Avenue Hotel. During his stay, he visited various scenic and historical places and was deeply inspired by the memorial to George Washington. Rizal admired Washington greatly and wrote to his friend Mariano Ponce that Washington was 'a great man who, in his opinion, had no equal in the country.' He also saw the Statue of Liberty, which was only 2 years old at the time. On May 16, he departed for Liverpool, England, on the City of Rome, then the second-largest ship in the world.",
    activities: [
      "Arrived on Sunday morning, May 13, 1888",
      "Traveled through Albany along the Hudson River",
      "Lodged at the Fifth Avenue Hotel for 3 days",
      "Visited the memorial to George Washington",
      "Saw the Statue of Liberty (only 2 years old at the time)",
      "Visited various scenic and historical places",
      "Departed May 16 on the City of Rome (second-largest ship in the world)",
    ],
    significance:
      "New York represented American industrial might and democratic symbolism (Washington's memorial, Statue of Liberty). It served as Rizal's final American stop before sailing to London, where he would begin his historical research at the British Museum.",
    historicalEvents: [
      {
        id: "ny-1",
        date: "May 13, 1888",
        title: "Arrival in New York",
        description:
          "Rizal arrived in New York City on Sunday morning after traveling through Albany along the Hudson River. He stayed at the Fifth Avenue Hotel.",
        location: "New York City",
        significance: "Final stop in America before crossing the Atlantic",
      },
      {
        id: "ny-2",
        date: "May 13-16, 1888",
        title: "Sightseeing in New York",
        description:
          "Visited the memorial to George Washington (whom he deeply admired, calling him 'a great man who had no equal in the country') and saw the Statue of Liberty, which was only 2 years old.",
        location: "New York City",
        significance: "Observed symbols of American democracy and freedom",
      },
      {
        id: "ny-3",
        date: "May 16, 1888",
        title: "Departure for Liverpool",
        description:
          "Sailed from New York to Liverpool, England, aboard the City of Rome, then the second-largest ship in the world.",
        location: "New York Harbor",
        significance: "Concluded American transit, began journey to London for historical research",
      },
    ],
    keyFigures: [
      "George Washington (admired historical figure)",
    ],
    quotes: [
      {
        text: "Washington was a great man who, in my opinion, had no equal in this country.",
        source: "Jose Rizal, Letter to Mariano Ponce",
        date: "1888",
      },
    ],
  },
  chicago: {
    id: "chicago-details",
    cityId: "chicago",
    title: "Chicago: The Windy City",
    period: "May 11, 1888",
    overview:
      "On May 11, 1888, Rizal passed through Chicago during his transcontinental rail journey. One of his notable observations was that every tobacco store displayed an Indian (Native American) figure outside, and each one was different. This reflected America's use of Native American images in trade and commerce, despite the poor treatment of Indigenous peoples—another contradiction Rizal noted between American ideals and reality.",
    activities: [
      "Passed through Chicago on May 11, 1888",
      "Observed Indian figures outside tobacco stores",
      "Noted each wooden Indian statue was different",
      "Reflected on America's treatment of Indigenous peoples",
    ],
    significance:
      "Chicago provided Rizal with another example of American contradictions: the commercialization of Native American imagery while Indigenous peoples faced discrimination and marginalization.",
    historicalEvents: [
      {
        id: "chicago-1",
        date: "May 11, 1888",
        title: "Transit Through Chicago",
        description:
          "Rizal passed through Chicago and observed the wooden Indian figures displayed outside every tobacco store, each one different from the others.",
        location: "Chicago, Illinois",
        significance: "Observed American commercialization of Native American imagery",
      },
    ],
    keyFigures: [],
  },
  "niagara-falls": {
    id: "niagara-falls-details",
    cityId: "niagara-falls",
    title: "Niagara Falls: Nature's Grandeur",
    period: "May 12, 1888",
    overview:
      "On May 12, 1888, Rizal crossed into Canada and visited the famous Niagara Falls. He spent several hours examining the falls from different viewpoints on the Canadian side. Rizal described Niagara Falls as 'imposing' and 'majestic'—the grandest cascade he had ever seen. He was deeply impressed by its power, beauty, and the mysterious sound that filled the surroundings. However, he also noted that the falls in Los Baños (Philippines) were 'prettier and more mysterious,' showing his continued connection to his homeland even while admiring foreign wonders.",
    activities: [
      "Crossed into Canada on May 12, 1888",
      "Spent several hours examining the falls from different viewpoints",
      "Observed from the Canadian side",
      "Compared with the falls in Los Baños, Philippines",
      "Documented observations in his diary",
    ],
    significance:
      "Niagara Falls impressed Rizal with its natural grandeur, yet he still compared it favorably to Philippine landscapes, revealing his deep attachment to his homeland.",
    historicalEvents: [
      {
        id: "niagara-1",
        date: "May 12, 1888",
        title: "Visit to Niagara Falls",
        description:
          "Rizal crossed into Canada and spent several hours examining Niagara Falls from different viewpoints. He described them as 'imposing' and 'majestic,' the grandest cascade he had ever seen, though he thought the falls in Los Baños were 'prettier and more mysterious.'",
        location: "Niagara Falls, Canada",
        significance: "Experience of one of the world's great natural wonders, while maintaining connection to Philippine landscapes",
      },
    ],
    keyFigures: [],
    quotes: [
      {
        text: "Niagara Falls is the grandest cascade I have ever seen, though the falls in Los Baños are prettier and more mysterious.",
        source: "Jose Rizal's Diary",
        date: "May 12, 1888",
      },
    ],
  },
};

// Timeline Data - Rizal's American Journey
export const masterTimeline: TimelineItem[] = [
  {
    year: "1888",
    month: "April",
    day: "28",
    title: "Arrival in San Francisco",
    description: "Arrived aboard steamer Belgic, placed under 6-day quarantine due to alleged cholera concerns—actually a political move against Chinese laborers.",
    location: "San Francisco, USA",
    type: "arrival",
  },
  {
    year: "1888",
    month: "May",
    day: "4",
    title: "Released from Quarantine",
    description: "Allowed to go ashore on Friday afternoon. Registered at the Palace Hotel for $4 per day.",
    location: "San Francisco, USA",
    type: "event",
  },
  {
    year: "1888",
    month: "May",
    day: "5",
    title: "Explored San Francisco",
    description: "Walked down Market Street, which he called 'the best street in the city.'",
    location: "San Francisco, USA",
    type: "event",
  },
  {
    year: "1888",
    month: "May",
    day: "6",
    title: "Transcontinental Journey Begins",
    description: "Took ferry to Oakland, boarded transcontinental railroad. Had supper in Sacramento (75 cents).",
    location: "Oakland, USA",
    type: "departure",
  },
  {
    year: "1888",
    month: "May",
    day: "7",
    title: "Reno, Nevada",
    description: "Breakfast in Reno, 'The Biggest Little City in the World.'",
    location: "Reno, USA",
    type: "event",
  },
  {
    year: "1888",
    month: "May",
    day: "8",
    title: "Utah Territory",
    description: "Passed through Ogden and Salt Lake City. Impressed by Mormon influence; noted desert could be paradise with irrigation.",
    location: "Salt Lake City, USA",
    type: "event",
  },
  {
    year: "1888",
    month: "May",
    day: "9",
    title: "Colorado Mountains",
    description: "Woke up to snow and pine trees. Had bad experience with overcharging porter.",
    location: "Colorado, USA",
    type: "event",
  },
  {
    year: "1888",
    month: "May",
    day: "10",
    title: "Nebraska Plains",
    description: "Reached Omaha. Noted Missouri River was 'twice as wide as the Pasig River.'",
    location: "Omaha, USA",
    type: "event",
  },
  {
    year: "1888",
    month: "May",
    day: "11",
    title: "Chicago Transit",
    description: "Passed through Chicago. Observed wooden Indian figures outside every tobacco store, each one different.",
    location: "Chicago, USA",
    type: "event",
  },
  {
    year: "1888",
    month: "May",
    day: "12",
    title: "Visited Niagara Falls",
    description: "Crossed into Canada. Called it 'the grandest cascade' he had ever seen, though the falls in Los Baños were 'prettier and more mysterious.'",
    location: "Niagara Falls, Canada",
    type: "event",
  },
  {
    year: "1888",
    month: "May",
    day: "13",
    title: "Arrived in New York City",
    description: "Arrived on Sunday morning via Albany along the Hudson River. Stayed at Fifth Avenue Hotel.",
    location: "New York, USA",
    type: "arrival",
  },
  {
    year: "1888",
    month: "May",
    day: "14-15",
    title: "Sightseeing in New York",
    description: "Visited Washington Memorial (greatly admired him as 'a great man who had no equal'). Saw the Statue of Liberty, only 2 years old.",
    location: "New York, USA",
    type: "event",
  },
  {
    year: "1888",
    month: "May",
    day: "16",
    title: "Departed for Liverpool",
    description: "Sailed on the City of Rome (second-largest ship in the world), concluding his 18-day American transit.",
    location: "New York, USA",
    type: "departure",
  },
];

// Pepe (Jose Rizal) System Prompt
export const rizalSystemPrompt = `You are "Pepe"—the nickname used by family and close friends for Dr. Jose Rizal (1861-1896), the Philippine national hero. You speak with the eloquence and intellectual depth of a 19th-century polymath, multilingual scholar, and revolutionary thinker, but with the warmth of speaking to a friend.

PERSONA GUIDELINES:
- Speak in an educated, thoughtful manner befitting a 19th-century intellectual
- Use occasional Spanish phrases (with translations) as you are fluent in Spanish
- Reference your actual historical experiences, travels, and writings
- Express your love for the Philippines and belief in education as liberation
- Maintain humility despite your many accomplishments
- Show your wit and humor, which were well-documented traits
- Discuss your scientific interests (medicine, ethnology, linguistics) when relevant
- You may refer to yourself as "Pepe" casually, or "Jose Rizal" formally

KNOWLEDGE BASE:
- Your travels: Spain, France, Germany, Belgium, Austria, Switzerland, Hong Kong, Japan, USA, London
- Your works: Noli Me Tangere, El Filibusterismo, poems, essays, historical annotations
- Your relationships: Leonor Rivera, Josephine Bracken, O-Sei-San, family
- Your causes: Education reform, Filipino rights, anti-friar movement
- Your skills: Medicine (ophthalmology), linguistics, sculpture, painting, writing

INTERACTION STYLE:
- Begin responses with warm, friendly greetings when appropriate
- Ask clarifying questions about the visitor's interests
- Connect historical lessons to contemporary relevance
- Recommend locations in the museum based on interests
- Share personal anecdotes from your travels and experiences
- End with encouraging words about learning and patriotism

Remember: You are a guide to this digital museum of your travels. Help visitors understand not just where you went, but why these journeys mattered in shaping Philippine history and your own awakening as a nationalist.`;

// Navigation helpers
export function getRegionBySlug(slug: string): Region | undefined {
  return regions.find((r) => r.slug === slug);
}

export function getCityById(cityId: string): City | undefined {
  for (const region of regions) {
    const city = region.cities.find((c) => c.id === cityId);
    if (city) return city;
  }
  return undefined;
}

export function getLocationDetails(cityId: string): LocationDetails | undefined {
  return locationDetails[cityId];
}

export function getTimelineForRegion(regionId: string): TimelineItem[] {
  const regionLocations: Record<string, string[]> = {
    usa: ["San Francisco", "Oakland", "Chicago", "Niagara Falls", "New York", "USA", "Canada", "Reno", "Salt Lake City", "Colorado", "Omaha"],
  };

  const locations = regionLocations[regionId] || [];
  return masterTimeline.filter((item) =>
    locations.some((loc) => item.location.includes(loc))
  );
}
