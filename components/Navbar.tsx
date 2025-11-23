// components/Navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/build", label: "Build a Basket" },
  { href: "/prebuilt", label: "Prebuilt Baskets" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-20 bg-mano-bg/80 backdrop-blur border-b border-mano-border">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Logo placeholder */}
        <Link href="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-full bg-gray-200" />
          <span className="text-2xl font-semibold tracking-wide">
            mano
          </span>
        </Link>

        <ul className="flex items-center gap-6 text-sm font-medium">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`transition-colors ${
                    active
                        ? "text-mano-primary"
                        : "text-mano-muted hover:text-mano-primary"

                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
