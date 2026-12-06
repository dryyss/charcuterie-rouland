import type { Metadata } from "next";
import Link from "next/link";
import { getProducts } from "@/lib/data";
import { holidayDeadline, holidayOpen } from "@/lib/pickup";
import { productImage } from "@/lib/images";
import { ProductCard } from "@/components/ProductCard";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Commandes des fêtes", description: "Boudin blanc truffé, pâté en croûte, foie gras, jambon à l'os : réservez, quantités limitées, retrait au marché." };

export default async function Fetes() {
  const products = await getProducts({ holiday: true });
  const open = holidayOpen();
  const deadline = holidayDeadline();
  return (
    <>
      <section className="bg-rouge text-white">
        <div className="mx-auto max-w-6xl px-5 py-14 grid md:grid-cols-[1.4fr_1fr] gap-8 items-end">
          <div>
            <h1 className="enseigne text-6xl md:text-8xl uppercase">La vitrine des fêtes</h1>
            <p className="text-white/90 text-lg mt-5 max-w-xl">
              {open
                ? "Chaque pièce est préparée en quantité limitée. Réservez et payez en ligne, on vous la garde au marché de votre choix."
                : "Les commandes des fêtes sont closes. Merci à tous, et rendez-vous au stand."}
            </p>
          </div>
          {open && deadline && (
            <div className="ardoise px-6 py-4 rotate-[2deg] justify-self-start md:justify-self-end">
              <p className="craie text-2xl text-craie/80">Commandes jusqu&apos;au</p>
              <p className="craie text-5xl leading-none">{deadline.toLocaleDateString("fr-FR", { day: "numeric", month: "long", timeZone: "Europe/Paris" })}</p>
            </div>
          )}
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {products.map((p) => <ProductCard key={p.id} p={p} image={productImage(p)} disabled={!open} />)}
        </div>
        {open && <div className="mt-14 text-center"><Link href="/precommande" className="btn btn-rouge text-lg">Choisir mon marché et réserver</Link></div>}
      </div>
    </>
  );
}
