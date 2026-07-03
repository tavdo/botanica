"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import { CreditCard, XCircle } from "lucide-react";
import { formatPrice } from "@/lib/utils";

function MockPaymentContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const paymentId = searchParams.get("payment_id");
  const orderId = searchParams.get("order_id");
  const amount = searchParams.get("amount");

  async function handlePayment(success: boolean) {
    if (!paymentId || !orderId) return;
    setLoading(true);

    try {
      const res = await fetch("/api/payments/webhook", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-payment-signature": "mock-signature",
        },
        body: JSON.stringify({
          paymentId,
          orderId,
          status: success ? "paid" : "failed",
          amount: parseFloat(amount || "0"),
        }),
      });

      if (success && res.ok) {
        router.push(`/order-confirmation/${orderId}`);
      } else if (!success) {
        router.push(`/payment/failed?order_id=${orderId}`);
      }
    } catch {
      router.push(`/payment/failed?order_id=${orderId}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white rounded-2xl p-8 shadow-soft border border-sage/10 text-center">
        <CreditCard className="w-12 h-12 text-sage mx-auto mb-4" />
        <h1 className="text-xl font-medium text-charcoal mb-2">
          გადახდის გვერდი (ტესტი)
        </h1>
        <p className="text-sm text-charcoal/60 mb-6">
          ეს არის სატესტო გადახდის გვერდი. რეალურ გარემოში აქ გადამისამართდებით
          ბანკის გადახდის სისტემაში.
        </p>

        {amount && (
          <p className="text-2xl font-semibold text-dusty-rose mb-8">
            {formatPrice(parseFloat(amount))}
          </p>
        )}

        <div className="space-y-3">
          <button
            onClick={() => handlePayment(true)}
            disabled={loading}
            className="w-full py-3 bg-sage text-white rounded-xl font-medium hover:bg-sage-dark disabled:opacity-50 transition-colors"
          >
            {loading ? "მუშავდება..." : "წარმატებული გადახდა (ტესტი)"}
          </button>
          <button
            onClick={() => handlePayment(false)}
            disabled={loading}
            className="w-full py-3 border border-dusty-rose text-dusty-rose rounded-xl font-medium hover:bg-dusty-rose/10 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
          >
            <XCircle className="w-4 h-4" />
            წარუმატებელი გადახდა (ტესტი)
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MockPaymentPage() {
  return (
    <Suspense fallback={<div className="text-center py-16">იტვირთება...</div>}>
      <MockPaymentContent />
    </Suspense>
  );
}
