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
    <div className="max-w-site mx-auto px-6 py-16">
      <div className="max-w-lg mx-auto bg-cream rounded-[26px] p-[clamp(22px,4vw,38px)] shadow-card">
        <CheckoutForm
          deliveryFee={deliveryFee}
          minimumOrderAmount={minimumOrderAmount}
        />
      </div>
    </div>
  );
}
