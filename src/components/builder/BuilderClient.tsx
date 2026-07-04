"use client";

import { useState, useMemo } from "react";
import type { Flower } from "@/types/database";
import { FlowerSelector } from "@/components/builder/FlowerSelector";
import { BouquetPreview } from "@/components/builder/BouquetPreview";
import { useCart } from "@/lib/cart/context";
import { useToast } from "@/lib/toast/context";
import { useCartDrawer } from "@/lib/cart/drawer-context";
import { calculateCustomBouquetPrice, MIN_CUSTOM_STEMS } from "@/lib/utils";

interface BuilderClientProps {
  flowers: Flower[];
}

export function BuilderClient({ flowers }: BuilderClientProps) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const { openCart } = useCartDrawer();
  const [selections, setSelections] = useState<Record<string, number>>({});
  const [wrapping, setWrapping] = useState("");
  const [ribbonColor, setRibbonColor] = useState("");
  const [greetingMessage, setGreetingMessage] = useState("");

  const previewFlowers = useMemo(() => {
    return flowers
      .filter((f) => (selections[f.id] || 0) > 0)
      .map((f) => ({
        flowerId: f.id,
        name: f.name_ka,
        quantity: selections[f.id],
        pricePerStem: f.price_per_stem,
      }));
  }, [flowers, selections]);

  const totalStems = previewFlowers.reduce((sum, f) => sum + f.quantity, 0);
  const totalPrice = calculateCustomBouquetPrice(previewFlowers, {
    wrapping: wrapping || undefined,
    greetingCard: greetingMessage.length > 0,
  });

  function handleAddToCart() {
    if (totalStems < MIN_CUSTOM_STEMS) return;

    addItem({
      type: "custom",
      flowers: previewFlowers,
      addOns: {
        wrapping: wrapping || undefined,
        ribbonColor: ribbonColor || undefined,
        greetingCard: greetingMessage.length > 0,
        greetingMessage: greetingMessage || undefined,
      },
      price: totalPrice,
    });

    showToast("შენი თაიგული დაემატა კალათას 💐");
    openCart();
  }

  return (
    <section className="max-w-site mx-auto px-6 py-[70px]">
      <div className="bg-gradient-to-br from-sage-mist to-paper rounded-[32px] p-[clamp(20px,4vw,52px)] shadow-card">
        <div className="text-center max-w-[60ch] mx-auto mb-9">
          <span className="text-rose-deep font-bold text-[0.82rem] tracking-[0.14em] uppercase block mb-2.5">
            კონსტრუქტორი
          </span>
          <h2 className="text-[clamp(1.7rem,3.2vw,2.4rem)] mb-3">
            ააწყვე შენი თაიგული
          </h2>
          <p className="text-ink-soft">
            ნაჩვენებია მხოლოდ ის ყვავილები, რომლებიც ახლა მარაგშია. მინიმუმ 5
            ღერი.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-11 items-start">
          <div className="space-y-6">
            {flowers.length === 0 ? (
              <p className="text-ink-soft text-center py-8">
                ამ მომent-ში ყვავილები მარაგში არ არის
              </p>
            ) : (
              <FlowerSelector
                flowers={flowers}
                selections={selections}
                onQuantityChange={(id, qty) =>
                  setSelections((prev) => ({ ...prev, [id]: qty }))
                }
              />
            )}
          </div>

          <div>
            <BouquetPreview
              flowers={previewFlowers}
              totalStems={totalStems}
              totalPrice={totalPrice}
              wrapping={wrapping}
              ribbonColor={ribbonColor}
              greetingMessage={greetingMessage}
              onWrappingChange={setWrapping}
              onRibbonChange={setRibbonColor}
              onGreetingMessageChange={setGreetingMessage}
              onAddToCart={handleAddToCart}
              canAdd={totalStems >= MIN_CUSTOM_STEMS}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
