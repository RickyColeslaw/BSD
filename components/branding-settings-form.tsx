"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RealtorBranding } from "@/lib/types";
import { useState } from "react";

export function BrandingSettingsForm({
  value,
  onSave
}: {
  value: RealtorBranding;
  onSave: (branding: RealtorBranding) => void;
}) {
  const [form, setForm] = useState(value);

  return (
    <Card className="p-8">
      <div className="grid gap-5 md:grid-cols-2">
        {[
          ["Agent name", "agentName"],
          ["Brokerage name", "brokerageName"],
          ["Email", "email"],
          ["Phone", "phone"],
          ["Logo text", "logoText"],
          ["Accent color", "accentColor"]
        ].map(([label, key]) => (
          <label key={key} className="block">
            <div className="mb-2 text-sm font-semibold text-ink">{label}</div>
            <input
              value={form[key as keyof RealtorBranding]}
              onChange={(event) => setForm({ ...form, [key]: event.target.value })}
              className="w-full rounded-[18px] border border-slate-200 px-4 py-3 text-sm outline-none ring-0"
            />
          </label>
        ))}
      </div>
      <label className="mt-5 block">
        <div className="mb-2 text-sm font-semibold text-ink">Tagline / bio</div>
        <textarea
          value={form.tagline}
          onChange={(event) => setForm({ ...form, tagline: event.target.value })}
          className="min-h-28 w-full rounded-[18px] border border-slate-200 px-4 py-3 text-sm outline-none"
        />
      </label>
      <div className="mt-6">
        <Button onClick={() => onSave(form)}>Save Branding</Button>
      </div>
    </Card>
  );
}
