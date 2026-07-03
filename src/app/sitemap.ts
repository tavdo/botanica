import type { MetadataRoute } from "next";
import { getBouquets } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://botanica.ge";
  const bouquets = await getBouquets();

  const bouquetUrls = bouquets.map((b) => ({
    url: `${baseUrl}/bouquets/${b.id}`,
    lastModified: new Date(b.created_at),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/builder`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...bouquetUrls,
  ];
}
