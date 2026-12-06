// Au build Vercel : si une base est branchée, crée les tables et met le contenu d'exemple si elle est vide.
import { execSync } from "node:child_process";

if (!process.env.DATABASE_URL) {
  console.log("Pas de DATABASE_URL : mode démo, rien à préparer.");
  process.exit(0);
}
execSync("npx prisma db push --skip-generate", { stdio: "inherit" });
execSync("node prisma/seed.mjs --if-empty", { stdio: "inherit" });
