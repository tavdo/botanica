"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (!res.ok) {
      setError("ავტორიზაცია ვერ მოხერხდა");
      setLoading(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream px-4">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-sm bg-white rounded-2xl p-8 shadow-soft border border-sage/10"
      >
        <h1 className="text-xl font-medium text-charcoal mb-6 text-center">
          Botanica Flowers — ადმინი
        </h1>
        <div>
          <label className="block text-sm text-charcoal/60 mb-1">პაროლი</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-sage/20 focus:outline-none focus:ring-2 focus:ring-sage/30"
          />
        </div>
        {error && <p className="text-sm text-red-600 mt-3">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full mt-6 py-3 bg-sage text-white rounded-xl font-medium hover:bg-sage-dark disabled:opacity-50"
        >
          {loading ? "..." : "შესვლა"}
        </button>
      </form>
    </div>
  );
}
