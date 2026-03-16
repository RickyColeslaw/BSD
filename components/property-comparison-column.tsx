import { Card } from "@/components/ui/card";
import { PropertyReport } from "@/lib/types";

export function PropertyComparisonColumn({
  report,
  propertyImage,
  portfolioSaved,
  onSaveToPortfolio
}: {
  report: PropertyReport;
  propertyImage?: string;
  portfolioSaved?: boolean;
  onSaveToPortfolio?: () => void;
}) {
  return (
    <Card className="p-5">
      {propertyImage ? (
        <img src={propertyImage} alt={report.property.address} className="mb-4 h-28 w-full rounded-[20px] object-cover" />
      ) : (
        <div className="mb-4 flex h-28 items-center justify-center rounded-[20px] bg-mist text-sm font-medium text-slate-500">
          Property image placeholder
        </div>
      )}
      <div className="text-sm font-semibold text-ink">{report.property.address}</div>
      <div className="mt-1 text-sm text-slate-500">{report.property.neighbourhood}</div>
      <div className="mt-4 grid gap-3 text-sm text-slate-600">
        <div>{report.property.priceLabel || "Price not entered"}</div>
        <div>{report.property.propertyType || "Type not entered"}</div>
        <div>
          {report.property.bedrooms} bed / {report.property.bathrooms} bath
        </div>
        <div>{report.property.sizeLabel || "Size not entered"}</div>
        <div>{report.lifestyle.fitLabel}</div>
        <div>{report.commute.unionStationTransitMinutes} min to Union</div>
      </div>
      <button type="button" onClick={onSaveToPortfolio} className="mt-4 text-sm font-semibold text-teal">
        {portfolioSaved ? "Saved to My Properties" : "Save to My Properties"}
      </button>
      <div className="mt-4">
        <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Highlights</div>
        <div className="mt-2 text-sm text-slate-600">
          {report.property.highlights.length ? report.property.highlights.join(" - ") : "Not entered"}
        </div>
      </div>
      <div className="mt-4">
        <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Quick facts</div>
        <div className="mt-2 text-sm text-slate-600">
          {report.property.quickFacts.length ? report.property.quickFacts.join(" - ") : "Not entered"}
        </div>
      </div>
    </Card>
  );
}
