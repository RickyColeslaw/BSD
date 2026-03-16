import { demoProperties } from "@/lib/mock-data";
import { Property } from "@/lib/types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function searchTorontoAddresses(query: string): Promise<Property[]> {
  await delay(180);

  const normalized = query.toLowerCase();
  if (!normalized) {
    return demoProperties.slice(0, 5);
  }

  return demoProperties.filter(
    (property) =>
      property.address.toLowerCase().includes(normalized) ||
      property.neighbourhood.toLowerCase().includes(normalized) ||
      property.area.toLowerCase().includes(normalized)
  );
}
