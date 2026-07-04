"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart/context";
import { useToast } from "@/lib/toast/context";
import { useCartDrawer } from "@/lib/cart/drawer-context";
import { formatPrice } from "@/lib/utils";
import { OCCASION_LABELS } from "@/types/database";
import type { Bouquet } from "@/types/database";
import {
  OCCASION_GRADIENTS,
  getBouquetEmoji,
} from "@/lib/design";

interface BouquetDetailProps {
  bouquet: Bouquet;
}

export function BouquetDetailClient({ bouquet }: BouquetDetailProps) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const { openCart } = useCartDrawer();
  const [selectedImage, setSelectedImage] = useState(0);

  const images = bouquet.image_urls?.length > 0 ? bouquet.image_urls : [];
  const gradient =
    bouquet.occasion
      ? OCCASION_GRADIENTS[bouquet.occasion]
      : "linear-gradient(150deg,#FBE4E8,#F6D2DA)";
  const emoji = getBouquetEmoji(bouquet.occasion);

  function handleAddToCart() {
    addItem({
      type: "bouquet",
      bouquetId: bouquet.id,
      name: bouquet.name_ka,
      price: bouquet.price,
      imageUrl: images[0],
    });
    showToast(`„${bouquet.name_ka}" დაემატა კალათას 🌸`);
    openCart();
  }

  return (
    <div className="max-w-site mx-auto px-6 py-12">
      <Link
        href="/#catalog"
        className="text-ink-soft text-sm hover:text-rose-deep mb-6 inline-block"
      >
        ← კატალოგში დაბრუნება
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <div
            className="relative aspect-[4/5] rounded-card overflow-hidden shadow-card mb-4"
            style={images.length === 0 ? { background: gradient } : undefined}
          >
            {images.length > 0 ? (
              <Image
                src={images[selectedImage]}
                alt={bouquet.name_ka}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center text-[6rem]">
                {emoji}
              </div>
            )}
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {images.map((url, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                    selectedImage === i ? "border-sage" : "border-transparent opacity-70"
                  }`}
                >
                  <Image src={url} alt="" fill className="object-cover" sizes="80px" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          {bouquet.occasion && (
            <span className="inline-block px-3 py-1 bg-sage-mist text-sage-deep rounded-full text-sm mb-4 font-semibold">
              {OCCASION_LABELS[bouquet.occasion]}
            </span>
          )}
          <h1 className="text-[clamp(1.8rem,3vw,2.5rem)] mb-4">{bouquet.name_ka}</h1>
          <p className="font-serif text-[2rem] font-bold text-sage-deep mb-6">
            {formatPrice(bouquet.price)}
          </p>
          {bouquet.description_ka && (
            <p className="text-ink-soft leading-relaxed mb-8">
              {bouquet.description_ka}
            </p>
          )}
          <button
            onClick={handleAddToCart}
            className="w-full sm:w-auto px-8 py-4 bg-rose-deep text-white rounded-2xl font-bold hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(165,98,108,0.35)] transition-all"
          >
            🛍 კალათაში დამატება
          </button>
        </div>
      </div>
    </div>
  );
}
