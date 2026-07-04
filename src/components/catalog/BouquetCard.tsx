"use client";

import Link from "next/link";
import Image from "next/image";
import type { Bouquet } from "@/types/database";
import { OCCASION_LABELS } from "@/types/database";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/lib/cart/context";
import { useToast } from "@/lib/toast/context";
import { useCartDrawer } from "@/lib/cart/drawer-context";
import {
  OCCASION_GRADIENTS,
  getBouquetEmoji,
} from "@/lib/design";

interface BouquetCardProps {
  bouquet: Bouquet;
}

export function BouquetCard({ bouquet }: BouquetCardProps) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const { openCart } = useCartDrawer();

  const hasImage = bouquet.image_urls?.[0];
  const gradient =
    bouquet.occasion
      ? OCCASION_GRADIENTS[bouquet.occasion]
      : "linear-gradient(150deg,#FBE4E8,#F6D2DA)";
  const emoji = getBouquetEmoji(bouquet.occasion);

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      type: "bouquet",
      bouquetId: bouquet.id,
      name: bouquet.name_ka,
      price: bouquet.price,
      imageUrl: bouquet.image_urls?.[0],
    });
    showToast(`„${bouquet.name_ka}" დაემატა კალათას 🌸`);
    openCart();
  }

  return (
    <Link
      href={`/bouquets/${bouquet.id}`}
      className="group bg-paper rounded-card overflow-hidden shadow-card hover:-translate-y-1.5 hover:shadow-lift transition-all duration-300 flex flex-col"
    >
      <div
        className="h-[210px] relative grid place-items-center overflow-hidden"
        style={hasImage ? undefined : { background: gradient }}
      >
        {hasImage ? (
          <Image
            src={bouquet.image_urls[0]}
            alt={bouquet.name_ka}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="280px"
          />
        ) : (
          <span className="text-[4.4rem] drop-shadow-[0_10px_16px_rgba(44,58,46,0.18)] group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-400">
            {emoji}
          </span>
        )}
        {bouquet.occasion && (
          <span className="absolute top-3.5 left-3.5 bg-white/90 text-sage-deep text-[0.72rem] font-bold px-3 py-1 rounded-full z-10">
            {OCCASION_LABELS[bouquet.occasion]}
          </span>
        )}
      </div>
      <div className="p-5 pb-6 flex flex-col gap-2 flex-1">
        <h3 className="text-[1.12rem]">{bouquet.name_ka}</h3>
        {bouquet.description_ka && (
          <p className="text-ink-soft text-[0.86rem] flex-1 line-clamp-2">
            {bouquet.description_ka}
          </p>
        )}
        <div className="flex items-center justify-between mt-2">
          <span className="font-serif font-bold text-[1.25rem] text-sage-deep">
            {formatPrice(bouquet.price)}
          </span>
          <button
            onClick={handleAdd}
            className="bg-rose-mist text-rose-deep px-[18px] py-2 rounded-full font-semibold text-[0.86rem] hover:bg-rose-deep hover:text-white transition-all"
          >
            + კალათაში
          </button>
        </div>
      </div>
    </Link>
  );
}
