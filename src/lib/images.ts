import available from "./available-images.json";

const has = new Set<string>(available as string[]);

/** Chemin d'une photo du site, ou null si elle n'est pas disponible. */
export function img(name: string): string | null {
  return has.has(name) ? `/images/${name}.png` : null;
}

const BY_PRODUCT: Record<string, string> = {
  "Jambon blanc maison": "jambon-blanc",
  "Saucisson sec": "saucisson",
  "Pâté de campagne": "pate-campagne",
  Rillettes: "rillettes",
  "Boudin noir": "boudin-noir",
  "Hachis parmentier": "hachis",
  "Quiche lorraine": "quiche",
  "Plateau apéritif (6 pers.)": "plateau",
  "Boudin blanc truffé": "boudin-blanc",
  "Pâté en croûte de Noël": "pate-croute",
  "Foie gras mi-cuit": "foie-gras",
  "Jambon à l'os festif": "jambon-os",
};

/** Photo d'un produit : celle saisie dans l'admin, sinon la photo d'exemple. */
export function productImage(p: { name: string; imageUrl: string | null }) {
  return p.imageUrl ?? (BY_PRODUCT[p.name] ? img(BY_PRODUCT[p.name]) : null);
}
