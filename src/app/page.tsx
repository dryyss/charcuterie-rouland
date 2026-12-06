import Link from "next/link";
import { getMarkets, getProducts } from "@/lib/data";
import { todayWeekday, holidayOpen } from "@/lib/pickup";
import { MarketGrid } from "@/components/MarketGrid";
import { ProductCard } from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [markets, featured, holiday] = await Promise.all([
    getMarkets(),
    getProducts({ featured: true, holiday: false, take: 6 }),
    getProducts({ holiday: true, take: 3 }),
  ]);
  const today = todayWeekday();
  const todayMarket = markets.find((m) => m.weekday === today);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    name: "Charcuterie Rouland",
    servesCuisine: "Charcuterie artisanale",
    url: process.env.NEXT_PUBLIC_SITE_URL,
    event: markets.map((m) => ({ "@type": "Event", name: `${m.name}, ${m.city}`, location: { "@type": "Place", name: m.name, address: `${m.address}, ${m.city}` } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-12 pb-16 grid gap-10 lg:grid-cols-[1.1fr_1fr] items-center">
        <div>
          <p className="text-rouge font-semibold uppercase tracking-[0.18em] text-sm">Charcutier traiteur sur vos marchés</p>
          <h1 className="font-display text-5xl md:text-6xl leading-[1.02] mt-4">Fait maison.<br />Réservé en ligne.<br />Prêt au stand.</h1>
          <p className="text-gris text-lg mt-6 max-w-lg">Choisissez vos produits, réservez le marché où vous passez, et récupérez votre commande sans faire la queue.</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link href="/precommande" className="btn btn-rouge">Précommander</Link>
            <Link href="/marches" className="btn btn-ligne">Voir nos marchés</Link>
          </div>
        </div>
        <div className="relative">
          <div className="photo rounded-3xl h-[420px]" role="img" aria-label="Emplacement photo : le stand Rouland au marché" />
          <div className="absolute left-4 top-4 md:-left-6 md:top-8 bg-white rounded-2xl shadow-lg p-5 w-64 border border-trait">
            <p className="text-xs uppercase tracking-widest text-gris">Aujourd&apos;hui</p>
            {todayMarket ? (
              <>
                <p className="font-display text-xl mt-1">{todayMarket.city}</p>
                <p className="text-gris text-sm">{todayMarket.name} · {todayMarket.startTime} – {todayMarket.endTime}</p>
              </>
            ) : (
              <p className="font-semibold mt-1">Pas de marché aujourd&apos;hui. Retrouvez-nous demain.</p>
            )}
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="bg-fond py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-4xl">Comment ça marche</h2>
          <ol className="grid md:grid-cols-3 gap-5 mt-8">
            {[
              ["Je choisis", "Charcuterie, plats traiteur, produits des fêtes."],
              ["Je réserve mon marché", "Je choisis le marché et le jour où je passe."],
              ["Je récupère au stand", "Ma commande est prête, je donne mon numéro, c'est tout."],
            ].map(([t, d], i) => (
              <li key={t} className="bg-white rounded-2xl p-6 border border-trait">
                <span className="font-display text-rouge text-3xl">{i + 1}</span>
                <p className="font-semibold text-lg mt-2">{t}</p>
                <p className="text-gris mt-1">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Marchés */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex justify-between items-end gap-4 flex-wrap">
          <h2 className="font-display text-4xl">Où nous trouver cette semaine</h2>
          <Link href="/marches" className="text-rouge font-semibold">Tous les marchés →</Link>
        </div>
        <div className="mt-8"><MarketGrid markets={markets} today={today} /></div>
      </section>

      {/* Produits */}
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="flex justify-between items-end gap-4 flex-wrap">
          <h2 className="font-display text-4xl">Nos incontournables</h2>
          <Link href="/produits" className="text-rouge font-semibold">Tout le catalogue →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
          {featured.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      {/* Fêtes */}
      <section className="bg-rouge text-white py-16">
        <div className="mx-auto max-w-6xl px-5 grid lg:grid-cols-[1fr_1.4fr] gap-10 items-center">
          <div>
            <p className="uppercase tracking-[0.18em] text-sm text-white/80">Quantités limitées</p>
            <h2 className="font-display text-4xl md:text-5xl mt-3">Commandes des fêtes</h2>
            <p className="text-white/85 mt-4 text-lg">Boudin blanc, pâté en croûte, foie gras maison. Réservez maintenant, récupérez au marché de votre choix.</p>
            <Link href="/fetes" className="btn bg-white text-rouge mt-7 hover:bg-fond">{holidayOpen() ? "Réserver pour les fêtes" : "Voir les produits"}</Link>
          </div>
          <ul className="grid gap-3">
            {holiday.map((p) => (
              <li key={p.id} className="bg-white/10 rounded-xl p-4 flex justify-between gap-4">
                <span className="font-semibold">{p.name}</span>
                <span className="text-white/85 text-sm whitespace-nowrap">{p.stock === null ? "Disponible" : p.stock > 0 ? `${p.stock} restants` : "Épuisé"}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Traiteur + savoir-faire */}
      <section className="mx-auto max-w-6xl px-5 py-16 grid md:grid-cols-2 gap-6">
        <div className="bg-marine text-white rounded-3xl p-8 md:p-10">
          <h2 className="font-display text-3xl">Traiteur</h2>
          <p className="text-white/80 mt-3">Buffets, plateaux apéritifs, repas de famille et événements. On prépare, vous recevez.</p>
          <Link href="/traiteur" className="btn btn-rouge mt-6">Demander un devis</Link>
        </div>
        <div className="rounded-3xl border border-trait p-8 md:p-10 grid gap-5">
          <h2 className="font-display text-3xl">Le savoir-faire</h2>
          <p className="text-gris">[Texte à fournir : l&apos;histoire de la maison, les recettes, l&apos;origine des viandes, la fabrication.]</p>
          <div className="photo rounded-2xl h-44" role="img" aria-label="Emplacement photo : l'artisan au travail" />
        </div>
      </section>
    </>
  );
}
