"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart/context";
import {
  formatPrice,
  validateGeorgianPhone,
  normalizeGeorgianPhone,
} from "@/lib/utils";
import { Truck } from "lucide-react";

interface CheckoutFormProps {
  deliveryFee: number;
  minimumOrderAmount: number;
}

export function CheckoutForm({
  deliveryFee,
  minimumOrderAmount,
}: CheckoutFormProps) {
  const { items, subtotal, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    address: "",
    deliveryDate: "",
    deliveryTime: "",
    note: "",
  });

  const total = subtotal + deliveryFee;
  const meetsMinimum = subtotal >= minimumOrderAmount;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!validateGeorgianPhone(form.phone)) {
      setError("გთხოვთ, შეიყვანოთ სწორი ქართული ტელეფონის ნომერი (+995 5XX XXX XXX)");
      return;
    }

    if (!meetsMinimum) {
      setError(`მინიმალური შეკვეთის თანხაა ${formatPrice(minimumOrderAmount)}`);
      return;
    }

    setLoading(true);

    try {
      const deliveryDateTime = new Date(
        `${form.deliveryDate}T${form.deliveryTime || "12:00"}`
      ).toISOString();

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.customerName,
          phone: normalizeGeorgianPhone(form.phone),
          address: form.address,
          deliveryDate: deliveryDateTime,
          items,
          deliveryFee,
          totalPrice: total,
          note: form.note || null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "შეკვეთის გაფორმება ვერ მოხერხდა");
      }

      clearCart();
      window.location.href = data.redirectUrl;
    } catch (err) {
      setError(err instanceof Error ? err.message : "დაფიქსირდა შეცდომა");
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <p className="text-center text-charcoal/60 py-8">
        კალათა ცარიელია.{" "}
        <a href="/" className="text-sage-dark underline">
          ბუკეტების ნახვა
        </a>
      </p>
    );
  }

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <h3 className="text-[1.4rem] font-serif mb-1">შეკვეთის გაფორმება</h3>
        <p className="text-ink-soft text-[0.88rem] mb-5">მიტანა მხოლოდ თბილისში 🚚</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="flex flex-col gap-1.5">
          <label className="text-[0.8rem] font-semibold text-ink-soft">სახელი *</label>
          <input
            required
            placeholder="მაგ. ნინო"
            value={form.customerName}
            onChange={(e) => setForm({ ...form, customerName: e.target.value })}
            className="border-[1.5px] border-ink/15 rounded-xl px-3.5 py-3 text-[0.9rem] bg-paper focus:outline focus:outline-2 focus:outline-sage"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-[0.8rem] font-semibold text-ink-soft">ტელეფონი *</label>
          <input
            required
            type="tel"
            placeholder="+995 5XX XX XX XX"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="border-[1.5px] border-ink/15 rounded-xl px-3.5 py-3 text-[0.9rem] bg-paper focus:outline focus:outline-2 focus:outline-sage"
          />
        </div>
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label className="text-[0.8rem] font-semibold text-ink-soft">მისამართი თბილისში *</label>
          <input
            required
            placeholder="ქუჩა, ბინა, სადარბაზო..."
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="border-[1.5px] border-ink/15 rounded-xl px-3.5 py-3 text-[0.9rem] bg-paper focus:outline focus:outline-2 focus:outline-sage"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-[0.8rem] font-semibold text-ink-soft">მიტანის თარიღი *</label>
          <input
            required
            type="date"
            min={minDate}
            value={form.deliveryDate}
            onChange={(e) => setForm({ ...form, deliveryDate: e.target.value })}
            className="border-[1.5px] border-ink/15 rounded-xl px-3.5 py-3 text-[0.9rem] bg-paper focus:outline focus:outline-2 focus:outline-sage"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-[0.8rem] font-semibold text-ink-soft">დრო</label>
          <input
            type="time"
            value={form.deliveryTime}
            onChange={(e) => setForm({ ...form, deliveryTime: e.target.value })}
            className="border-[1.5px] border-ink/15 rounded-xl px-3.5 py-3 text-[0.9rem] bg-paper focus:outline focus:outline-2 focus:outline-sage"
          />
        </div>
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label className="text-[0.8rem] font-semibold text-ink-soft">შენიშვნა</label>
          <textarea
            rows={2}
            placeholder="მაგ. სიურპრიზია, არ დარეკოთ 🙂"
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
            className="border-[1.5px] border-ink/15 rounded-xl px-3.5 py-3 text-[0.9rem] bg-paper resize-none focus:outline focus:outline-2 focus:outline-sage"
          />
        </div>
      </div>

      <div className="bg-paper rounded-2xl p-4 space-y-2 text-sm">
        <div className="flex justify-between text-ink-soft">
          <span>პროდუქტები</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-ink-soft">
          <span className="flex items-center gap-1">
            <Truck className="w-4 h-4" /> მიტანა
          </span>
          <span>{formatPrice(deliveryFee)}</span>
        </div>
        <div className="flex justify-between text-lg font-bold pt-2 border-t border-ink/10">
          <span>სულ</span>
          <span className="font-serif text-sage-deep">{formatPrice(total)}</span>
        </div>
        {!meetsMinimum && (
          <p className="text-sm text-rose-deep">
            მინიმალური შეკვეთა: {formatPrice(minimumOrderAmount)}
          </p>
        )}
      </div>

      {error && (
        <p className="text-sm text-red-600 bg-red-50 rounded-xl p-3">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading || !meetsMinimum}
        className="w-full mt-2 bg-rose-deep text-white py-4 rounded-2xl font-bold text-base hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(165,98,108,0.35)] disabled:opacity-40 transition-all"
      >
        {loading ? "მუშავდება..." : `💳 გადახდა · ${formatPrice(total)}`}
      </button>
      <p className="text-center text-[0.76rem] text-ink-soft">🔒 უსაფრთხო ონლაინ გადახდა</p>
    </form>
  );
}
