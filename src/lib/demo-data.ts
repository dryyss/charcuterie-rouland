// Données d'exemple pour le mode démo (sans base de données). À remplacer par les vraies infos.
export type Market = { id: string; name: string; city: string; address: string; weekday: number; startTime: string; endTime: string; active: boolean };
export type Category = { id: string; name: string; position: number };
export type Product = {
  id: string; name: string; description: string; priceCents: number; unit: string; imageUrl: string | null;
  isHoliday: boolean; featured: boolean; stock: number | null; active: boolean; categoryId: string;
};
export type OrderStatus = "PENDING" | "PAID" | "READY" | "PICKED_UP" | "CANCELLED";
export type OrderItem = { id: string; productId: string; productName: string; quantity: number; unitPriceCents: number };
export type Order = {
  id: string; number: number; customerName: string; customerPhone: string; customerEmail: string;
  marketId: string; pickupDate: string; status: OrderStatus; totalCents: number; isHoliday: boolean;
  stripeSessionId: string | null; items: OrderItem[]; createdAt: Date;
};

export const demoMarkets: Market[] = [
  { id: "m1", name: "Marché du centre", city: "[Ville 1]", address: "[Place du marché]", weekday: 2, startTime: "07:30", endTime: "13:00", active: true },
  { id: "m2", name: "Marché couvert", city: "[Ville 2]", address: "[Rue des Halles]", weekday: 4, startTime: "08:00", endTime: "13:00", active: true },
  { id: "m3", name: "Marché du samedi", city: "[Ville 3]", address: "[Place de la Mairie]", weekday: 6, startTime: "07:30", endTime: "13:30", active: true },
  { id: "m4", name: "Marché du dimanche", city: "[Ville 1]", address: "[Place du marché]", weekday: 0, startTime: "08:00", endTime: "13:00", active: true },
];

export const demoCategories: Category[] = [
  { id: "c1", name: "Charcuterie", position: 0 },
  { id: "c2", name: "Traiteur", position: 1 },
  { id: "c3", name: "Fêtes", position: 2 },
];

const p = (id: string, name: string, description: string, priceCents: number, unit: string, categoryId: string, extra: Partial<Product> = {}): Product => ({
  id, name, description, priceCents, unit, categoryId, imageUrl: null, isHoliday: false, featured: false, stock: null, active: true, ...extra,
});

export const demoProducts: Product[] = [
  p("p1", "Jambon blanc maison", "Cuit au torchon, tranché à la demande.", 290, "100 g", "c1", { featured: true }),
  p("p2", "Saucisson sec", "Affiné 6 semaines.", 850, "pièce", "c1", { featured: true }),
  p("p3", "Pâté de campagne", "Recette de la maison, au poivre.", 220, "100 g", "c1", { featured: true }),
  p("p4", "Rillettes", "Mijotées longuement.", 260, "100 g", "c1"),
  p("p5", "Boudin noir", "À l'oignon.", 1690, "kg", "c1"),
  p("p6", "Hachis parmentier", "Part individuelle.", 750, "part", "c2", { featured: true }),
  p("p7", "Quiche lorraine", "Part généreuse.", 450, "part", "c2"),
  p("p8", "Plateau apéritif (6 pers.)", "Assortiment de charcuteries.", 3500, "pièce", "c2", { featured: true }),
  p("p9", "Boudin blanc truffé", "Édition des fêtes.", 3290, "kg", "c3", { isHoliday: true, stock: 40, featured: true }),
  p("p10", "Pâté en croûte de Noël", "Volaille, foie gras, pistaches.", 4200, "kg", "c3", { isHoliday: true, stock: 25 }),
  p("p11", "Foie gras mi-cuit", "Préparé par nos soins.", 1190, "100 g", "c3", { isHoliday: true, stock: 30 }),
  p("p12", "Jambon à l'os festif", "Entier, pour 10 à 12 personnes.", 8900, "pièce", "c3", { isHoliday: true, stock: 8 }),
];
