import type { Metadata } from "next";
import { getInStockFlowers } from "@/lib/data";
import { BuilderClient } from "@/components/builder/BuilderClient";

export const metadata: Metadata = {
  title: "ააწყვე შენი თაიგული",
  description: "შექმენით მორგებული ბუკეტი თქვენი საყვარელი ყვავილებით",
};

export default async function BuilderPage() {
  const flowers = await getInStockFlowers();
  return <BuilderClient flowers={flowers} />;
}
