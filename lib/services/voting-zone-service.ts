import { votingZones } from "@/lib/mock-data";
import { VotingZone } from "@/lib/types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getVotingZone(propertyId: string): Promise<VotingZone> {
  await delay(120);
  return votingZones[propertyId];
}
