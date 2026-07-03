"use client";

import { useState, useEffect, useCallback } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    delivery_fee: "10",
    minimum_order_amount: "30",
  });
  const [saved, setSaved] = useState(false);
  const [configured] = useState(isSupabaseConfigured);

  const loadSettings = useCallback(async () => {
    if (!configured) return;
    const supabase = createClient();
    const { data } = await supabase.from("settings").select("*");
    if (data) {
      const map = data.reduce(
        (acc, { key, value }) => ({ ...acc, [key]: value }),
        {} as Record<string, string>
      );
      setSettings({
        delivery_fee: map.delivery_fee || "10",
        minimum_order_amount: map.minimum_order_amount || "30",
      });
    }
  }, [configured]);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!configured) return;
    const supabase = createClient();

    await supabase
      .from("settings")
      .upsert({ key: "delivery_fee", value: settings.delivery_fee });
    await supabase
      .from("settings")
      .upsert({
        key: "minimum_order_amount",
        value: settings.minimum_order_amount,
      });

    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <AdminNav>
      <h1 className="text-2xl font-medium text-charcoal mb-6">პარამეტრები</h1>

      <form
        onSubmit={handleSave}
        className="bg-white rounded-2xl p-6 shadow-sm border border-sage/10 max-w-md space-y-4"
      >
        <div>
          <label className="block text-sm text-charcoal/60 mb-1.5">
            მიწოდების ღირებულება (₾)
          </label>
          <input
            type="number"
            step="0.01"
            required
            value={settings.delivery_fee}
            onChange={(e) =>
              setSettings({ ...settings, delivery_fee: e.target.value })
            }
            className="w-full px-4 py-2.5 rounded-xl border border-sage/20"
          />
        </div>
        <div>
          <label className="block text-sm text-charcoal/60 mb-1.5">
            მინიმალური შეკვეთის თანხა (₾)
          </label>
          <input
            type="number"
            step="0.01"
            required
            value={settings.minimum_order_amount}
            onChange={(e) =>
              setSettings({
                ...settings,
                minimum_order_amount: e.target.value,
              })
            }
            className="w-full px-4 py-2.5 rounded-xl border border-sage/20"
          />
        </div>
        <button
          type="submit"
          disabled={!configured}
          className="px-6 py-2.5 bg-sage text-white rounded-xl text-sm hover:bg-sage-dark disabled:opacity-50"
        >
          {saved ? "შენახულია ✓" : "შენახვა"}
        </button>
      </form>
    </AdminNav>
  );
}
