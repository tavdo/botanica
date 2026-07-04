"use client";

import Image from "next/image";
import type { Flower } from "@/types/database";
import { formatPrice } from "@/lib/utils";
import { getFlowerEmoji } from "@/lib/design";

interface FlowerSelectorProps {
  flowers: Flower[];
  selections: Record<string, number>;
  onQuantityChange: (flowerId: string, quantity: number) => void;
}

export function FlowerSelector({
  flowers,
  selections,
  onQuantityChange,
}: FlowerSelectorProps) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-4">
      {flowers.map((flower, index) => {
        const qty = selections[flower.id] || 0;
        const emoji = getFlowerEmoji(index);

        return (
          <div
            key={flower.id}
            className={`bg-paper border-2 rounded-[18px] p-4 pt-[18px] text-center transition-all duration-250 ${
              qty > 0
                ? "border-sage shadow-[0_8px_20px_rgba(126,147,119,0.22)]"
                : "border-transparent"
            }`}
          >
            {flower.image_url ? (
              <div className="relative w-16 h-16 mx-auto mb-1.5 rounded-xl overflow-hidden">
                <Image
                  src={flower.image_url}
                  alt={flower.name_ka}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
            ) : (
              <span className="text-[2.6rem] block mb-1.5 hover:scale-110 hover:-rotate-6 transition-transform">
                {emoji}
              </span>
            )}
            <div className="font-semibold text-[0.92rem]">{flower.name_ka}</div>
            <div className="text-ink-soft text-[0.8rem] mb-2.5">
              {formatPrice(flower.price_per_stem)} / ღერი
            </div>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => onQuantityChange(flower.id, Math.max(0, qty - 1))}
                disabled={qty === 0}
                className="w-[30px] h-[30px] rounded-full bg-sage-mist text-sage-deep text-lg font-bold grid place-items-center hover:bg-sage-deep hover:text-white disabled:opacity-30 transition-all"
                aria-label="მოკლება"
              >
                −
              </button>
              <span className="min-w-[22px] font-bold">{qty}</span>
              <button
                onClick={() => onQuantityChange(flower.id, qty + 1)}
                className="w-[30px] h-[30px] rounded-full bg-sage-mist text-sage-deep text-lg font-bold grid place-items-center hover:bg-sage-deep hover:text-white transition-all"
                aria-label="დამატება"
              >
                +
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
