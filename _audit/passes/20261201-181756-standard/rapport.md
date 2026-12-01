# Rapport d’audit

Projet : `ikigai-creation-maquette` · 01/12/2026 19:36:38 · 19 min · 6 page(s) · audit standard

## Résumé

- Statut : **3 échec(s)**
- Passe : `20261201-181756-standard` · version ?v=2
- Échecs : **3**
- À regarder : **13**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (5), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5), tient dans l’écran (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (6), souris immobile (5), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en quatre |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✓ présent | sur /contact |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-180808-rapide | rapide | toutes | toutes | 8 | 11 | 1 | échecs |
| 20261201-181436-rapide-partiel | rapide | toutes | fichiers, mesures, parcours | 0 | 4 | 0 | complet |
| **20261201-181756-standard** (celle-ci) | standard | toutes | toutes | 3 | 13 | 1 | échecs |

## Échecs

### textes qui se chevauchent (3)

- **textes qui se chevauchent** — `/agence` — ul.venn-libelles > li.venn-libelle.venn-libelle--remunere:nth-of-type(4) > button.venn-bouton > span « L'image attendue par la cible » — avec section#methode > div.conteneur.mi-grille > div.mi-schema:nth-of-type(1) > p.mi-legende « Touchez un cercle pour le remplir. » _(768×1024 normal)_
- **textes qui se chevauchent** — `/agence` — div.conteneur > ol.valeurs-mots > li.valeur.valeur-1:nth-of-type(1) > h3.valeur-mot « Clarté » — avec div.conteneur > ol.valeurs-mots > li.valeur.valeur-2:nth-of-type(2) > h3.valeur-mot « Cohérence » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/agence` — div.conteneur > ol.valeurs-mots > li.valeur.valeur-2:nth-of-type(2) > h3.valeur-mot « Cohérence » — avec div.conteneur > ol.valeurs-mots > li.valeur.valeur-3:nth-of-type(3) > h3.valeur-mot « Résultats » _(1920×1080 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### section sans visuel (5)

- **section sans visuel** — `/` — section#services « Services Un seul interlocuteur, de la stratégie à  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **section sans visuel** — `/` — section#test-accueil « Le test Devrais-je travailler avec Ikigai ? Deux q » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_
- **section sans visuel** — `/agence` — section#questions « Avant le logo Quoi ? Comment ? Pourquoi ? Avant de » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/contact` — section#formulaire « Votre message Racontez votre projet. Trois champs  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#debut « Devrais-je travailler avec Ikigai ? Écrire à Ikiga » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_

### ouverture : changement brusque (1)

- **ouverture : changement brusque** — `/` — à 2117 ms (différence 23 %) (films/ouverture-1366.png) _(1366×768 film)_

### rechargement au milieu de la page (3)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (8.8 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/realisations` — écran différent à la même position après rechargement (20.9 %), voir comparaisons/rechargement-realisations-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/services` — écran différent à la même position après rechargement (13.8 %), voir comparaisons/rechargement-services-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/` — div#test.testeur — testeur : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=2
- Journal v2 : 1 étape(s) notée(s), 24 min de travail pour 60 min de budget, 0 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /agence, /contact, /realisations, /services.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2690 ms depuis le premier octet
- Ouverture /agence (1366×768) : 2522 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2399 ms depuis le premier octet
- Ouverture /realisations (1366×768) : 2617 ms depuis le premier octet
- film de l'ouverture /realisations 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /services (1366×768) : 2479 ms depuis le premier octet
- film de l'ouverture /services 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2712 ms depuis le premier octet
- Ouverture /agence (390×844) : 2531 ms depuis le premier octet
- Ouverture /contact (390×844) : 2420 ms depuis le premier octet
- Ouverture /realisations (390×844) : 2595 ms depuis le premier octet
- Ouverture /services (390×844) : 2542 ms depuis le premier octet
- bords de l’écran /realisations 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran / 1920×1080 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 373 images d’intro, 13 de voile et 129 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /agence : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Tient dans l'écran /services : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 3 % d'images lentes sur 378, tâche la plus longue 59 ms
- Fluidité /agence 1366×768 (molette) : 1 % d'images lentes sur 286, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 188, tâche la plus longue 0 ms
- Fluidité /realisations 1366×768 (molette) : 1 % d'images lentes sur 265, tâche la plus longue 0 ms
- Fluidité /services 1366×768 (molette) : 0 % d'images lentes sur 238, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 1 % d'images lentes sur 1311, tâche la plus longue 0 ms
- Fluidité /agence 390×844 (doigt) : 0 % d'images lentes sur 1355, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /realisations 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Fluidité /services 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Vitesse / : 0.43 s de calcul au chargement (téléphone ralenti).
- Vitesse /agence : 0.29 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.30 s de calcul au chargement (téléphone ralenti).
- Vitesse /realisations : 0.44 s de calcul au chargement (téléphone ralenti).
- Vitesse /services : 0.46 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/agence --seulement=fichiers,mesures
```
