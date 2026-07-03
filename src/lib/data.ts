import { createClient } from "@/lib/supabase/server";
import { MOCK_BOUQUETS, MOCK_FLOWERS } from "@/lib/mock-data";
import type { Bouquet, Flower, Occasion } from "@/types/database";

function shouldUseMockData(): boolean {
  return !process.env.NEXT_PUBLIC_SUPABASE_URL;
}

export async function getBouquets(filters?: {
  occasion?: Occasion;
  minPrice?: number;
  maxPrice?: number;
}): Promise<Bouquet[]> {
  if (shouldUseMockData()) {
    let result = MOCK_BOUQUETS.filter((b) => b.active);
    if (filters?.occasion) {
      result = result.filter((b) => b.occasion === filters.occasion);
    }
    if (filters?.minPrice !== undefined) {
      result = result.filter((b) => b.price >= filters.minPrice!);
    }
    if (filters?.maxPrice !== undefined) {
      result = result.filter((b) => b.price <= filters.maxPrice!);
    }
    return result;
  }

  const supabase = await createClient();
  let query = supabase
    .from("bouquets")
    .select("*")
    .eq("active", true)
    .order("created_at", { ascending: false });

  if (filters?.occasion) {
    query = query.eq("occasion", filters.occasion);
  }
  if (filters?.minPrice !== undefined) {
    query = query.gte("price", filters.minPrice);
  }
  if (filters?.maxPrice !== undefined) {
    query = query.lte("price", filters.maxPrice);
  }

  const { data, error } = await query;
  if (error) {
    console.error("Error fetching bouquets:", error);
    return MOCK_BOUQUETS;
  }
  return data as Bouquet[];
}

export async function getBouquetById(id: string): Promise<Bouquet | null> {
  if (shouldUseMockData()) {
    return MOCK_BOUQUETS.find((b) => b.id === id && b.active) || null;
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("bouquets")
    .select("*")
    .eq("id", id)
    .eq("active", true)
    .single();

  if (error) {
    return MOCK_BOUQUETS.find((b) => b.id === id) || null;
  }
  return data as Bouquet;
}

export async function getInStockFlowers(): Promise<Flower[]> {
  if (shouldUseMockData()) {
    return MOCK_FLOWERS.filter((f) => f.in_stock);
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("flowers")
    .select("*")
    .eq("in_stock", true)
    .order("name_ka");

  if (error) {
    console.error("Error fetching flowers:", error);
    return MOCK_FLOWERS.filter((f) => f.in_stock);
  }
  return data as Flower[];
}

export async function getAllFlowers(): Promise<Flower[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("flowers")
    .select("*")
    .order("name_ka");

  if (error) return [];
  return data as Flower[];
}

export async function getSettings(): Promise<Record<string, string>> {
  if (shouldUseMockData()) {
    return { delivery_fee: "10", minimum_order_amount: "30" };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.from("settings").select("*");

  if (error) return { delivery_fee: "10", minimum_order_amount: "30" };

  return (data || []).reduce(
    (acc, { key, value }) => ({ ...acc, [key]: value }),
    {} as Record<string, string>
  );
}

export async function getDeliveryFee(): Promise<number> {
  const settings = await getSettings();
  return parseFloat(settings.delivery_fee || "10");
}

export async function getMinimumOrderAmount(): Promise<number> {
  const settings = await getSettings();
  return parseFloat(settings.minimum_order_amount || "30");
}
