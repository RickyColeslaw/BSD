import { categoryOptions } from "@/lib/constants";
import { CategoryKey } from "@/lib/types";
import { Card } from "@/components/ui/card";

interface CategorySelectorProps {
  selected: CategoryKey[];
  onChange: (categories: CategoryKey[]) => void;
}

export function CategorySelector({ selected, onChange }: CategorySelectorProps) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {categoryOptions.map((category) => {
        const active = selected.includes(category.key);

        return (
          <button
            key={category.key}
            type="button"
            onClick={() =>
              onChange(active ? selected.filter((item) => item !== category.key) : [...selected, category.key])
            }
            className="text-left"
          >
            <Card className={`p-4 transition ${active ? "border-teal bg-[#f4fbfb]" : "hover:border-slate-300"}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-semibold text-ink">{category.label}</div>
                  <div className="mt-1 text-sm text-slate-500">{category.description}</div>
                </div>
                <div className={`mt-1 h-5 w-5 rounded-full border ${active ? "border-teal bg-teal" : "border-slate-300"}`} />
              </div>
            </Card>
          </button>
        );
      })}
    </div>
  );
}
