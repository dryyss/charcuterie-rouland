import Link from "next/link";
import { SmsForm } from "./SmsForm";

export function Footer() {
  return (
    <footer className="bg-marine text-white mt-24">
      <div className="mx-auto max-w-6xl px-5 py-14 grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="enseigne text-4xl">Prévenu avant tout le monde</p>
          <p className="text-white/75 mt-3 max-w-md">Un SMS quand les commandes des fêtes ouvrent ou qu&apos;un produit de saison arrive au stand. Une fois par semaine au plus.</p>
          <SmsForm />
        </div>
        <div>
          <p className="font-bold mb-3">Le stand</p>
          <ul className="space-y-2 text-white/80">
            <li><Link href="/produits" className="hover:text-white">Le comptoir</Link></li>
            <li><Link href="/marches" className="hover:text-white">La tournée des marchés</Link></li>
            <li><Link href="/fetes" className="hover:text-white">Commandes des fêtes</Link></li>
            <li><Link href="/traiteur" className="hover:text-white">Traiteur et événements</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-bold mb-3">Nous joindre</p>
          <ul className="space-y-2 text-white/80">
            <li>[Téléphone]</li>
            <li>[Email]</li>
            <li><Link href="/mentions-legales" className="hover:text-white">Mentions légales et CGV</Link></li>
          </ul>
        </div>
      </div>
      <p className="text-center text-xs text-white/50 pb-6">Charcuterie Rouland · Site réalisé par Magar Développement</p>
    </footer>
  );
}
