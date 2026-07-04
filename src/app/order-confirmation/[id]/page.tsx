import { getOrders } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { ORDER_STATUS_LABELS } from "@/types/database";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function OrderConfirmationPage({ params }: PageProps) {
  const { id } = await params;
  const order = await getOrders().then((orders) =>
    orders.find((o) => o.id === id)
  );

  if (!order) notFound();

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-16 text-center">
      <CheckCircle />
      <h1 className="text-2xl font-medium text-charcoal mb-2">
        შეკვეთა მიღებულია!
      </h1>
      <p className="text-charcoal/60 mb-8">
        გმადლობთ, რომ Botanica Flowers-ს აირჩიეთ
      </p>

      <div className="bg-white rounded-2xl p-6 shadow-soft border border-sage/10 text-left space-y-3">
        <div className="flex justify-between">
          <span className="text-charcoal/60">შეკვეთის ნომერი</span>
          <span className="font-mono text-sm">
            {order.id.slice(0, 8).toUpperCase()}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-charcoal/60">სტატუსი</span>
          <span>
            {ORDER_STATUS_LABELS[order.status as keyof typeof ORDER_STATUS_LABELS]}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-charcoal/60">თანხა</span>
          <span className="font-semibold text-dusty-rose">
            {formatPrice(order.total_price)}
          </span>
        </div>
      </div>

      <a
        href="/"
        className="inline-block mt-8 px-6 py-3 bg-sage text-white rounded-xl hover:bg-sage-dark transition-colors"
      >
        მთავარ გვერდზე
      </a>
    </div>
  );
}

function CheckCircle() {
  return (
    <svg
      className="w-16 h-16 text-sage mx-auto mb-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );
}
