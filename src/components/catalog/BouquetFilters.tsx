"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { OCCASION_LABELS, type Occasion } from "@/types/database";

const OCCASIONS = Object.entries(OCCASION_LABELS) as [Occasion, string][];

export function BouquetFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const current = searchParams.get("occasion") || "";

  function setOccasion(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set("occasion", value);
    else params.delete("occasion");
    router.push(`/?${params.toString()}#catalog`, { scroll: false });
  }

  return (
    <div className="flex gap-2.5 justify-center flex-wrap mb-9">
      <button
        onClick={() => setOccasion("")}
        className={`px-5 py-2 rounded-full text-[0.88rem] font-medium border-[1.5px] transition-all ${
          !current
            ? "bg-sage-deep border-sage-deep text-white"
            : "bg-paper border-ink/12 text-ink-soft hover:border-sage"
        }`}
      >
        ყველა
      </button>
      {OCCASIONS.map(([value, label]) => (
        <button
          key={value}
          onClick={() => setOccasion(value)}
          className={`px-5 py-2 rounded-full text-[0.88rem] font-medium border-[1.5px] transition-all ${
            current === value
              ? "bg-sage-deep border-sage-deep text-white"
              : "bg-paper border-ink/12 text-ink-soft hover:border-sage"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
