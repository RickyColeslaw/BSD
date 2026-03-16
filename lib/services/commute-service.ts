import { commuteData } from "@/lib/mock-data";
import { CommuteMetrics } from "@/lib/types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getCommuteMetrics(propertyId: string): Promise<CommuteMetrics> {
  await delay(150);
  return commuteData[propertyId];
}
