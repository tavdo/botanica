import Link from "next/link";
import Image from "next/image";
import type { Bouquet } from "@/types/database";
import { formatPrice } from "@/lib/utils";
import { OCCASION_LABELS } from "@/types/database";

interface BouquetCardProps {
  bouquet: Bouquet;
}

export function BouquetCard({ bouquet }: BouquetCardProps) {
  const imageUrl =
    bouquet.image_urls?.[0] ||
    "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=400&h=400&fit=crop";

  return (
    <Link
      href={`/bouquets/${bouquet.id}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-sage/10"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={imageUrl}
          alt={bouquet.name_ka}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {bouquet.occasion && (
          <span className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs text-sage-dark">
            {OCCASION_LABELS[bouquet.occasion]}
          </span>
        )}
      </div>
      <div className="p-4 sm:p-5">
        <h3 className="font-medium text-charcoal mb-1 group-hover:text-sage-dark transition-colors">
          {bouquet.name_ka}
        </h3>
        {bouquet.description_ka && (
          <p className="text-sm text-charcoal/60 line-clamp-2 mb-3">
            {bouquet.description_ka}
          </p>
        )}
        <p className="text-lg font-semibold text-dusty-rose">
          {formatPrice(bouquet.price)}
        </p>
      </div>
    </Link>
  );
}
