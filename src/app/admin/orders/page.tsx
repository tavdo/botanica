"use client";

import { useState, useEffect, useCallback } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import type { Order, OrderStatus } from "@/types/database";
import {
  ORDER_STATUS_LABELS,
  PAYMENT_STATUS_LABELS,
} from "@/types/database";
import { formatPrice } from "@/lib/utils";

const STATUS_OPTIONS = Object.keys(ORDER_STATUS_LABELS) as OrderStatus[];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<string>("");
  const [configured] = useState(isSupabaseConfigured);

  const loadOrders = useCallback(async () => {
    if (!configured) return;
    const supabase = createClient();
    let query = supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (filter) {
      query = query.eq("status", filter);
    }

    const { data } = await query;
    setOrders((data as Order[]) || []);
  }, [configured, filter]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  async function updateStatus(orderId: string, status: OrderStatus) {
    if (!configured) return;
    const supabase = createClient();
    await supabase.from("orders").update({ status }).eq("id", orderId);
    loadOrders();
  }

  return (
    <AdminNav>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-medium text-charcoal">შეკვეთები</h1>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-sage/20 text-sm"
        >
          <option value="">ყველა სტატუსი</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {ORDER_STATUS_LABELS[s]}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-2xl p-5 shadow-sm border border-sage/10"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-medium text-charcoal">
                  {order.customer_name}
                </p>
                <p className="text-sm text-charcoal/60">{order.phone}</p>
                <p className="text-sm text-charcoal/60 mt-1">
                  {order.address}
                </p>
                <p className="text-xs text-charcoal/40 mt-2">
                  {new Date(order.created_at).toLocaleString("ka-GE")} · #
                  {order.id.slice(0, 8)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-dusty-rose">
                  {formatPrice(order.total_price)}
                </p>
                <p className="text-xs text-charcoal/50 mt-1">
                  გადახდა: {PAYMENT_STATUS_LABELS[order.payment_status]}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-sage/10">
              <select
                value={order.status}
                onChange={(e) =>
                  updateStatus(order.id, e.target.value as OrderStatus)
                }
                className="px-3 py-1.5 rounded-lg border border-sage/20 text-sm"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {ORDER_STATUS_LABELS[s]}
                  </option>
                ))}
              </select>
              <span className="text-sm text-charcoal/50">
                მიწოდება:{" "}
                {new Date(order.delivery_date).toLocaleDateString("ka-GE")}
              </span>
              {order.note && (
                <span className="text-sm text-charcoal/50">
                  შენიშვნა: {order.note}
                </span>
              )}
            </div>
          </div>
        ))}

        {orders.length === 0 && (
          <p className="text-center text-charcoal/50 py-8">
            შეკვეთები ვერ მოიძებნა
          </p>
        )}
      </div>
    </AdminNav>
  );
}
