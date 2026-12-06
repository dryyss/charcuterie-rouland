"use client";

import { useCart } from "./cart";
import { euros, perUnit } from "@/lib/format";
import { Photo } from "./Photo";

export type ProductView = {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  unit: string;
  imageUrl: string | null;
  isHoliday: boolean;
  stock: number | null;
};

/** Un produit « au comptoir » : photo, étiquette ardoise piquée dessus, bouton d'ajout. */
export function ProductCard({ p, image, disabled }: { p: ProductView; image: string | null; disabled?: boolean }) {
  const { add, setQty, lines } = useCart();
  const inCart = lines.find((l) => l.productId === p.id)?.qty ?? 0;
  const soldOut = p.stock !== null && p.stock <= 0;
  const max = p.stock ?? 50;

  return (
    <article className="group flex flex-col">
      <div className="relative">
        <Photo src={image} alt={p.name} className="aspect-square rounded-[4px]" sizes="(min-width:1024px) 360px, (min-width:640px) 50vw, 100vw" />
        <div className="ardoise absolute -bottom-5 right-3 rotate-[-4deg] px-3 pt-1 pb-0.5 !border-4 text-center leading-none">
          <span className="craie text-[28px]">{euros(p.priceCents).replace(/\s?€/, "")}€</span>
          <span className="craie block text-base text-craie/80">{perUnit(p.unit)}</span>
        </div>
        {p.stock !== null && (
          <p className={`absolute top-3 left-3 rounded-[3px] px-2 py-1 text-sm font-bold ${soldOut ? "bg-rouge text-white" : "bg-white text-marine"}`}>
            {soldOut ? "Épuisé" : `Reste ${p.stock}`}
          </p>
        )}
      </div>
      <h3 className="font-bold text-xl mt-7 leading-tight">{p.name}</h3>
      <p className="text-gris mt-1 flex-1">{p.description}</p>
      {inCart === 0 ? (
        <button disabled={disabled || soldOut}
          onClick={() => add({ productId: p.id, name: p.name, priceCents: p.priceCents, unit: p.unit, isHoliday: p.isHoliday })}
          className="btn btn-marine mt-4 w-full">
          {soldOut ? "Plus disponible" : "Mettre de côté"}
        </button>
      ) : (
        <div className="mt-4 flex items-center justify-between rounded-[4px] bg-jambon-pale px-2 py-1.5" aria-live="polite">
          <button onClick={() => setQty(p.id, inCart - 1)} aria-label={`Retirer un ${p.name}`} className="w-10 h-10 rounded-[3px] bg-white font-bold text-lg">−</button>
          <span className="font-bold">{inCart} mis de côté</span>
          <button onClick={() => setQty(p.id, Math.min(max, inCart + 1))} disabled={inCart >= max} aria-label={`Ajouter un ${p.name}`} className="w-10 h-10 rounded-[3px] bg-white font-bold text-lg disabled:opacity-40">+</button>
        </div>
      )}
    </article>
  );
}
