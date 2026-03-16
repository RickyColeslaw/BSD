"use client";

import { BrandingSettingsForm } from "@/components/branding-settings-form";
import { useAppContext } from "@/components/providers/app-provider";
import { Card } from "@/components/ui/card";
import { buildGradient } from "@/lib/utils";

export default function SettingsPage() {
  const { branding, updateBranding } = useAppContext();

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="grid gap-8 xl:grid-cols-[1fr_0.8fr]">
        <div>
          <div className="mb-6">
            <div className="text-sm uppercase tracking-[0.18em] text-slate-400">Branding and settings</div>
            <h1 className="mt-3 text-3xl font-semibold text-ink">Customize the demo for your agent brand</h1>
          </div>
          <BrandingSettingsForm value={branding} onSave={updateBranding} />
        </div>
        <Card className="overflow-hidden p-8">
          <div className="rounded-[30px] p-8 text-white" style={buildGradient(branding.accentColor)}>
            <div className="text-sm uppercase tracking-[0.18em] text-white/65">Live preview</div>
            <div className="mt-6 flex items-start justify-between">
              <div>
                <div className="text-3xl font-semibold">{branding.agentName}</div>
                <div className="mt-2 text-white/70">{branding.brokerageName}</div>
              </div>
              <div className="rounded-[22px] border border-white/20 bg-white/10 px-4 py-3 text-xl font-semibold">
                {branding.logoText}
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/80">{branding.tagline}</p>
          </div>
          <div className="mt-6 space-y-3 text-sm text-slate-600">
            <div>{branding.email}</div>
            <div>{branding.phone}</div>
            <div>Used automatically in print-friendly report routes and preview cards.</div>
          </div>
        </Card>
      </div>
    </main>
  );
}
