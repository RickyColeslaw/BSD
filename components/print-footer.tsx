import { RealtorBranding } from "@/lib/types";

export function PrintFooter({ branding }: { branding: RealtorBranding }) {
  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 text-xs text-slate-500">
      <div>
        Prepared for demonstration purposes using mock Toronto property and neighbourhood context.
      </div>
      <div>
        {branding.agentName} - {branding.email} - {branding.phone}
      </div>
    </div>
  );
}
