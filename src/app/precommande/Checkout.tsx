"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart";
import { euros, longDate } from "@/lib/format";

type MarketOption = { id: string; label: string; dates: string[] };

export function Checkout({ markets, defaultMarket }: { markets: MarketOption[]; defaultMarket?: string }) {
  const { lines, totalCents, setQty } = useCart();
  const [marketId, setMarketId] = useState(markets.find((m) => m.id === defaultMarket)?.id ?? markets[0]?.id ?? "");
  const market = markets.find((m) => m.id === marketId);
  const [pickupDate, setPickupDate] = useState(market?.dates[0] ?? "");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  if (lines.length === 0) {
    return (
      <div className="mt-10 bg-jambon-pale rounded-[4px] p-10 text-center">
        <p className="enseigne uppercase text-2xl">Votre précommande est vide</p>
        <div className="flex gap-3 justify-center mt-6 flex-wrap">
          <Link href="/produits" className="btn btn-rouge">Voir les produits</Link>
          <Link href="/fetes" className="btn btn-ligne">Produits des fêtes</Link>
        </div>
      </div>
    );
  }

  async function submit(form: FormData) {
    setError(null);
    setPending(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: lines.map((l) => ({ productId: l.productId, qty: l.qty })),
          marketId,
          pickupDate,
          name: form.get("name"),
          phone: form.get("phone"),
          email: form.get("email"),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Une erreur est survenue.");
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Une erreur est survenue.");
      setPending(false);
    }
  }

  const field = "block text-sm font-medium mb-1.5";
  return (
    <div className="mt-10 grid lg:grid-cols-[1.2fr_1fr] gap-8 items-start">
      <form action={submit} className="grid gap-6">
        <fieldset className="border border-trait rounded-[4px] p-6 grid gap-4">
          <legend className="enseigne uppercase text-xl px-2">1. Où et quand ?</legend>
          <div>
            <label htmlFor="market" className={field}>Marché de retrait</label>
            <select id="market" className="champ" value={marketId} onChange={(e) => { setMarketId(e.target.value); setPickupDate(markets.find((m) => m.id === e.target.value)?.dates[0] ?? ""); }}>
              {markets.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
            </select>
          </div>
          <div>
            <p className={field}>Jour de retrait</p>
            <div className="flex flex-wrap gap-2">
              {market?.dates.map((d) => (
                <button type="button" key={d} onClick={() => setPickupDate(d)} aria-pressed={pickupDate === d}
                  className={`rounded-full px-4 py-2 border text-sm capitalize ${pickupDate === d ? "bg-marine text-white border-marine" : "border-trait"}`}>
                  {longDate(d)}
                </button>
              ))}
            </div>
          </div>
        </fieldset>

        <fieldset className="border border-trait rounded-[4px] p-6 grid gap-4">
          <legend className="enseigne uppercase text-xl px-2">2. Vos coordonnées</legend>
          <div><label htmlFor="name" className={field}>Nom et prénom</label><input id="name" name="name" required autoComplete="name" className="champ" /></div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label htmlFor="phone" className={field}>Téléphone</label><input id="phone" name="phone" type="tel" required autoComplete="tel" className="champ" /></div>
            <div><label htmlFor="email" className={field}>Email</label><input id="email" name="email" type="email" required autoComplete="email" className="champ" /></div>
          </div>
        </fieldset>

        {error && <p role="alert" className="text-rouge font-medium">{error}</p>}
        <button disabled={pending || !pickupDate} className="btn btn-rouge text-lg">{pending ? "Redirection vers le paiement…" : `3. Payer ${euros(totalCents)}`}</button>
      </form>

      <aside className="bg-jambon-pale rounded-[4px] p-6 lg:sticky lg:top-28">
        <p className="enseigne uppercase text-xl">Mon panier</p>
        <ul className="mt-4 divide-y divide-trait">
          {lines.map((l) => (
            <li key={l.productId} className="py-3 flex justify-between gap-3 items-center">
              <div>
                <p className="font-medium">{l.name}</p>
                <p className="text-sm text-gris">{euros(l.priceCents)} / {l.unit}</p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" aria-label={`Retirer un ${l.name}`} onClick={() => setQty(l.productId, l.qty - 1)} className="w-8 h-8 rounded-full border border-trait bg-white">−</button>
                <span className="w-6 text-center">{l.qty}</span>
                <button type="button" aria-label={`Ajouter un ${l.name}`} onClick={() => setQty(l.productId, l.qty + 1)} className="w-8 h-8 rounded-full border border-trait bg-white">+</button>
              </div>
            </li>
          ))}
        </ul>
        <p className="flex justify-between font-bold text-lg mt-4 pt-4 border-t border-trait"><span>Total</span><span className="text-rouge">{euros(totalCents)}</span></p>
        <p className="text-xs text-gris mt-2">Pour les produits vendus au poids, le prix est indiqué pour l&apos;unité affichée.</p>
      </aside>
    </div>
  );
}
