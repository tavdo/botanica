"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart/context";
import { useCartDrawer } from "@/lib/cart/drawer-context";

export function Header() {
  const { totalItems } = useCart();
  const { openCart } = useCartDrawer();

  const navLinks = [
    { href: "/#catalog", label: "თაიგულები" },
    { href: "/builder", label: "ააწყვე შენით" },
    { href: "/#how", label: "როგორ მუშაობს" },
    { href: "/#contact", label: "კონტაქტი" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-cream/85 backdrop-blur-[14px] border-b border-sage/15">
      <nav className="max-w-site mx-auto px-6 py-3.5 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 text-ink no-underline">
          <span className="w-[38px] h-[38px] rounded-full bg-[radial-gradient(circle_at_35%_30%,#C98F94_0_38%,#A5626C_39%_60%,#4F6349_61%_100%)] grid place-items-center text-lg shadow-card">
            🌸
          </span>
          <span className="font-serif text-[1.15rem] font-bold tracking-wide">
            Botanica <em className="not-italic text-sage-deep">Flowers</em>
          </span>
        </Link>

        <ul className="hidden md:flex gap-6 list-none">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-ink-soft text-[0.92rem] font-medium hover:text-rose-deep transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          onClick={openCart}
          className="flex items-center gap-2 bg-ink text-white px-[18px] py-2.5 rounded-full text-[0.9rem] font-semibold hover:-translate-y-0.5 hover:shadow-lift transition-all"
        >
          🛍 კალათა
          <span
            className={`bg-rose text-white text-[0.72rem] min-w-[20px] h-5 rounded-full grid place-items-center px-1.5 ${
              totalItems > 0 ? "animate-bump" : ""
            }`}
          >
            {totalItems}
          </span>
        </button>
      </nav>
    </header>
  );
}
