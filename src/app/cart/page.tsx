import type { Metadata } from "next";
import { CartContent } from "@/components/cart/CartContent";

export const metadata: Metadata = {
  title: "კალათა",
};

export default function CartPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <h1 className="text-2xl font-medium text-charcoal mb-6">კალათა</h1>
      <CartContent />
    </div>
  );
}
