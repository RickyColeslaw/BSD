import { Card } from "@/components/ui/card";
import { VotingZone } from "@/lib/types";

export function VotingZoneCard({ votingZone }: { votingZone: VotingZone }) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-ink">Voting zone</h3>
      <div className="mt-4 grid gap-3 text-sm text-slate-600">
        <div>City ward: {votingZone.cityWard}</div>
        <div>Provincial riding: {votingZone.provincialRiding}</div>
        <div>Federal riding: {votingZone.federalRiding}</div>
      </div>
    </Card>
  );
}
