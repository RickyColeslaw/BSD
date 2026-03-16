import { schoolZones } from "@/lib/mock-data";
import { SchoolZone } from "@/lib/types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getSchoolZone(propertyId: string): Promise<SchoolZone> {
  await delay(120);
  return schoolZones[propertyId];
}
