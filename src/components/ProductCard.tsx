"use client";

import { useCart } from "./cart";
import { euros } from "@/lib/format";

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

export function ProductCard({ p, disabled }: { p: ProductView; disabled?: boolean }) {
  const { add, lines } = useCart();
  const inCart = lines.find((l) => l.productId === p.id)?.qty ?? 0;
  const soldOut = p.stock !== null && p.stock <= 0;
  return (
    <article className="border border-trait rounded-2xl overflow-hidden bg-white flex flex-col">
      {p.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.imageUrl} alt={p.name} className="aspect-[4/3] w-full object-cover" />
      ) : (
        <div className="photo aspect-[4/3]" role="img" aria-label={`Emplacement photo : ${p.name}`} />
      )}
      <div className="p-5 flex flex-col gap-2 flex-1">
        <div className="flex justify-between gap-3 items-baseline">
          <h3 className="font-semibold text-lg leading-snug">{p.name}</h3>
          <p className="text-rouge font-bold whitespace-nowrap">
            {euros(p.priceCents)}
            <span className="text-gris font-normal text-sm"> / {p.unit}</span>
          </p>
        </div>
        <p className="text-gris text-[15px] flex-1">{p.description}</p>
        {p.stock !== null && (
          <p className={`text-sm font-semibold ${soldOut ? "text-rouge" : "text-ok"}`}>
            {soldOut ? "Épuisé" : `Plus que ${p.stock} disponibles`}
          </p>
        )}
        <button
          disabled={disabled || soldOut}
          onClick={() => add({ productId: p.id, name: p.name, priceCents: p.priceCents, unit: p.unit, isHoliday: p.isHoliday })}
          className="btn btn-ligne mt-2 hover:bg-marine hover:text-white"
        >
          {inCart > 0 ? `Ajouté (${inCart}) · ajouter encore` : "Ajouter à ma précommande"}
        </button>
      </div>
    </article>
  );
}
