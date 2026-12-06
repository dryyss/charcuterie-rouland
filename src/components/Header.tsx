"use client";

import Link from "next/link";
import { useCart } from "./cart";

const NAV = [
  { href: "/produits", label: "Produits" },
  { href: "/marches", label: "Nos marchés" },
  { href: "/fetes", label: "Fêtes" },
  { href: "/traiteur", label: "Traiteur" },
];

export function Header() {
  const { count } = useCart();
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-trait">
      <div className="mx-auto max-w-6xl px-5 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="leading-none">
          <span className="font-display text-2xl tracking-tight">Rouland</span>
          <span className="block text-[11px] uppercase tracking-[0.2em] text-gris mt-1">Charcuterie artisanale</span>
        </Link>
        <nav aria-label="Menu principal" className="hidden md:flex gap-7 text-[15px] font-medium">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-rouge">
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href="/precommande" className="btn btn-rouge !py-2.5 !px-4 text-sm">
          Précommander{count > 0 && <span className="bg-white text-rouge rounded-full px-2 text-xs">{count}</span>}
        </Link>
      </div>
      <nav aria-label="Menu mobile" className="md:hidden flex gap-5 overflow-x-auto px-5 pb-3 text-sm font-medium">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className="whitespace-nowrap">
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
