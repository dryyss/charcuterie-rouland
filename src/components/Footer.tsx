import Link from "next/link";
import { SmsForm } from "./SmsForm";

export function Footer() {
  return (
    <footer className="bg-marine text-white mt-20">
      <div className="mx-auto max-w-6xl px-5 py-14 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl">Soyez prévenu en premier</p>
          <p className="text-white/70 mt-2 max-w-md">Arrivages, produits de saison et ouverture des commandes des fêtes, par SMS. Pas plus d&apos;un message par semaine.</p>
          <SmsForm />
        </div>
        <div>
          <p className="font-semibold mb-3">Le site</p>
          <ul className="space-y-2 text-white/80">
            <li><Link href="/produits">Produits</Link></li>
            <li><Link href="/marches">Nos marchés</Link></li>
            <li><Link href="/fetes">Commandes des fêtes</Link></li>
            <li><Link href="/traiteur">Traiteur</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold mb-3">Contact</p>
          <ul className="space-y-2 text-white/80">
            <li>[Téléphone]</li>
            <li>[Email]</li>
            <li><Link href="/mentions-legales">Mentions légales et CGV</Link></li>
          </ul>
        </div>
      </div>
      <p className="text-center text-xs text-white/50 pb-6">© Charcuterie Rouland · Site réalisé par Magar Développement</p>
    </footer>
  );
}
