import { Property } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface PropertySelectorProps {
  properties: Property[];
  selectedIds: string[];
  onToggle: (property: Property) => void;
}

export function PropertySelector({ properties, selectedIds, onToggle }: PropertySelectorProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {properties.map((property) => {
        const selected = selectedIds.includes(property.id);

        return (
          <button key={property.id} type="button" className="text-left" onClick={() => onToggle(property)}>
            <Card className={`h-full p-5 transition ${selected ? "border-teal bg-[#f4fbfb]" : "hover:-translate-y-1"}`}>
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-ink">{property.address}</div>
                  <div className="mt-1 text-sm text-slate-500">{property.neighbourhood}</div>
                </div>
                <Badge className={selected ? "bg-teal text-white" : ""}>{selected ? "Selected" : property.priceLabel}</Badge>
              </div>
              <div className="text-sm text-slate-600">{property.headline}</div>
            </Card>
          </button>
        );
      })}
    </div>
  );
}
