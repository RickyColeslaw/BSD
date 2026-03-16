"use client";

import { defaultBranding } from "@/lib/constants";
import { Property, PropertyDraft, RealtorBranding } from "@/lib/types";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

interface AppContextValue {
  branding: RealtorBranding;
  updateBranding: (branding: RealtorBranding) => void;
  savedProperties: string[];
  toggleSavedProperty: (property: Property) => void;
  removeSavedProperty: (propertyId: string) => void;
  propertyDrafts: Record<string, PropertyDraft>;
  updatePropertyDraft: (propertyId: string, draft: Partial<PropertyDraft>) => void;
  portfolioProperties: string[];
  togglePortfolioProperty: (property: Property) => void;
  removePortfolioProperty: (propertyId: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const BRANDING_KEY = "toronto-demo-branding";
const SAVED_KEY = "toronto-demo-saved";
const PROPERTY_DRAFTS_KEY = "toronto-demo-property-drafts";
const PORTFOLIO_KEY = "toronto-demo-portfolio";

function readStorageValue<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    window.localStorage.removeItem(key);
    return fallback;
  }
}

function writeStorageValue(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore demo persistence failures so the UI keeps working.
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [branding, setBranding] = useState<RealtorBranding>(defaultBranding);
  const [savedProperties, setSavedProperties] = useState<string[]>([]);
  const [propertyDrafts, setPropertyDrafts] = useState<Record<string, PropertyDraft>>({});
  const [portfolioProperties, setPortfolioProperties] = useState<string[]>([]);

  useEffect(() => {
    setBranding(readStorageValue(BRANDING_KEY, defaultBranding));
    setSavedProperties(readStorageValue(SAVED_KEY, []));
    setPropertyDrafts(readStorageValue(PROPERTY_DRAFTS_KEY, {}));
    setPortfolioProperties(readStorageValue(PORTFOLIO_KEY, []));
  }, []);

  const updateBranding = (nextBranding: RealtorBranding) => {
    setBranding(nextBranding);
    writeStorageValue(BRANDING_KEY, nextBranding);
  };

  const toggleSavedProperty = (property: Property) => {
    setSavedProperties((current) => {
      const exists = current.includes(property.id);
      const next = exists ? current.filter((id) => id !== property.id) : [...current, property.id];
      writeStorageValue(SAVED_KEY, next);
      return next;
    });
  };

  const removeSavedProperty = (propertyId: string) => {
    setSavedProperties((current) => {
      const next = current.filter((id) => id !== propertyId);
      writeStorageValue(SAVED_KEY, next);
      return next;
    });
  };

  const updatePropertyDraft = (propertyId: string, draft: Partial<PropertyDraft>) => {
    setPropertyDrafts((current) => {
      const previous = current[propertyId] ?? {
        priceLabel: "",
        propertyType: "",
        bedrooms: 0,
        bathrooms: 0,
        sizeLabel: "",
        highlights: [],
        quickFacts: []
      };
      const nextDraft = {
        ...previous,
        ...draft,
        highlights: draft.highlights ?? previous.highlights,
        quickFacts: draft.quickFacts ?? previous.quickFacts
      };
      const next = { ...current, [propertyId]: nextDraft };
      writeStorageValue(PROPERTY_DRAFTS_KEY, next);
      return next;
    });
  };

  const togglePortfolioProperty = (property: Property) => {
    setPortfolioProperties((current) => {
      const exists = current.includes(property.id);
      const next = exists ? current.filter((id) => id !== property.id) : [...current, property.id];
      writeStorageValue(PORTFOLIO_KEY, next);
      return next;
    });
  };

  const removePortfolioProperty = (propertyId: string) => {
    setPortfolioProperties((current) => {
      const next = current.filter((id) => id !== propertyId);
      writeStorageValue(PORTFOLIO_KEY, next);
      return next;
    });
  };

  return (
    <AppContext.Provider
      value={{
        branding,
        updateBranding,
        savedProperties,
        toggleSavedProperty,
        removeSavedProperty,
        propertyDrafts,
        updatePropertyDraft,
        portfolioProperties,
        togglePortfolioProperty,
        removePortfolioProperty
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const value = useContext(AppContext);
  if (!value) {
    throw new Error("useAppContext must be used within AppProvider");
  }

  return value;
}
