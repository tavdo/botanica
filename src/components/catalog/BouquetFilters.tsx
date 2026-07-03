"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { OCCASION_LABELS, type Occasion } from "@/types/database";

const OCCASIONS = Object.entries(OCCASION_LABELS) as [Occasion, string][];

export function BouquetFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentOccasion = searchParams.get("occasion") || "";
  const minPrice = searchParams.get("minPrice") || "";
  const maxPrice = searchParams.get("maxPrice") || "";

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/?${params.toString()}`);
  }

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-sage/10 mb-8">
      <h2 className="font-medium text-charcoal mb-4">ფილტრები</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm text-charcoal/60 mb-1.5">
            შემთხვევა
          </label>
          <select
            value={currentOccasion}
            onChange={(e) => updateFilter("occasion", e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-sage/20 bg-cream/50 text-sm focus:outline-none focus:ring-2 focus:ring-sage/30"
          >
            <option value="">ყველა</option>
            {OCCASIONS.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm text-charcoal/60 mb-1.5">
            მინ. ფასი (₾)
          </label>
          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => updateFilter("minPrice", e.target.value)}
            placeholder="0"
            className="w-full px-3 py-2 rounded-xl border border-sage/20 bg-cream/50 text-sm focus:outline-none focus:ring-2 focus:ring-sage/30"
          />
        </div>
        <div>
          <label className="block text-sm text-charcoal/60 mb-1.5">
            მაქს. ფასი (₾)
          </label>
          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => updateFilter("maxPrice", e.target.value)}
            placeholder="500"
            className="w-full px-3 py-2 rounded-xl border border-sage/20 bg-cream/50 text-sm focus:outline-none focus:ring-2 focus:ring-sage/30"
          />
        </div>
      </div>
    </div>
  );
}
