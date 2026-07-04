"use client";

import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart/context";
import { useCartDrawer } from "@/lib/cart/drawer-context";
import { formatPrice } from "@/lib/utils";
import { Trash2 } from "lucide-react";

interface CartDrawerProps {
  deliveryFee: number;
}

export function CartDrawer({ deliveryFee }: CartDrawerProps) {
  const router = useRouter();
  const { open, closeCart } = useCartDrawer();
  const { items, removeItem, subtotal } = useCart();

  const total = subtotal + (items.length > 0 ? deliveryFee : 0);

  function goCheckout() {
    closeCart();
    router.push("/checkout");
  }

  return (
    <>
      <div
        className={`fixed inset-0 bg-[rgba(30,38,31,0.45)] z-[80] transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
      />
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-[420px] bg-cream z-[90] flex flex-col shadow-[-14px_0_40px_rgba(0,0,0,0.15)] transition-transform duration-[380ms] ease-[cubic-bezier(0.32,0.9,0.35,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="კალათა"
      >
        <div className="flex justify-between items-center px-6 py-5 border-b border-ink/10">
          <h3 className="text-[1.2rem] font-serif">🛍 შენი კალათა</h3>
          <button
            onClick={closeCart}
            className="w-9 h-9 rounded-full text-ink-soft hover:bg-sage-mist text-xl grid place-items-center"
            aria-label="დახურვა"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-auto px-6 py-5 flex flex-col gap-3.5">
          {items.length === 0 ? (
            <div className="text-center text-ink-soft py-12 text-[0.92rem]">
              <span className="text-5xl block mb-3">🌷</span>
              კალათა ცარიელია.
              <br />
              აირჩიე თაიგული ან ააწყვე შენით!
            </div>
          ) : (
            items.map((item, index) => (
              <div
                key={index}
                className="bg-paper rounded-2xl p-4 shadow-card flex gap-3 items-center animate-[slide-in_0.3s]"
              >
                <span className="text-3xl">
                  {item.type === "bouquet" ? "💐" : "🌸"}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-[0.92rem] truncate">
                    {item.type === "bouquet" ? item.name : "შენით აწყობილი"}
                  </div>
                  <div className="text-[0.78rem] text-ink-soft truncate">
                    {item.type === "bouquet"
                      ? "მზა თაიგული"
                      : item.flowers.map((f) => `${f.name}×${f.quantity}`).join(", ")}
                  </div>
                </div>
                <span className="font-bold text-sage-deep text-[0.95rem] shrink-0">
                  {formatPrice(item.price * item.quantity)}
                </span>
                <button
                  onClick={() => removeItem(index)}
                  className="text-rose-deep opacity-60 hover:opacity-100 shrink-0"
                  aria-label="წაშლა"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-ink/10 bg-paper">
            <div className="flex justify-between text-[0.9rem] text-ink-soft mb-1">
              <span>მიტანა თბილისში</span>
              <span>{formatPrice(deliveryFee)}</span>
            </div>
            <div className="flex justify-between text-[1.1rem] font-bold text-ink my-2 mb-3.5">
              <span>ჯამი</span>
              <span className="font-serif text-[1.4rem] text-sage-deep">
                {formatPrice(total)}
              </span>
            </div>
            <button
              onClick={goCheckout}
              className="w-full bg-sage-deep text-white py-4 rounded-2xl font-bold text-[0.98rem] hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(79,99,73,0.35)] transition-all"
            >
              შეკვეთის გაფორმება →
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
