export const metadata = { title: "Mentions légales et CGV" };

export default function Mentions() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 space-y-6 text-[15px] leading-relaxed">
      <h1 className="enseigne uppercase text-4xl">Mentions légales et conditions de vente</h1>
      <section>
        <h2 className="font-semibold text-lg">Éditeur</h2>
        <p>Charcuterie Rouland · [Forme juridique] · [Nom du gérant] · [Adresse] · SIRET [à compléter] · [Téléphone] · [Email]</p>
      </section>
      <section>
        <h2 className="font-semibold text-lg">Hébergement</h2>
        <p>Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.</p>
      </section>
      <section>
        <h2 className="font-semibold text-lg">Réalisation</h2>
        <p>Magar Développement · magar-developpement.fr</p>
      </section>
      <section>
        <h2 className="font-semibold text-lg">Conditions de vente</h2>
        <p>[À compléter avec le client : modalités de précommande, paiement, retrait au stand, commande non retirée, annulation, produits frais exclus du droit de rétractation (article L221-28 du Code de la consommation).]</p>
      </section>
      <section>
        <h2 className="font-semibold text-lg">Données personnelles</h2>
        <p>Les informations saisies servent uniquement au traitement des commandes et, avec votre accord, à l&apos;envoi de SMS d&apos;information. Vous pouvez demander leur suppression à [Email].</p>
      </section>
    </div>
  );
}
