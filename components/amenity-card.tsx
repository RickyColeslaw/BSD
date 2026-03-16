"use client";

import { useState } from "react";
import { MapPanel } from "@/components/map-panel";
import { Card } from "@/components/ui/card";
import { NearbyPlace, Property } from "@/lib/types";
import { formatDistance } from "@/lib/utils";

export function AmenityCard({ place, property }: { place: NearbyPlace; property: Property }) {
  const [showMap, setShowMap] = useState(false);

  return (
    <Card className="p-5">
      <div className="text-sm font-semibold text-ink">{place.name}</div>
      <div className="mt-1 text-sm text-slate-500">{place.address}</div>
      <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
        <span>{formatDistance(place.distanceKm)}</span>
        <span>{place.travelMinutes} min</span>
      </div>
      <button type="button" onClick={() => setShowMap((current) => !current)} className="mt-4 text-sm font-semibold text-teal">
        {showMap ? "Hide Map" : "Show Map"}
      </button>
      {showMap ? (
        <div className="mt-4">
          <MapPanel property={property} amenities={[place]} compact showMeta={false} />
        </div>
      ) : null}
    </Card>
  );
}
