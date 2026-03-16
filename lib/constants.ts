import { CategoryKey, RealtorBranding } from "@/lib/types";

export const categoryOptions: { key: CategoryKey; label: string; description: string }[] = [
  {
    key: "publicSafety",
    label: "Public safety context",
    description: "Contextual nearby services and public safety information"
  },
  {
    key: "schoolZone",
    label: "School zone",
    description: "Elementary and secondary catchment overview"
  },
  {
    key: "votingZone",
    label: "Voting zone",
    description: "Ward and riding details for local context"
  },
  {
    key: "grocery",
    label: "Nearest grocery store",
    description: "Closest everyday grocery option"
  },
  {
    key: "elementarySchool",
    label: "Nearest elementary school",
    description: "Closest elementary school reference"
  },
  {
    key: "highSchool",
    label: "Nearest high school",
    description: "Closest high school reference"
  },
  {
    key: "policeStation",
    label: "Nearest police station",
    description: "Nearby station and travel context"
  },
  {
    key: "ttcStation",
    label: "Nearest TTC station",
    description: "Subway or LRT access snapshot"
  },
  {
    key: "busStop",
    label: "Nearest bus stop",
    description: "Surface transit walking convenience"
  },
  {
    key: "commute",
    label: "Commute information",
    description: "Transit to Union and downtown driving context"
  },
  {
    key: "lifestyle",
    label: "Lifestyle summary",
    description: "Buyer-friendly neighbourhood fit summary"
  }
];

export const defaultCategories: CategoryKey[] = [
  "publicSafety",
  "schoolZone",
  "votingZone",
  "grocery",
  "elementarySchool",
  "highSchool",
  "ttcStation",
  "busStop",
  "commute",
  "lifestyle"
];

export const defaultBranding: RealtorBranding = {
  agentName: "Sofia Bennett",
  brokerageName: "Harbourline Realty",
  email: "sofia@harbourline.ca",
  phone: "(416) 555-0149",
  accentColor: "#0F8B8D",
  logoText: "HB",
  tagline: "Neighbourhood insight that helps clients decide with confidence."
};
