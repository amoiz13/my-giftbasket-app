// components/Navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./CartContext";

const links = [
  { href: "/", label: "Home" },
  { href: "/build", label: "Build a Basket" },
  { href: "/prebuilt", label: "Prebuilt Baskets" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { totalItems } = useCart();

  return (
    <header className="fixed top-0 left-0 right-0 z-20 bg-background/90 backdrop-blur border-b border-border">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Logo placeholder */}
        <Link href="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-full bg-primary/30" />
          <span className="text-2xl font-semibold tracking-wide text-foreground">
            mano
          </span>
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium">
          <ul className="flex items-center gap-6">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`transition-colors ${
                      active
                        ? "text-primary"
                        : "text-muted hover:text-primary"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Cart link */}
          <Link
            href="/cart"
            className="rounded-full border border-border px-3 py-1 text-xs font-semibold text-foreground hover:bg-border/40"
          >
            Cart {totalItems > 0 ? `(${totalItems})` : ""}
          </Link>
        </div>
      </nav>
    </header>
  );
}
