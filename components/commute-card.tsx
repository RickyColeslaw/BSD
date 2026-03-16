import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CommuteMetrics } from "@/lib/types";
import { formatDistance } from "@/lib/utils";

export function CommuteCard({ commute }: { commute: CommuteMetrics }) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-ink">Commute intelligence</h3>
        <Badge>Buyer-friendly context</Badge>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Metric label="TTC to Union" value={`${commute.unionStationTransitMinutes} min`} />
        <Metric label="Drive downtown" value={`${commute.downtownDriveMinutes} min`} />
        <Metric label="Nearest subway" value={formatDistance(commute.nearestSubwayKm)} />
        <Metric label="Nearest bus stop" value={formatDistance(commute.nearestBusStopKm)} />
      </div>
      <p className="mt-4 text-sm leading-7 text-slate-600">{commute.transitSummary}</p>
    </Card>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[22px] bg-mist p-4">
      <div className="text-xs uppercase tracking-[0.14em] text-slate-400">{label}</div>
      <div className="mt-2 text-lg font-semibold text-ink">{value}</div>
    </div>
  );
}
