"use client";

import { AddressInput } from "@/components/address-input";
import { CategorySelector } from "@/components/category-selector";
import { SavedPropertiesPanel } from "@/components/saved-properties-panel";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { defaultCategories } from "@/lib/constants";
import { demoProperties, demoPropertyDrafts } from "@/lib/mock-data";
import { CategoryKey, Property } from "@/lib/types";
import { buildGradient, serializeCategories } from "@/lib/utils";
import { useAppContext } from "@/components/providers/app-provider";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

export default function DashboardPage() {
  const router = useRouter();
  const { branding, propertyDrafts, updatePropertyDraft } = useAppContext();
  const [mode, setMode] = useState<"single" | "comparison">("single");
  const [categories, setCategories] = useState<CategoryKey[]>(defaultCategories);
  const [selected, setSelected] = useState<Property[]>([demoProperties[0]]);

  const readyForCompare = mode === "comparison" && selected.length >= 2 && selected.length <= 5;
  const readyForSingle = mode === "single" && selected[0];

  const previewProperties = useMemo(
    () => (mode === "single" ? selected.slice(0, 1) : selected),
    [mode, selected]
  );

  const handleSelect = (index: number, property: Property) => {
    setSelected((current) => {
      const next = [...current];
      next[index] = property;
      return Array.from(new Map(next.filter(Boolean).map((item) => [item.id, item])).values());
    });
  };

  const readLines = (value: string) =>
    value
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

  const autoPopulateSelectedProperties = () => {
    selected.forEach((property) => {
      const draft = demoPropertyDrafts[property.id];
      if (draft) {
        updatePropertyDraft(property.id, draft);
      }
    });
  };

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-8">
          <Card className="p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-sm uppercase tracking-[0.2em] text-slate-400">Demo dashboard</div>
                <h1 className="mt-3 text-3xl font-semibold text-ink">Build a Toronto client-ready report</h1>
              </div>
              <div className="flex rounded-full bg-mist p-1">
                {["single", "comparison"].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => {
                      setMode(value as "single" | "comparison");
                      if (value === "single") {
                        setSelected((current) => [current[0] ?? demoProperties[0]]);
                      } else if (selected.length < 2) {
                        setSelected([demoProperties[0], demoProperties[1]]);
                      }
                    }}
                    className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${mode === value ? "bg-white text-ink shadow-soft" : "text-slate-500"}`}
                  >
                    {value} mode
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 space-y-5">
              {previewProperties.map((property, index) => (
                <div key={`${property?.id ?? "property"}-${index}`} className="space-y-4">
                  <AddressInput
                    label={mode === "single" ? "Property address" : `Property ${index + 1}`}
                    value={property}
                    onSelect={(nextProperty) => handleSelect(index, nextProperty)}
                  />
                  {property ? (
                    <div className="rounded-[24px] border border-slate-200 bg-cloud p-5">
                      <div className="mb-4 text-sm font-semibold text-ink">Realtor-entered property details</div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <label className="block">
                          <div className="mb-2 text-sm font-medium text-slate-600">Price</div>
                          <input
                            value={propertyDrafts[property.id]?.priceLabel ?? property.priceLabel}
                            onChange={(event) => updatePropertyDraft(property.id, { priceLabel: event.target.value })}
                            placeholder="Enter price"
                            className="w-full rounded-[18px] border border-slate-200 bg-white px-4 py-3 text-sm text-ink outline-none"
                          />
                        </label>
                        <label className="block">
                          <div className="mb-2 text-sm font-medium text-slate-600">Property Image</div>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(event) => {
                              const file = event.target.files?.[0];
                              if (!file) {
                                return;
                              }

                              const reader = new FileReader();
                              reader.onload = () => {
                                if (typeof reader.result === "string") {
                                  updatePropertyDraft(property.id, { imageUrl: reader.result });
                                }
                              };
                              reader.readAsDataURL(file);
                            }}
                            className="w-full rounded-[18px] border border-slate-200 bg-white px-4 py-[11px] text-sm text-slate-600 outline-none file:mr-3 file:rounded-full file:border-0 file:bg-mist file:px-3 file:py-2 file:text-sm file:font-semibold file:text-ink"
                          />
                        </label>
                      </div>
                      <div className="mt-4 grid gap-4 md:grid-cols-2">
                        <label className="block">
                          <div className="mb-2 text-sm font-medium text-slate-600">Highlights</div>
                          <textarea
                            value={(propertyDrafts[property.id]?.highlights ?? property.highlights).join("\n")}
                            onChange={(event) => updatePropertyDraft(property.id, { highlights: readLines(event.target.value) })}
                            placeholder="One highlight per line"
                            className="min-h-28 w-full rounded-[18px] border border-slate-200 bg-white px-4 py-3 text-sm text-ink outline-none"
                          />
                        </label>
                        <label className="block">
                          <div className="mb-2 text-sm font-medium text-slate-600">Quick Facts</div>
                          <textarea
                            value={(propertyDrafts[property.id]?.quickFacts ?? property.quickFacts).join("\n")}
                            onChange={(event) => updatePropertyDraft(property.id, { quickFacts: readLines(event.target.value) })}
                            placeholder="One fact per line"
                            className="min-h-28 w-full rounded-[18px] border border-slate-200 bg-white px-4 py-3 text-sm text-ink outline-none"
                          />
                        </label>
                      </div>
                      <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                        <label className="block">
                          <div className="mb-2 text-sm font-medium text-slate-600">Property Type</div>
                          <input
                            value={propertyDrafts[property.id]?.propertyType ?? property.propertyType}
                            onChange={(event) => updatePropertyDraft(property.id, { propertyType: event.target.value })}
                            placeholder="Condo, Detached, Townhome"
                            className="w-full rounded-[18px] border border-slate-200 bg-white px-4 py-3 text-sm text-ink outline-none"
                          />
                        </label>
                        <label className="block">
                          <div className="mb-2 text-sm font-medium text-slate-600">Bedrooms</div>
                          <input
                            type="number"
                            min="0"
                            value={propertyDrafts[property.id]?.bedrooms ?? property.bedrooms}
                            onChange={(event) => updatePropertyDraft(property.id, { bedrooms: Number(event.target.value) || 0 })}
                            className="w-full rounded-[18px] border border-slate-200 bg-white px-4 py-3 text-sm text-ink outline-none"
                          />
                        </label>
                        <label className="block">
                          <div className="mb-2 text-sm font-medium text-slate-600">Bathrooms</div>
                          <input
                            type="number"
                            min="0"
                            value={propertyDrafts[property.id]?.bathrooms ?? property.bathrooms}
                            onChange={(event) => updatePropertyDraft(property.id, { bathrooms: Number(event.target.value) || 0 })}
                            className="w-full rounded-[18px] border border-slate-200 bg-white px-4 py-3 text-sm text-ink outline-none"
                          />
                        </label>
                        <label className="block">
                          <div className="mb-2 text-sm font-medium text-slate-600">Size / Sq Ft</div>
                          <input
                            value={propertyDrafts[property.id]?.sizeLabel ?? property.sizeLabel}
                            onChange={(event) => updatePropertyDraft(property.id, { sizeLabel: event.target.value })}
                            placeholder="e.g. 1,250 sq ft"
                            className="w-full rounded-[18px] border border-slate-200 bg-white px-4 py-3 text-sm text-ink outline-none"
                          />
                        </label>
                      </div>
                    </div>
                  ) : null}
                </div>
              ))}

              {mode === "comparison" && selected.length < 5 ? (
                <button
                  type="button"
                  onClick={() => setSelected((current) => [...current, demoProperties[current.length]])}
                  className="text-sm font-semibold text-teal"
                >
                  + Add another property
                </button>
              ) : null}

              <div className="flex flex-wrap gap-3">
                <Button
                  className="bg-white text-ink ring-1 ring-inset ring-slate-200 hover:bg-cloud"
                  onClick={() => setSelected(mode === "single" ? [demoProperties[0]] : demoProperties.slice(0, 3))}
                >
                  Use sample demo properties
                </Button>
                <Button
                  className="bg-white text-ink ring-1 ring-inset ring-slate-200 hover:bg-cloud"
                  onClick={autoPopulateSelectedProperties}
                >
                  Auto-populate demo details
                </Button>
                {readyForSingle ? (
                  <Button onClick={() => router.push(`/report/${selected[0].id}?categories=${serializeCategories(categories)}`)}>
                    Generate Report
                  </Button>
                ) : null}
                {readyForCompare ? (
                  <Link href={`/compare?ids=${selected.map((property) => property.id).join(",")}&categories=${serializeCategories(categories)}`}>
                    <Button className="bg-teal hover:bg-[#0d7778]">Compare Properties</Button>
                  </Link>
                ) : null}
              </div>
            </div>
          </Card>

          <Card className="p-8">
            <div className="mb-6">
              <div className="text-sm uppercase tracking-[0.2em] text-slate-400">Report sections</div>
              <h2 className="mt-2 text-2xl font-semibold text-ink">Choose what matters for this client</h2>
            </div>
            <CategorySelector selected={categories} onChange={setCategories} />
          </Card>

          <SavedPropertiesPanel />
        </div>

        <div className="space-y-8">
          <Card className="overflow-hidden p-8">
            <div className="rounded-[30px] p-7 text-white" style={buildGradient(branding.accentColor)}>
              <div className="text-sm uppercase tracking-[0.18em] text-white/65">Branding preview</div>
              <div className="mt-4 text-3xl font-semibold">{branding.agentName}</div>
              <div className="mt-2 text-white/75">{branding.brokerageName}</div>
              <div className="mt-8 rounded-[24px] border border-white/15 bg-white/10 p-5">
                <div className="text-sm uppercase tracking-[0.16em] text-white/60">Report promise</div>
                <p className="mt-3 text-sm leading-7 text-white/80">{branding.tagline}</p>
              </div>
            </div>
            <div className="mt-6 grid gap-4 text-sm text-slate-600">
              <div>{branding.email}</div>
              <div>{branding.phone}</div>
              <Link href="/settings" className="font-semibold text-teal">
                Update branding settings
              </Link>
            </div>
          </Card>

          <Card className="p-8">
            <div className="text-sm uppercase tracking-[0.18em] text-slate-400">Demo flow</div>
            <div className="mt-4 space-y-4 text-sm leading-7 text-slate-600">
              <p>1. Select one property or build a 2 to 5 property shortlist.</p>
              <p>2. Choose the neighbourhood context sections you want to present.</p>
              <p>3. Generate a buyer-friendly screen view and a print-ready branded report.</p>
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}
