import type { Metadata } from "next";
import { getDeliveryFee, getMinimumOrderAmount } from "@/lib/data";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";

export const metadata: Metadata = {
  title: "შეკვეთის გაფორმება",
};

export default async function CheckoutPage() {
  const deliveryFee = await getDeliveryFee();
  const minimumOrderAmount = await getMinimumOrderAmount();

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <h1 className="text-2xl font-medium text-charcoal mb-6">
        შეკვეთის გაფორმება
      </h1>
      <CheckoutForm
        deliveryFee={deliveryFee}
        minimumOrderAmount={minimumOrderAmount}
      />
    </div>
  );
}
