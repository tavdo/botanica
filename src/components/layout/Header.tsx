"use client";

import Link from "next/link";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart/context";

export function Header() {
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "ბუკეტები" },
    { href: "/builder", label: "შექმენი ბუკეტი" },
    { href: "/cart", label: "კალათა" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-sage/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="flex flex-col">
            <span className="font-serif text-xl sm:text-2xl text-sage-dark tracking-wide">
              Botanica Flowers
            </span>
            <span className="text-xs text-dusty-rose hidden sm:block">
              ყვავილების სახლი
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-charcoal/80 hover:text-sage-dark transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/cart"
              className="relative p-2 rounded-full hover:bg-sage/10 transition-colors"
            >
              <ShoppingBag className="w-5 h-5 text-sage-dark" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-dusty-rose text-white text-xs rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <Link href="/cart" className="relative p-2">
              <ShoppingBag className="w-5 h-5 text-sage-dark" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-dusty-rose text-white text-xs rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg hover:bg-sage/10"
              aria-label="მენიუ"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2 px-3 rounded-lg text-charcoal/80 hover:bg-sage/10 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
