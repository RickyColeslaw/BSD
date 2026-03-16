"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { MapPanel } from "@/components/map-panel";
import { ComparisonRow, PropertyReport } from "@/lib/types";
import { formatDistance } from "@/lib/utils";

export function ComparisonTable({ reports, rows }: { reports: PropertyReport[]; rows: ComparisonRow[] }) {
  const [openMaps, setOpenMaps] = useState<Record<string, boolean>>({});

  const amenityRowMap: Record<string, "grocery" | "elementarySchool" | "highSchool" | "policeStation" | "ttcStation" | "busStop" | undefined> = {
    grocery: "grocery",
    elementary: "elementarySchool",
    highSchool: "highSchool",
    policeStation: "policeStation",
    ttcStation: "ttcStation",
    busStop: "busStop"
  };

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full border-separate border-spacing-0">
          <thead className="sticky top-0 z-10 bg-white">
            <tr>
              <th className="min-w-[240px] border-b border-slate-200 px-6 py-5 text-left text-xs uppercase tracking-[0.18em] text-slate-400">
                Comparison
              </th>
              {reports.map((report) => (
                <th key={report.property.id} className="min-w-[280px] border-b border-slate-200 px-6 py-5 text-left">
                  <div className="text-sm font-semibold text-ink">{report.property.address}</div>
                  <div className="mt-1 text-sm text-slate-500">
                    {report.property.neighbourhood} - {report.property.priceLabel}
                  </div>
                  <div className="mt-3 flex gap-2 text-xs text-slate-500">
                    <span>{formatDistance(report.commute.nearestSubwayKm)} to TTC</span>
                    <span>{report.commute.unionStationTransitMinutes} min to Union</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key}>
                <td className="border-b border-slate-100 bg-cloud px-6 py-5 align-top text-sm font-semibold text-ink">{row.label}</td>
                {reports.map((report) => {
                  const metric = row.values[report.property.id];
                  const placeType = amenityRowMap[row.key];
                  const place = placeType ? report.amenities.find((item) => item.type === placeType) : undefined;
                  const mapKey = `${row.key}-${report.property.id}`;
                  const showMap = openMaps[mapKey];

                  return (
                    <td key={report.property.id} className="border-b border-slate-100 px-6 py-5 align-top text-sm text-slate-600">
                      {metric.highlight === "best" ? <Badge className="mb-3 bg-ink text-white">Closest</Badge> : null}
                      <div className="leading-7">{metric.value}</div>
                      {place ? (
                        <button
                          type="button"
                          onClick={() => setOpenMaps((current) => ({ ...current, [mapKey]: !current[mapKey] }))}
                          className="mt-3 text-sm font-semibold text-teal"
                        >
                          {showMap ? "Hide Map" : "Show Map"}
                        </button>
                      ) : null}
                      {place && showMap ? (
                        <div className="mt-4">
                          <MapPanel property={report.property} amenities={[place]} compact showMeta={false} />
                        </div>
                      ) : null}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
