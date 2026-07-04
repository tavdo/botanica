"use client";

import { formatPrice, MIN_CUSTOM_STEMS } from "@/lib/utils";
import { getFlowerEmoji } from "@/lib/design";
import { AddOnsPanel } from "@/components/builder/AddOnsPanel";

interface PreviewFlower {
  name: string;
  quantity: number;
  pricePerStem: number;
  flowerId?: string;
}

interface BouquetPreviewProps {
  flowers: PreviewFlower[];
  totalStems: number;
  totalPrice: number;
  wrapping: string;
  ribbonColor: string;
  greetingMessage: string;
  onWrappingChange: (v: string) => void;
  onRibbonChange: (v: string) => void;
  onGreetingMessageChange: (v: string) => void;
  onAddToCart: () => void;
  canAdd: boolean;
}

export function BouquetPreview({
  flowers,
  totalStems,
  totalPrice,
  wrapping,
  ribbonColor,
  greetingMessage,
  onWrappingChange,
  onRibbonChange,
  onGreetingMessageChange,
  onAddToCart,
  canAdd,
}: BouquetPreviewProps) {
  const blooms = flowers.flatMap((f, fi) =>
    Array.from({ length: f.quantity }, (_, i) => ({
      emoji: getFlowerEmoji(fi + i),
      index: fi * 10 + i,
    }))
  ).slice(0, 15);

  return (
    <aside className="bg-paper rounded-3xl p-7 shadow-card sticky top-[90px]">
      <h3 className="text-[1.2rem] mb-1.5">შენი თაიგული</h3>
      <p className="text-[0.82rem] text-ink-soft mb-4">
        დაამატე ყვავილები და თაიგული აქ აეწყობა 🌿
      </p>

      <div className="h-[190px] relative grid place-items-end center mb-4">
        {totalStems === 0 ? (
          <div className="absolute inset-0 grid place-items-center text-ink-soft text-[0.86rem] text-center px-5">
            აირჩიე ყვავილები მარცხნივ და ისინი აქ გაიზრდებიან
          </div>
        ) : (
          <>
            <div className="absolute bottom-[78px] left-1/2 -translate-x-1/2 w-[170px] h-[120px]">
              {blooms.map((b, i) => {
                const n = blooms.length;
                const ang = (i / Math.max(n - 1, 1) - 0.5) * Math.PI * 0.85;
                const r = 52 + ((i * 37) % 34);
                return (
                  <span
                    key={i}
                    className="absolute text-[1.7rem] animate-pop drop-shadow-[0_4px_6px_rgba(44,58,46,0.2)]"
                    style={{
                      left: `${50 + (Math.sin(ang) * r) / 1.7}%`,
                      bottom: `${18 + Math.cos(ang) * r * 0.55}px`,
                      // @ts-expect-error css variable
                      "--rot": `${((i * 53) % 40) - 20}deg`,
                      animationDelay: `${i * 0.04}s`,
                    }}
                  >
                    {b.emoji}
                  </span>
                );
              })}
            </div>
            <div
              className="w-[120px] h-[95px] bg-gradient-to-br from-[#EFE3D2] to-[#DCC9AE] rounded-md relative z-[2]"
              style={{
                clipPath: "polygon(8% 0, 92% 0, 60% 100%, 40% 100%)",
              }}
            >
              <span className="absolute left-1/2 top-[52%] -translate-x-1/2 text-lg">
                🎀
              </span>
            </div>
          </>
        )}
      </div>

      {flowers.length > 0 && (
        <div className="flex flex-col gap-2 mb-4 max-h-[150px] overflow-auto">
          {flowers.map((f, i) => (
            <div
              key={i}
              className="flex justify-between text-[0.88rem] bg-cream px-3.5 py-2 rounded-xl"
            >
              <span>
                {f.name} × {f.quantity}
              </span>
              <b>{formatPrice(f.quantity * f.pricePerStem)}</b>
            </div>
          ))}
        </div>
      )}

      <AddOnsPanel
        wrapping={wrapping}
        ribbonColor={ribbonColor}
        greetingMessage={greetingMessage}
        onWrappingChange={onWrappingChange}
        onRibbonChange={onRibbonChange}
        onGreetingMessageChange={onGreetingMessageChange}
      />

      <div className="flex justify-between items-baseline mb-1 mt-4">
        <span className="text-[0.86rem] text-ink-soft">
          ჯამი ({totalStems} ღერი)
        </span>
        <span className="font-serif text-[1.7rem] font-bold text-sage-deep">
          {formatPrice(totalPrice)}
        </span>
      </div>

      <p className="text-[0.78rem] text-rose-deep mb-3 min-h-[1.2em]">
        {totalStems > 0 && totalStems < MIN_CUSTOM_STEMS
          ? `დაამატე კიდევ ${MIN_CUSTOM_STEMS - totalStems} ღერი (მინიმუმ ${MIN_CUSTOM_STEMS})`
          : ""}
      </p>

      <button
        onClick={onAddToCart}
        disabled={!canAdd}
        className="w-full bg-rose-deep text-white py-4 rounded-2xl font-bold text-[0.98rem] hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(165,98,108,0.35)] disabled:opacity-45 disabled:cursor-not-allowed transition-all"
      >
        🛍 კალათაში დამატება
      </button>
    </aside>
  );
}
