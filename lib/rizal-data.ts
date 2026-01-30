import { Region, LocationDetails, TimelineItem, City } from "@/types";

// World Map Regions
export const regions: Region[] = [
  {
    id: "europe",
    name: "Europe",
    slug: "europe",
    coordinates: { lat: 48.8566, lng: 2.3522 },
    period: "1882-1891",
    shortDescription:
      "Where Rizal pursued his medical studies, wrote his famous novels, and joined the Propaganda Movement.",
    color: "#722f37",
    cities: [
      {
        id: "madrid",
        name: "Madrid",
        country: "Spain",
        coordinates: { lat: 40.4168, lng: -3.7038 },
        period: "1882-1885",
        shortDescription: "Medical studies at Universidad Central de Madrid",
      },
      {
        id: "barcelona",
        name: "Barcelona",
        country: "Spain",
        coordinates: { lat: 41.3851, lng: 2.1734 },
        period: "1882, 1883",
        shortDescription: "First stop in Spain, brief stays during studies",
      },
      {
        id: "paris",
        name: "Paris",
        country: "France",
        coordinates: { lat: 48.8566, lng: 2.3522 },
        period: "1885-1886",
        shortDescription:
          "Studied ophthalmology under Dr. Louis de Wecker",
      },
      {
        id: "heidelberg",
        name: "Heidelberg",
        country: "Germany",
        coordinates: { lat: 49.3988, lng: 8.6724 },
        period: "1886",
        shortDescription:
          "Advanced eye surgery training, completed Noli Me Tangere",
      },
      {
        id: "berlin",
        name: "Berlin",
        country: "Germany",
        coordinates: { lat: 52.52, lng: 13.405 },
        period: "1886-1887",
        shortDescription:
          "Published Noli Me Tangere, scientific research",
      },
    ],
  },
  {
    id: "hong-kong-macao",
    name: "Hong Kong & Macao",
    slug: "hong-kong-macao",
    coordinates: { lat: 22.3193, lng: 114.1694 },
    period: "1888, 1891-1892",
    shortDescription:
      "Transit point and later a base for his medical practice and revolutionary planning.",
    color: "#c9a227",
    cities: [
      {
        id: "hong-kong",
        name: "Hong Kong",
        country: "British Hong Kong",
        coordinates: { lat: 22.3193, lng: 114.1694 },
        period: "1888, 1891-1892",
        shortDescription:
          "Medical practice, planned return to Philippines",
      },
      {
        id: "macao",
        name: "Macao",
        country: "Portuguese Macao",
        coordinates: { lat: 22.1987, lng: 113.5439 },
        period: "1888",
        shortDescription: "Brief visit, observed Portuguese colonial life",
      },
    ],
  },
  {
    id: "usa",
    name: "United States",
    slug: "usa",
    coordinates: { lat: 37.7749, lng: -122.4194 },
    period: "April-May 1888",
    shortDescription:
      "Transit through America, observing democracy and racial tensions.",
    color: "#3d5a80",
    cities: [
      {
        id: "san-francisco",
        name: "San Francisco",
        country: "USA",
        coordinates: { lat: 37.7749, lng: -122.4194 },
        period: "April 1888",
        shortDescription: "Arrival in America, quarantine experience",
      },
      {
        id: "oakland",
        name: "Oakland",
        country: "USA",
        coordinates: { lat: 37.8044, lng: -122.2712 },
        period: "April 1888",
        shortDescription: "Boarded transcontinental railroad",
      },
      {
        id: "new-york",
        name: "New York",
        country: "USA",
        coordinates: { lat: 40.7128, lng: -74.006 },
        period: "May 1888",
        shortDescription: "Brief stay before sailing to Europe",
      },
    ],
  },
  {
    id: "japan",
    name: "Japan",
    slug: "japan",
    coordinates: { lat: 35.6762, lng: 139.6503 },
    period: "February-April 1888",
    shortDescription:
      "Admiration for Japanese culture, met Seiko Usui.",
    color: "#e63946",
    cities: [
      {
        id: "yokohama",
        name: "Yokohama",
        country: "Japan",
        coordinates: { lat: 35.4437, lng: 139.638 },
        period: "February 1888",
        shortDescription: "Arrival port, first impressions of Japan",
      },
      {
        id: "tokyo",
        name: "Tokyo",
        country: "Japan",
        coordinates: { lat: 35.6762, lng: 139.6503 },
        period: "February-April 1888",
        shortDescription:
          "Met Seiko Usui, studied Japanese progress",
      },
    ],
  },
  {
    id: "london",
    name: "London",
    slug: "london",
    coordinates: { lat: 51.5074, lng: -0.1278 },
    period: "1888-1889",
    shortDescription:
      "British Museum research, annotated Morga's Sucesos de las Islas Filipinas.",
    color: "#457b9d",
    cities: [
      {
        id: "london-city",
        name: "London",
        country: "England",
        coordinates: { lat: 51.5074, lng: -0.1278 },
        period: "1888-1889",
        shortDescription:
          "British Museum research, historical annotations",
      },
    ],
  },
];

// Detailed Location Data
export const locationDetails: Record<string, LocationDetails> = {
  madrid: {
    id: "madrid-details",
    cityId: "madrid",
    title: "Madrid: The Awakening",
    period: "1882-1885",
    overview:
      "Jose Rizal arrived in Madrid in 1882 to pursue medicine at the Universidad Central de Madrid. Here, he immersed himself in European liberal thought, joined Filipino student organizations, and began developing his nationalist consciousness. Madrid became the crucible where Rizal transformed from a brilliant student into a revolutionary thinker.",
    activities: [
      "Enrolled at Universidad Central de Madrid for medicine",
      "Studied Philosophy and Letters simultaneously",
      "Joined the Circulo Hispano-Filipino",
      "Wrote for La Solidaridad newspaper",
      "Attended tertulias (literary gatherings)",
      "Mastered multiple European languages",
    ],
    significance:
      "Madrid was where Rizal's political awakening occurred. Exposure to liberal European ideas and the contrast with Spanish colonial oppression in the Philippines crystallized his reform advocacy.",
    historicalEvents: [
      {
        id: "madrid-1",
        date: "November 3, 1882",
        title: "Arrival in Madrid",
        description:
          "Rizal arrived in Madrid after a month-long voyage from Manila via Barcelona.",
        location: "Madrid, Spain",
        significance: "Beginning of his European education and exposure to liberal ideas",
      },
      {
        id: "madrid-2",
        date: "1884",
        title: "Speech at Banquet for Luna and Hidalgo",
        description:
          "Delivered the famous 'Brindis' speech honoring Filipino painters Juan Luna and Felix Resurreccion Hidalgo.",
        location: "Restaurant Ingles, Madrid",
        significance:
          "Demonstrated Filipino intellectual capability and nationalist sentiment",
      },
    ],
    keyFigures: [
      "Marcelo H. del Pilar",
      "Graciano Lopez Jaena",
      "Juan Luna",
      "Felix Resurreccion Hidalgo",
      "Pedro Paterno",
    ],
    quotes: [
      {
        text: "He who does not know how to look back at where he came from will never get to his destination.",
        source: "Jose Rizal",
        date: "1882",
      },
    ],
  },
  paris: {
    id: "paris-details",
    cityId: "paris",
    title: "Paris: The City of Light",
    period: "1885-1886",
    overview:
      "In Paris, Rizal studied ophthalmology under the renowned Dr. Louis de Wecker at the Hôpital Lariboisière. Beyond medicine, he absorbed French culture, visited the Louvre, and witnessed the intellectual ferment of the French capital. Paris refined his worldview and artistic sensibilities.",
    activities: [
      "Trained in ophthalmology under Dr. Louis de Wecker",
      "Worked at Hôpital Lariboisière",
      "Visited the Louvre and other cultural institutions",
      "Attended scientific conferences",
      "Corresponded with family in the Philippines",
      "Practiced sculpting and painting",
    ],
    significance:
      "Paris advanced Rizal's medical expertise and exposed him to French Enlightenment ideals of liberty, equality, and fraternity that influenced his writings.",
    historicalEvents: [
      {
        id: "paris-1",
        date: "1885",
        title: "Apprenticeship with Dr. Wecker",
        description:
          "Began intensive training in ophthalmology, specializing in eye surgery techniques.",
        location: "Hôpital Lariboisière, Paris",
        significance: "Gained expertise he would later use to help his mother and others",
      },
    ],
    keyFigures: [
      "Dr. Louis de Wecker",
      "Juan Luna",
      "Felix Pardo de Tavera",
      "Valentin Ventura",
    ],
    literaryWorks: ["Began drafts of Noli Me Tangere"],
    quotes: [
      {
        text: "The youth is the hope of our future.",
        source: "Jose Rizal",
      },
    ],
  },
  heidelberg: {
    id: "heidelberg-details",
    cityId: "heidelberg",
    title: "Heidelberg: The Scholar's Haven",
    period: "1886",
    overview:
      "Rizal spent several months in Heidelberg, continuing his ophthalmology studies at the university clinic. The picturesque German town provided a serene environment where he worked intensively on his novel Noli Me Tangere. Heidelberg's academic atmosphere nurtured both his medical and literary pursuits.",
    activities: [
      "Continued ophthalmology training at University of Heidelberg",
      "Worked on Noli Me Tangere manuscript",
      "Explored the Heidelberg Castle and surroundings",
      "Studied German language and literature",
      "Corresponded with Blumentritt about Philippine history",
    ],
    significance:
      "In Heidelberg's peaceful setting, Rizal made significant progress on Noli Me Tangere while perfecting his surgical skills.",
    historicalEvents: [
      {
        id: "heidelberg-1",
        date: "April 1886",
        title: "Arrival in Heidelberg",
        description:
          "Moved to Heidelberg to study at the university's eye clinic.",
        location: "Heidelberg, Germany",
        significance: "Combined medical advancement with creative writing",
      },
    ],
    keyFigures: [
      "Dr. Otto Becker",
      "Ferdinand Blumentritt (correspondent)",
    ],
    literaryWorks: ["Noli Me Tangere (in progress)"],
  },
  berlin: {
    id: "berlin-details",
    cityId: "berlin",
    title: "Berlin: The Publication",
    period: "1886-1887",
    overview:
      "Berlin marked a pivotal moment in Rizal's life—the publication of Noli Me Tangere in March 1887. With financial help from Maximo Viola, Rizal saw his masterwork printed at Berliner Buchdruckerei-Actien-Gesellschaft. He also conducted scientific research and joined learned societies.",
    activities: [
      "Published Noli Me Tangere (March 1887)",
      "Attended lectures at University of Berlin",
      "Conducted research in ethnology",
      "Joined the Berlin Ethnological Society",
      "Visited museums and scientific institutions",
      "Collaborated with German scientists",
    ],
    significance:
      "The publication of Noli Me Tangere in Berlin launched Rizal's legacy as the voice against Spanish colonial oppression.",
    historicalEvents: [
      {
        id: "berlin-1",
        date: "March 21, 1887",
        title: "Publication of Noli Me Tangere",
        description:
          "Noli Me Tangere was published in Berlin with help from Maximo Viola.",
        location: "Berlin, Germany",
        significance:
          "The novel exposed Spanish friar abuses and ignited Philippine nationalism",
      },
      {
        id: "berlin-2",
        date: "1887",
        title: "Joined Ethnological Society",
        description:
          "Became a member of the Berlin Ethnological Society and contributed research on Philippine ethnology.",
        location: "Berlin, Germany",
        significance: "Established Rizal's scientific credentials internationally",
      },
    ],
    keyFigures: [
      "Maximo Viola",
      "Rudolf Virchow",
      "Adolf Bastian",
    ],
    literaryWorks: ["Noli Me Tangere (published)"],
    quotes: [
      {
        text: "I have written Noli Me Tangere with the aim of exposing the cancer of my country.",
        source: "Jose Rizal",
        date: "1887",
      },
    ],
  },
  "hong-kong": {
    id: "hong-kong-details",
    cityId: "hong-kong",
    title: "Hong Kong: The Exile's Haven",
    period: "1888, 1891-1892",
    overview:
      "Hong Kong served as Rizal's refuge and base of operations during critical periods. In 1891-1892, he established a successful ophthalmology practice, treating patients including his mother. From Hong Kong, he organized the Liga Filipina and planned his fateful return to the Philippines.",
    activities: [
      "Established ophthalmology practice at 5 D'Aguilar Street",
      "Treated his mother's eye condition",
      "Organized the Liga Filipina",
      "Wrote political manifestos",
      "Corresponded with revolutionaries",
      "Planned return to Philippines",
    ],
    significance:
      "Hong Kong was where Rizal balanced his medical profession with revolutionary organizing before his final return to the Philippines.",
    historicalEvents: [
      {
        id: "hk-1",
        date: "November 1891",
        title: "Established Medical Practice",
        description:
          "Opened an ophthalmology clinic serving both Filipino and Chinese patients.",
        location: "5 D'Aguilar Street, Hong Kong",
        significance: "Demonstrated his medical expertise while in exile",
      },
      {
        id: "hk-2",
        date: "1892",
        title: "Operated on Mother's Eyes",
        description:
          "Successfully treated Teodora Alonso's cataracts.",
        location: "Hong Kong",
        significance: "Fulfilled his long-held wish to cure his mother's blindness",
      },
    ],
    keyFigures: [
      "Teodora Alonso (mother)",
      "Jose Maria Basa",
      "Lorenzo Mariano",
    ],
  },
  macao: {
    id: "macao-details",
    cityId: "macao",
    title: "Macao: Portuguese Outpost",
    period: "1888",
    overview:
      "Rizal's brief visit to Macao in 1888 allowed him to observe Portuguese colonial administration, which he compared with Spanish rule in the Philippines. The visit was part of his broader Asian journey.",
    activities: [
      "Observed Portuguese colonial governance",
      "Visited historic churches and sites",
      "Compared colonial systems",
      "Documented observations in letters",
    ],
    significance:
      "Macao provided comparative perspective on different colonial approaches in Asia.",
    historicalEvents: [
      {
        id: "macao-1",
        date: "February 1888",
        title: "Visit to Macao",
        description:
          "Brief visit to the Portuguese colony during his Asian travels.",
        location: "Macao",
        significance: "Comparative study of colonial systems",
      },
    ],
    keyFigures: [],
  },
  "san-francisco": {
    id: "san-francisco-details",
    cityId: "san-francisco",
    title: "San Francisco: Gateway to America",
    period: "April 1888",
    overview:
      "Rizal arrived in San Francisco aboard the steamer 'Belgic' and experienced the humiliation of racial quarantine. Chinese passengers, including Rizal who was mistaken for Chinese, were detained while white passengers disembarked freely. This experience deepened his understanding of racial discrimination.",
    activities: [
      "Arrived aboard SS Belgic",
      "Experienced quarantine discrimination",
      "Observed American society and customs",
      "Documented racial treatment in letters",
      "Prepared for transcontinental journey",
    ],
    significance:
      "San Francisco exposed Rizal to American racial politics, tempering his admiration for American democracy.",
    historicalEvents: [
      {
        id: "sf-1",
        date: "April 28, 1888",
        title: "Arrival and Quarantine",
        description:
          "Ship quarantined; Asian passengers detained while white passengers allowed to disembark.",
        location: "San Francisco Harbor",
        significance: "Direct experience of racial discrimination in America",
      },
    ],
    keyFigures: [],
    quotes: [
      {
        text: "America is the land par excellence of freedom but only for the whites.",
        source: "Jose Rizal",
        date: "April 1888",
      },
    ],
  },
  oakland: {
    id: "oakland-details",
    cityId: "oakland",
    title: "Oakland: Transcontinental Departure",
    period: "April 1888",
    overview:
      "From Oakland, Rizal boarded the transcontinental railroad that would take him across America. The journey allowed him to observe the vast American landscape and reflect on the nation's contradictions.",
    activities: [
      "Boarded transcontinental railroad",
      "Observed American frontier",
      "Documented journey in letters",
      "Reflected on American contradictions",
    ],
    significance:
      "Oakland was the starting point of Rizal's cross-country American observation.",
    historicalEvents: [
      {
        id: "oakland-1",
        date: "May 1888",
        title: "Transcontinental Rail Journey",
        description:
          "Departed Oakland on the transcontinental railroad to New York.",
        location: "Oakland, California",
        significance: "Witnessed American expansion and development",
      },
    ],
    keyFigures: [],
  },
  "new-york": {
    id: "new-york-details",
    cityId: "new-york",
    title: "New York: Final American Stop",
    period: "May 1888",
    overview:
      "Rizal spent a brief time in New York before sailing to Europe. He observed the bustling metropolis, visited significant landmarks, and reflected on American industrial progress and social contradictions.",
    activities: [
      "Visited the Statue of Liberty",
      "Observed urban American life",
      "Prepared for Atlantic crossing",
      "Documented observations",
    ],
    significance:
      "New York represented American industrial might and served as Rizal's departure point for Europe.",
    historicalEvents: [
      {
        id: "ny-1",
        date: "May 13, 1888",
        title: "Departure for Liverpool",
        description:
          "Sailed from New York to Liverpool aboard the 'City of Rome'.",
        location: "New York Harbor",
        significance: "Concluded American transit, began journey to London",
      },
    ],
    keyFigures: [],
  },
  yokohama: {
    id: "yokohama-details",
    cityId: "yokohama",
    title: "Yokohama: First Glimpse of Japan",
    period: "February 1888",
    overview:
      "Rizal's arrival in Yokohama marked his first encounter with Japan, a nation he greatly admired for its rapid modernization while preserving cultural identity. The port city impressed him with its blend of tradition and progress.",
    activities: [
      "Arrived aboard steamer from Hong Kong",
      "First observations of Japanese society",
      "Noted cleanliness and order",
      "Admired Japanese work ethic",
      "Compared with Philippine conditions",
    ],
    significance:
      "Yokohama introduced Rizal to Japan's successful modernization, offering a model he wished the Philippines could emulate.",
    historicalEvents: [
      {
        id: "yokohama-1",
        date: "February 28, 1888",
        title: "Arrival in Japan",
        description:
          "Arrived in Yokohama, beginning his 45-day stay in Japan.",
        location: "Yokohama Port",
        significance: "Start of influential Japanese experience",
      },
    ],
    keyFigures: [],
  },
  tokyo: {
    id: "tokyo-details",
    cityId: "tokyo",
    title: "Tokyo: Love and Admiration",
    period: "February-April 1888",
    overview:
      "Tokyo captivated Rizal with its blend of ancient traditions and Meiji modernization. Here he met Seiko Usui (O-Sei-San), a Japanese woman with whom he developed a romantic attachment. He studied Japanese language, visited temples, and admired the nation's progress.",
    activities: [
      "Met and courted Seiko Usui (O-Sei-San)",
      "Studied Japanese language",
      "Visited Shinto shrines and Buddhist temples",
      "Observed Meiji reforms",
      "Attended theater performances",
      "Admired cherry blossoms at Ueno Park",
    ],
    significance:
      "Tokyo showed Rizal how an Asian nation could modernize while preserving its identity—a lesson he hoped the Philippines would learn.",
    historicalEvents: [
      {
        id: "tokyo-1",
        date: "March 1888",
        title: "Met Seiko Usui",
        description:
          "Met O-Sei-San, with whom he developed a romantic relationship during his stay.",
        location: "Tokyo, Japan",
        significance: "One of Rizal's significant romantic relationships",
      },
      {
        id: "tokyo-2",
        date: "April 13, 1888",
        title: "Departure from Japan",
        description:
          "Left Japan for the United States, bidding farewell to O-Sei-San.",
        location: "Yokohama Port",
        significance: "Ended influential Japanese sojourn",
      },
    ],
    keyFigures: [
      "Seiko Usui (O-Sei-San)",
      "Juan Perez Caballero (Spanish diplomat)",
    ],
    quotes: [
      {
        text: "Japan is a model for all countries, but it would be more so for the Philippines which resembles it in many ways.",
        source: "Jose Rizal",
        date: "1888",
      },
    ],
  },
  "london-city": {
    id: "london-details",
    cityId: "london-city",
    title: "London: The Historian's Workshop",
    period: "1888-1889",
    overview:
      "London was where Rizal became a historian. Spending countless hours in the British Museum, he researched Philippine history and annotated Antonio de Morga's 'Sucesos de las Islas Filipinas' (1609). This scholarly work aimed to prove that Filipinos had a rich pre-colonial civilization.",
    activities: [
      "Researched at the British Museum Reading Room",
      "Annotated Morga's 'Sucesos de las Islas Filipinas'",
      "Copied historical documents",
      "Corresponded with fellow reformists",
      "Wrote articles for La Solidaridad",
      "Attended lectures and cultural events",
    ],
    significance:
      "London enabled Rizal's historical research proving Filipino civilization predated Spanish colonization, countering colonial narratives.",
    historicalEvents: [
      {
        id: "london-1",
        date: "May 1888",
        title: "Arrival in London",
        description:
          "Arrived in London and took lodgings to begin historical research.",
        location: "London, England",
        significance: "Started intensive historical scholarship",
      },
      {
        id: "london-2",
        date: "1889",
        title: "Completed Morga Annotations",
        description:
          "Finished annotating 'Sucesos de las Islas Filipinas' with extensive historical corrections and commentary.",
        location: "British Museum, London",
        significance: "Major scholarly contribution to Philippine historiography",
      },
    ],
    keyFigures: [
      "Antonio Regidor",
      "Reinhold Rost (British Museum)",
    ],
    literaryWorks: [
      "Annotated edition of Morga's Sucesos de las Islas Filipinas",
      "Various articles for La Solidaridad",
    ],
    quotes: [
      {
        text: "I wish to show that we had our own civilization before the Spaniards came.",
        source: "Jose Rizal",
        date: "1889",
      },
    ],
  },
};

// Timeline Data
export const masterTimeline: TimelineItem[] = [
  {
    year: "1882",
    month: "May",
    title: "Departure from Manila",
    description: "Rizal secretly left the Philippines to pursue medical studies in Spain.",
    location: "Manila, Philippines",
    type: "departure",
  },
  {
    year: "1882",
    month: "June",
    title: "Arrival in Barcelona",
    description: "First stop in Spain before continuing to Madrid.",
    location: "Barcelona, Spain",
    type: "arrival",
  },
  {
    year: "1882",
    month: "November",
    title: "Enrolled at Universidad Central",
    description: "Began medical studies in Madrid.",
    location: "Madrid, Spain",
    type: "event",
  },
  {
    year: "1884",
    month: "June",
    title: "Brindis Speech",
    description: "Delivered famous toast honoring Luna and Hidalgo.",
    location: "Madrid, Spain",
    type: "event",
  },
  {
    year: "1885",
    title: "Moved to Paris",
    description: "Began ophthalmology training under Dr. Wecker.",
    location: "Paris, France",
    type: "arrival",
  },
  {
    year: "1886",
    title: "Heidelberg Studies",
    description: "Continued medical training while writing Noli Me Tangere.",
    location: "Heidelberg, Germany",
    type: "arrival",
  },
  {
    year: "1887",
    month: "March",
    title: "Noli Me Tangere Published",
    description: "The novel was published in Berlin, funded by Maximo Viola.",
    location: "Berlin, Germany",
    type: "publication",
  },
  {
    year: "1887",
    month: "August",
    title: "Return to Philippines",
    description: "Brief return home after Noli publication.",
    location: "Manila, Philippines",
    type: "arrival",
  },
  {
    year: "1888",
    month: "February",
    title: "Arrived in Hong Kong",
    description: "Fled the Philippines due to persecution.",
    location: "Hong Kong",
    type: "arrival",
  },
  {
    year: "1888",
    month: "February",
    title: "Japan Sojourn",
    description: "45-day stay in Japan, met Seiko Usui.",
    location: "Tokyo, Japan",
    type: "arrival",
  },
  {
    year: "1888",
    month: "April",
    title: "Transit Through USA",
    description: "Crossed America by train, observed racial discrimination.",
    location: "San Francisco to New York",
    type: "arrival",
  },
  {
    year: "1888",
    month: "May",
    title: "Arrived in London",
    description: "Began research at British Museum.",
    location: "London, England",
    type: "arrival",
  },
  {
    year: "1889",
    title: "Morga Annotations Completed",
    description: "Finished annotating Sucesos de las Islas Filipinas.",
    location: "London, England",
    type: "publication",
  },
  {
    year: "1891",
    month: "September",
    title: "El Filibusterismo Published",
    description: "The sequel to Noli Me Tangere was published in Ghent.",
    location: "Ghent, Belgium",
    type: "publication",
  },
  {
    year: "1891",
    month: "November",
    title: "Hong Kong Medical Practice",
    description: "Established ophthalmology practice.",
    location: "Hong Kong",
    type: "event",
  },
  {
    year: "1892",
    month: "June",
    title: "Final Return to Philippines",
    description: "Returned to establish Liga Filipina.",
    location: "Manila, Philippines",
    type: "arrival",
  },
  {
    year: "1892",
    month: "July",
    title: "Exile to Dapitan",
    description: "Arrested and exiled to Dapitan, Mindanao.",
    location: "Dapitan, Philippines",
    type: "event",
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
    europe: ["Madrid", "Barcelona", "Paris", "Heidelberg", "Berlin", "Ghent", "Spain", "France", "Germany", "Belgium"],
    "hong-kong-macao": ["Hong Kong", "Macao"],
    usa: ["San Francisco", "New York", "USA"],
    japan: ["Tokyo", "Japan", "Yokohama"],
    london: ["London", "England"],
  };

  const locations = regionLocations[regionId] || [];
  return masterTimeline.filter((item) =>
    locations.some((loc) => item.location.includes(loc))
  );
}
