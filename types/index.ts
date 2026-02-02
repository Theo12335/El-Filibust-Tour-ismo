// Location and Map Types
export interface Coordinates {
  lat: number;
  lng: number;
}

export interface City {
  id: string;
  name: string;
  country: string;
  coordinates: Coordinates;
  period: string;
  shortDescription: string;
}

export interface Region {
  id: string;
  name: string;
  slug: string;
  coordinates: Coordinates;
  cities: City[];
  period: string;
  shortDescription: string;
  color: string;
}

export interface HistoricalEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  location: string;
  significance: string;
}

export interface LocationDetails {
  id: string;
  cityId: string;
  title: string;
  period: string;
  overview: string;
  activities: string[];
  significance: string;
  historicalEvents: HistoricalEvent[];
  keyFigures: string[];
  literaryWorks?: string[];
  quotes?: Quote[];
}

export interface Quote {
  text: string;
  source: string;
  date?: string;
}

// Chat Types
export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface ChatState {
  messages: ChatMessage[];
  isOpen: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface ChatActions {
  addMessage: (message: Omit<ChatMessage, "id" | "timestamp">) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  toggleChat: () => void;
  openChat: () => void;
  closeChat: () => void;
  clearMessages: () => void;
}

export type ChatStore = ChatState & ChatActions;

// API Types
export interface ChatRequest {
  message: string;
  history: Array<{
    role: "user" | "assistant";
    content: string;
  }>;
}

export interface StreamChunk {
  text: string;
  done: boolean;
}

// Map Component Props
export interface MapMarkerProps {
  coordinates: [number, number];
  label: string;
  onClick?: () => void;
  isActive?: boolean;
  size?: "sm" | "md" | "lg";
}

export interface LocationCardProps {
  region: Region;
  position: { x: number; y: number };
  onNavigate: () => void;
}

// Page Props
export interface RegionPageProps {
  params: {
    region: string;
  };
}

// Timeline Types
export interface TimelineItem {
  year: string;
  month?: string;
  day?: string;
  title: string;
  description: string;
  location: string;
  type: "arrival" | "departure" | "event" | "publication" | "meeting";
}

// Animation Variants
export interface AnimationVariants {
  hidden: object;
  visible: object;
  exit?: object;
}
