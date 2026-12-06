import { getMarkets, getPickupDates, listOrders } from "@/lib/data";
import { logout, setOrderStatus } from "@/app/actions";
import { euros, longDate, orderRef, WEEKDAYS } from "@/lib/format";
import { PrintButton } from "./PrintButton";

export const dynamic = "force-dynamic";
export const metadata = { title: "Commandes", robots: { index: false } };

const LABELS: Record<string, string> = { PENDING: "Non payée", PAID: "Payée", READY: "Prête", PICKED_UP: "Retirée", CANCELLED: "Annulée" };
const NEXT: Record<string, { status: string; label: string } | undefined> = {
  PAID: { status: "READY", label: "Marquer prête" },
  READY: { status: "PICKED_UP", label: "Marquer retirée" },
};

export default async function Commandes({ searchParams }: { searchParams: Promise<{ marche?: string; date?: string }> }) {
  const { marche, date } = await searchParams;
  const markets = await getMarkets();
  const dates = await getPickupDates();
  const selectedDate = date ?? dates.find((d) => d >= new Date().toISOString().slice(0, 10)) ?? dates.at(-1);

  const orders = await listOrders({ marketId: marche, pickupDate: selectedDate });

  // Totaux par produit pour préparer la marchandise
  const totals = new Map<string, number>();
  for (const o of orders) for (const i of o.items) totals.set(i.productName, (totals.get(i.productName) ?? 0) + i.quantity);

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <div className="flex justify-between items-center gap-4 flex-wrap no-print">
        <h1 className="enseigne uppercase text-4xl">Commandes</h1>
        <div className="flex gap-3">
          <PrintButton />
          <form action={logout}><button className="btn btn-ligne !py-2 text-sm">Déconnexion</button></form>
        </div>
      </div>

      <form className="flex flex-wrap gap-3 mt-6 no-print">
        <select name="marche" defaultValue={marche ?? ""} className="champ !w-auto">
          <option value="">Tous les marchés</option>
          {markets.map((m) => <option key={m.id} value={m.id}>{WEEKDAYS[m.weekday]} · {m.city}</option>)}
        </select>
        <select name="date" defaultValue={selectedDate ?? ""} className="champ !w-auto">
          {dates.length === 0 && <option value="">Aucune date</option>}
          {dates.map((d) => <option key={d} value={d}>{longDate(d)}</option>)}
        </select>
        <button className="btn btn-rouge !py-2">Filtrer</button>
      </form>

      {selectedDate && <p className="mt-6 text-xl font-semibold capitalize">Retrait du {longDate(selectedDate)} · {orders.length} commande(s)</p>}

      {totals.size > 0 && (
        <section className="mt-6 bg-jambon-pale rounded-[4px] p-6">
          <h2 className="font-semibold text-lg">À préparer</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1 mt-3">
            {[...totals.entries()].map(([name, q]) => <li key={name} className="flex justify-between border-b border-trait py-1"><span>{name}</span><strong>{q}</strong></li>)}
          </ul>
        </section>
      )}

      <div className="mt-6 grid gap-3">
        {orders.length === 0 && <p className="text-gris">Aucune commande payée pour cette sélection.</p>}
        {orders.map((o) => (
          <article key={o.id} className="border border-trait rounded-[4px] p-5 grid md:grid-cols-[1fr_1.4fr_auto] gap-4 break-inside-avoid">
            <div>
              <p className="enseigne uppercase text-xl">{orderRef(o.number)}</p>
              <p className="font-medium">{o.customerName}</p>
              <p className="text-sm text-gris">{o.customerPhone}</p>
              <p className="text-sm text-gris">{o.market.city}{o.isHoliday && <span className="ml-2 text-rouge font-semibold">Fêtes</span>}</p>
            </div>
            <ul className="text-sm">
              {o.items.map((i) => <li key={i.id}>{i.quantity} × {i.productName}</li>)}
              <li className="font-semibold mt-1">{euros(o.totalCents)} · payé en ligne</li>
            </ul>
            <div className="flex md:flex-col gap-2 items-start md:items-end">
              <span className="text-sm rounded-full px-3 py-1 bg-jambon-pale">{LABELS[o.status]}</span>
              {NEXT[o.status] && (
                <form action={setOrderStatus} className="no-print">
                  <input type="hidden" name="id" value={o.id} />
                  <input type="hidden" name="status" value={NEXT[o.status]!.status} />
                  <button className="btn btn-ligne !py-1.5 !px-3 text-sm">{NEXT[o.status]!.label}</button>
                </form>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
