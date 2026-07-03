import { AdminNav } from "@/components/admin/AdminNav";
import { createAdminClient, isSupabaseAdminConfigured } from "@/lib/supabase/admin";
import { formatPrice } from "@/lib/utils";
import { Package, Clock, TrendingUp } from "lucide-react";

async function getDashboardStats() {
  if (!isSupabaseAdminConfigured()) {
    return { todayCount: 0, pendingCount: 0, todayRevenue: 0 };
  }

  const supabase = createAdminClient();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const { data: todayOrders } = await supabase
    .from("orders")
    .select("*")
    .gte("created_at", today.toISOString());

  const { data: pendingOrders } = await supabase
    .from("orders")
    .select("id")
    .in("status", ["pending_payment", "paid", "in_progress"]);

  const todayRevenue =
    todayOrders
      ?.filter((o) => o.payment_status === "paid")
      .reduce((sum, o) => sum + Number(o.total_price), 0) || 0;

  return {
    todayCount: todayOrders?.length || 0,
    pendingCount: pendingOrders?.length || 0,
    todayRevenue,
  };
}

export default async function AdminDashboard() {
  const stats = await getDashboardStats();

  const cards = [
    {
      label: "დღევანდელი შეკვეთები",
      value: stats.todayCount.toString(),
      icon: Package,
    },
    {
      label: "მოლოდინში",
      value: stats.pendingCount.toString(),
      icon: Clock,
    },
    {
      label: "დღევანდელი შემოსავალი",
      value: formatPrice(stats.todayRevenue),
      icon: TrendingUp,
    },
  ];

  return (
    <AdminNav>
      <h1 className="text-2xl font-medium text-charcoal mb-6">დაფა</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-white rounded-2xl p-6 shadow-sm border border-sage/10"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-sage/10 rounded-xl">
                  <Icon className="w-5 h-5 text-sage-dark" />
                </div>
                <span className="text-sm text-charcoal/60">{card.label}</span>
              </div>
              <p className="text-2xl font-semibold text-charcoal">
                {card.value}
              </p>
            </div>
          );
        })}
      </div>
    </AdminNav>
  );
}
