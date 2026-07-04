"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart/context";
import { useCartDrawer } from "@/lib/cart/drawer-context";

export function CartRedirect() {
  const router = useRouter();
  const { items } = useCart();
  const { openCart } = useCartDrawer();

  useEffect(() => {
    openCart();
    router.replace(items.length === 0 ? "/" : "/");
  }, [items.length, openCart, router]);

  return (
    <div className="max-w-site mx-auto px-6 py-20 text-center text-ink-soft">
      იტვირთება...
    </div>
  );
}
