import Link from "next/link";
import { WEEKDAYS } from "@/lib/format";

export type MarketView = { id: string; name: string; city: string; address: string; weekday: number; startTime: string; endTime: string };

const ORDER = [1, 2, 3, 4, 5, 6, 0]; // lundi → dimanche

/** La tournée de la semaine : les jours comme des arrêts sur une ligne, le jour même entouré de rouge. */
export function Tournee({ markets, today, links = true }: { markets: MarketView[]; today: number; links?: boolean }) {
  return (
    <ol className="relative grid grid-cols-1 md:grid-cols-7 gap-0">
      <span aria-hidden className="absolute md:left-0 md:right-0 md:top-[15px] md:h-[3px] left-[15px] top-0 bottom-0 w-[3px] md:w-auto bg-marine/15" />
      {ORDER.map((wd) => {
        const list = markets.filter((m) => m.weekday === wd);
        const isToday = wd === today;
        const on = list.length > 0;
        return (
          <li key={wd} className="relative pl-12 md:pl-0 md:pr-3 pb-7 md:pb-0">
            <span aria-hidden className={`absolute left-0 md:static block w-[33px] h-[33px] rounded-full border-[3px] ${on ? "bg-marine border-marine" : "bg-white border-marine/20"} ${isToday ? "!border-rouge ring-4 ring-rouge/20" : ""}`} />
            <p className={`mt-0 md:mt-4 font-bold ${on ? "" : "text-gris/70"}`}>
              {WEEKDAYS[wd]}
              {isToday && <span className="craie text-rouge text-xl ml-2">aujourd&apos;hui</span>}
            </p>
            {on ? (
              list.map((m) => (
                <div key={m.id} className="mt-1">
                  <p className="enseigne text-[26px]">{m.city}</p>
                  <p className="text-sm text-gris">{m.name}, {m.startTime}–{m.endTime}</p>
                  {links && (
                    <Link href={`/precommande?marche=${m.id}`} className="inline-block mt-1.5 text-sm font-bold text-rouge underline underline-offset-4 decoration-2">
                      Retirer ici
                    </Link>
                  )}
                </div>
              ))
            ) : (
              <p className="text-sm text-gris/70 mt-1">Atelier, pas de marché</p>
            )}
          </li>
        );
      })}
    </ol>
  );
}
