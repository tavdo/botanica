import { Suspense } from "react";
import { getBouquets } from "@/lib/data";
import { BouquetCard } from "@/components/catalog/BouquetCard";
import { BouquetFilters } from "@/components/catalog/BouquetFilters";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import type { Occasion } from "@/types/database";

interface HomeProps {
  searchParams: Promise<{ occasion?: string }>;
}

export default async function HomePage({ searchParams }: HomeProps) {
  const params = await searchParams;
  const bouquets = await getBouquets({
    occasion: params.occasion as Occasion | undefined,
  });

  return (
    <>
      <Hero />

      <section id="catalog" className="max-w-site mx-auto px-6 py-[70px]">
        <div className="text-center max-w-[60ch] mx-auto mb-11">
          <span className="text-rose-deep font-bold text-[0.82rem] tracking-[0.14em] uppercase block mb-2.5">
            კატალოგი
          </span>
          <h2 className="text-[clamp(1.7rem,3.2vw,2.4rem)] mb-3">
            მზა თაიგულები
          </h2>
          <p className="text-ink-soft">
            ფლორისტის მიერ აწყობილი კომპოზიციები — აირჩიე შემთხვევის მიხედვით.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="h-10 animate-pulse bg-sage-mist rounded-full max-w-md mx-auto mb-9" />
          }
        >
          <BouquetFilters />
        </Suspense>

        {bouquets.length === 0 ? (
          <p className="text-center text-ink-soft py-12">თაიგულები ვერ მოიძებნა</p>
        ) : (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(255px,1fr))] gap-6">
            {bouquets.map((bouquet) => (
              <BouquetCard key={bouquet.id} bouquet={bouquet} />
            ))}
          </div>
        )}
      </section>

      <HowItWorks />
    </>
  );
}
