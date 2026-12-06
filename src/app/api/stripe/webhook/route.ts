import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { db } from "@/lib/db";
import { stripe } from "@/lib/stripe";

export async function POST(req: Request) {
  if (!stripe || !process.env.STRIPE_WEBHOOK_SECRET) return NextResponse.json({ error: "Stripe non configuré" }, { status: 500 });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(await req.text(), req.headers.get("stripe-signature") ?? "", process.env.STRIPE_WEBHOOK_SECRET);
  } catch {
    return NextResponse.json({ error: "Signature invalide" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const orderId = (event.data.object as Stripe.Checkout.Session).metadata?.orderId;
    if (orderId) {
      await db.$transaction(async (tx) => {
        const order = await tx.order.findUnique({ where: { id: orderId }, include: { items: true } });
        if (!order || order.status !== "PENDING") return; // déjà traité
        await tx.order.update({ where: { id: orderId }, data: { status: "PAID" } });
        for (const it of order.items) {
          await tx.product.updateMany({ where: { id: it.productId, stock: { not: null } }, data: { stock: { decrement: it.quantity } } });
        }
      });
      // TODO P1 : email de confirmation au client + alerte au gérant (Resend ou Brevo).
    }
  }

  if (event.type === "checkout.session.expired") {
    const orderId = (event.data.object as Stripe.Checkout.Session).metadata?.orderId;
    if (orderId) await db.order.updateMany({ where: { id: orderId, status: "PENDING" }, data: { status: "CANCELLED" } });
  }

  return NextResponse.json({ received: true });
}
