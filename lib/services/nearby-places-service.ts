import { amenityData } from "@/lib/mock-data";
import { NearbyPlace } from "@/lib/types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getNearbyPlaces(propertyId: string): Promise<NearbyPlace[]> {
  await delay(160);
  return amenityData[propertyId] ?? [];
}
