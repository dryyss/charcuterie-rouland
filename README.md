# Charcuterie Rouland

Site de précommande pour la Charcuterie Rouland (marchés, fêtes, traiteur). Projet Magar Développement.
Le cahier technique complet est dans `BRIEF_CURSOR.md`.

## Démarrer en local

```bash
npm install
cp .env.example .env        # puis remplir DATABASE_URL, ADMIN_PASSWORD, SESSION_SECRET
npm run db:push             # crée les tables
npm run db:seed             # contenu d'exemple (à remplacer par les vraies infos)
npm run dev
```

Sans `STRIPE_SECRET_KEY`, le site tourne en **mode démo** : la précommande va jusqu'au bout sans paiement.

## Mettre en ligne sur Vercel

1. Pousser le dépôt sur GitHub (`dryyss/charcuterie-rouland`) et l'importer dans Vercel.
2. Storage → ajouter **Neon Postgres** : `DATABASE_URL` est créée automatiquement.
3. Ajouter les autres variables de `.env.example`.
4. En local, avec la `DATABASE_URL` de Neon : `npm run db:push && npm run db:seed`.
5. Stripe : créer un webhook vers `https://<domaine>/api/stripe/webhook` avec les événements
   `checkout.session.completed` et `checkout.session.expired`, puis copier le secret dans `STRIPE_WEBHOOK_SECRET`.

## Pages

| URL | Rôle |
|---|---|
| `/` | Accueil, marché du jour, planning, produits phares, fêtes, traiteur |
| `/marches` | Planning et lien de précommande par marché (`?marche=<id>` pour les QR codes) |
| `/produits` | Catalogue hors fêtes |
| `/fetes` | Produits des fêtes avec stock et date limite (`HOLIDAY_DEADLINE`) |
| `/precommande` | Panier, choix du marché et du jour, coordonnées, paiement |
| `/traiteur` | Demande de devis |
| `/admin` → `/admin/commandes` | Commandes par marché et date, totaux à préparer, impression, statuts |

## Règles déjà codées

- Retrait sur les 3 prochaines dates du marché, commande close la veille à 18 h (heure de Paris).
- Prix et stock relus en base côté serveur, jamais depuis le panier.
- Stock décrémenté uniquement au paiement validé (webhook), commande annulée si la session Stripe expire.

## Reste à faire (voir le brief)

- Emails de confirmation client et alerte gérant (TODO dans le webhook)
- Admin : produits, marchés, demandes traiteur, export SMS
- Vraies photos, textes, marchés et prix du client
- Mentions légales et CGV à compléter
