"use client";

import { formatPrice, MIN_CUSTOM_STEMS } from "@/lib/utils";
import {
  WRAPPING_OPTIONS,
  RIBBON_OPTIONS,
  GREETING_CARD_PRICE,
} from "@/types/database";

interface PreviewFlower {
  name: string;
  quantity: number;
  pricePerStem: number;
}

interface BouquetPreviewProps {
  flowers: PreviewFlower[];
  totalStems: number;
  totalPrice: number;
  addOns?: {
    wrapping?: string;
    ribbonColor?: string;
    greetingCard?: boolean;
    greetingMessage?: string;
  };
  onAddToCart: () => void;
  canAdd: boolean;
}

export function BouquetPreview({
  flowers,
  totalStems,
  totalPrice,
  addOns,
  onAddToCart,
  canAdd,
}: BouquetPreviewProps) {
  const wrappingLabel = WRAPPING_OPTIONS.find(
    (w) => w.id === addOns?.wrapping
  )?.label;
  const ribbonLabel = RIBBON_OPTIONS.find(
    (r) => r.id === addOns?.ribbonColor
  )?.label;

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-sage/10 sticky top-24">
      <h2 className="font-medium text-lg text-charcoal mb-4">თქვენი ბუკეტი</h2>

      {flowers.length === 0 ? (
        <p className="text-sm text-charcoal/50 py-8 text-center">
          აირჩიეთ ყვავილები
        </p>
      ) : (
        <ul className="space-y-2 mb-4 max-h-48 overflow-y-auto">
          {flowers.map((f, i) => (
            <li
              key={i}
              className="flex justify-between text-sm text-charcoal/80"
            >
              <span>
                {f.name} × {f.quantity}
              </span>
              <span>{formatPrice(f.quantity * f.pricePerStem)}</span>
            </li>
          ))}
        </ul>
      )}

      {(wrappingLabel || ribbonLabel || addOns?.greetingCard) && (
        <div className="border-t border-sage/10 pt-3 mb-4 space-y-1">
          {wrappingLabel && (
            <p className="text-sm text-charcoal/60">
              შეფუთვა: {wrappingLabel}
            </p>
          )}
          {ribbonLabel && (
            <p className="text-sm text-charcoal/60">
              ლenta: {ribbonLabel}
            </p>
          )}
          {addOns?.greetingCard && (
            <p className="text-sm text-charcoal/60">
              მილოცვის ბარათი (+{formatPrice(GREETING_CARD_PRICE)})
            </p>
          )}
        </div>
      )}

      <div className="border-t border-sage/10 pt-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-charcoal/60">ღეროების რაოდენობა</span>
          <span
            className={
              totalStems >= MIN_CUSTOM_STEMS
                ? "text-sage-dark font-medium"
                : "text-dusty-rose"
            }
          >
            {totalStems} / მინ. {MIN_CUSTOM_STEMS}
          </span>
        </div>
        <div className="flex justify-between text-lg font-semibold">
          <span>სულ</span>
          <span className="text-dusty-rose">{formatPrice(totalPrice)}</span>
        </div>
      </div>

      <button
        onClick={onAddToCart}
        disabled={!canAdd}
        className="w-full mt-5 py-3 px-4 bg-sage text-white rounded-xl font-medium hover:bg-sage-dark disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300"
      >
        კალათაში დამატება
      </button>
    </div>
  );
}
