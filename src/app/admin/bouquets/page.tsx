"use client";

import { useState, useEffect, useCallback } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import type { Bouquet, Occasion } from "@/types/database";
import { OCCASION_LABELS } from "@/types/database";
import { formatPrice } from "@/lib/utils";
import { Plus, Pencil, Trash2 } from "lucide-react";
import Image from "next/image";

const OCCASIONS = Object.keys(OCCASION_LABELS) as Occasion[];

export default function AdminBouquetsPage() {
  const [bouquets, setBouquets] = useState<Bouquet[]>([]);
  const [editing, setEditing] = useState<Bouquet | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    name_ka: "",
    description_ka: "",
    price: "",
    image_urls: [] as string[],
    occasion: "" as Occasion | "",
    active: true,
  });

  const loadBouquets = useCallback(async () => {
    const res = await fetch("/api/admin/bouquets");
    if (res.ok) setBouquets(await res.json());
  }, []);

  useEffect(() => {
    loadBouquets();
  }, [loadBouquets]);

  function openCreate() {
    setEditing(null);
    setForm({
      name_ka: "",
      description_ka: "",
      price: "",
      image_urls: [],
      occasion: "",
      active: true,
    });
    setShowForm(true);
  }

  function openEdit(bouquet: Bouquet) {
    setEditing(bouquet);
    setForm({
      name_ka: bouquet.name_ka,
      description_ka: bouquet.description_ka || "",
      price: bouquet.price.toString(),
      image_urls: bouquet.image_urls || [],
      occasion: bouquet.occasion || "",
      active: bouquet.active,
    });
    setShowForm(true);
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", "botanica/bouquets");

    const res = await fetch("/api/admin/upload", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      const { url } = await res.json();
      setForm((prev) => ({
        ...prev,
        image_urls: [...prev.image_urls, url],
      }));
    }
    setUploading(false);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      ...(editing ? { id: editing.id } : {}),
      name_ka: form.name_ka,
      description_ka: form.description_ka || null,
      price: parseFloat(form.price),
      image_urls: form.image_urls,
      occasion: form.occasion || null,
      active: form.active,
    };

    await fetch("/api/admin/bouquets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setShowForm(false);
    loadBouquets();
  }

  async function handleDelete(id: string) {
    if (!confirm("ნამდვილად გსურთ წაშლა?")) return;
    await fetch("/api/admin/bouquets", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    loadBouquets();
  }

  return (
    <AdminNav>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-medium text-charcoal">ბუკეტები</h1>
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
            {editing ? "რედაქტირება" : "ახალი ბუკეტი"}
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
              placeholder="ფასი"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="px-4 py-2 rounded-xl border border-sage/20"
            />
            <textarea
              placeholder="აღწერა"
              value={form.description_ka}
              onChange={(e) =>
                setForm({ ...form, description_ka: e.target.value })
              }
              className="px-4 py-2 rounded-xl border border-sage/20 sm:col-span-2"
              rows={3}
            />
            <select
              value={form.occasion}
              onChange={(e) =>
                setForm({ ...form, occasion: e.target.value as Occasion | "" })
              }
              className="px-4 py-2 rounded-xl border border-sage/20"
            >
              <option value="">შემთხვევა</option>
              {OCCASIONS.map((o) => (
                <option key={o} value={o}>
                  {OCCASION_LABELS[o]}
                </option>
              ))}
            </select>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) =>
                  setForm({ ...form, active: e.target.checked })
                }
              />
              აქტიური
            </label>
            <div className="sm:col-span-2">
              <label className="block text-sm text-charcoal/60 mb-2">
                სურათის ატვირთვა (Cloudinary)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                disabled={uploading}
                className="text-sm"
              />
              {form.image_urls.length > 0 && (
                <div className="flex gap-2 mt-2">
                  {form.image_urls.map((url, i) => (
                    <div
                      key={i}
                      className="relative w-16 h-16 rounded-lg overflow-hidden"
                    >
                      <Image src={url} alt="" fill className="object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {bouquets.map((bouquet) => (
          <div
            key={bouquet.id}
            className="bg-white rounded-2xl shadow-sm border border-sage/10 overflow-hidden"
          >
            {bouquet.image_urls?.[0] && (
              <div className="relative aspect-video">
                <Image
                  src={bouquet.image_urls[0]}
                  alt={bouquet.name_ka}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <div className="p-4">
              <h3 className="font-medium">{bouquet.name_ka}</h3>
              <p className="text-dusty-rose font-semibold">
                {formatPrice(bouquet.price)}
              </p>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => openEdit(bouquet)}
                  className="p-1.5 hover:bg-sage/10 rounded-lg"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(bouquet.id)}
                  className="p-1.5 hover:bg-red-50 rounded-lg text-red-500"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminNav>
  );
}
