"use client";

export const dynamic = "force-dynamic";

import { AmenityCard } from "@/components/amenity-card";
import { CommuteCard } from "@/components/commute-card";
import { LifestyleCard } from "@/components/lifestyle-card";
import { MapPanel } from "@/components/map-panel";
import { PublicSafetyCard } from "@/components/public-safety-card";
import { ReportSummaryCard } from "@/components/report-summary-card";
import { SchoolZoneCard } from "@/components/school-zone-card";
import { VotingZoneCard } from "@/components/voting-zone-card";
import { useAppContext } from "@/components/providers/app-provider";
import { Card } from "@/components/ui/card";
import { buildPropertyReport } from "@/lib/services/report-service";
import { CategoryKey, PropertyReport } from "@/lib/types";
import { formatTimestamp, parseCategories, serializeCategories } from "@/lib/utils";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ReportPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { savedProperties, toggleSavedProperty, propertyDrafts, portfolioProperties, togglePortfolioProperty } = useAppContext();
  const [report, setReport] = useState<PropertyReport | null>(null);

  const categories = parseCategories(searchParams.get("categories"));

  useEffect(() => {
    buildPropertyReport(params.id).then(setReport);
  }, [params.id]);

  if (!report) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-16">
        <Card className="p-12 text-center text-sm text-slate-500">Generating neighbourhood report...</Card>
      </main>
    );
  }

  const activeCategories = categories.length ? categories : (["publicSafety", "schoolZone", "votingZone", "commute", "lifestyle"] as CategoryKey[]);
  const saved = savedProperties.includes(report.property.id);
  const portfolioSaved = portfolioProperties.includes(report.property.id);

  return (
    <main className="mx-auto max-w-7xl space-y-8 px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-sm uppercase tracking-[0.18em] text-slate-400">Single-property results</div>
          <div className="mt-2 text-sm text-slate-500">Generated {formatTimestamp(report.generatedAt)}</div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={`/print/property/${report.property.id}?categories=${serializeCategories(activeCategories)}`} className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink ring-1 ring-inset ring-slate-200">
            Print-friendly view
          </Link>
          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white"
          >
            Back to builder
          </button>
        </div>
      </div>

      <ReportSummaryCard
        report={report}
        propertyImage={propertyDrafts[report.property.id]?.imageUrl}
        saved={saved}
        onSave={() => toggleSavedProperty(report.property)}
        onSaveToPortfolio={() => togglePortfolioProperty(report.property)}
        onPrint={() => router.push(`/print/property/${report.property.id}?categories=${serializeCategories(activeCategories)}`)}
        portfolioSaved={portfolioSaved}
      />

      <MapPanel property={report.property} amenities={report.amenities} />

      <div className="grid gap-6 xl:grid-cols-2">
        {activeCategories.includes("publicSafety") ? <PublicSafetyCard context={report.publicSafety} /> : null}
        {activeCategories.includes("schoolZone") ? <SchoolZoneCard schoolZone={report.schoolZone} /> : null}
        {activeCategories.includes("votingZone") ? <VotingZoneCard votingZone={report.votingZone} /> : null}
        {activeCategories.includes("commute") ? <CommuteCard commute={report.commute} /> : null}
      </div>

      {activeCategories.includes("lifestyle") ? <LifestyleCard lifestyle={report.lifestyle} /> : null}

      <section>
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-ink">Nearby places and location context</h2>
            <p className="mt-2 text-sm text-slate-500">Mock demo data built to preview final report structure and experience.</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {report.amenities.map((place) => (
            <AmenityCard key={place.id} place={place} property={report.property} />
          ))}
        </div>
      </section>
    </main>
  );
}
