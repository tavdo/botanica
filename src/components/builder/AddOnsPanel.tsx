"use client";

import {
  WRAPPING_OPTIONS,
  RIBBON_OPTIONS,
} from "@/types/database";
import { formatPrice } from "@/lib/utils";

interface AddOnsPanelProps {
  wrapping: string;
  ribbonColor: string;
  greetingMessage: string;
  onWrappingChange: (value: string) => void;
  onRibbonChange: (value: string) => void;
  onGreetingMessageChange: (value: string) => void;
}

export function AddOnsPanel({
  wrapping,
  ribbonColor,
  greetingMessage,
  onWrappingChange,
  onRibbonChange,
  onGreetingMessageChange,
}: AddOnsPanelProps) {
  return (
    <div className="border-t border-dashed border-ink/15 pt-4 space-y-3">
      <div>
        <label className="block text-[0.82rem] font-semibold text-ink-soft mb-1.5">
          შესაფუთი
        </label>
        <div className="flex gap-2 flex-wrap">
          {WRAPPING_OPTIONS.map((option) => (
            <button
              key={option.id}
              onClick={() =>
                onWrappingChange(wrapping === option.id ? "" : option.id)
              }
              className={`px-3.5 py-1.5 rounded-full text-[0.82rem] border-[1.5px] transition-all ${
                wrapping === option.id
                  ? "border-rose bg-rose-mist text-rose-deep font-semibold"
                  : "border-transparent bg-cream"
              }`}
            >
              {option.label} · +{formatPrice(option.price)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-[0.82rem] font-semibold text-ink-soft mb-1.5">
          ლენტის ფერი
        </label>
        <div className="flex gap-2 flex-wrap">
          {RIBBON_OPTIONS.map((option) => (
            <button
              key={option.id}
              onClick={() =>
                onRibbonChange(ribbonColor === option.id ? "" : option.id)
              }
              className={`px-3.5 py-1.5 rounded-full text-[0.82rem] border-[1.5px] transition-all ${
                ribbonColor === option.id
                  ? "border-rose bg-rose-mist text-rose-deep font-semibold"
                  : "border-transparent bg-cream"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-[0.82rem] font-semibold text-ink-soft mb-1.5">
          მისალოცი ბარათი (არასავალდებულო)
        </label>
        <textarea
          value={greetingMessage}
          onChange={(e) => onGreetingMessageChange(e.target.value)}
          placeholder="დაწერე შენი სურვილი..."
          rows={2}
          className="w-full border-[1.5px] border-ink/15 rounded-xl px-3.5 py-2.5 text-[0.86rem] bg-cream resize-y min-h-[56px] focus:outline focus:outline-2 focus:outline-sage"
        />
      </div>
    </div>
  );
}
