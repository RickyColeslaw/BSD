import { Card } from "@/components/ui/card";
import { PublicSafetyContext } from "@/lib/types";

export function PublicSafetyCard({ context }: { context: PublicSafetyContext }) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-ink">Public safety context</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{context.overview}</p>
      <p className="mt-3 text-sm leading-7 text-slate-600">{context.nearbyServices}</p>
      <p className="mt-3 text-sm leading-7 text-slate-500">{context.serviceNotes}</p>
    </Card>
  );
}
