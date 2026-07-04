import type { Metadata } from "next";
import { CartRedirect } from "@/components/cart/CartRedirect";

export const metadata: Metadata = {
  title: "კალათა",
};

export default function CartPage() {
  return <CartRedirect />;
}
