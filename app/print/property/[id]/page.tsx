"use client";

export const dynamic = "force-dynamic";

import { CommuteCard } from "@/components/commute-card";
import { LifestyleCard } from "@/components/lifestyle-card";
import { MapPanel } from "@/components/map-panel";
import { PrintFooter } from "@/components/print-footer";
import { PrintHeader } from "@/components/print-header";
import { PublicSafetyCard } from "@/components/public-safety-card";
import { SchoolZoneCard } from "@/components/school-zone-card";
import { VotingZoneCard } from "@/components/voting-zone-card";
import { useAppContext } from "@/components/providers/app-provider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { buildPropertyReport } from "@/lib/services/report-service";
import { CategoryKey, PropertyReport } from "@/lib/types";
import { formatTimestamp, parseCategories } from "@/lib/utils";
import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function PrintPropertyPage() {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const { branding, propertyDrafts } = useAppContext();
  const [report, setReport] = useState<PropertyReport | null>(null);
  const categories = parseCategories(searchParams.get("categories"));

  useEffect(() => {
    buildPropertyReport(params.id).then(setReport);
  }, [params.id]);

  if (!report) {
    return <main className="mx-auto max-w-5xl px-6 py-16">Loading printable report...</main>;
  }

  const activeCategories = categories.length ? categories : (["publicSafety", "schoolZone", "votingZone", "commute", "lifestyle"] as CategoryKey[]);
  const propertyImage = propertyDrafts[report.property.id]?.imageUrl;
  const displayPrice = report.property.priceLabel || "Price not entered";

  return (
    <main className="print-page mx-auto max-w-5xl px-6 py-10">
      <div className="no-print mb-6 flex justify-end">
        <Button onClick={() => window.print()}>Print Report</Button>
      </div>
      <PrintHeader
        branding={branding}
        title={report.property.address}
        subtitle={`${report.property.neighbourhood} - ${displayPrice} - Generated ${formatTimestamp(report.generatedAt)}`}
      />
      <Card className="mt-6 p-8">
        {propertyImage ? (
          <img src={propertyImage} alt={report.property.address} className="mb-6 h-52 w-full rounded-[24px] object-cover" />
        ) : (
          <div className="mb-6 flex h-52 items-center justify-center rounded-[24px] bg-mist text-sm font-medium text-slate-500">
            Property image placeholder
          </div>
        )}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[displayPrice, report.property.propertyType, `${report.property.bedrooms} bed / ${report.property.bathrooms} bath`, report.property.sizeLabel].map((value) => (
            <div key={value} className="rounded-[22px] bg-mist p-4 text-sm font-semibold text-ink">
              {value}
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm leading-7 text-slate-600">{report.property.buyerSummary}</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Highlights</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {report.property.highlights.length
                ? report.property.highlights.map((item) => <li key={item}>{item}</li>)
                : <li>Highlights not entered.</li>}
            </ul>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Quick facts</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {report.property.quickFacts.length
                ? report.property.quickFacts.map((item) => <li key={item}>{item}</li>)
                : <li>Quick facts not entered.</li>}
            </ul>
          </div>
        </div>
      </Card>
      <div className="mt-6">
        <MapPanel property={report.property} amenities={report.amenities} />
      </div>
      <div className="mt-6 grid gap-6">
        {activeCategories.includes("publicSafety") ? <PublicSafetyCard context={report.publicSafety} /> : null}
        {activeCategories.includes("schoolZone") ? <SchoolZoneCard schoolZone={report.schoolZone} /> : null}
        {activeCategories.includes("votingZone") ? <VotingZoneCard votingZone={report.votingZone} /> : null}
        {activeCategories.includes("commute") ? <CommuteCard commute={report.commute} /> : null}
        {activeCategories.includes("lifestyle") ? <LifestyleCard lifestyle={report.lifestyle} /> : null}
      </div>
      <PrintFooter branding={branding} />
    </main>
  );
}
