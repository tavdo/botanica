"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart/context";
import {
  formatPrice,
  validateGeorgianPhone,
  normalizeGeorgianPhone,
} from "@/lib/utils";
import { Truck, MapPin } from "lucide-react";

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
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-sage/10 rounded-2xl p-4 flex items-start gap-3">
        <MapPin className="w-5 h-5 text-sage-dark shrink-0 mt-0.5" />
        <div>
          <p className="font-medium text-sage-dark text-sm">
            მიწოდება მხოლოდ თბილისში
          </p>
          <p className="text-xs text-charcoal/60 mt-1">
            ჩვენ ვახორციელებთ მიწოდებას მხოლოდ თბილისის ტერიტორიაზე.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-sm text-charcoal/60 mb-1.5">
            სახელი და გვარი *
          </label>
          <input
            required
            value={form.customerName}
            onChange={(e) =>
              setForm({ ...form, customerName: e.target.value })
            }
            className="w-full px-4 py-2.5 rounded-xl border border-sage/20 bg-white focus:outline-none focus:ring-2 focus:ring-sage/30"
          />
        </div>
        <div>
          <label className="block text-sm text-charcoal/60 mb-1.5">
            ტელეფონი *
          </label>
          <input
            required
            type="tel"
            placeholder="+995 5XX XXX XXX"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-sage/20 bg-white focus:outline-none focus:ring-2 focus:ring-sage/30"
          />
        </div>
        <div>
          <label className="block text-sm text-charcoal/60 mb-1.5">
            მიწოდების თარიღი *
          </label>
          <input
            required
            type="date"
            min={minDate}
            value={form.deliveryDate}
            onChange={(e) =>
              setForm({ ...form, deliveryDate: e.target.value })
            }
            className="w-full px-4 py-2.5 rounded-xl border border-sage/20 bg-white focus:outline-none focus:ring-2 focus:ring-sage/30"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm text-charcoal/60 mb-1.5">
            მისამართი (თბილისი) *
          </label>
          <input
            required
            placeholder="ქუჩა, სახლის ნომერი, ბინა"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-sage/20 bg-white focus:outline-none focus:ring-2 focus:ring-sage/30"
          />
        </div>
        <div>
          <label className="block text-sm text-charcoal/60 mb-1.5">
            მიწოდების დრო
          </label>
          <input
            type="time"
            value={form.deliveryTime}
            onChange={(e) =>
              setForm({ ...form, deliveryTime: e.target.value })
            }
            className="w-full px-4 py-2.5 rounded-xl border border-sage/20 bg-white focus:outline-none focus:ring-2 focus:ring-sage/30"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-sm text-charcoal/60 mb-1.5">
            შენიშვნა
          </label>
          <textarea
            rows={3}
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
            placeholder="დამატებითი ინფორმაცია მიწოდებისთვის..."
            className="w-full px-4 py-2.5 rounded-xl border border-sage/20 bg-white focus:outline-none focus:ring-2 focus:ring-sage/30 resize-none"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 border border-sage/10 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-charcoal/60">პროდუქტები</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-charcoal/60 flex items-center gap-1">
            <Truck className="w-4 h-4" /> მიწოდება
          </span>
          <span>{formatPrice(deliveryFee)}</span>
        </div>
        <div className="flex justify-between text-lg font-semibold pt-2 border-t border-sage/10">
          <span>სულ</span>
          <span className="text-dusty-rose">{formatPrice(total)}</span>
        </div>
        {!meetsMinimum && (
          <p className="text-sm text-dusty-rose">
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
        className="w-full py-3.5 bg-sage text-white rounded-xl font-medium hover:bg-sage-dark disabled:opacity-40 transition-colors"
      >
        {loading ? "მუშავდება..." : "გადახდა"}
      </button>
    </form>
  );
}
