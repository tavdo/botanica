"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  LayoutDashboard,
  Flower2,
  ShoppingBag,
  Package,
  Settings,
  LogOut,
} from "lucide-react";

const navItems = [
  { href: "/admin", label: "დაფა", icon: LayoutDashboard },
  { href: "/admin/flowers", label: "ყვავილები", icon: Flower2 },
  { href: "/admin/bouquets", label: "ბუკეტები", icon: ShoppingBag },
  { href: "/admin/orders", label: "შეკვეთები", icon: Package },
  { href: "/admin/settings", label: "პარამეტრები", icon: Settings },
];

export function AdminNav({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
  }

  return (
    <div className="min-h-screen bg-cream flex">
      <aside className="w-56 bg-sage-dark text-cream shrink-0 hidden md:flex flex-col">
        <div className="p-6">
          <Link href="/admin" className="font-serif text-lg">
            Botanica Flowers
          </Link>
          <p className="text-xs text-cream/60 mt-1">ადმინისტრაცია</p>
        </div>
        <nav className="px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                  active
                    ? "bg-cream/20 text-cream"
                    : "text-cream/70 hover:bg-cream/10"
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-sage/10 mt-auto">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-cream/70 hover:bg-cream/10 w-full"
          >
            <LogOut className="w-4 h-4" />
            გასვლა
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="md:hidden bg-sage-dark text-cream p-4 flex items-center justify-between">
          <span className="font-serif">Botanica Admin</span>
          <button onClick={handleLogout}>
            <LogOut className="w-5 h-5" />
          </button>
        </header>
        <nav className="md:hidden flex overflow-x-auto bg-white border-b border-sage/10 px-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-2 text-sm whitespace-nowrap ${
                pathname === item.href
                  ? "text-sage-dark border-b-2 border-sage"
                  : "text-charcoal/60"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <main className="flex-1 p-4 sm:p-8 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
