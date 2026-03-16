import { lifestyleData } from "@/lib/mock-data";
import { LifestyleSummary } from "@/lib/types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getLifestyleSummary(propertyId: string): Promise<LifestyleSummary> {
  await delay(100);
  return lifestyleData[propertyId];
}
