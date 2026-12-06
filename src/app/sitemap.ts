import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return ["", "/produits", "/marches", "/fetes", "/traiteur", "/precommande", "/mentions-legales"].map((p) => ({ url: `${base}${p}` }));
}
