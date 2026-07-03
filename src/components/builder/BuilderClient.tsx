"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import type { Flower } from "@/types/database";
import { FlowerSelector } from "@/components/builder/FlowerSelector";
import { BouquetPreview } from "@/components/builder/BouquetPreview";
import { AddOnsPanel } from "@/components/builder/AddOnsPanel";
import { useCart } from "@/lib/cart/context";
import {
  calculateCustomBouquetPrice,
  MIN_CUSTOM_STEMS,
} from "@/lib/utils";

interface BuilderClientProps {
  flowers: Flower[];
}

export function BuilderClient({ flowers }: BuilderClientProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const [selections, setSelections] = useState<Record<string, number>>({});
  const [wrapping, setWrapping] = useState("");
  const [ribbonColor, setRibbonColor] = useState("");
  const [greetingCard, setGreetingCard] = useState(false);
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
    greetingCard,
  });

  function handleQuantityChange(flowerId: string, quantity: number) {
    setSelections((prev) => ({ ...prev, [flowerId]: quantity }));
  }

  function handleAddToCart() {
    if (totalStems < MIN_CUSTOM_STEMS) return;

    addItem({
      type: "custom",
      flowers: previewFlowers,
      addOns: {
        wrapping: wrapping || undefined,
        ribbonColor: ribbonColor || undefined,
        greetingCard,
        greetingMessage: greetingCard ? greetingMessage : undefined,
      },
      price: totalPrice,
    });

    router.push("/cart");
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-medium text-charcoal mb-2">
          შექმენი შენი ბუკეტი
        </h1>
        <p className="text-charcoal/60">
          აირჩიეთ ყვავილები და შექმენით уникალური კომპოზიცია
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h2 className="font-medium text-lg text-charcoal mb-4">
              ყვავილების არჩევა
            </h2>
            {flowers.length === 0 ? (
              <p className="text-charcoal/50 text-center py-8">
                ამ მომent-ში ყვავილები მარაგში არ არის
              </p>
            ) : (
              <FlowerSelector
                flowers={flowers}
                selections={selections}
                onQuantityChange={handleQuantityChange}
              />
            )}
          </div>

          <AddOnsPanel
            wrapping={wrapping}
            ribbonColor={ribbonColor}
            greetingCard={greetingCard}
            greetingMessage={greetingMessage}
            onWrappingChange={setWrapping}
            onRibbonChange={setRibbonColor}
            onGreetingCardChange={setGreetingCard}
            onGreetingMessageChange={setGreetingMessage}
          />
        </div>

        <div>
          <BouquetPreview
            flowers={previewFlowers}
            totalStems={totalStems}
            totalPrice={totalPrice}
            addOns={{ wrapping, ribbonColor, greetingCard, greetingMessage }}
            onAddToCart={handleAddToCart}
            canAdd={totalStems >= MIN_CUSTOM_STEMS}
          />
        </div>
      </div>
    </div>
  );
}
