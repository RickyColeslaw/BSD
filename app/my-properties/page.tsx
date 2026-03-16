"use client";

import Link from "next/link";
import { useAppContext } from "@/components/providers/app-provider";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { demoProperties } from "@/lib/mock-data";

export default function MyPropertiesPage() {
  const { portfolioProperties, removePortfolioProperty, propertyDrafts } = useAppContext();
  const properties = demoProperties.filter((property) => portfolioProperties.includes(property.id));

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-sm uppercase tracking-[0.18em] text-slate-400">My Properties</div>
          <h1 className="mt-3 text-3xl font-semibold text-ink">Saved portfolio properties</h1>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Keep a reusable set of listings ready for future client reports and comparisons.
          </p>
        </div>
        <Link href="/dashboard">
          <Button>Back to Dashboard</Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {properties.length ? (
          properties.map((property) => {
            const draft = propertyDrafts[property.id];
            const imageUrl = draft?.imageUrl;

            return (
              <Card key={property.id} className="p-5">
                {imageUrl ? (
                  <img src={imageUrl} alt={property.address} className="mb-4 h-36 w-full rounded-[20px] object-cover" />
                ) : (
                  <div className="mb-4 flex h-36 items-center justify-center rounded-[20px] bg-mist text-sm font-medium text-slate-500">
                    Property image placeholder
                  </div>
                )}
                <div className="text-sm font-semibold text-ink">{property.address}</div>
                <div className="mt-1 text-sm text-slate-500">{property.neighbourhood}</div>
                <div className="mt-4 grid gap-2 text-sm text-slate-600">
                  <div>{draft?.priceLabel || "Price not entered"}</div>
                  <div>{draft?.propertyType || property.propertyType || "Type not entered"}</div>
                  <div>
                    {(draft?.bedrooms ?? property.bedrooms)} bed / {(draft?.bathrooms ?? property.bathrooms)} bath
                  </div>
                  <div>{draft?.sizeLabel || property.sizeLabel || "Size not entered"}</div>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href={`/report/${property.id}`}>
                    <Button className="bg-white text-ink ring-1 ring-inset ring-slate-200 hover:bg-mist">Open Report</Button>
                  </Link>
                  <button type="button" onClick={() => removePortfolioProperty(property.id)} className="text-sm font-semibold text-slate-500">
                    Remove
                  </button>
                </div>
              </Card>
            );
          })
        ) : (
          <Card className="p-10 text-center text-sm text-slate-500">
            No properties in your portfolio yet. Save one from a report or comparison view to build your working list.
          </Card>
        )}
      </div>
    </main>
  );
}
