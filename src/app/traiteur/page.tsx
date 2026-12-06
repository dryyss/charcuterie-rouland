import type { Metadata } from "next";
import { CateringForm } from "./CateringForm";

export const metadata: Metadata = { title: "Traiteur", description: "Buffets, plateaux et repas d'événement : demandez votre devis." };

export default function Traiteur() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 grid lg:grid-cols-[1fr_1.1fr] gap-12">
      <div>
        <h1 className="font-display text-5xl">Traiteur</h1>
        <p className="text-gris text-lg mt-4">Anniversaire, repas de famille, pot d&apos;entreprise : dites-nous ce que vous préparez, on vous rappelle avec une proposition.</p>
        <ul className="mt-8 space-y-3">
          {["Plateaux apéritifs", "Buffets froids", "Plats chauds à réchauffer", "Pièces sur commande"].map((s) => (
            <li key={s} className="flex gap-3 items-center"><span className="w-2 h-2 rounded-full bg-rouge" />{s}</li>
          ))}
        </ul>
        <div className="photo rounded-3xl h-64 mt-10" role="img" aria-label="Emplacement photo : un buffet traiteur" />
      </div>
      <CateringForm />
    </div>
  );
}
