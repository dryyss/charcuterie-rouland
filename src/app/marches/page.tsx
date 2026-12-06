import type { Metadata } from "next";
import Link from "next/link";
import { getMarkets } from "@/lib/data";
import { todayWeekday } from "@/lib/pickup";
import { WEEKDAYS } from "@/lib/format";
import { Tournee } from "@/components/Tournee";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "La tournée des marchés", description: "Jours, lieux et horaires des marchés de la Charcuterie Rouland." };

export default async function Marches() {
  const markets = await getMarkets();
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="enseigne text-6xl md:text-8xl uppercase">La tournée</h1>
      <p className="text-gris text-lg mt-4 max-w-xl">Chaque semaine, le même circuit. Réservez jusqu&apos;à la veille 18h pour retirer au stand.</p>
      <div className="mt-12"><Tournee markets={markets} today={todayWeekday()} links={false} /></div>
      <ul className="grid md:grid-cols-2 gap-6 mt-16">
        {markets.map((m) => (
          <li key={m.id} className="border-t-4 border-marine pt-5">
            <p className="craie text-rouge text-2xl">{WEEKDAYS[m.weekday].toLowerCase()}, {m.startTime.replace(":", "h")}–{m.endTime.replace(":", "h")}</p>
            <p className="enseigne text-4xl uppercase mt-1">{m.city}</p>
            <p className="text-gris">{m.name}, {m.address}</p>
            <Link href={`/precommande?marche=${m.id}`} className="btn btn-marine mt-4 !py-2.5">Retirer ma commande ici</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
