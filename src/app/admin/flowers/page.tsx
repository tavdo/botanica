"use client";

import { useState, useEffect, useCallback } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import type { Flower } from "@/types/database";
import { formatPrice } from "@/lib/utils";
import { Plus, Pencil, Trash2 } from "lucide-react";
import Image from "next/image";

export default function AdminFlowersPage() {
  const [flowers, setFlowers] = useState<Flower[]>([]);
  const [editing, setEditing] = useState<Flower | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name_ka: "",
    price_per_stem: "",
    image_url: "",
    in_stock: true,
  });

  const [configured] = useState(isSupabaseConfigured);

  const loadFlowers = useCallback(async () => {
    if (!configured) return;
    const supabase = createClient();
    const { data } = await supabase
      .from("flowers")
      .select("*")
      .order("name_ka");
    setFlowers(data || []);
  }, [configured]);

  useEffect(() => {
    loadFlowers();
  }, [loadFlowers]);

  function openCreate() {
    setEditing(null);
    setForm({ name_ka: "", price_per_stem: "", image_url: "", in_stock: true });
    setShowForm(true);
  }

  function openEdit(flower: Flower) {
    setEditing(flower);
    setForm({
      name_ka: flower.name_ka,
      price_per_stem: flower.price_per_stem.toString(),
      image_url: flower.image_url || "",
      in_stock: flower.in_stock,
    });
    setShowForm(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!configured) return;
    const supabase = createClient();
    const payload = {
      name_ka: form.name_ka,
      price_per_stem: parseFloat(form.price_per_stem),
      image_url: form.image_url || null,
      in_stock: form.in_stock,
    };

    if (editing) {
      await supabase.from("flowers").update(payload).eq("id", editing.id);
    } else {
      await supabase.from("flowers").insert(payload);
    }

    setShowForm(false);
    loadFlowers();
  }

  async function handleDelete(id: string) {
    if (!confirm("ნამდვილად გსურთ წაშლა?")) return;
    if (!configured) return;
    const supabase = createClient();
    await supabase.from("flowers").delete().eq("id", id);
    loadFlowers();
  }

  async function toggleStock(flower: Flower) {
    if (!configured) return;
    const supabase = createClient();
    await supabase
      .from("flowers")
      .update({ in_stock: !flower.in_stock })
      .eq("id", flower.id);
    loadFlowers();
  }

  return (
    <AdminNav>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-medium text-charcoal">ყვავილები</h1>
        {!configured && (
          <p className="text-sm text-dusty-rose">Supabase არ არის კონფიგურირებული</p>
        )}
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2 bg-sage text-white rounded-xl text-sm hover:bg-sage-dark"
        >
          <Plus className="w-4 h-4" /> დამატება
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="bg-white rounded-2xl p-6 shadow-sm border border-sage/10 mb-6 space-y-4"
        >
          <h2 className="font-medium">
            {editing ? "რედაქტირება" : "ახალი ყვავილი"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              placeholder="სახელი (ქართ.)"
              value={form.name_ka}
              onChange={(e) => setForm({ ...form, name_ka: e.target.value })}
              className="px-4 py-2 rounded-xl border border-sage/20"
            />
            <input
              required
              type="number"
              step="0.01"
              placeholder="ფასი ღეროზე"
              value={form.price_per_stem}
              onChange={(e) =>
                setForm({ ...form, price_per_stem: e.target.value })
              }
              className="px-4 py-2 rounded-xl border border-sage/20"
            />
            <input
              placeholder="სურათის URL"
              value={form.image_url}
              onChange={(e) =>
                setForm({ ...form, image_url: e.target.value })
              }
              className="px-4 py-2 rounded-xl border border-sage/20 sm:col-span-2"
            />
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.in_stock}
                onChange={(e) =>
                  setForm({ ...form, in_stock: e.target.checked })
                }
              />
              მარაგშია
            </label>
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="px-4 py-2 bg-sage text-white rounded-xl text-sm"
            >
              შენახვა
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 border border-sage/20 rounded-xl text-sm"
            >
              გაუქმება
            </button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-sage/10 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-sage/5">
            <tr>
              <th className="text-left p-3">სურათი</th>
              <th className="text-left p-3">სახელი</th>
              <th className="text-left p-3">ფასი</th>
              <th className="text-left p-3">მარაგი</th>
              <th className="text-right p-3">მოქმედება</th>
            </tr>
          </thead>
          <tbody>
            {flowers.map((flower) => (
              <tr key={flower.id} className="border-t border-sage/10">
                <td className="p-3">
                  {flower.image_url && (
                    <div className="relative w-10 h-10 rounded-lg overflow-hidden">
                      <Image
                        src={flower.image_url}
                        alt=""
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                </td>
                <td className="p-3">{flower.name_ka}</td>
                <td className="p-3">{formatPrice(flower.price_per_stem)}</td>
                <td className="p-3">
                  <button
                    onClick={() => toggleStock(flower)}
                    className={`px-2 py-1 rounded-full text-xs ${
                      flower.in_stock
                        ? "bg-sage/20 text-sage-dark"
                        : "bg-dusty-rose/20 text-dusty-rose"
                    }`}
                  >
                    {flower.in_stock ? "მარაგში" : "არ არის"}
                  </button>
                </td>
                <td className="p-3 text-right">
                  <button
                    onClick={() => openEdit(flower)}
                    className="p-1.5 hover:bg-sage/10 rounded-lg inline-block"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(flower.id)}
                    className="p-1.5 hover:bg-red-50 rounded-lg inline-block text-red-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminNav>
  );
}
