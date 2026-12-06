import type { Metadata } from "next";
import { getMarkets } from "@/lib/data";
import { nextPickupDates } from "@/lib/pickup";
import { WEEKDAYS } from "@/lib/format";
import { Checkout } from "./Checkout";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Mon panier" };

export default async function Precommande({ searchParams }: { searchParams: Promise<{ marche?: string }> }) {
  const { marche } = await searchParams;
  const markets = await getMarkets();
  const options = markets.map((m) => ({
    id: m.id,
    label: `${WEEKDAYS[m.weekday]} · ${m.city} (${m.name}) · ${m.startTime} – ${m.endTime}`,
    dates: nextPickupDates(m.weekday),
  }));
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="enseigne uppercase text-6xl md:text-8xl">Mon panier</h1>
      <p className="text-gris text-lg mt-3">Commande possible jusqu&apos;à la veille 18 h. Paiement sécurisé, retrait au stand.</p>
      <Checkout markets={options} defaultMarket={marche} />
    </div>
  );
}
