"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { demoProperties } from "@/lib/mock-data";
import { useAppContext } from "@/components/providers/app-provider";
import Link from "next/link";

export function SavedPropertiesPanel() {
  const { savedProperties, removeSavedProperty, portfolioProperties } = useAppContext();
  const saved = demoProperties.filter((property) => savedProperties.includes(property.id));

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-lg font-semibold text-ink">Saved comparison list</div>
          <div className="text-sm text-slate-500">Keep shortlists ready for live client meetings.</div>
        </div>
        <Link href={`/compare?ids=${savedProperties.join(",")}`}>
          <Button className="bg-teal hover:bg-[#0d7778]">Compare Properties</Button>
        </Link>
      </div>
      <div className="mt-3">
        <Link href="/my-properties" className="text-sm font-semibold text-teal">
          Open My Properties ({portfolioProperties.length})
        </Link>
      </div>
      <div className="mt-5 grid gap-3">
        {saved.length ? (
          saved.map((property) => (
            <div key={property.id} className="flex items-center justify-between gap-4 rounded-[22px] border border-slate-200 px-4 py-4">
              <div>
                <div className="text-sm font-semibold text-ink">{property.address}</div>
                <div className="text-sm text-slate-500">
                  {property.neighbourhood} - {property.priceLabel}
                </div>
              </div>
              <button type="button" onClick={() => removeSavedProperty(property.id)} className="text-sm font-semibold text-slate-500">
                Remove
              </button>
            </div>
          ))
        ) : (
          <div className="rounded-[22px] bg-cloud px-4 py-8 text-center text-sm text-slate-500">
            No saved properties yet. Generate a report and use Save to Comparison to build a live shortlist.
          </div>
        )}
      </div>
    </Card>
  );
}
