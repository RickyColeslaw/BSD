"use client";

import { useAppContext } from "@/components/providers/app-provider";
import { ComparisonTable } from "@/components/comparison-table";
import { MapPanel } from "@/components/map-panel";
import { PropertyComparisonColumn } from "@/components/property-comparison-column";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { buildComparisonRows, buildPropertyReport } from "@/lib/services/report-service";
import { CategoryKey, ComparisonRow, PropertyReport } from "@/lib/types";
import { parseCategories, serializeCategories } from "@/lib/utils";
import Link from "next/link";
import { useEffect, useState } from "react";

export function CompareClient({ idsParam, categoriesParam }: { idsParam: string; categoriesParam: string }) {
  const { propertyDrafts, portfolioProperties, togglePortfolioProperty } = useAppContext();
  const ids = idsParam.split(",").filter(Boolean).slice(0, 5);
  const categories = parseCategories(categoriesParam);
  const [reports, setReports] = useState<PropertyReport[]>([]);
  const [rows, setRows] = useState<ComparisonRow[]>([]);

  useEffect(() => {
    Promise.all(ids.map(buildPropertyReport)).then((data) => setReports(data.filter(Boolean) as PropertyReport[]));
    buildComparisonRows(ids).then(setRows);
  }, [idsParam]);

  const activeCategories = categories.length ? categories : (["publicSafety", "schoolZone", "votingZone", "commute", "lifestyle"] as CategoryKey[]);

  const filteredRows = rows.filter((row) => {
    const categoryMap: Record<string, CategoryKey | "always"> = {
      price: "always",
      publicSafety: "publicSafety",
      schoolZone: "schoolZone",
      votingZone: "votingZone",
      elementary: "elementarySchool",
      highSchool: "highSchool",
      grocery: "grocery",
      policeStation: "policeStation",
      ttcStation: "ttcStation",
      busStop: "busStop",
      union: "commute",
      drive: "commute",
      lifestyle: "lifestyle"
    };

    const match = categoryMap[row.key];
    return match === "always" || activeCategories.includes(match);
  });

  if (!reports.length) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-16">
        <Card className="p-12 text-center text-sm text-slate-500">Preparing comparison dashboard...</Card>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl space-y-8 px-6 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-sm uppercase tracking-[0.18em] text-slate-400">Multi-property comparison</div>
          <h1 className="mt-3 text-3xl font-semibold text-ink">Side-by-side Toronto property comparison</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={`/print/compare?ids=${ids.join(",")}&categories=${serializeCategories(activeCategories)}`}>
            <Button className="bg-white text-ink ring-1 ring-inset ring-slate-200 hover:bg-cloud">Print Comparison</Button>
          </Link>
          <Link href="/dashboard">
            <Button>Open Builder</Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        {reports.map((report) => (
          <PropertyComparisonColumn
            key={report.property.id}
            report={report}
            propertyImage={propertyDrafts[report.property.id]?.imageUrl}
            portfolioSaved={portfolioProperties.includes(report.property.id)}
            onSaveToPortfolio={() => togglePortfolioProperty(report.property)}
          />
        ))}
      </div>

      <div className={`grid gap-6 ${reports.length === 1 ? "" : reports.length === 2 ? "xl:grid-cols-2" : "xl:grid-cols-3"}`}>
        {reports.map((report) => (
          <MapPanel key={report.property.id} property={report.property} amenities={report.amenities} compact />
        ))}
      </div>

      <ComparisonTable reports={reports} rows={filteredRows} />
    </main>
  );
}
