import {
  CommuteMetrics,
  LifestyleSummary,
  NearbyPlace,
  Property,
  PropertyDraft,
  PublicSafetyContext,
  SchoolZone,
  VotingZone
} from "@/lib/types";

export const demoProperties: Property[] = [
  {
    id: "waterfront-quay",
    address: "88 Harbour St, Toronto, ON",
    neighbourhood: "Waterfront",
    area: "Downtown / Waterfront",
    coordinates: { lat: 43.6417, lng: -79.3814 },
    priceLabel: "",
    propertyType: "",
    bedrooms: 0,
    bathrooms: 0,
    sizeLabel: "",
    headline: "Modern lake-adjacent condo with fast downtown access and strong lifestyle convenience.",
    highlights: [],
    quickFacts: [],
    buyerSummary: "Appeals to buyers who want a polished downtown base with strong transit access and easy waterfront living.",
    mapTheme: "harbour"
  },
  {
    id: "liberty-king",
    address: "51 East Liberty St, Toronto, ON",
    neighbourhood: "Liberty Village",
    area: "Liberty Village",
    coordinates: { lat: 43.6384, lng: -79.4221 },
    priceLabel: "",
    propertyType: "",
    bedrooms: 0,
    bathrooms: 0,
    sizeLabel: "",
    headline: "Loft-inspired condo in a highly walkable pocket with excellent everyday convenience.",
    highlights: [],
    quickFacts: [],
    buyerSummary: "A strong fit for clients prioritizing urban energy, walkability, and a live-work-play feel.",
    mapTheme: "village"
  },
  {
    id: "northyork-yonge",
    address: "18 Spring Garden Ave, Toronto, ON",
    neighbourhood: "Willowdale",
    area: "North York",
    coordinates: { lat: 43.7625, lng: -79.4106 },
    priceLabel: "",
    propertyType: "",
    bedrooms: 0,
    bathrooms: 0,
    sizeLabel: "",
    headline: "Family-sized townhome near Yonge amenities with balanced transit access and quieter residential character.",
    highlights: [],
    quickFacts: [],
    buyerSummary: "Works well for buyers looking for more space without giving up direct TTC access and daily convenience.",
    mapTheme: "midtown"
  },
  {
    id: "annex-bloor",
    address: "212 Bloor St W, Toronto, ON",
    neighbourhood: "The Annex",
    area: "The Annex",
    coordinates: { lat: 43.6686, lng: -79.3997 },
    priceLabel: "",
    propertyType: "",
    bedrooms: 0,
    bathrooms: 0,
    sizeLabel: "",
    headline: "Elegant Annex residence with premium cultural access and outstanding walk-transit connectivity.",
    highlights: [],
    quickFacts: [],
    buyerSummary: "Ideal for buyers who value character, culture, and top-tier urban access in a prestigious neighbourhood.",
    mapTheme: "annex"
  },
  {
    id: "leslieville-queen",
    address: "889 Queen St E, Toronto, ON",
    neighbourhood: "Leslieville",
    area: "Leslieville",
    coordinates: { lat: 43.6604, lng: -79.3401 },
    priceLabel: "",
    propertyType: "",
    bedrooms: 0,
    bathrooms: 0,
    sizeLabel: "",
    headline: "Character-rich east-end home with vibrant local retail and a relaxed, community-focused feel.",
    highlights: [],
    quickFacts: [],
    buyerSummary: "Strong for buyers who want personality, local shopping, and a family-friendly east-end rhythm.",
    mapTheme: "east"
  },
  {
    id: "etobicoke-lakeshore",
    address: "2211 Lake Shore Blvd W, Toronto, ON",
    neighbourhood: "Mimico",
    area: "Etobicoke",
    coordinates: { lat: 43.6171, lng: -79.4889 },
    priceLabel: "",
    propertyType: "",
    bedrooms: 0,
    bathrooms: 0,
    sizeLabel: "",
    headline: "Lakeside west-end condo with open views, calmer surroundings, and strong commuter appeal.",
    highlights: [],
    quickFacts: [],
    buyerSummary: "Appeals to clients seeking a more relaxed waterfront environment with manageable downtown access.",
    mapTheme: "lakeshore"
  }
];

export const amenityData: Record<string, NearbyPlace[]> = {
  "waterfront-quay": [
    { id: "wf-grocery", name: "Longo's Maple Leaf Square", type: "grocery", distanceKm: 0.4, travelMinutes: 6, address: "15 York St" },
    { id: "wf-elem", name: "Island Public/Natural Science School", type: "elementarySchool", distanceKm: 1.7, travelMinutes: 8, address: "30 Centre Island Park" },
    { id: "wf-high", name: "Harbord Collegiate Institute", type: "highSchool", distanceKm: 3.2, travelMinutes: 17, address: "286 Harbord St" },
    { id: "wf-police", name: "52 Division", type: "policeStation", distanceKm: 1.4, travelMinutes: 7, address: "255 Dundas St W" },
    { id: "wf-ttc", name: "Union Station", type: "ttcStation", distanceKm: 0.8, travelMinutes: 9, address: "55 Front St W" },
    { id: "wf-bus", name: "Queens Quay West at Rees St", type: "busStop", distanceKm: 0.2, travelMinutes: 3, address: "Queens Quay W" },
    { id: "wf-park", name: "Harbour Square Park", type: "park", distanceKm: 0.5, travelMinutes: 7, address: "25 Queens Quay W" }
  ],
  "liberty-king": [
    { id: "lv-grocery", name: "Metro Liberty Village", type: "grocery", distanceKm: 0.5, travelMinutes: 6, address: "201 Lynn Williams St" },
    { id: "lv-elem", name: "Queen Victoria Public School", type: "elementarySchool", distanceKm: 1.1, travelMinutes: 5, address: "100 Close Ave" },
    { id: "lv-high", name: "Central Technical School", type: "highSchool", distanceKm: 3.8, travelMinutes: 21, address: "725 Bathurst St" },
    { id: "lv-police", name: "14 Division", type: "policeStation", distanceKm: 2.4, travelMinutes: 10, address: "350 Dovercourt Rd" },
    { id: "lv-ttc", name: "Exhibition GO / Dufferin Gate Loop", type: "ttcStation", distanceKm: 1.1, travelMinutes: 12, address: "Exhibition Place" },
    { id: "lv-bus", name: "East Liberty St at Pirandello St", type: "busStop", distanceKm: 0.1, travelMinutes: 2, address: "East Liberty St" },
    { id: "lv-cafe", name: "Balzac's Liberty Village", type: "cafe", distanceKm: 0.3, travelMinutes: 4, address: "43 Hanna Ave" }
  ],
  "northyork-yonge": [
    { id: "ny-grocery", name: "Loblaws Empress Walk", type: "grocery", distanceKm: 0.8, travelMinutes: 9, address: "5095 Yonge St" },
    { id: "ny-elem", name: "McKee Public School", type: "elementarySchool", distanceKm: 0.9, travelMinutes: 6, address: "500 Cummer Ave" },
    { id: "ny-high", name: "Earl Haig Secondary School", type: "highSchool", distanceKm: 1.3, travelMinutes: 7, address: "100 Princess Ave" },
    { id: "ny-police", name: "32 Division Community Response Office", type: "policeStation", distanceKm: 2.9, travelMinutes: 11, address: "30 Ellerslie Ave" },
    { id: "ny-ttc", name: "North York Centre Station", type: "ttcStation", distanceKm: 0.7, travelMinutes: 8, address: "5100 Yonge St" },
    { id: "ny-bus", name: "Yonge St at Empress Ave", type: "busStop", distanceKm: 0.2, travelMinutes: 3, address: "Yonge St" },
    { id: "ny-park", name: "Mel Lastman Square", type: "park", distanceKm: 0.8, travelMinutes: 9, address: "5100 Yonge St" }
  ],
  "annex-bloor": [
    { id: "ax-grocery", name: "Whole Foods Yorkville", type: "grocery", distanceKm: 0.8, travelMinutes: 10, address: "87 Avenue Rd" },
    { id: "ax-elem", name: "Jesse Ketchum Junior and Senior Public School", type: "elementarySchool", distanceKm: 1.4, travelMinutes: 8, address: "61 Davenport Rd" },
    { id: "ax-high", name: "Central Technical School", type: "highSchool", distanceKm: 2.4, travelMinutes: 13, address: "725 Bathurst St" },
    { id: "ax-police", name: "52 Division", type: "policeStation", distanceKm: 1.9, travelMinutes: 9, address: "255 Dundas St W" },
    { id: "ax-ttc", name: "St George Station", type: "ttcStation", distanceKm: 0.3, travelMinutes: 4, address: "1 Bedford Rd" },
    { id: "ax-bus", name: "Bloor St West at Bedford Rd", type: "busStop", distanceKm: 0.1, travelMinutes: 2, address: "Bloor St W" },
    { id: "ax-cafe", name: "Neo Coffee Bar Annex", type: "cafe", distanceKm: 0.4, travelMinutes: 5, address: "770 Bloor St W" }
  ],
  "leslieville-queen": [
    { id: "le-grocery", name: "FreshCo Leslieville", type: "grocery", distanceKm: 0.7, travelMinutes: 8, address: "731 Queen St E" },
    { id: "le-elem", name: "Morse Street Junior Public School", type: "elementarySchool", distanceKm: 0.9, travelMinutes: 7, address: "180 Carlaw Ave" },
    { id: "le-high", name: "Riverdale Collegiate Institute", type: "highSchool", distanceKm: 2.2, travelMinutes: 11, address: "1094 Gerrard St E" },
    { id: "le-police", name: "55 Division", type: "policeStation", distanceKm: 2.8, travelMinutes: 13, address: "550 Bayview Ave" },
    { id: "le-ttc", name: "Broadview Station via 505 streetcar", type: "ttcStation", distanceKm: 3.1, travelMinutes: 16, address: "Broadview Ave" },
    { id: "le-bus", name: "Queen St East at Logan Ave", type: "busStop", distanceKm: 0.1, travelMinutes: 2, address: "Queen St E" },
    { id: "le-park", name: "Jimmie Simpson Park", type: "park", distanceKm: 0.5, travelMinutes: 6, address: "870 Queen St E" }
  ],
  "etobicoke-lakeshore": [
    { id: "et-grocery", name: "Metro Lakeshore", type: "grocery", distanceKm: 0.6, travelMinutes: 7, address: "2208 Lake Shore Blvd W" },
    { id: "et-elem", name: "John English Junior Middle School", type: "elementarySchool", distanceKm: 1.7, travelMinutes: 8, address: "95 Mimico Ave" },
    { id: "et-high", name: "Etobicoke School of the Arts", type: "highSchool", distanceKm: 4.2, travelMinutes: 18, address: "675 Royal York Rd" },
    { id: "et-police", name: "22 Division", type: "policeStation", distanceKm: 4.8, travelMinutes: 15, address: "3699 Bloor St W" },
    { id: "et-ttc", name: "Mimico GO / streetcar connection", type: "ttcStation", distanceKm: 1.8, travelMinutes: 8, address: "8 Station Rd" },
    { id: "et-bus", name: "Lake Shore Blvd West at Park Lawn Rd", type: "busStop", distanceKm: 0.2, travelMinutes: 3, address: "Lake Shore Blvd W" },
    { id: "et-park", name: "Humber Bay Park East", type: "park", distanceKm: 1.4, travelMinutes: 7, address: "100 Humber Bay Park Rd W" }
  ]
};

export const schoolZones: Record<string, SchoolZone> = {
  "waterfront-quay": {
    elementary: "Island Public/Natural Science School",
    secondary: "Harbord Collegiate Institute",
    board: "Toronto District School Board",
    catchmentNotes: "Downtown catchment profile with a mix of walk, transit, and ferry-linked access."
  },
  "liberty-king": {
    elementary: "Queen Victoria Public School",
    secondary: "Central Technical School",
    board: "Toronto District School Board",
    catchmentNotes: "Urban catchment area serving a dense residential and mixed-use community."
  },
  "northyork-yonge": {
    elementary: "McKee Public School",
    secondary: "Earl Haig Secondary School",
    board: "Toronto District School Board",
    catchmentNotes: "Popular North York catchment often discussed by family-oriented buyers."
  },
  "annex-bloor": {
    elementary: "Jesse Ketchum Junior and Senior Public School",
    secondary: "Central Technical School",
    board: "Toronto District School Board",
    catchmentNotes: "Central west catchment with strong cultural and academic surroundings."
  },
  "leslieville-queen": {
    elementary: "Morse Street Junior Public School",
    secondary: "Riverdale Collegiate Institute",
    board: "Toronto District School Board",
    catchmentNotes: "East-end catchment commonly associated with community-focused residential streets."
  },
  "etobicoke-lakeshore": {
    elementary: "John English Junior Middle School",
    secondary: "Etobicoke School of the Arts",
    board: "Toronto District School Board",
    catchmentNotes: "West-end catchment with broader spread between amenities and schools."
  }
};

export const votingZones: Record<string, VotingZone> = {
  "waterfront-quay": { cityWard: "Ward 10, Spadina-Fort York", provincialRiding: "Spadina-Fort York", federalRiding: "Toronto Centre" },
  "liberty-king": { cityWard: "Ward 4, Parkdale-High Park", provincialRiding: "Parkdale-High Park", federalRiding: "Parkdale-High Park" },
  "northyork-yonge": { cityWard: "Ward 18, Willowdale", provincialRiding: "Willowdale", federalRiding: "Willowdale" },
  "annex-bloor": { cityWard: "Ward 11, University-Rosedale", provincialRiding: "University-Rosedale", federalRiding: "University-Rosedale" },
  "leslieville-queen": { cityWard: "Ward 14, Toronto-Danforth", provincialRiding: "Toronto-Danforth", federalRiding: "Toronto-Danforth" },
  "etobicoke-lakeshore": { cityWard: "Ward 3, Etobicoke-Lakeshore", provincialRiding: "Etobicoke-Lakeshore", federalRiding: "Etobicoke-Lakeshore" }
};

export const publicSafetyData: Record<string, PublicSafetyContext> = {
  "waterfront-quay": {
    overview: "This downtown waterfront pocket benefits from dense city services, active public spaces, and strong pedestrian activity throughout the day.",
    nearbyServices: "Nearby public safety information includes 52 Division access, visible waterfront patrol presence, and major-event traffic management near the core.",
    serviceNotes: "As with many central areas, buyers may want to balance convenience, event traffic, and urban activity when evaluating fit."
  },
  "liberty-king": {
    overview: "Liberty Village offers a busy mixed-use environment with frequent pedestrian movement, concierge buildings, and nearby local services.",
    nearbyServices: "Public safety context is shaped by condo density, event-related traffic near Exhibition Place, and nearby 14 Division response coverage.",
    serviceNotes: "This area often appeals to clients comfortable with an active, urban neighbourhood pattern."
  },
  "northyork-yonge": {
    overview: "Willowdale combines a high-service Yonge corridor with quieter residential streets and a steady community-oriented feel.",
    nearbyServices: "Public safety context includes strong lighting along major corridors, easy access to civic amenities, and community response resources nearby.",
    serviceNotes: "The area can feel balanced for clients seeking both transit access and a more residential atmosphere."
  },
  "annex-bloor": {
    overview: "The Annex is a highly active central neighbourhood with significant foot traffic, institutional presence, and late-evening activity around key streets.",
    nearbyServices: "Nearby public safety information includes 52 Division coverage and a dense network of well-trafficked streets and university-adjacent activity.",
    serviceNotes: "Buyers often weigh outstanding walkability and culture against the normal movement of a lively central district."
  },
  "leslieville-queen": {
    overview: "Leslieville offers a neighbourhood-oriented east-end rhythm with strong local business presence and active park and school corridors.",
    nearbyServices: "Public safety context reflects residential streets, local commercial strips, and access to 55 Division services further west.",
    serviceNotes: "This profile can resonate with buyers who prioritize a community feel and local street life."
  },
  "etobicoke-lakeshore": {
    overview: "Mimico and Humber Bay provide a calmer waterfront setting with residential towers, trails, and a more spread-out service layout.",
    nearbyServices: "Nearby public safety information includes west-end station coverage, building concierge presence in many towers, and broad open public spaces.",
    serviceNotes: "Clients often appreciate the quieter lakeside feel while noting that some services are less concentrated than downtown."
  }
};

export const commuteData: Record<string, CommuteMetrics> = {
  "waterfront-quay": { unionStationTransitMinutes: 9, downtownDriveMinutes: 8, nearestSubwayKm: 0.8, nearestBusStopKm: 0.2, transitSummary: "Excellent core transit access with an easy Union Station connection and strong streetcar coverage." },
  "liberty-king": { unionStationTransitMinutes: 18, downtownDriveMinutes: 14, nearestSubwayKm: 1.1, nearestBusStopKm: 0.1, transitSummary: "Very good multimodal access, especially for streetcar, bus, and GO-oriented commuting." },
  "northyork-yonge": { unionStationTransitMinutes: 31, downtownDriveMinutes: 27, nearestSubwayKm: 0.7, nearestBusStopKm: 0.2, transitSummary: "Reliable Line 1 access supports predictable downtown travel while preserving more day-to-day space." },
  "annex-bloor": { unionStationTransitMinutes: 16, downtownDriveMinutes: 18, nearestSubwayKm: 0.3, nearestBusStopKm: 0.1, transitSummary: "Outstanding walk-to-subway access with easy downtown and crosstown connectivity." },
  "leslieville-queen": { unionStationTransitMinutes: 25, downtownDriveMinutes: 19, nearestSubwayKm: 3.1, nearestBusStopKm: 0.1, transitSummary: "Strong streetcar access and reasonable downtown travel, with less direct subway proximity than central west areas." },
  "etobicoke-lakeshore": { unionStationTransitMinutes: 27, downtownDriveMinutes: 21, nearestSubwayKm: 1.8, nearestBusStopKm: 0.2, transitSummary: "Good west-end commuting profile, especially for buyers comfortable using GO or mixed-mode trips." }
};

export const lifestyleData: Record<string, LifestyleSummary> = {
  "waterfront-quay": { familyFriendly: 72, transitFriendly: 95, convenience: 94, urbanLifestyle: 93, quietResidentialFeel: 45, summary: "High-convenience downtown living with standout transit and waterfront recreation.", fitLabel: "Best for transit-focused professionals" },
  "liberty-king": { familyFriendly: 68, transitFriendly: 84, convenience: 91, urbanLifestyle: 90, quietResidentialFeel: 41, summary: "Energetic urban village vibe with excellent everyday amenities and strong buyer appeal for professionals.", fitLabel: "Best for live-work-play buyers" },
  "northyork-yonge": { familyFriendly: 88, transitFriendly: 83, convenience: 86, urbanLifestyle: 70, quietResidentialFeel: 79, summary: "Balanced transit-connected living with more space, practical amenities, and a calmer residential tone.", fitLabel: "Best for growing households" },
  "annex-bloor": { familyFriendly: 73, transitFriendly: 96, convenience: 92, urbanLifestyle: 95, quietResidentialFeel: 48, summary: "Prestige, culture, and exceptional walk-transit access define this highly urban, highly connected area.", fitLabel: "Best for culture-driven urban buyers" },
  "leslieville-queen": { familyFriendly: 85, transitFriendly: 74, convenience: 82, urbanLifestyle: 78, quietResidentialFeel: 81, summary: "Neighbourhood charm, local retail, and family-oriented streets create a strong east-end lifestyle package.", fitLabel: "Best for neighbourhood character seekers" },
  "etobicoke-lakeshore": { familyFriendly: 80, transitFriendly: 69, convenience: 76, urbanLifestyle: 72, quietResidentialFeel: 87, summary: "Relaxed lakeside living with outdoor appeal and solid commuter practicality.", fitLabel: "Best for waterfront calm with city access" }
};

export const demoPropertyDrafts: Record<string, PropertyDraft> = {
  "waterfront-quay": {
    priceLabel: "$1.18M",
    propertyType: "Condo",
    bedrooms: 2,
    bathrooms: 2,
    sizeLabel: "918 sq ft",
    highlights: ["Walk to the waterfront trail", "Quick Union Station access", "Premium building amenities"],
    quickFacts: ["Built 2019", "South-west exposure", "1 parking space"],
    imageUrl: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80"
  },
  "liberty-king": {
    priceLabel: "$899K",
    propertyType: "Condo",
    bedrooms: 2,
    bathrooms: 2,
    sizeLabel: "842 sq ft",
    highlights: ["Village-style amenities", "Popular with professionals", "Strong transit mix"],
    quickFacts: ["Built 2015", "Large balcony", "Locker included"],
    imageUrl: "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&w=1200&q=80"
  },
  "northyork-yonge": {
    priceLabel: "$1.05M",
    propertyType: "Townhome",
    bedrooms: 3,
    bathrooms: 3,
    sizeLabel: "1,420 sq ft",
    highlights: ["Near North York Centre", "Good school options nearby", "Balanced urban-suburban feel"],
    quickFacts: ["Built 2012", "Private terrace", "Visitor parking"],
    imageUrl: "https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1200&q=80"
  },
  "annex-bloor": {
    priceLabel: "$1.42M",
    propertyType: "Condo",
    bedrooms: 2,
    bathrooms: 2,
    sizeLabel: "1,038 sq ft",
    highlights: ["Near museums and U of T", "Excellent subway access", "Highly walkable streetscape"],
    quickFacts: ["Built 2021", "Concierge", "Large den"],
    imageUrl: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80"
  },
  "leslieville-queen": {
    priceLabel: "$1.27M",
    propertyType: "Semi-detached",
    bedrooms: 3,
    bathrooms: 2,
    sizeLabel: "1,560 sq ft",
    highlights: ["Popular cafes and parks", "Good family appeal", "Distinct neighbourhood identity"],
    quickFacts: ["Renovated kitchen", "Finished basement", "Backyard studio"],
    imageUrl: "https://images.unsplash.com/photo-1464146072230-91cabc968266?auto=format&fit=crop&w=1200&q=80"
  },
  "etobicoke-lakeshore": {
    priceLabel: "$968K",
    propertyType: "Condo",
    bedrooms: 2,
    bathrooms: 2,
    sizeLabel: "970 sq ft",
    highlights: ["Near Humber Bay parks", "Popular waterfront trails", "Balanced value proposition"],
    quickFacts: ["Built 2018", "Lake view", "2 balconies"],
    imageUrl: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80"
  }
};
