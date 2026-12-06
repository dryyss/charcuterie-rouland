// Calcul des dates de retrait, en heure de Paris (Vercel tourne en UTC).
const TZ = "Europe/Paris";
const CUTOFF_HOUR = 18; // commande close la veille à 18 h

function parisToday() {
  return new Date().toLocaleDateString("fr-CA", { timeZone: TZ }); // YYYY-MM-DD
}

function parisHour() {
  return Number(new Date().toLocaleString("en-GB", { timeZone: TZ, hour: "2-digit", hour12: false }));
}

function addDays(iso: string, n: number) {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

function weekdayOf(iso: string) {
  return new Date(`${iso}T12:00:00Z`).getUTCDay();
}

/** Les `count` prochaines dates de retrait encore commandables pour un marché. */
export function nextPickupDates(weekday: number, count = 3): string[] {
  const today = parisToday();
  const hour = parisHour();
  const out: string[] = [];
  for (let i = 1; out.length < count && i < 60; i++) {
    const d = addDays(today, i);
    if (weekdayOf(d) !== weekday) continue;
    if (i === 1 && hour >= CUTOFF_HOUR) continue;
    out.push(d);
  }
  return out;
}

/** Date du jour à Paris et marché(s) qui ont lieu aujourd'hui. */
export function todayWeekday() {
  return weekdayOf(parisToday());
}

export function holidayDeadline(): Date | null {
  const raw = process.env.HOLIDAY_DEADLINE;
  return raw ? new Date(raw) : null;
}

export function holidayOpen() {
  const d = holidayDeadline();
  return !d || Date.now() < d.getTime();
}
