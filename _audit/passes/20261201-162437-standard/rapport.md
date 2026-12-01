# Rapport d’audit

Projet : `ikigai-creation-maquette` · 01/12/2026 17:43:24 · 19 min · 6 page(s) · audit standard

## Résumé

- Statut : **27 échec(s)**
- Passe : `20261201-162437-standard` · version ?v=1
- Échecs : **27**
- À regarder : **37**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (4), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5), tient dans l’écran (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (7), souris immobile (5), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en quatre |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### texte coupé (1)

- **texte coupé** — `/` — li.choix-carte:nth-of-type(3) > a > span.choix-legende > span « Programme de saison » — coupé par section#realisations > div.choix-fenetre:nth-of-type(2) « Eugène, chocolatier Étiquettes et emballages Benoî » _(844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_

### textes qui se chevauchent (21)

- **textes qui se chevauchent** — `/` — section#debut > div.ouv-texte:nth-of-type(1) > p.surtitre:nth-of-type(1) « COMMUNICATION VISUELLE & STRATÉGIE MARKETING · BRU » — avec div.ouv-texte:nth-of-type(1) > h1.ouv-titre > span.l:nth-of-type(1) > span.li « Trouvons » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/404` — section#debut > div.ouv-carte > p.surtitre:nth-of-type(1) « ERREUR 404 » — avec div.ouv-carte > h1.ouv-titre > span.l > span.li « Ce cercle-là ne mène nulle part. » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/agence` — section#debut > div.ouv-texte:nth-of-type(1) > p.surtitre:nth-of-type(1) « L'AGENCE » — avec div.ouv-texte:nth-of-type(1) > h1.ouv-titre > span.l > span.li « Une graphiste, une méthode, un seul interlocuteur. » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/contact` — div.testeur-haut:nth-of-type(1) > div.testeur-anneau:nth-of-type(1) > p.testeur-pourcent > span « 0 % » — avec div.testeur-haut:nth-of-type(1) > div.testeur-anneau:nth-of-type(1) > p.testeur-pourcent > small « COMPATIBILITÉ » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/contact` — section#debut > div.ouv-texte:nth-of-type(1) > p.surtitre:nth-of-type(1) « CONTACT » — avec h1.ouv-titre > span.l > span.li > span.insecable « Devrais-je » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/contact` — section#debut > div.ouv-texte:nth-of-type(1) > p.surtitre:nth-of-type(1) « CONTACT » — avec div.ouv-texte:nth-of-type(1) > h1.ouv-titre > span.l > span.li « Devrais-je travailler avec Ikigai ? » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/realisations` — section#debut > div.ouv-texte:nth-of-type(1) > p.surtitre:nth-of-type(1) « RÉALISATIONS » — avec div.ouv-texte:nth-of-type(1) > h1.ouv-titre > span.l > span.li « Des pierres qui s'assemblent. » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/services` — section#debut > div.badge-dix:nth-of-type(1) > strong « 10 » — avec section#debut > div.badge-dix:nth-of-type(1) > span « MÉTIERS » _(768×1024 normal, 390×844 normal, 320×568 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, +4)_
- **textes qui se chevauchent** — `/services` — section#debut > div.badge-dix:nth-of-type(1) > strong « 10 » — avec div.ouv-carte:nth-of-type(2) > h1.ouv-titre > span.l > span.li « Dix métiers, une seule interlocutrice. » _(320×568 normal, 320×568 sansJs)_
- **textes qui se chevauchent** — `/services` — section#debut > div.badge-dix:nth-of-type(1) > span « MÉTIERS » — avec div.ouv-carte:nth-of-type(2) > h1.ouv-titre > span.l > span.li « Dix métiers, une seule interlocutrice. » _(320×568 normal, 320×568 sansJs)_
- **textes qui se chevauchent** — `/services` — section#offline > div.conteneur.famille-grille > div.famille-texte > p.famille-num:nth-of-type(1) « 01 » — avec section#offline > div.conteneur.famille-grille > div.famille-texte > h2 « Communication offline » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/services` — section#online > div.conteneur.famille-grille > div.famille-texte > p.famille-num:nth-of-type(1) « 02 » — avec section#online > div.conteneur.famille-grille > div.famille-texte > h2 « Stratégie online » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/services` — section#video > div.conteneur.famille-grille > div.famille-texte > p.famille-num:nth-of-type(1) « 03 » — avec section#video > div.conteneur.famille-grille > div.famille-texte > h2 « Vidéo » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/services` — section#organisation > div.conteneur.famille-grille > div.famille-texte > p.famille-num:nth-of-type(1) « 04 » — avec section#organisation > div.conteneur.famille-grille > div.famille-texte > h2 « Organisation » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/services` — section#strategie > div.conteneur.famille-grille > div.famille-texte:nth-of-type(2) > p.famille-num:nth-of-type(1) « 05 » — avec section#strategie > div.conteneur.famille-grille > div.famille-texte:nth-of-type(2) > h2 « Stratégie marketing » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/services` — section#design-3d > div.conteneur.famille-grille > div.famille-texte > p.famille-num:nth-of-type(1) « 06 » — avec section#design-3d > div.conteneur.famille-grille > div.famille-texte > h2 « Design 3D » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/services` — section#mise-en-page > div.conteneur.famille-grille > div.famille-texte > p.famille-num:nth-of-type(1) « 07 » — avec section#mise-en-page > div.conteneur.famille-grille > div.famille-texte > h2 « Mise en page et déclinaison » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/services` — section#photo > div.conteneur.famille-grille > div.famille-texte > p.famille-num:nth-of-type(1) « 08 » — avec section#photo > div.conteneur.famille-grille > div.famille-texte > h2 « Photo et montage » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/services` — section#illustration > div.conteneur.famille-grille > div.famille-texte > p.famille-num:nth-of-type(1) « 09 » — avec section#illustration > div.conteneur.famille-grille > div.famille-texte > h2 « Illustration » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/services` — section#formations > div.conteneur.famille-grille > div.famille-texte > p.famille-num:nth-of-type(1) « 10 » — avec section#formations > div.conteneur.famille-grille > div.famille-texte > h2 « Formations » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/services` — section#debut > div.ouv-carte:nth-of-type(2) > p.surtitre:nth-of-type(1) « SERVICES » — avec div.ouv-carte:nth-of-type(2) > h1.ouv-titre > span.l > span.li « Dix métiers, une seule interlocutrice. » _(1920×1080 normal)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/contact` — section#debut > div.ouv-texte:nth-of-type(1) > p.ouv-info.masque-ecran-tres-bas:nth-of-type(4) « Réponse rapide : écrivez, appelez, ou faites d'abo » _(844×390 normal)_
- **premier écran : information clé hors de l’écran** — `/services` — section#debut > div.ouv-carte:nth-of-type(2) > p.ouv-info.masque-ecran-tres-bas:nth-of-type(4) « Un projet qui touche plusieurs métiers ? C'est jus » _(320×568 normal, 844×390 normal, 320×568 sansJs)_

### image non chargée (1)

- **image non chargée** — `/realisations` — main#contenu > dialog.visionneuse > div.vis-scene:nth-of-type(2) > img — http://127.0.0.1:42107/realisations _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/services` — section#debut > div.ouv-carte:nth-of-type(2) > p.ouv-actions:nth-of-type(3) > a.bouton « Parlons de votre projet » _(320×568 normal, 320×568 sansJs)_

### débordement horizontal (1)

- **débordement horizontal** — `/contact` — page large de 806 px — largeurs : 800 px _(balayage 320–1920 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### section sans visuel (6)

- **section sans visuel** — `/` — section#services « SERVICES Un seul interlocuteur, de la stratégie à  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#methode « COMMENT ÇA SE PASSE De hauts objectifs, puis on ag » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/agence` — section#questions « AVANT LE LOGO Quoi ? Comment ? Pourquoi ? Avant de » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/agence` — section#valeurs « CE QUI GUIDE CHAQUE PROJET Trois mots, trois cercl » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#formulaire « VOTRE MESSAGE Racontez votre projet. Tous les cham » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 768×1024 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#debut « Devrais-je travailler avec Ikigai ? Écrire à Ikiga » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_

### texte de contenu sous 13 px (ordinateur) (18)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.venn.venn--accueil > ul.venn-libelles > li.venn-libelle.venn-libelle--talents:nth-of-type(2) > span « VOS PRODUITS » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.venn.venn--accueil > ul.venn-libelles > li.venn-libelle.venn-libelle--besoin:nth-of-type(3) > span « LES ATTENTES DE VOS CLIENTS » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.venn.venn--accueil > ul.venn-libelles > li.venn-libelle.venn-libelle--remunere:nth-of-type(4) > span « L'IMAGE ATTENDUE PAR LA CIBLE » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.ouv-venn:nth-of-type(2) > p.venn-aide > span.aide-souris:nth-of-type(1) « ATTRAPEZ UN CERCLE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#fin > figure.media.fin-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.ouv-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/agence` — ul.venn-libelles > li.venn-libelle.venn-libelle--talents:nth-of-type(2) > button.venn-bouton > span « VOS PRODUITS » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/agence` — ul.venn-libelles > li.venn-libelle.venn-libelle--besoin:nth-of-type(3) > button.venn-bouton > span « LES ATTENTES DE VOS CLIENTS » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/agence` — ul.venn-libelles > li.venn-libelle.venn-libelle--remunere:nth-of-type(4) > button.venn-bouton > span « L'IMAGE ATTENDUE PAR LA CIBLE » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/agence` — section#atelier > figure.media.fin-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#coordonnees > figure.media.fin-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/services` — section#debut > figure.media.ouv-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/services` — section#video > div.conteneur.famille-grille > figure.media.famille-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/services` — section#organisation > div.conteneur.famille-grille > figure.media.famille-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/services` — section#photo > div.conteneur.famille-grille > figure.media.famille-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/services` — section#illustration > div.conteneur.famille-grille > figure.media.famille-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/services` — section#formations > div.conteneur.famille-grille > figure.media.famille-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/services` — section#fin > figure.media.fin-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### typographie française (7)

- **typographie française** — `/agence` — div.conteneur > div.questions-grille.fx-fini > article.question:nth-of-type(1) > h3 « Quoi ? » — espace insécable manquante avant ou après « ? » _(1366×768 normal)_
- **typographie française** — `/agence` — div.conteneur > div.questions-grille.fx-fini > article.question:nth-of-type(2) > h3 « Comment ? » — espace insécable manquante avant ou après « ? » _(1366×768 normal)_
- **typographie française** — `/agence` — div.questions-grille.fx-fini > article.question.question--pourquoi:nth-of-type(3) > h3 > em « Pourquoi ? » — espace insécable manquante avant ou après « ? » _(1366×768 normal)_
- **typographie française** — `/services` — section#offline > div.conteneur.famille-grille > div.famille-texte > p.famille-exemple:nth-of-type(3) « Exemple : Benoît Toussaint, plomberie, identité et » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/services` — section#online > div.conteneur.famille-grille > div.famille-texte > p.famille-exemple:nth-of-type(3) « Exemple : Logosphère, centre pluridisciplinaire, s » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/services` — section#design-3d > div.conteneur.famille-grille > div.famille-texte > p.famille-exemple:nth-of-type(3) « Exemple : Medi-Market, parapharmacie, aménagement  » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/services` — section#mise-en-page > div.conteneur.famille-grille > div.famille-texte > p.famille-exemple:nth-of-type(3) « Exemple : L'Os à moelle, cabaret, programme de sai » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/realisations` — écran différent à la même position après rechargement (17.6 %), voir comparaisons/rechargement-realisations-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/` — ul.choix-piste — rangee : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 44 min de travail pour 115 min de budget, 12 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 6 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /agence, /contact, /realisations, /services.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2649 ms depuis le premier octet
- Ouverture /agence (1366×768) : 2542 ms depuis le premier octet
- film de l'ouverture /agence 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (1366×768) : 2427 ms depuis le premier octet
- Ouverture /realisations (1366×768) : 2635 ms depuis le premier octet
- film de l'ouverture /realisations 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /services (1366×768) : 2506 ms depuis le premier octet
- Ouverture / (390×844) : 2668 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /agence (390×844) : 2537 ms depuis le premier octet
- Ouverture /contact (390×844) : 2404 ms depuis le premier octet
- Ouverture /realisations (390×844) : 2574 ms depuis le premier octet
- film de l'ouverture /realisations 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /services (390×844) : 2457 ms depuis le premier octet
- bords de l’écran / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 351 images d’intro, 12 de voile et 127 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /agence : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Tient dans l'écran /services : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 386, tâche la plus longue 60 ms
- Fluidité /agence 1366×768 (molette) : 0 % d'images lentes sur 241, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 185, tâche la plus longue 0 ms
- Fluidité /realisations 1366×768 (molette) : 1 % d'images lentes sur 271, tâche la plus longue 0 ms
- Fluidité /services 1366×768 (molette) : 0 % d'images lentes sur 443, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1439, tâche la plus longue 0 ms
- Fluidité /agence 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /realisations 390×844 (doigt) : 0 % d'images lentes sur 1351, tâche la plus longue 0 ms
- Fluidité /services 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Vitesse / : 0.61 s de calcul au chargement (téléphone ralenti).
- Vitesse /agence : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.31 s de calcul au chargement (téléphone ralenti).
- Vitesse /realisations : 0.38 s de calcul au chargement (téléphone ralenti).
- Vitesse /services : 0.31 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404,/agence,/contact,/realisations,/services --seulement=fichiers,mesures
```
