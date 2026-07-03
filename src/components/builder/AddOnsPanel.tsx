"use client";

import {
  WRAPPING_OPTIONS,
  RIBBON_OPTIONS,
  GREETING_CARD_PRICE,
} from "@/types/database";
import { formatPrice } from "@/lib/utils";

interface AddOnsPanelProps {
  wrapping: string;
  ribbonColor: string;
  greetingCard: boolean;
  greetingMessage: string;
  onWrappingChange: (value: string) => void;
  onRibbonChange: (value: string) => void;
  onGreetingCardChange: (value: boolean) => void;
  onGreetingMessageChange: (value: string) => void;
}

export function AddOnsPanel({
  wrapping,
  ribbonColor,
  greetingCard,
  greetingMessage,
  onWrappingChange,
  onRibbonChange,
  onGreetingCardChange,
  onGreetingMessageChange,
}: AddOnsPanelProps) {
  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-sage/10 space-y-5">
      <h2 className="font-medium text-lg text-charcoal">დამატებითი ოფციები</h2>

      <div>
        <label className="block text-sm text-charcoal/60 mb-2">შეფუთვა</label>
        <div className="grid grid-cols-3 gap-2">
          {WRAPPING_OPTIONS.map((option) => (
            <button
              key={option.id}
              onClick={() =>
                onWrappingChange(wrapping === option.id ? "" : option.id)
              }
              className={`py-2 px-3 rounded-xl text-sm border transition-all ${
                wrapping === option.id
                  ? "border-sage bg-sage/10 text-sage-dark"
                  : "border-sage/20 hover:border-sage/40"
              }`}
            >
              {option.label}
              <span className="block text-xs text-charcoal/50">
                +{formatPrice(option.price)}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm text-charcoal/60 mb-2">
          ლenta-ს ფერი
        </label>
        <div className="flex flex-wrap gap-2">
          {RIBBON_OPTIONS.map((option) => (
            <button
              key={option.id}
              onClick={() =>
                onRibbonChange(ribbonColor === option.id ? "" : option.id)
              }
              className={`py-2 px-4 rounded-xl text-sm border transition-all ${
                ribbonColor === option.id
                  ? "border-sage bg-sage/10 text-sage-dark"
                  : "border-sage/20 hover:border-sage/40"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={greetingCard}
            onChange={(e) => onGreetingCardChange(e.target.checked)}
            className="w-4 h-4 rounded border-sage/30 text-sage focus:ring-sage/30"
          />
          <span className="text-sm text-charcoal">
            მილოცვის ბარათი (+{formatPrice(GREETING_CARD_PRICE)})
          </span>
        </label>
        {greetingCard && (
          <textarea
            value={greetingMessage}
            onChange={(e) => onGreetingMessageChange(e.target.value)}
            placeholder="თქვენი შეტყობინება..."
            rows={3}
            className="w-full mt-3 px-3 py-2 rounded-xl border border-sage/20 bg-cream/50 text-sm focus:outline-none focus:ring-2 focus:ring-sage/30 resize-none"
          />
        )}
      </div>
    </div>
  );
}
