import type { Metadata } from "next";
import Link from "next/link";
import { getMarkets } from "@/lib/data";
import { todayWeekday } from "@/lib/pickup";
import { WEEKDAYS } from "@/lib/format";
import { MarketGrid } from "@/components/MarketGrid";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Nos marchés", description: "Jours, lieux et horaires des marchés de la Charcuterie Rouland." };

export default async function Marches() {
  const markets = await getMarkets();
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="font-display text-5xl">Nos marchés</h1>
      <p className="text-gris text-lg mt-3">Retrouvez-nous chaque semaine. Précommandez la veille avant 18 h pour un retrait au stand.</p>
      <div className="mt-10"><MarketGrid markets={markets} today={todayWeekday()} /></div>
      <ul className="grid md:grid-cols-2 gap-4 mt-12">
        {markets.map((m) => (
          <li key={m.id} className="border border-trait rounded-2xl p-6">
            <p className="text-rouge font-semibold">{WEEKDAYS[m.weekday]} · {m.startTime} – {m.endTime}</p>
            <p className="font-display text-2xl mt-1">{m.city}</p>
            <p className="text-gris">{m.name}, {m.address}</p>
            <Link href={`/precommande?marche=${m.id}`} className="btn btn-ligne mt-4 !py-2 text-sm">Précommander pour ce marché</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
