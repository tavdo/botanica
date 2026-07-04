import Link from "next/link";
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
    <div className="max-w-lg mx-auto px-6 py-16 text-center">
      <div className="w-[78px] h-[78px] mx-auto mb-5 rounded-full bg-sage-mist grid place-items-center text-[2.2rem] animate-pop">
        ✅
      </div>
      <h1 className="text-[1.4rem] font-serif mb-2">შეკვეთა მიღებულია!</h1>
      <p className="text-ink-soft text-[0.88rem] mb-6">
        მალე დაგიკავშირდებით დასადასტურებლად.
      </p>

      <p className="font-serif text-[1.3rem] text-sage-deep font-bold mb-6">
        შეკვეთა № {order.id.slice(0, 8).toUpperCase()}
      </p>

      <div className="bg-paper rounded-card p-6 shadow-card text-left space-y-3 mb-8">
        <div className="flex justify-between text-sm">
          <span className="text-ink-soft">სტატუსი</span>
          <span>
            {ORDER_STATUS_LABELS[order.status as keyof typeof ORDER_STATUS_LABELS]}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-ink-soft">თანხა</span>
          <span className="font-serif font-bold text-sage-deep">
            {formatPrice(order.total_price)}
          </span>
        </div>
      </div>

      <Link
        href="/"
        className="inline-flex px-7 py-3.5 rounded-full bg-sage-deep text-white font-semibold hover:-translate-y-0.5 hover:shadow-lift transition-all"
      >
        კარგი 🌸
      </Link>
    </div>
  );
}
