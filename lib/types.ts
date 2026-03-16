export type CategoryKey =
  | "publicSafety"
  | "schoolZone"
  | "votingZone"
  | "grocery"
  | "elementarySchool"
  | "highSchool"
  | "policeStation"
  | "ttcStation"
  | "busStop"
  | "commute"
  | "lifestyle";

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface NearbyPlace {
  id: string;
  name: string;
  type:
    | "grocery"
    | "elementarySchool"
    | "highSchool"
    | "policeStation"
    | "ttcStation"
    | "busStop"
    | "park"
    | "cafe";
  distanceKm: number;
  travelMinutes: number;
  address: string;
}

export interface SchoolZone {
  elementary: string;
  secondary: string;
  board: string;
  catchmentNotes: string;
}

export interface VotingZone {
  cityWard: string;
  provincialRiding: string;
  federalRiding: string;
}

export interface PublicSafetyContext {
  overview: string;
  nearbyServices: string;
  serviceNotes: string;
}

export interface CommuteMetrics {
  unionStationTransitMinutes: number;
  downtownDriveMinutes: number;
  nearestSubwayKm: number;
  nearestBusStopKm: number;
  transitSummary: string;
}

export interface LifestyleSummary {
  familyFriendly: number;
  transitFriendly: number;
  convenience: number;
  urbanLifestyle: number;
  quietResidentialFeel: number;
  summary: string;
  fitLabel: string;
}

export interface Property {
  id: string;
  address: string;
  neighbourhood: string;
  area: string;
  coordinates: Coordinates;
  priceLabel: string;
  propertyType: string;
  bedrooms: number;
  bathrooms: number;
  sizeLabel: string;
  headline: string;
  highlights: string[];
  quickFacts: string[];
  buyerSummary: string;
  mapTheme: string;
}

export interface PropertyDraft {
  priceLabel: string;
  propertyType: string;
  bedrooms: number;
  bathrooms: number;
  sizeLabel: string;
  highlights: string[];
  quickFacts: string[];
  imageUrl?: string;
}

export interface RealtorBranding {
  agentName: string;
  brokerageName: string;
  email: string;
  phone: string;
  accentColor: string;
  logoText: string;
  tagline: string;
}

export interface PropertyReport {
  property: Property;
  amenities: NearbyPlace[];
  schoolZone: SchoolZone;
  votingZone: VotingZone;
  publicSafety: PublicSafetyContext;
  commute: CommuteMetrics;
  lifestyle: LifestyleSummary;
  generatedAt: string;
}

export interface ComparisonMetric {
  label: string;
  value: string;
  numericValue?: number;
  highlight?: "best" | "good";
}

export interface ComparisonRow {
  key: string;
  label: string;
  values: Record<string, ComparisonMetric>;
}
