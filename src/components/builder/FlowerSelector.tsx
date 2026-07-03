"use client";

import Image from "next/image";
import { Plus, Minus } from "lucide-react";
import type { Flower } from "@/types/database";
import { formatPrice } from "@/lib/utils";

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
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
      {flowers.map((flower) => {
        const qty = selections[flower.id] || 0;
        const imageUrl =
          flower.image_url ||
          "https://images.unsplash.com/photo-1490750967868-88aa448d1122?w=400&h=400&fit=crop";

        return (
          <div
            key={flower.id}
            className={`bg-white rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
              qty > 0
                ? "border-sage shadow-md scale-[1.02]"
                : "border-sage/10 shadow-sm"
            }`}
          >
            <div className="relative aspect-square">
              <Image
                src={imageUrl}
                alt={flower.name_ka}
                fill
                className="object-cover"
                sizes="200px"
              />
            </div>
            <div className="p-3">
              <h3 className="font-medium text-sm text-charcoal truncate">
                {flower.name_ka}
              </h3>
              <p className="text-xs text-dusty-rose mb-2">
                {formatPrice(flower.price_per_stem)} / ღერო
              </p>
              <div className="flex items-center justify-between">
                <button
                  onClick={() => onQuantityChange(flower.id, Math.max(0, qty - 1))}
                  disabled={qty === 0}
                  className="w-8 h-8 rounded-full bg-sage/10 flex items-center justify-center disabled:opacity-30 hover:bg-sage/20 transition-colors"
                  aria-label="შემცირება"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-semibold text-charcoal w-8 text-center">
                  {qty}
                </span>
                <button
                  onClick={() => onQuantityChange(flower.id, qty + 1)}
                  className="w-8 h-8 rounded-full bg-sage text-white flex items-center justify-center hover:bg-sage-dark transition-colors"
                  aria-label="გაზრდა"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
