import { Suspense } from "react";
import { getBouquets } from "@/lib/data";
import { BouquetCard } from "@/components/catalog/BouquetCard";
import { BouquetFilters } from "@/components/catalog/BouquetFilters";
import type { Occasion } from "@/types/database";
import Link from "next/link";

interface HomeProps {
  searchParams: Promise<{
    occasion?: string;
    minPrice?: string;
    maxPrice?: string;
  }>;
}

export default async function HomePage({ searchParams }: HomeProps) {
  const params = await searchParams;
  const bouquets = await getBouquets({
    occasion: params.occasion as Occasion | undefined,
    minPrice: params.minPrice ? parseFloat(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? parseFloat(params.maxPrice) : undefined,
  });

  return (
    <div>
      <section className="bg-gradient-to-b from-sage/10 to-cream py-12 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-serif text-3xl sm:text-5xl text-sage-dark mb-4">
            Botanica Flowers
          </h1>
          <p className="text-charcoal/70 text-lg max-w-xl mx-auto mb-8">
            ყვავილები, რომლებიც სიყვარულს გადმოსცემენ. აირჩიეთ მზა ბუკეტი ან
            შექმენით საკუთარი.
          </p>
          <Link
            href="/builder"
            className="inline-block px-8 py-3 bg-sage text-white rounded-full font-medium hover:bg-sage-dark transition-colors shadow-soft"
          >
            შექმენი შენი ბუკეტი
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-2xl font-medium text-charcoal mb-6">ბუკეტები</h2>

        <Suspense fallback={<div className="h-24 animate-pulse bg-sage/10 rounded-2xl" />}>
          <BouquetFilters />
        </Suspense>

        {bouquets.length === 0 ? (
          <p className="text-center text-charcoal/50 py-12">
            ბუკეტები ვერ მოიძებნა
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bouquets.map((bouquet) => (
              <BouquetCard key={bouquet.id} bouquet={bouquet} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
