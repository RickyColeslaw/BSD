import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { NearbyPlace, Property } from "@/lib/types";

export function MapPanel({
  property,
  amenities,
  compact = false,
  showMeta = true
}: {
  property: Property;
  amenities: NearbyPlace[];
  compact?: boolean;
  showMeta?: boolean;
}) {
  return (
    <Card className={`overflow-hidden ${compact ? "p-4" : "p-6"}`}>
      {showMeta ? (
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <div className="text-lg font-semibold text-ink">Location map</div>
            <div className="text-sm text-slate-500">{property.neighbourhood} - Toronto</div>
          </div>
          <Badge>Demo map</Badge>
        </div>
      ) : null}
      <div className={`relative overflow-hidden rounded-[28px] ${compact ? "h-64" : "h-[420px]"}`}>
        <div className="absolute inset-0 bg-[linear-gradient(160deg,#e7f4f5_0%,#f4eee8_45%,#eef4f8_100%)]" />
        <div className="absolute inset-0 opacity-60" style={{ backgroundImage: "linear-gradient(rgba(17,33,54,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(17,33,54,0.08) 1px, transparent 1px)", backgroundSize: "44px 44px" }} />
        <div className="absolute left-[18%] top-[18%] h-40 w-40 rounded-full bg-[#d6eef0]" />
        <div className="absolute right-[10%] top-[12%] h-48 w-48 rounded-full bg-[#fff7e9]" />
        <div className="absolute bottom-[10%] left-[12%] h-56 w-56 rounded-full bg-[#eaf0f6]" />
        <div className="absolute inset-x-[14%] top-[34%] h-2 rounded-full bg-white/70" />
        <div className="absolute inset-y-[16%] left-[52%] w-2 rounded-full bg-white/70" />
        <Marker label="Subject property" left="49%" top="50%" primary />
        {amenities.slice(0, 5).map((place, index) => (
          <Marker
            key={place.id}
            label={place.name}
            left={`${18 + index * 12}%`}
            top={`${22 + (index % 3) * 18}%`}
          />
        ))}
      </div>
      {showMeta ? (
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
          {amenities.slice(0, 5).map((place) => (
            <span key={place.id} className="rounded-full bg-mist px-3 py-1">
              {place.name}
            </span>
          ))}
        </div>
      ) : null}
    </Card>
  );
}

function Marker({ label, left, top, primary = false }: { label: string; left: string; top: string; primary?: boolean }) {
  return (
    <div className="absolute" style={{ left, top }}>
      <div className={`h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white shadow-soft ${primary ? "bg-coral" : "bg-teal"}`} />
      <div className="mt-3 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink shadow-soft">{label}</div>
    </div>
  );
}
