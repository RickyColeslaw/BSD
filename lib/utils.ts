import { CategoryKey } from "@/lib/types";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: Array<string | false | null | undefined>) {
  return twMerge(clsx(inputs));
}

export function formatDistance(distanceKm: number) {
  if (distanceKm < 1) {
    return `${Math.round(distanceKm * 1000)} m`;
  }

  return `${distanceKm.toFixed(1)} km`;
}

export function formatTimestamp(date: string) {
  return new Intl.DateTimeFormat("en-CA", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(date));
}

export function serializeCategories(categories: CategoryKey[]) {
  return categories.join(",");
}

export function parseCategories(value?: string | null) {
  return (value?.split(",").filter(Boolean) as CategoryKey[]) ?? [];
}

export function buildGradient(accentColor: string) {
  return {
    backgroundImage: `linear-gradient(135deg, ${accentColor} 0%, #112136 100%)`
  };
}
