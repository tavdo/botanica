import type { Occasion } from "@/types/database";

export const OCCASION_GRADIENTS: Record<Occasion, string> = {
  birthday: "linear-gradient(150deg,#EEE7F6,#DCD0EE)",
  wedding: "linear-gradient(150deg,#F4F6F0,#E4EBDC)",
  anniversary: "linear-gradient(150deg,#F9DADA,#EEB8BE)",
  sympathy: "linear-gradient(150deg,#F4F6F0,#E4EBDC)",
  just_because: "linear-gradient(150deg,#FDF3D8,#F8E3B0)",
};

export const OCCASION_EMOJI: Record<Occasion, string> = {
  birthday: "🌷",
  wedding: "💮",
  anniversary: "🌹",
  sympathy: "🌸",
  just_because: "🌼",
};

export const FLOWER_EMOJIS = ["🌹", "🌷", "🌸", "💮", "🌼", "🌺", "🌻", "🏵️"];

export function getFlowerEmoji(index: number): string {
  return FLOWER_EMOJIS[index % FLOWER_EMOJIS.length];
}

export function getBouquetEmoji(occasion: Occasion | null): string {
  if (occasion) return OCCASION_EMOJI[occasion];
  return "💐";
}
