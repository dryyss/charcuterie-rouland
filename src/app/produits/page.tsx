import type { Metadata } from "next";
import { getCatalogue } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Produits", description: "Charcuterie artisanale et plats traiteur à précommander." };

export default async function Produits() {
  const categories = await getCatalogue();
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="font-display text-5xl">Nos produits</h1>
      <p className="text-gris text-lg mt-3">Tout est préparé par nos soins. Ajoutez à votre précommande, retirez au marché.</p>
      {categories.filter((c) => c.products.length > 0).map((c) => (
        <section key={c.id} className="mt-12">
          <h2 className="font-display text-3xl">{c.name}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
            {c.products.map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
