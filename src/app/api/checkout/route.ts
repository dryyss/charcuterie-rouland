import { NextResponse } from "next/server";
import { z } from "zod";
import { createOrder, getMarket, getProducts, setStripeSession } from "@/lib/data";
import { stripe } from "@/lib/stripe";
import { holidayOpen, nextPickupDates } from "@/lib/pickup";
import { orderRef } from "@/lib/format";

const Body = z.object({
  items: z.array(z.object({ productId: z.string(), qty: z.number().int().min(1).max(50) })).min(1),
  marketId: z.string(),
  pickupDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  name: z.string().trim().min(2),
  phone: z.string().trim().min(10),
  email: z.email(),
});

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Merci de vérifier vos informations." }, { status: 400 });
  const b = parsed.data;

  const market = await getMarket(b.marketId);
  if (!market) return NextResponse.json({ error: "Marché introuvable." }, { status: 400 });
  if (!nextPickupDates(market.weekday).includes(b.pickupDate)) {
    return NextResponse.json({ error: "Cette date de retrait n'est plus disponible." }, { status: 400 });
  }

  // Prix et stock toujours relus en base, jamais pris depuis le panier.
  const products = await getProducts({ ids: b.items.map((i) => i.productId) });
  const lines = [];
  for (const item of b.items) {
    const p = products.find((x) => x.id === item.productId);
    if (!p) return NextResponse.json({ error: "Un produit n'est plus disponible." }, { status: 400 });
    if (p.stock !== null && p.stock < item.qty) {
      return NextResponse.json({ error: `Stock insuffisant pour « ${p.name} » (reste ${p.stock}).` }, { status: 409 });
    }
    lines.push({ p, qty: item.qty });
  }
  const isHoliday = lines.some((l) => l.p.isHoliday);
  if (isHoliday && !holidayOpen()) return NextResponse.json({ error: "Les commandes des fêtes sont closes." }, { status: 400 });

  const totalCents = lines.reduce((s, l) => s + l.p.priceCents * l.qty, 0);
  const order = await createOrder(
    {
      customerName: b.name,
      customerPhone: b.phone,
      customerEmail: b.email,
      marketId: market.id,
      pickupDate: b.pickupDate,
      totalCents,
      isHoliday,
      items: lines.map((l) => ({ productId: l.p.id, productName: l.p.name, quantity: l.qty, unitPriceCents: l.p.priceCents })),
    },
    !stripe, // sans Stripe (démo), la commande est considérée payée pour apparaître dans l'admin
  );

  const site = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(req.url).origin;

  // Mode démo : sans clé Stripe, on saute le paiement.
  if (!stripe) return NextResponse.json({ url: `${site}/commande/merci?id=${order.id}&demo=1` });

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: b.email,
    locale: "fr",
    line_items: lines.map((l) => ({
      quantity: l.qty,
      price_data: { currency: "eur", unit_amount: l.p.priceCents, product_data: { name: `${l.p.name} (${l.p.unit})` } },
    })),
    metadata: { orderId: order.id, ref: orderRef(order.number) },
    success_url: `${site}/commande/merci?id=${order.id}`,
    cancel_url: `${site}/precommande`,
    expires_at: Math.floor(Date.now() / 1000) + 60 * 30,
  });
  await setStripeSession(order.id, session.id);
  return NextResponse.json({ url: session.url });
}
