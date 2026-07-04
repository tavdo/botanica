"use client";

import { useState, useEffect, useCallback } from "react";
import { AdminNav } from "@/components/admin/AdminNav";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    delivery_fee: "10",
    minimum_order_amount: "30",
  });
  const [saved, setSaved] = useState(false);

  const loadSettings = useCallback(async () => {
    const res = await fetch("/api/admin/settings");
    if (res.ok) setSettings(await res.json());
  }, []);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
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
          className="px-6 py-2.5 bg-sage text-white rounded-xl text-sm hover:bg-sage-dark"
        >
          {saved ? "შენახულია ✓" : "შენახვა"}
        </button>
      </form>
    </AdminNav>
  );
}
