import { publicSafetyData } from "@/lib/mock-data";
import { PublicSafetyContext } from "@/lib/types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getPublicSafetyContext(propertyId: string): Promise<PublicSafetyContext> {
  await delay(150);
  return publicSafetyData[propertyId];
}
