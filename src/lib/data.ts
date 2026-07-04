import type { Bouquet, Flower, Occasion } from "@/types/database";
import {
  getBouquets as getAllBouquets,
  getFlowers,
  getSettings as getStoreSettings,
} from "@/lib/store";

export async function getBouquets(filters?: {
  occasion?: Occasion;
  minPrice?: number;
  maxPrice?: number;
}): Promise<Bouquet[]> {
  let result = (await getAllBouquets()).filter((b) => b.active);

  if (filters?.occasion) {
    result = result.filter((b) => b.occasion === filters.occasion);
  }
  if (filters?.minPrice !== undefined) {
    result = result.filter((b) => b.price >= filters.minPrice!);
  }
  if (filters?.maxPrice !== undefined) {
    result = result.filter((b) => b.price <= filters.maxPrice!);
  }

  return result.sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export async function getBouquetById(id: string): Promise<Bouquet | null> {
  const bouquets = await getAllBouquets();
  return bouquets.find((b) => b.id === id && b.active) || null;
}

export async function getInStockFlowers(): Promise<Flower[]> {
  const flowers = await getFlowers();
  return flowers
    .filter((f) => f.in_stock)
    .sort((a, b) => a.name_ka.localeCompare(b.name_ka, "ka"));
}

export async function getAllFlowers(): Promise<Flower[]> {
  const flowers = await getFlowers();
  return flowers.sort((a, b) => a.name_ka.localeCompare(b.name_ka, "ka"));
}

export async function getSettings(): Promise<Record<string, string>> {
  return getStoreSettings();
}

export async function getDeliveryFee(): Promise<number> {
  const settings = await getSettings();
  return parseFloat(settings.delivery_fee || "10");
}

export async function getMinimumOrderAmount(): Promise<number> {
  const settings = await getSettings();
  return parseFloat(settings.minimum_order_amount || "30");
}
