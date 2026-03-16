import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { LifestyleSummary } from "@/lib/types";

export function LifestyleCard({ lifestyle }: { lifestyle: LifestyleSummary }) {
  const metrics = [
    ["Family Friendly", lifestyle.familyFriendly],
    ["Transit Friendly", lifestyle.transitFriendly],
    ["Convenience", lifestyle.convenience],
    ["Urban Lifestyle", lifestyle.urbanLifestyle],
    ["Quiet Residential Feel", lifestyle.quietResidentialFeel]
  ];

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-ink">Lifestyle summary</h3>
        <Badge>{lifestyle.fitLabel}</Badge>
      </div>
      <p className="mt-4 text-sm leading-7 text-slate-600">{lifestyle.summary}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {metrics.map(([label, score]) => (
          <div key={label} className="rounded-[22px] border border-slate-200 p-4">
            <div className="text-xs uppercase tracking-[0.14em] text-slate-400">{label}</div>
            <div className="mt-3 text-2xl font-semibold text-ink">{score}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}
