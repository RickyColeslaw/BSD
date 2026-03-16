import { demoProperties } from "@/lib/mock-data";
import { Property, PropertyDraft } from "@/lib/types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const PROPERTY_DRAFTS_KEY = "toronto-demo-property-drafts";

function readPropertyDrafts(): Record<string, PropertyDraft> {
  if (typeof window === "undefined") {
    return {};
  }

  try {
    const raw = window.localStorage.getItem(PROPERTY_DRAFTS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, PropertyDraft>) : {};
  } catch {
    return {};
  }
}

function mergePropertyDraft(property: Property): Property {
  const draft = readPropertyDrafts()[property.id];
  if (!draft) {
    return property;
  }

  return {
    ...property,
    priceLabel: draft.priceLabel,
    propertyType: draft.propertyType,
    bedrooms: draft.bedrooms,
    bathrooms: draft.bathrooms,
    sizeLabel: draft.sizeLabel,
    highlights: draft.highlights,
    quickFacts: draft.quickFacts
  };
}

export async function getAllDemoProperties(): Promise<Property[]> {
  await delay(140);
  return demoProperties.map(mergePropertyDraft);
}

export async function getPropertyById(id: string): Promise<Property | undefined> {
  await delay(140);
  const property = demoProperties.find((item) => item.id === id);
  return property ? mergePropertyDraft(property) : undefined;
}
