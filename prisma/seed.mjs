// Contenu d'exemple : à remplacer par les vraies infos de la Charcuterie Rouland.
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const DESCRIPTIONS = {"Jambon blanc maison": "Cuit doucement au torchon, tranché devant vous. Fin, rosé, peu salé.", "Saucisson sec": "Pur porc, séché plusieurs semaines. Belle fleur, grain serré, à trancher épais.", "Pâté de campagne": "Gorge de porc, foie et poivre concassé, cuit en terrine. Rustique et bien relevé.", "Rillettes": "Effilochées après des heures de cuisson lente. À tartiner sur du pain grillé.", "Boudin noir": "À l'oignon confit. À poêler doucement, avec quelques pommes.", "Hachis parmentier": "Viande mijotée, purée au beurre gratinée. Une part prête à réchauffer.", "Quiche lorraine": "Pâte brisée, lardons, crème et œufs. 10 minutes au four et c'est prêt.", "Plateau apéritif (6 pers.)": "Jambon, saucisson, terrine, rillettes et cornichons. Prêt à poser sur la table.", "Boudin blanc truffé": "Le classique de Noël, relevé à la truffe noire. À dorer à la poêle.", "Pâté en croûte de Noël": "Volaille, foie gras et pistaches sous une croûte dorée. La pièce qui fait la table.", "Foie gras mi-cuit": "Mi-cuit au torchon, assaisonné simplement. À servir avec une brioche toastée.", "Jambon à l'os festif": "Entier, glacé au four, pour 10 à 12 personnes. À découper à table."};

const onlyIfEmpty = process.argv.includes("--if-empty");

async function main() {
  if (onlyIfEmpty && (await prisma.market.count()) > 0) {
    // Base déjà remplie : on met seulement à jour les textes des produits d'exemple.
    for (const [name, description] of Object.entries(DESCRIPTIONS)) {
      await prisma.product.updateMany({ where: { name }, data: { description } });
    }
    await prisma.product.updateMany({ where: { name: "Quiche lorraine" }, data: { featured: true } });
    console.log("Base déjà remplie, textes d'exemple mis à jour");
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
      p("Jambon blanc maison", "Cuit doucement au torchon, tranché devant vous. Fin, rosé, peu salé.", 290, "100 g", "Charcuterie", { featured: true }),
      p("Saucisson sec", "Pur porc, séché plusieurs semaines. Belle fleur, grain serré, à trancher épais.", 850, "pièce", "Charcuterie", { featured: true }),
      p("Pâté de campagne", "Gorge de porc, foie et poivre concassé, cuit en terrine. Rustique et bien relevé.", 220, "100 g", "Charcuterie", { featured: true }),
      p("Rillettes", "Effilochées après des heures de cuisson lente. À tartiner sur du pain grillé.", 260, "100 g", "Charcuterie"),
      p("Boudin noir", "À l'oignon confit. À poêler doucement, avec quelques pommes.", 1690, "kg", "Charcuterie"),
      p("Hachis parmentier", "Viande mijotée, purée au beurre gratinée. Une part prête à réchauffer.", 750, "part", "Traiteur", { featured: true }),
      p("Quiche lorraine", "Pâte brisée, lardons, crème et œufs. 10 minutes au four et c'est prêt.", 450, "part", "Traiteur", { featured: true }),
      p("Plateau apéritif (6 pers.)", "Jambon, saucisson, terrine, rillettes et cornichons. Prêt à poser sur la table.", 3500, "pièce", "Traiteur", { featured: true }),
      p("Boudin blanc truffé", "Le classique de Noël, relevé à la truffe noire. À dorer à la poêle.", 3290, "kg", "Fêtes", { isHoliday: true, stock: 40, featured: true }),
      p("Pâté en croûte de Noël", "Volaille, foie gras et pistaches sous une croûte dorée. La pièce qui fait la table.", 4200, "kg", "Fêtes", { isHoliday: true, stock: 25 }),
      p("Foie gras mi-cuit", "Mi-cuit au torchon, assaisonné simplement. À servir avec une brioche toastée.", 1190, "100 g", "Fêtes", { isHoliday: true, stock: 30 }),
      p("Jambon à l'os festif", "Entier, glacé au four, pour 10 à 12 personnes. À découper à table.", 8900, "pièce", "Fêtes", { isHoliday: true, stock: 8 }),
    ],
  });

  console.log("Seed OK");
}

main().finally(() => prisma.$disconnect());
