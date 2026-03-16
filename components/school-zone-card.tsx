import { Card } from "@/components/ui/card";
import { SchoolZone } from "@/lib/types";

export function SchoolZoneCard({ schoolZone }: { schoolZone: SchoolZone }) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-ink">School zone information</h3>
      <div className="mt-4 grid gap-3 text-sm text-slate-600">
        <div>Elementary: {schoolZone.elementary}</div>
        <div>Secondary: {schoolZone.secondary}</div>
        <div>Board: {schoolZone.board}</div>
      </div>
      <p className="mt-4 text-sm leading-7 text-slate-500">{schoolZone.catchmentNotes}</p>
    </Card>
  );
}
