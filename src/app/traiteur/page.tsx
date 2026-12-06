import type { Metadata } from "next";
import { CateringForm } from "./CateringForm";
import { Photo } from "@/components/Photo";
import { img } from "@/lib/images";

export const metadata: Metadata = { title: "Traiteur", description: "Buffets, plateaux et repas d'événement : demandez votre devis." };

export default function Traiteur() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 grid lg:grid-cols-[1fr_1.1fr] gap-12">
      <div>
        <h1 className="enseigne uppercase text-6xl md:text-8xl">Traiteur</h1>
        <p className="text-gris text-lg mt-4">Anniversaire, repas de famille, pot d&apos;entreprise : dites-nous ce que vous préparez, on vous rappelle avec une proposition.</p>
        <ul className="mt-8 space-y-3">
          {["Plateaux apéritifs", "Buffets froids", "Plats chauds à réchauffer", "Pièces sur commande"].map((s) => (
            <li key={s} className="flex gap-3 items-center text-lg"><span className="craie text-rouge text-2xl">✓</span>{s}</li>
          ))}
        </ul>
        <Photo src={img("buffet")} alt="Buffet traiteur : terrines, jambon, quiches" className="aspect-[3/2] rounded-[4px] mt-10" sizes="(min-width:1024px) 520px, 100vw" />
      </div>
      <CateringForm />
    </div>
  );
}
