import { WEEKDAYS } from "@/lib/format";

export type MarketView = { id: string; name: string; city: string; address: string; weekday: number; startTime: string; endTime: string };

const ORDER = [1, 2, 3, 4, 5, 6, 0]; // lundi → dimanche

export function MarketGrid({ markets, today }: { markets: MarketView[]; today: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
      {ORDER.map((wd) => {
        const list = markets.filter((m) => m.weekday === wd);
        const isToday = wd === today;
        return (
          <div key={wd} className={`rounded-xl p-4 border ${isToday ? "bg-marine text-white border-marine" : "border-trait bg-white"}`}>
            <p className="font-semibold">
              {WEEKDAYS[wd]}
              {isToday && <span className="ml-2 text-xs bg-rouge rounded-full px-2 py-0.5">Aujourd&apos;hui</span>}
            </p>
            {list.length === 0 ? (
              <p className={`text-sm mt-2 ${isToday ? "text-white/60" : "text-gris"}`}>Pas de marché</p>
            ) : (
              list.map((m) => (
                <div key={m.id} className="mt-2">
                  <p className="font-medium">{m.city}</p>
                  <p className={`text-sm ${isToday ? "text-white/70" : "text-gris"}`}>{m.name}</p>
                  <p className={`text-sm ${isToday ? "text-white/70" : "text-gris"}`}>{m.startTime} – {m.endTime}</p>
                </div>
              ))
            )}
          </div>
        );
      })}
    </div>
  );
}
