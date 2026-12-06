import Link from "next/link";
import { getMarkets, getProducts } from "@/lib/data";
import { todayWeekday, holidayOpen, holidayDeadline } from "@/lib/pickup";
import { WEEKDAYS } from "@/lib/format";
import { img, productImage } from "@/lib/images";
import { Tournee } from "@/components/Tournee";
import { ProductCard } from "@/components/ProductCard";
import { Photo } from "@/components/Photo";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [markets, featured, holiday] = await Promise.all([
    getMarkets(),
    getProducts({ featured: true, holiday: false, take: 6 }),
    getProducts({ holiday: true }),
  ]);
  const today = todayWeekday();
  const todayMarket = markets.find((m) => m.weekday === today);
  const next = todayMarket ? null : [1, 2, 3, 4, 5, 6, 7].map((i) => markets.find((m) => m.weekday === (today + i) % 7)).find(Boolean);
  const deadline = holidayDeadline();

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

      {/* Le stand */}
      <section className="mx-auto max-w-6xl px-5 pt-10 md:pt-14 pb-20 grid gap-12 lg:grid-cols-[1fr_1.05fr] items-center">
        <div>
          <h1 className="enseigne text-[64px] sm:text-[88px] lg:text-[104px] uppercase">
            Le stand du marché, ouvert en ligne
          </h1>
          <p className="text-lg md:text-xl text-gris mt-6 max-w-md">
            Charcuterie et plats traiteur faits à l&apos;atelier. Vous réservez ici, on vous les garde au stand, vous passez les prendre sans faire la queue.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link href="/produits" className="btn btn-rouge text-lg">Voir le comptoir</Link>
            <Link href="/fetes" className="btn btn-ligne text-lg">Commander pour les fêtes</Link>
          </div>
        </div>

        <div className="relative pb-24 sm:pb-0">
          <Photo src={img("stand")} alt="Le stand Rouland au marché, vitrine de terrines et saucissons sous l'auvent" className="aspect-[4/3] rounded-[4px]" sizes="(min-width:1024px) 600px, 100vw" priority />
          <div className="ardoise absolute bottom-0 sm:-bottom-10 left-4 sm:-left-8 w-[250px] sm:w-[290px] px-5 sm:px-6 py-4 sm:py-5 rotate-[-2deg]">
            {todayMarket ? (
              <>
                <p className="craie text-2xl text-craie/80">Aujourd&apos;hui on est à</p>
                <p className="craie ecrit text-[36px] sm:text-[44px] leading-none mt-1">{todayMarket.city}</p>
                <p className="craie text-2xl mt-2">de {todayMarket.startTime.replace(":", "h")} à {todayMarket.endTime.replace(":", "h")}</p>
              </>
            ) : next ? (
              <>
                <p className="craie text-2xl text-craie/80">Prochain marché</p>
                <p className="craie ecrit text-[36px] sm:text-[44px] leading-none mt-1">{WEEKDAYS[next.weekday].toLowerCase()}, {next.city}</p>
                <p className="craie text-2xl mt-2">dès {next.startTime.replace(":", "h")}</p>
              </>
            ) : (
              <p className="craie text-3xl">Tournée en préparation</p>
            )}
          </div>
        </div>
      </section>

      {/* Comment ça marche, façon ticket de comptoir */}
      <section className="bg-jambon-pale">
        <div className="mx-auto max-w-6xl px-5 py-16 grid md:grid-cols-[0.8fr_2fr] gap-10 items-start">
          <h2 className="enseigne text-5xl md:text-6xl uppercase">Réserver prend deux minutes</h2>
          <ol className="grid sm:grid-cols-3 gap-4">
            {[
              ["Vous choisissez", "Au comptoir en ligne, comme devant la vitrine."],
              ["Vous dites où et quand", "Le marché et le jour où vous passez. Jusqu'à la veille 18h."],
              ["On vous le garde", "C'est prêt à votre nom. Vous donnez votre numéro, vous repartez."],
            ].map(([t, d], i) => (
              <li key={t} className="papier rounded-[4px] p-5 border border-marine/10 [mask:radial-gradient(8px_at_50%_0,#0000_98%,#000)_50%_0/18px_100%]">
                <p className="craie text-rouge text-4xl">n°{i + 1}</p>
                <p className="font-bold text-lg mt-1">{t}</p>
                <p className="text-gris mt-1">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* La tournée */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex justify-between items-end gap-4 flex-wrap mb-10">
          <h2 className="enseigne text-5xl md:text-6xl uppercase">La tournée de la semaine</h2>
          <Link href="/marches" className="font-bold underline underline-offset-4 decoration-2 decoration-rouge">Adresses et horaires</Link>
        </div>
        <Tournee markets={markets} today={today} />
      </section>

      {/* Le comptoir */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="flex justify-between items-end gap-4 flex-wrap mb-10">
          <h2 className="enseigne text-5xl md:text-6xl uppercase">Au comptoir cette semaine</h2>
          <Link href="/produits" className="font-bold underline underline-offset-4 decoration-2 decoration-rouge">Tout le comptoir</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {featured.map((p) => <ProductCard key={p.id} p={p} image={productImage(p)} />)}
        </div>
      </section>

      {/* Les fêtes */}
      <section className="bg-rouge text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 grid lg:grid-cols-[1fr_1.3fr] gap-12 items-center">
          <div>
            <h2 className="enseigne text-6xl md:text-7xl uppercase">Les fêtes se réservent maintenant</h2>
            <p className="text-white/90 text-lg mt-5 max-w-md">
              Boudin blanc truffé, pâté en croûte, foie gras, jambon à l&apos;os : préparés en quantité limitée. Une fois la vitrine vide, c&apos;est fini.
            </p>
            {deadline && holidayOpen() && (
              <p className="craie text-3xl mt-4">jusqu&apos;au {deadline.toLocaleDateString("fr-FR", { day: "numeric", month: "long", timeZone: "Europe/Paris" })}</p>
            )}
            <Link href="/fetes" className="btn bg-white text-rouge mt-7 text-lg hover:bg-jambon-pale">{holidayOpen() ? "Réserver mes produits de fêtes" : "Voir les produits de fêtes"}</Link>
          </div>
          <ul className="grid grid-cols-2 gap-4">
            {holiday.slice(0, 4).map((p) => (
              <li key={p.id}>
                <Link href="/fetes" className="block group">
                  <Photo src={productImage(p)} alt={p.name} className="aspect-square rounded-[4px]" sizes="(min-width:1024px) 300px, 50vw" />
                  <p className="font-bold mt-2 leading-tight">{p.name}</p>
                  <p className="text-sm text-white/85">{p.stock === null ? "Disponible" : p.stock > 0 ? `Reste ${p.stock}` : "Épuisé"}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* L'atelier et le traiteur */}
      <section className="mx-auto max-w-6xl px-5 py-20 grid lg:grid-cols-2 gap-14">
        <div>
          <Photo src={img("atelier")} alt="Mains du charcutier ficelant un saucisson à l'atelier" className="aspect-[3/2] rounded-[4px]" sizes="(min-width:1024px) 560px, 100vw" />
          <h2 className="enseigne text-5xl uppercase mt-8">Tout part de l&apos;atelier</h2>
          <p className="text-gris text-lg mt-4 max-w-prose">
            Les terrines, les saucissons et les plats sont préparés à l&apos;atelier dans la semaine, puis montent sur le stand le matin du marché. Pas de vitrine qui dort : ce qui est au comptoir a été fait pour ce marché-là.
          </p>
          <p className="text-gris/80 text-sm mt-3">[Texte à valider avec le client : histoire de la maison, provenance des viandes.]</p>
        </div>
        <div className="lg:pt-24">
          <Photo src={img("buffet")} alt="Buffet de charcuterie, terrines et quiches sur une nappe marine" className="aspect-[3/2] rounded-[4px]" sizes="(min-width:1024px) 560px, 100vw" />
          <h2 className="enseigne text-5xl uppercase mt-8">Une table à recevoir ?</h2>
          <p className="text-gris text-lg mt-4 max-w-prose">
            Anniversaire, repas de famille, pot de départ : dites-nous combien vous êtes, on prépare plateaux, terrines et plats, et on vous propose un prix.
          </p>
          <Link href="/traiteur" className="btn btn-marine mt-6">Demander un devis traiteur</Link>
        </div>
      </section>
    </>
  );
}
