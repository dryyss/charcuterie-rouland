import type { Metadata } from "next";
import Link from "next/link";
import { getCatalogue } from "@/lib/data";
import { productImage } from "@/lib/images";
import { ProductCard } from "@/components/ProductCard";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Le comptoir", description: "Charcuterie et plats traiteur faits maison, à réserver et à retirer au marché." };

export default async function Produits() {
  const categories = (await getCatalogue()).filter((c) => c.products.length > 0);
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="enseigne text-6xl md:text-8xl uppercase">Le comptoir</h1>
      <p className="text-gris text-lg mt-4 max-w-xl">Mettez de côté ce qui vous fait envie. Vous choisirez ensuite le marché et le jour où vous passez.</p>
      <nav aria-label="Rayons" className="flex flex-wrap gap-2 mt-8">
        {categories.map((c) => (
          <a key={c.id} href={`#${c.id}`} className="rounded-[4px] px-4 py-2 bg-jambon-pale font-semibold hover:bg-jambon">{c.name}</a>
        ))}
        <Link href="/fetes" className="rounded-[4px] px-4 py-2 bg-rouge text-white font-semibold">Fêtes</Link>
      </nav>
      {categories.map((c) => (
        <section key={c.id} id={c.id} className="mt-16 scroll-mt-28">
          <h2 className="enseigne text-5xl uppercase border-b-4 border-marine pb-2">{c.name}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 mt-8">
            {c.products.map((p) => <ProductCard key={p.id} p={p} image={productImage(p)} />)}
          </div>
        </section>
      ))}
      <div className="mt-16 text-center">
        <Link href="/precommande" className="btn btn-rouge text-lg">Choisir mon marché et réserver</Link>
      </div>
    </div>
  );
}
