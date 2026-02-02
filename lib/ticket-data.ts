// Train ticket simulator data for Rizal's 1888 journey

export interface TrainStation {
  id: string;
  name: string;
  city: string;
  state: string;
  coordinates: { lat: number; lng: number };
  description: string;
}

export interface TrainRoute {
  id: string;
  name: string;
  from: string;
  to: string;
  distance: number; // miles
  duration: string;
  stops: string[];
  price1888: {
    firstClass: number;
    secondClass: number;
    sleeper: number;
  };
  description: string;
}

// Major stations on Rizal's route
export const trainStations: TrainStation[] = [
  {
    id: "oakland",
    name: "Oakland Mole",
    city: "Oakland",
    state: "California",
    coordinates: { lat: 37.7954, lng: -122.2769 },
    description: "The western terminus of the transcontinental railroad. Passengers arriving from San Francisco by ferry boarded trains here.",
  },
  {
    id: "sacramento",
    name: "Sacramento Station",
    city: "Sacramento",
    state: "California",
    coordinates: { lat: 38.5816, lng: -121.4944 },
    description: "Capital of California. Rizal had supper here for 75 cents on May 6, 1888.",
  },
  {
    id: "reno",
    name: "Reno Station",
    city: "Reno",
    state: "Nevada",
    coordinates: { lat: 39.5296, lng: -119.8138 },
    description: "'The Biggest Little City in the World' - where Rizal had breakfast on May 7.",
  },
  {
    id: "ogden",
    name: "Ogden Union Station",
    city: "Ogden",
    state: "Utah",
    coordinates: { lat: 41.223, lng: -111.9738 },
    description: "Major junction point where the Central Pacific and Union Pacific lines met.",
  },
  {
    id: "salt-lake",
    name: "Salt Lake City Station",
    city: "Salt Lake City",
    state: "Utah",
    coordinates: { lat: 40.7608, lng: -111.891 },
    description: "Heart of Mormon country. Rizal admired the irrigation and industry.",
  },
  {
    id: "cheyenne",
    name: "Cheyenne Station",
    city: "Cheyenne",
    state: "Wyoming",
    coordinates: { lat: 41.1399, lng: -104.8202 },
    description: "Gateway to the Rocky Mountains on the Union Pacific line.",
  },
  {
    id: "omaha",
    name: "Omaha Union Station",
    city: "Omaha",
    state: "Nebraska",
    coordinates: { lat: 41.2565, lng: -95.9345 },
    description: "Where Rizal crossed the Missouri River, noting it was 'twice as wide as the Pasig.'",
  },
  {
    id: "chicago",
    name: "Chicago Union Station",
    city: "Chicago",
    state: "Illinois",
    coordinates: { lat: 41.8781, lng: -87.6298 },
    description: "The Windy City. Rizal observed the wooden Indian figures outside tobacco stores.",
  },
  {
    id: "niagara",
    name: "Niagara Falls Station",
    city: "Niagara Falls",
    state: "New York",
    coordinates: { lat: 43.0962, lng: -79.0377 },
    description: "Where Rizal stopped to view 'the grandest cascade' from the Canadian side.",
  },
  {
    id: "albany",
    name: "Albany Station",
    city: "Albany",
    state: "New York",
    coordinates: { lat: 42.6526, lng: -73.7562 },
    description: "Along the scenic Hudson River, which Rizal found 'lonelier than the Pasig.'",
  },
  {
    id: "new-york",
    name: "Grand Central Depot",
    city: "New York",
    state: "New York",
    coordinates: { lat: 40.7527, lng: -73.9772 },
    description: "The eastern terminus. Rizal stayed at the Fifth Avenue Hotel for 3 days.",
  },
];

// Main routes available for booking
export const trainRoutes: TrainRoute[] = [
  {
    id: "full-journey",
    name: "Transcontinental Express",
    from: "oakland",
    to: "new-york",
    distance: 3000,
    duration: "6-7 days",
    stops: ["sacramento", "reno", "ogden", "omaha", "chicago", "niagara", "albany"],
    price1888: {
      firstClass: 100,
      secondClass: 65,
      sleeper: 130,
    },
    description: "The complete transcontinental journey from the Pacific to the Atlantic, following the route of José Rizal in 1888.",
  },
  {
    id: "california-express",
    name: "California Limited",
    from: "oakland",
    to: "ogden",
    distance: 900,
    duration: "2 days",
    stops: ["sacramento", "reno"],
    price1888: {
      firstClass: 35,
      secondClass: 22,
      sleeper: 45,
    },
    description: "Cross the Sierra Nevada and traverse the Nevada desert to the Mormon country of Utah.",
  },
  {
    id: "plains-route",
    name: "Great Plains Express",
    from: "ogden",
    to: "chicago",
    distance: 1400,
    duration: "2-3 days",
    stops: ["cheyenne", "omaha"],
    price1888: {
      firstClass: 50,
      secondClass: 32,
      sleeper: 65,
    },
    description: "Cross the vast prairies and plains from Utah to the great city of Chicago.",
  },
  {
    id: "eastern-route",
    name: "Eastern Express",
    from: "chicago",
    to: "new-york",
    distance: 700,
    duration: "1-2 days",
    stops: ["niagara", "albany"],
    price1888: {
      firstClass: 25,
      secondClass: 16,
      sleeper: 32,
    },
    description: "From Chicago to New York, with a stop at the majestic Niagara Falls.",
  },
];

// Inflation calculator
export const inflationData = {
  baseYear: 1888,
  currentYear: 2024,
  multiplier: 32.5, // $1 in 1888 ≈ $32.50 today

  // Historical context prices from 1888
  historicalPrices: [
    { item: "Palace Hotel (per night)", price: 4, unit: "day" },
    { item: "Dinner in Sacramento", price: 0.75, unit: "meal" },
    { item: "Breakfast in Reno", price: 0.50, unit: "meal" },
    { item: "Average daily wage (laborer)", price: 1.50, unit: "day" },
    { item: "Average monthly rent", price: 15, unit: "month" },
    { item: "Loaf of bread", price: 0.05, unit: "each" },
    { item: "Newspaper", price: 0.02, unit: "each" },
    { item: "Men's suit", price: 10, unit: "each" },
  ],
};

// Calculate modern equivalent
export function calculateModernPrice(price1888: number): number {
  return Math.round(price1888 * inflationData.multiplier);
}

// Format as currency
export function formatCurrency(amount: number, year: "1888" | "today" = "today"): string {
  if (year === "1888") {
    return `$${amount.toFixed(2)}`;
  }
  return `$${amount.toLocaleString()}`;
}

// Get station by ID
export function getStation(id: string): TrainStation | undefined {
  return trainStations.find((s) => s.id === id);
}

// Get route by ID
export function getRoute(id: string): TrainRoute | undefined {
  return trainRoutes.find((r) => r.id === id);
}

// Ticket class descriptions
export const ticketClasses = {
  firstClass: {
    name: "First Class",
    description: "Plush seating, dining car access, superior service. The way distinguished travelers crossed America.",
    amenities: ["Cushioned reclining seats", "Access to dining car", "Priority boarding", "Complimentary newspaper"],
  },
  secondClass: {
    name: "Second Class",
    description: "Comfortable but economical travel for the practical voyager.",
    amenities: ["Standard seating", "Basic comfort", "Access to smoking car"],
  },
  sleeper: {
    name: "Pullman Sleeper",
    description: "Private sleeping berths for the overnight journey. Rest in comfort as America passes by your window.",
    amenities: ["Private sleeping berth", "Bedding provided", "Porter service", "Access to dining car", "Washroom facilities"],
  },
};

// Generate a vintage-style ticket
export interface VintageTicket {
  ticketNumber: string;
  passengerName: string;
  route: TrainRoute;
  class: "firstClass" | "secondClass" | "sleeper";
  departureDate: string;
  price1888: number;
  priceToday: number;
}

export function generateTicket(
  passengerName: string,
  routeId: string,
  ticketClass: "firstClass" | "secondClass" | "sleeper",
  departureDate: string
): VintageTicket | null {
  const route = getRoute(routeId);
  if (!route) return null;

  const price1888 = route.price1888[ticketClass];
  const ticketNumber = `TR-${Date.now().toString(36).toUpperCase()}-1888`;

  return {
    ticketNumber,
    passengerName,
    route,
    class: ticketClass,
    departureDate,
    price1888,
    priceToday: calculateModernPrice(price1888),
  };
}
