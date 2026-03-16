import { RealtorBranding } from "@/lib/types";
import { buildGradient } from "@/lib/utils";

export function PrintHeader({ branding, title, subtitle }: { branding: RealtorBranding; title: string; subtitle: string }) {
  return (
    <div className="rounded-[28px] p-8 text-white print:rounded-none" style={buildGradient(branding.accentColor)}>
      <div className="flex items-start justify-between gap-6">
        <div>
          <div className="text-sm uppercase tracking-[0.28em] text-white/70">Toronto neighbourhood intelligence</div>
          <h1 className="mt-3 text-3xl font-semibold">{title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/80">{subtitle}</p>
        </div>
        <div className="rounded-[24px] border border-white/20 bg-white/10 px-5 py-4 text-right">
          <div className="text-2xl font-semibold">{branding.logoText}</div>
          <div className="mt-2 text-sm">{branding.agentName}</div>
          <div className="text-sm text-white/70">{branding.brokerageName}</div>
        </div>
      </div>
    </div>
  );
}
