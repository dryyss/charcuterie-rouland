"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./cart";

const NAV = [
  { href: "/produits", label: "Le comptoir" },
  { href: "/marches", label: "La tournée" },
  { href: "/fetes", label: "Les fêtes" },
  { href: "/traiteur", label: "Traiteur" },
];

export function Header() {
  const { count } = useCart();
  const path = usePathname();
  return (
    <header className="sticky top-0 z-30">
      <div className="bg-marine text-white">
        <div className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="enseigne text-[34px] tracking-tight" aria-label="Charcuterie Rouland, accueil">
            Rouland<span className="text-rouge">.</span>
          </Link>
          <nav aria-label="Menu principal" className="hidden md:flex gap-8 font-semibold">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}
                className={`py-1 border-b-2 ${path === n.href ? "border-rouge" : "border-transparent hover:border-white/50"}`}>
                {n.label}
              </Link>
            ))}
          </nav>
          <Link href="/precommande" className="btn btn-rouge !py-2.5 !px-4 text-[15px]">
            Mon panier
            <span className={`min-w-6 h-6 px-1.5 rounded-full text-sm grid place-items-center ${count > 0 ? "bg-white text-rouge" : "bg-white/20"}`}>{count}</span>
          </Link>
        </div>
        <nav aria-label="Menu mobile" className="md:hidden flex gap-6 overflow-x-auto px-5 pb-3 text-[15px] font-semibold">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={`whitespace-nowrap ${path === n.href ? "text-jambon" : ""}`}>{n.label}</Link>
          ))}
        </nav>
      </div>
      <div className="auvent" aria-hidden />
    </header>
  );
}
