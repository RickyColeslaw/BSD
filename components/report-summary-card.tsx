import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PropertyReport } from "@/lib/types";

interface ReportSummaryCardProps {
  report: PropertyReport;
  propertyImage?: string;
  onSave?: () => void;
  onSaveToPortfolio?: () => void;
  onPrint?: () => void;
  saved?: boolean;
  portfolioSaved?: boolean;
}

export function ReportSummaryCard({ report, propertyImage, onSave, onSaveToPortfolio, onPrint, saved, portfolioSaved }: ReportSummaryCardProps) {
  const { property } = report;
  const displayPrice = property.priceLabel || "Price not entered";

  return (
    <Card className="overflow-hidden">
      <div className="grid gap-8 p-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          {propertyImage ? (
            <img src={propertyImage} alt={property.address} className="mb-6 h-48 w-full rounded-[24px] object-cover" />
          ) : (
            <div className="mb-6 flex h-48 items-center justify-center rounded-[24px] bg-mist text-sm font-medium text-slate-500">
              Property image placeholder
            </div>
          )}
          <Badge>{property.area}</Badge>
          <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-ink">{property.address}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">{property.headline}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {[displayPrice, property.propertyType, `${property.bedrooms} bed`, `${property.bathrooms} bath`, property.sizeLabel].map((value) => (
              <span key={value} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600">
                {value}
              </span>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button onClick={onPrint}>Print Report</Button>
            <Button onClick={onSave} className="bg-white text-ink ring-1 ring-inset ring-slate-200 hover:bg-mist">
              {saved ? "Saved to Comparison" : "Save to Comparison"}
            </Button>
            <Button onClick={onSaveToPortfolio} className="bg-white text-ink ring-1 ring-inset ring-slate-200 hover:bg-mist">
              {portfolioSaved ? "Saved to My Properties" : "Save to My Properties"}
            </Button>
          </div>
        </div>
        <div className="rounded-[28px] bg-mist p-6">
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Buyer-facing summary</div>
          <p className="mt-4 text-sm leading-7 text-slate-600">{property.buyerSummary}</p>
          <div className="mt-6 grid gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Highlights</div>
              <ul className="mt-2 space-y-2 text-sm text-slate-600">
                {property.highlights.length
                  ? property.highlights.map((item) => <li key={item}>{item}</li>)
                  : <li>Highlights not entered.</li>}
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Quick facts</div>
              <ul className="mt-2 space-y-2 text-sm text-slate-600">
                {property.quickFacts.length
                  ? property.quickFacts.map((item) => <li key={item}>{item}</li>)
                  : <li>Quick facts not entered.</li>}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
