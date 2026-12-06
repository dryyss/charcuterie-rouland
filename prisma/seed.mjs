// Contenu d'exemple : à remplacer par les vraies infos de la Charcuterie Rouland.
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const onlyIfEmpty = process.argv.includes("--if-empty");

async function main() {
  if (onlyIfEmpty && (await prisma.market.count()) > 0) {
    console.log("Base déjà remplie, seed ignoré");
    return;
  }
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.market.deleteMany();

  await prisma.market.createMany({
    data: [
      { name: "Marché du centre", city: "[Ville 1]", address: "[Place du marché]", weekday: 2, startTime: "07:30", endTime: "13:00" },
      { name: "Marché couvert", city: "[Ville 2]", address: "[Rue des Halles]", weekday: 4, startTime: "08:00", endTime: "13:00" },
      { name: "Marché du samedi", city: "[Ville 3]", address: "[Place de la Mairie]", weekday: 6, startTime: "07:30", endTime: "13:30" },
      { name: "Marché du dimanche", city: "[Ville 1]", address: "[Place du marché]", weekday: 0, startTime: "08:00", endTime: "13:00" },
    ],
  });

  const cats = {};
  for (const [i, name] of ["Charcuterie", "Traiteur", "Fêtes"].entries()) {
    cats[name] = await prisma.category.create({ data: { name, position: i } });
  }

  const p = (name, description, priceCents, unit, cat, extra = {}) => ({
    name, description, priceCents, unit, categoryId: cats[cat].id, ...extra,
  });

  await prisma.product.createMany({
    data: [
      p("Jambon blanc maison", "Cuit au torchon, tranché à la demande.", 290, "100 g", "Charcuterie", { featured: true }),
      p("Saucisson sec", "Affiné 6 semaines.", 850, "pièce", "Charcuterie", { featured: true }),
      p("Pâté de campagne", "Recette de la maison, au poivre.", 220, "100 g", "Charcuterie", { featured: true }),
      p("Rillettes", "Mijotées longuement.", 260, "100 g", "Charcuterie"),
      p("Boudin noir", "À l'oignon.", 1690, "kg", "Charcuterie"),
      p("Hachis parmentier", "Part individuelle.", 750, "part", "Traiteur", { featured: true }),
      p("Quiche lorraine", "Part généreuse.", 450, "part", "Traiteur"),
      p("Plateau apéritif (6 pers.)", "Assortiment de charcuteries.", 3500, "pièce", "Traiteur", { featured: true }),
      p("Boudin blanc truffé", "Édition des fêtes.", 3290, "kg", "Fêtes", { isHoliday: true, stock: 40, featured: true }),
      p("Pâté en croûte de Noël", "Volaille, foie gras, pistaches.", 4200, "kg", "Fêtes", { isHoliday: true, stock: 25 }),
      p("Foie gras mi-cuit", "Préparé par nos soins.", 1190, "100 g", "Fêtes", { isHoliday: true, stock: 30 }),
      p("Jambon à l'os festif", "Entier, pour 10 à 12 personnes.", 8900, "pièce", "Fêtes", { isHoliday: true, stock: 8 }),
    ],
  });

  console.log("Seed OK");
}

main().finally(() => prisma.$disconnect());
