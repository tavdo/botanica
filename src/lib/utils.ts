import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatPrice(amount: number): string {
  return `${amount.toFixed(2)} ₾`;
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function validateGeorgianPhone(phone: string): boolean {
  const cleaned = phone.replace(/\s/g, "");
  return /^(\+995|995)?5\d{8}$/.test(cleaned);
}

export function normalizeGeorgianPhone(phone: string): string {
  const cleaned = phone.replace(/\s/g, "");
  if (cleaned.startsWith("+995")) return cleaned;
  if (cleaned.startsWith("995")) return `+${cleaned}`;
  if (cleaned.startsWith("5")) return `+995${cleaned}`;
  return cleaned;
}

export const MIN_CUSTOM_STEMS = 5;

export function calculateCustomBouquetPrice(
  flowers: { quantity: number; pricePerStem: number }[],
  addOns?: {
    wrapping?: string;
    greetingCard?: boolean;
  }
): number {
  const WRAPPING_PRICES: Record<string, number> = {
    classic: 5,
    premium: 10,
    eco: 7,
  };

  const flowerTotal = flowers.reduce(
    (sum, f) => sum + f.quantity * f.pricePerStem,
    0
  );
  const wrappingPrice = addOns?.wrapping
    ? WRAPPING_PRICES[addOns.wrapping] || 0
    : 0;
  const cardPrice = addOns?.greetingCard ? 3 : 0;

  return flowerTotal + wrappingPrice + cardPrice;
}
