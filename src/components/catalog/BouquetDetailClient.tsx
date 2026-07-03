"use client";

import { useState } from "react";
import Image from "next/image";
import { useCart } from "@/lib/cart/context";
import { formatPrice } from "@/lib/utils";
import { OCCASION_LABELS } from "@/types/database";
import type { Bouquet } from "@/types/database";
import { ShoppingBag, Check } from "lucide-react";

interface BouquetDetailProps {
  bouquet: Bouquet;
}

export function BouquetDetailClient({ bouquet }: BouquetDetailProps) {
  const { addItem } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [added, setAdded] = useState(false);

  const images =
    bouquet.image_urls?.length > 0
      ? bouquet.image_urls
      : [
          "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=800&h=600&fit=crop",
        ];

  function handleAddToCart() {
    addItem({
      type: "bouquet",
      bouquetId: bouquet.id,
      name: bouquet.name_ka,
      price: bouquet.price,
      imageUrl: images[0],
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div>
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-soft mb-4">
            <Image
              src={images[selectedImage]}
              alt={bouquet.name_ka}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {images.map((url, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                    selectedImage === i
                      ? "border-sage"
                      : "border-transparent opacity-70"
                  }`}
                >
                  <Image
                    src={url}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          {bouquet.occasion && (
            <span className="inline-block px-3 py-1 bg-sage/10 text-sage-dark rounded-full text-sm mb-4">
              {OCCASION_LABELS[bouquet.occasion]}
            </span>
          )}
          <h1 className="text-2xl sm:text-3xl font-medium text-charcoal mb-4">
            {bouquet.name_ka}
          </h1>
          <p className="text-3xl font-semibold text-dusty-rose mb-6">
            {formatPrice(bouquet.price)}
          </p>
          {bouquet.description_ka && (
            <p className="text-charcoal/70 leading-relaxed mb-8">
              {bouquet.description_ka}
            </p>
          )}
          <button
            onClick={handleAddToCart}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-sage text-white rounded-xl font-medium hover:bg-sage-dark transition-all"
          >
            {added ? (
              <>
                <Check className="w-5 h-5" /> დაემატა
              </>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5" /> კალათაში დამატება
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
