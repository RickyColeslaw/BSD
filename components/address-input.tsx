"use client";

import { searchTorontoAddresses } from "@/lib/services/geocoding";
import { Property } from "@/lib/types";
import { cn } from "@/lib/utils";
import { MapPin, Search } from "lucide-react";
import { useEffect, useState } from "react";

interface AddressInputProps {
  label: string;
  value?: Property | null;
  onSelect: (property: Property) => void;
}

export function AddressInput({ label, value, onSelect }: AddressInputProps) {
  const [query, setQuery] = useState(value?.address ?? "");
  const [results, setResults] = useState<Property[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setQuery(value?.address ?? "");
  }, [value]);

  useEffect(() => {
    let active = true;

    searchTorontoAddresses(query).then((matches) => {
      if (active) {
        setResults(matches);
      }
    });

    return () => {
      active = false;
    };
  }, [query]);

  return (
    <div className="relative">
      <label className="mb-3 block text-sm font-semibold text-ink">{label}</label>
      <div className="flex items-center gap-3 rounded-[24px] border border-slate-200 bg-white px-4 py-3 shadow-soft">
        <Search className="h-4 w-4 text-slate-400" />
        <input
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          placeholder="Search Toronto addresses or neighbourhoods"
          className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-slate-400"
        />
      </div>
      {open ? (
        <div className="absolute left-0 right-0 top-[calc(100%+10px)] z-20 rounded-[24px] border border-slate-200 bg-white p-2 shadow-panel">
          {results.map((property) => (
            <button
              key={property.id}
              type="button"
              onClick={() => {
                onSelect(property);
                setQuery(property.address);
                setOpen(false);
              }}
              className={cn(
                "flex w-full items-start gap-3 rounded-[18px] px-4 py-3 text-left transition hover:bg-mist",
                value?.id === property.id && "bg-mist"
              )}
            >
              <div className="rounded-full bg-sand p-2 text-ink">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-ink">{property.address}</div>
                <div className="text-xs text-slate-500">
                  {property.neighbourhood} - {property.area}
                </div>
              </div>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
