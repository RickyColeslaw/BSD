"use client";

import { ComparisonTable } from "@/components/comparison-table";
import { PrintFooter } from "@/components/print-footer";
import { PrintHeader } from "@/components/print-header";
import { useAppContext } from "@/components/providers/app-provider";
import { Button } from "@/components/ui/button";
import { buildComparisonRows, buildPropertyReport } from "@/lib/services/report-service";
import { CategoryKey, ComparisonRow, PropertyReport } from "@/lib/types";
import { parseCategories } from "@/lib/utils";
import { useEffect, useState } from "react";

export function PrintCompareClient({ idsParam, categoriesParam }: { idsParam: string; categoriesParam: string }) {
  const { branding } = useAppContext();
  const ids = idsParam.split(",").filter(Boolean).slice(0, 5);
  const categories = parseCategories(categoriesParam);
  const [reports, setReports] = useState<PropertyReport[]>([]);
  const [rows, setRows] = useState<ComparisonRow[]>([]);

  useEffect(() => {
    Promise.all(ids.map(buildPropertyReport)).then((data) => setReports(data.filter(Boolean) as PropertyReport[]));
    buildComparisonRows(ids).then(setRows);
  }, [idsParam]);

  if (!reports.length) {
    return <main className="mx-auto max-w-6xl px-6 py-16">Loading comparison print view...</main>;
  }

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

  return (
    <main className="print-page mx-auto max-w-6xl px-6 py-10">
      <div className="no-print mb-6 flex justify-end">
        <Button onClick={() => window.print()}>Print Comparison</Button>
      </div>
      <PrintHeader
        branding={branding}
        title="Toronto comparison report"
        subtitle="Side-by-side neighbourhood context, commute signals, and buyer-friendly fit notes."
      />
      <div className="mt-6">
        <ComparisonTable reports={reports} rows={filteredRows} />
      </div>
      <PrintFooter branding={branding} />
    </main>
  );
}
