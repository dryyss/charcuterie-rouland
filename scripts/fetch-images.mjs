// Au build : récupère les photos générées (liens Figma valables 7 jours, jusqu'au 13/12/2026)
// dans public/images si elles n'y sont pas déjà. Une image manquante n'arrête pas le build :
// le site affiche alors un cadre photo à la place.
// Pour les garder définitivement : exporter les images du fichier Figma dans public/images (même noms, en .png).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const manifest = JSON.parse(readFileSync("scripts/images.json", "utf8"));
mkdirSync("public/images", { recursive: true });
const available = [];

for (const [name, url] of Object.entries(manifest)) {
  const file = `public/images/${name}.png`;
  if (!existsSync(file)) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      writeFileSync(file, Buffer.from(await res.arrayBuffer()));
      console.log(`image ${name} récupérée`);
    } catch (e) {
      console.warn(`image ${name} indisponible (${e.message})`);
      continue;
    }
  }
  available.push(name);
}

writeFileSync("src/lib/available-images.json", JSON.stringify(available) + "\n");
console.log(`${available.length}/${Object.keys(manifest).length} images disponibles`);
