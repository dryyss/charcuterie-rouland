import type { Metadata } from "next";
import Link from "next/link";
import { getProducts } from "@/lib/data";
import { holidayDeadline, holidayOpen } from "@/lib/pickup";
import { ProductCard } from "@/components/ProductCard";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Commandes des fêtes", description: "Réservez vos produits de fêtes, quantités limitées, retrait au marché." };

export default async function Fetes() {
  const products = await getProducts({ holiday: true });
  const open = holidayOpen();
  const deadline = holidayDeadline();
  return (
    <>
      <section className="bg-rouge text-white">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <p className="uppercase tracking-[0.18em] text-sm text-white/80">Quantités limitées</p>
          <h1 className="font-display text-5xl md:text-6xl mt-3">Commandes des fêtes</h1>
          <p className="text-white/85 text-lg mt-4 max-w-2xl">
            {open
              ? `Réservez dès maintenant${deadline ? `, jusqu'au ${deadline.toLocaleDateString("fr-FR", { day: "numeric", month: "long", timeZone: "Europe/Paris" })}` : ""}. Paiement en ligne, retrait au marché de votre choix.`
              : "Les commandes des fêtes sont closes. Merci à tous, et à l'année prochaine !"}
          </p>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((p) => <ProductCard key={p.id} p={p} disabled={!open} />)}
        </div>
        {open && <div className="mt-10 text-center"><Link href="/precommande" className="btn btn-rouge">Finaliser ma commande</Link></div>}
      </div>
    </>
  );
}
