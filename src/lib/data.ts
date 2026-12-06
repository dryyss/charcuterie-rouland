// Couche d'accès aux données. Sans DATABASE_URL, le site tourne en mode démo avec des données en mémoire
// (les commandes de démo ne sont pas conservées durablement).
import { db } from "./db";
import { demoCategories, demoMarkets, demoProducts, type Market, type Order, type OrderStatus, type Product } from "./demo-data";

export const DEMO = !process.env.DATABASE_URL;
export type { Market, Product, Order, OrderStatus };

const mem = globalThis as unknown as { __rouland?: { orders: (Order & { market?: Market })[]; seq: number; sms: Set<string> } };
const store = (mem.__rouland ??= { orders: [], seq: 0, sms: new Set() });

export async function getMarkets(): Promise<Market[]> {
  if (DEMO) return demoMarkets.filter((m) => m.active).sort((a, b) => a.weekday - b.weekday);
  return db.market.findMany({ where: { active: true }, orderBy: { weekday: "asc" } });
}

export async function getMarket(id: string): Promise<Market | null> {
  if (DEMO) return demoMarkets.find((m) => m.id === id && m.active) ?? null;
  return db.market.findFirst({ where: { id, active: true } });
}

export async function getProducts(opts: { holiday?: boolean; featured?: boolean; take?: number; ids?: string[] } = {}): Promise<Product[]> {
  if (DEMO) {
    let list = demoProducts.filter((p) => p.active);
    if (opts.holiday !== undefined) list = list.filter((p) => p.isHoliday === opts.holiday);
    if (opts.featured) list = list.filter((p) => p.featured);
    if (opts.ids) list = list.filter((p) => opts.ids!.includes(p.id));
    return opts.take ? list.slice(0, opts.take) : list;
  }
  return db.product.findMany({
    where: {
      active: true,
      ...(opts.holiday !== undefined ? { isHoliday: opts.holiday } : {}),
      ...(opts.featured ? { featured: true } : {}),
      ...(opts.ids ? { id: { in: opts.ids } } : {}),
    },
    orderBy: { name: "asc" },
    ...(opts.take ? { take: opts.take } : {}),
  });
}

export async function getCatalogue() {
  if (DEMO) {
    return [...demoCategories].sort((a, b) => a.position - b.position).map((c) => ({
      ...c,
      products: demoProducts.filter((p) => p.active && !p.isHoliday && p.categoryId === c.id).sort((a, b) => a.name.localeCompare(b.name)),
    }));
  }
  return db.category.findMany({
    orderBy: { position: "asc" },
    include: { products: { where: { active: true, isHoliday: false }, orderBy: { name: "asc" } } },
  });
}

type NewOrder = {
  customerName: string; customerPhone: string; customerEmail: string; marketId: string; pickupDate: string;
  totalCents: number; isHoliday: boolean; items: { productId: string; productName: string; quantity: number; unitPriceCents: number }[];
};

export async function createOrder(o: NewOrder, demoPaid = false) {
  if (DEMO) {
    const order: Order = {
      ...o, id: crypto.randomUUID(), number: ++store.seq, status: demoPaid ? "PAID" : "PENDING", stripeSessionId: null,
      items: o.items.map((i) => ({ ...i, id: crypto.randomUUID() })), createdAt: new Date(),
    };
    store.orders.push(order);
    if (demoPaid) for (const i of o.items) { const p = demoProducts.find((x) => x.id === i.productId); if (p && p.stock !== null) p.stock -= i.quantity; }
    return order;
  }
  return db.order.create({ data: { ...o, status: demoPaid ? "PAID" : "PENDING", items: { create: o.items } } });
}

export async function setStripeSession(orderId: string, sessionId: string) {
  if (DEMO) return;
  await db.order.update({ where: { id: orderId }, data: { stripeSessionId: sessionId } });
}

export async function getOrder(id: string) {
  if (DEMO) {
    const o = store.orders.find((x) => x.id === id);
    return o ? { ...o, market: demoMarkets.find((m) => m.id === o.marketId)! } : null;
  }
  return db.order.findUnique({ where: { id }, include: { market: true, items: true } });
}

const VISIBLE: OrderStatus[] = ["PAID", "READY", "PICKED_UP"];

export async function getPickupDates(): Promise<string[]> {
  if (DEMO) return [...new Set(store.orders.filter((o) => VISIBLE.includes(o.status)).map((o) => o.pickupDate))].sort();
  return (await db.order.findMany({ where: { status: { in: VISIBLE } }, distinct: ["pickupDate"], select: { pickupDate: true }, orderBy: { pickupDate: "asc" } })).map((d) => d.pickupDate);
}

export async function listOrders(filter: { marketId?: string; pickupDate?: string }) {
  if (DEMO) {
    return store.orders
      .filter((o) => VISIBLE.includes(o.status) && (!filter.marketId || o.marketId === filter.marketId) && (!filter.pickupDate || o.pickupDate === filter.pickupDate))
      .map((o) => ({ ...o, market: demoMarkets.find((m) => m.id === o.marketId)! }))
      .sort((a, b) => a.market.city.localeCompare(b.market.city) || a.number - b.number);
  }
  return db.order.findMany({
    where: { status: { in: VISIBLE }, ...(filter.marketId ? { marketId: filter.marketId } : {}), ...(filter.pickupDate ? { pickupDate: filter.pickupDate } : {}) },
    include: { items: true, market: true },
    orderBy: [{ market: { city: "asc" } }, { number: "asc" }],
  });
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  if (DEMO) { const o = store.orders.find((x) => x.id === id); if (o) o.status = status; return; }
  await db.order.update({ where: { id }, data: { status } });
}

export async function addSmsSubscriber(phone: string) {
  if (DEMO) { store.sms.add(phone); return; }
  await db.smsSubscriber.upsert({ where: { phone }, update: {}, create: { phone } });
}

export async function addCateringRequest(data: { name: string; phone: string; email: string; eventDate: string; guests: number; message: string }) {
  if (DEMO) return;
  await db.cateringRequest.create({ data });
}
