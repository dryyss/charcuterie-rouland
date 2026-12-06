export const WEEKDAYS = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];

export function euros(cents: number) {
  return (cents / 100).toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
}

/** « le kg », « la part », « les 100 g »… pour l'étiquette de prix. */
export function perUnit(unit: string) {
  if (unit === "pièce") return "la pièce";
  if (unit === "part") return "la part";
  if (/^\d/.test(unit)) return `les ${unit}`;
  return `le ${unit}`;
}

export function orderRef(n: number) {
  return `ROU-${String(n).padStart(4, "0")}`;
}

export function longDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });
}
