import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getBouquetById } from "@/lib/data";
import { BouquetDetailClient } from "@/components/catalog/BouquetDetailClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const bouquet = await getBouquetById(id);
  if (!bouquet) return { title: "ბუკეტი ვერ მოიძებნა" };

  return {
    title: bouquet.name_ka,
    description: bouquet.description_ka || undefined,
    openGraph: {
      title: bouquet.name_ka,
      description: bouquet.description_ka || undefined,
      images: bouquet.image_urls?.[0] ? [bouquet.image_urls[0]] : undefined,
    },
  };
}

export default async function BouquetPage({ params }: PageProps) {
  const { id } = await params;
  const bouquet = await getBouquetById(id);

  if (!bouquet) notFound();

  return <BouquetDetailClient bouquet={bouquet} />;
}
