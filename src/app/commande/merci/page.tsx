import Link from "next/link";
import { getOrder } from "@/lib/data";
import { euros, longDate, orderRef } from "@/lib/format";
import { ClearCart } from "./ClearCart";

export const dynamic = "force-dynamic";
export const metadata = { title: "Merci pour votre commande", robots: { index: false } };

export default async function Merci({ searchParams }: { searchParams: Promise<{ id?: string; demo?: string }> }) {
  const { id, demo } = await searchParams;
  const order = id ? await getOrder(id) : null;
  return (
    <div className="mx-auto max-w-2xl px-5 py-16 text-center">
      <ClearCart />
      <p className="text-rouge font-semibold uppercase tracking-[0.18em] text-sm">Commande enregistrée</p>
      <h1 className="enseigne uppercase text-5xl mt-3">Merci !</h1>
      {order ? (
        <div className="mt-8 text-left bg-jambon-pale rounded-[4px] p-8">
          <p className="text-gris">Votre numéro de commande</p>
          <p className="enseigne uppercase text-3xl">{orderRef(order.number)}</p>
          <p className="mt-4">À retirer <strong className="capitalize">{longDate(order.pickupDate)}</strong> au stand de <strong>{order.market.city}</strong> ({order.market.name}, {order.market.startTime} – {order.market.endTime}).</p>
          <ul className="mt-5 divide-y divide-trait">
            {order.items.map((i) => <li key={i.id} className="py-2 flex justify-between"><span>{i.quantity} × {i.productName}</span><span>{euros(i.quantity * i.unitPriceCents)}</span></li>)}
          </ul>
          <p className="flex justify-between font-bold mt-3"><span>Total</span><span>{euros(order.totalCents)}</span></p>
          {demo && <p className="mt-4 text-sm text-rouge">Mode démonstration : aucun paiement n&apos;a été demandé.</p>}
        </div>
      ) : (
        <p className="text-gris mt-6">Vous allez recevoir un email de confirmation.</p>
      )}
      <Link href="/" className="btn btn-ligne mt-8">Retour à l&apos;accueil</Link>
    </div>
  );
}
