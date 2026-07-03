"use client";

import { useCart } from "@/lib/cart/context";
import { formatPrice } from "@/lib/utils";
import { Minus, Plus, Trash2 } from "lucide-react";
import Link from "next/link";

export function CartContent() {
  const { items, removeItem, updateQuantity, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-charcoal/60 mb-6">თქვენი კალათა ცარიელია</p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-sage text-white rounded-xl hover:bg-sage-dark transition-colors"
        >
          ბუკეტების ნახვა
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-sage/10"
        >
          <div className="flex justify-between items-start gap-4">
            <div className="flex-1">
              {item.type === "bouquet" ? (
                <>
                  <h3 className="font-medium text-charcoal">{item.name}</h3>
                  <p className="text-sm text-charcoal/50">მზა ბუკეტი</p>
                </>
              ) : (
                <>
                  <h3 className="font-medium text-charcoal">მორგებული ბუკეტი</h3>
                  <ul className="text-sm text-charcoal/50 mt-1">
                    {item.flowers.map((f, i) => (
                      <li key={i}>
                        {f.name} × {f.quantity}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <p className="text-dusty-rose font-semibold mt-2">
                {formatPrice(item.price)}
              </p>
            </div>
            <button
              onClick={() => removeItem(index)}
              className="p-2 text-charcoal/40 hover:text-dusty-rose transition-colors"
              aria-label="წაშლა"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center gap-3 mt-4">
            <button
              onClick={() => updateQuantity(index, item.quantity - 1)}
              className="w-8 h-8 rounded-full bg-sage/10 flex items-center justify-center hover:bg-sage/20"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-medium w-8 text-center">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(index, item.quantity + 1)}
              className="w-8 h-8 rounded-full bg-sage/10 flex items-center justify-center hover:bg-sage/20"
            >
              <Plus className="w-4 h-4" />
            </button>
            <span className="ml-auto font-semibold text-charcoal">
              {formatPrice(item.price * item.quantity)}
            </span>
          </div>
        </div>
      ))}

      <div className="bg-white rounded-2xl p-5 shadow-sm border border-sage/10">
        <div className="flex justify-between text-lg font-semibold">
          <span>ჯამი</span>
          <span className="text-dusty-rose">{formatPrice(subtotal)}</span>
        </div>
        <Link
          href="/checkout"
          className="block w-full mt-4 py-3 text-center bg-sage text-white rounded-xl font-medium hover:bg-sage-dark transition-colors"
        >
          შეკვეთის გაფორმება
        </Link>
      </div>
    </div>
  );
}
