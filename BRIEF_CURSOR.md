# Charcuterie Rouland · Brief de développement (Cursor)

Projet Magar Développement · Devis DEV-2026-ROU-001 · Formule « projet complet » à 1 400 € (prix famille)
Référence fonctionnelle : NOTE-ROU-01 · Maquette : v3 « Moderne épuré, bleu marine »

---

## 1. Le client en deux lignes

Charcutier traiteur qui vend **sur les marchés** (pas de boutique fixe, pas de présence en ligne aujourd'hui).
Le site doit lui permettre d'être trouvé, d'afficher **où il est et quand**, et surtout de **prendre des précommandes à retirer au stand**, avec un temps fort sur **les commandes des fêtes**.

## 2. Priorités et calendrier

| Phase | Contenu | Échéance |
|---|---|---|
| **P1, urgent** | Accueil, marchés et horaires, catalogue, **précommande des fêtes** avec paiement, espace gérant (liste des commandes) | **En ligne avant le 10/12/2026** |
| P2 | Précommande classique toute l'année, demandes traiteur, inscription SMS, gestion produits et marchés dans l'admin | Sous 3 semaines après signature |
| P3 | Envoi de campagnes SMS (Brevo), QR codes de stand, fiche Google | Après mise en ligne |

Règle : **rien ne part en production avant l'acompte de 700 €**. Le solde de 700 € est dû à la mise en ligne.

## 3. Stack

- **Next.js 15** (App Router, TypeScript, Server Components, Server Actions)
- **Tailwind CSS v4**
- **Prisma + PostgreSQL** (Neon via l'intégration Vercel)
- **Stripe Checkout** (paiement en ligne de la précommande, webhook pour valider)
- **Admin** : accès par mot de passe unique (variable `ADMIN_PASSWORD`), session en cookie signé (`jose`)
- **SMS** (P3) : Brevo, API transactionnelle + liste de contacts
- Hébergement **Vercel**, dépôt GitHub `dryyss/charcuterie-rouland`
- Domaine, hébergement et frais Stripe **à la charge du client** (cf. devis)

## 4. Charte graphique (maquette v3)

| Rôle | Valeur |
|---|---|
| Marine (fond fort, titres, header) | `#0F1F3D` |
| Rouge (boutons, prix, section fêtes) | `#D62828` |
| Rouge foncé (hover) | `#B01E1E` |
| Blanc / fond | `#FFFFFF` / `#F7F7F5` |
| Texte secondaire | `#5B6472` |
| Bordures | `#E5E7EB` |
| Stock OK / épuisé | `#2F7D3A` / `#D62828` |

- Titres : **Archivo Black** · Texte : **Inter** (via `next/font/google`)
- Style : épuré, beaucoup de blanc, gros titres marine, rouge réservé aux actions et aux prix
- Cadres photo rayés tant que les vraies photos ne sont pas fournies

## 5. Arborescence

```
/                     Accueil
/marches              Planning hebdo des marchés (jour, lieu, horaires)
/produits             Catalogue par catégorie
/precommande          Panier → choix du marché et du jour de retrait → paiement
/fetes                Commandes des fêtes (stock limité, date limite)
/traiteur             Formulaire de demande traiteur (devis)
/commande/merci       Confirmation après paiement
/mentions-legales     Mentions + CGV
/admin                Connexion gérant
/admin/commandes      Commandes par marché et par date, statut, impression
/admin/produits       (P2) CRUD produits, prix, stock, visibilité
/admin/marches        (P2) CRUD marchés et horaires
/admin/traiteur       (P2) Demandes traiteur reçues
```

## 6. Accueil (ordre des sections, cf. maquette)

1. **Hero** : nom, accroche, bouton « Précommander », carte « Aujourd'hui au marché de [Ville], 7h30–13h » calculée depuis le planning
2. **Comment ça marche** en 3 étapes : je choisis, je réserve mon marché, je récupère au stand
3. **Planning des marchés** (grille de la semaine)
4. **Produits phares** (6 produits)
5. **Bandeau rouge Fêtes** : produits des fêtes, stock restant, date limite de commande
6. **Traiteur** : buffets, plateaux, événements → lien formulaire
7. **Savoir-faire** : texte court + photo
8. **Inscription SMS** (« soyez prévenu des arrivages et des fêtes ») + footer

## 7. Modèle de données (Prisma)

Voir `prisma/schema.prisma` dans le projet de départ. Entités :

- `Market` : nom, ville, adresse, jour de la semaine (0–6), heure début / fin, actif
- `Category` : nom, ordre
- `Product` : nom, description, prix en centimes, unité (pièce, kg, 100 g, part), photo, catégorie, `isHoliday`, `stock` (null = illimité), actif
- `Order` : référence lisible (`ROU-0001`), client (nom, téléphone, email), marché, date de retrait, statut (`PENDING`, `PAID`, `READY`, `PICKED_UP`, `CANCELLED`), total, `stripeSessionId`, `isHoliday`
- `OrderItem` : produit, quantité, prix unitaire figé
- `CateringRequest` : nom, téléphone, email, date de l'événement, nombre de personnes, message, statut
- `SmsSubscriber` : téléphone, prénom, consentement daté

## 8. Règles métier

- **Retrait** : le client choisit un marché, puis une date parmi les **3 prochaines occurrences** de ce marché. Commande close la **veille à 18 h** pour le marché du lendemain.
- **Fêtes** : produits `isHoliday`, retrait uniquement sur les dates de fêtes définies (24 et 31 décembre + marchés de la semaine précédente, à confirmer avec le client). Date limite de commande configurable (`HOLIDAY_DEADLINE`).
- **Stock** : décrémenté **au paiement validé** (webhook Stripe), pas à l'ajout au panier. Vérification du stock avant la création de la session Stripe.
- **Prix** : toujours recalculés côté serveur à partir de la base, jamais depuis le panier client.
- **Paiement** : P1 = paiement intégral en ligne. Option à discuter : acompte en ligne et solde au stand.
- **Notifications** : email de confirmation au client (Resend ou Brevo) + email au gérant à chaque commande payée.

## 9. Espace gérant

- Connexion par mot de passe
- **Commandes** filtrées par marché et par date de retrait, avec totaux par produit (pour préparer la marchandise) et bouton **Imprimer la liste**
- Changement de statut en un clic : Prête → Retirée
- P2 : produits (prix, stock, visibilité, photo), marchés, demandes traiteur, export CSV des abonnés SMS

## 10. SEO et visibilité

- Métadonnées par page, `sitemap.xml`, `robots.txt`
- JSON-LD `LocalBusiness` / `FoodEstablishment` avec les marchés en `Event` ou `openingHoursSpecification`
- Pages en français, URLs lisibles
- QR code par stand pointant vers `/precommande?marche=<id>` (P3)

## 11. Variables d'environnement

```
DATABASE_URL=
ADMIN_PASSWORD=
SESSION_SECRET=            # 32+ caractères aléatoires
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_SITE_URL=https://...
HOLIDAY_DEADLINE=2026-12-20T18:00:00+01:00
```

## 12. Contenus à récupérer auprès du client

- [ ] Nom du gérant, adresse, téléphone, SIRET (à reporter aussi sur le devis)
- [ ] Liste des produits avec prix et unité
- [ ] Liste des produits de fêtes, quantités disponibles, date limite
- [ ] Marchés : villes, adresses, jours, horaires
- [ ] Photos (stand, produits, l'artisan au travail) et logo
- [ ] Accès à la fiche Google si elle existe
- [ ] Compte Stripe au nom du client (ou création ensemble)

## 13. Checklist de recette avant mise en ligne

- [ ] Précommande complète en mode test Stripe, webhook reçu, commande `PAID`, stock décrémenté
- [ ] Commande refusée si stock insuffisant ou date limite dépassée
- [ ] Liste gérant correcte par marché et date, impression lisible
- [ ] Responsive vérifié à 375 px et 1280 px
- [ ] Emails de confirmation reçus
- [ ] Mentions légales et CGV en place
- [ ] Passage des clés Stripe en mode live, domaine branché
