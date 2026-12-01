# Ikigai Création · maquette

Maquette du futur site d'Ikigai Création (communication visuelle et stratégie marketing, Bruxelles), direction « La méthode Ikigai » : papier, marine et jaune du logo, Bodoni Moda et Jost, les quatre cercles de la méthode publiée par Ikigai comme fil du site.

Adresse prévue : https://ikigai-creation-maquette.vercel.app

## Pages

| Page | Ouverture | Contenu |
|---|---|---|
| Accueil | Les quatre cercles de la méthode (on en attrape un, il revient) | Dix métiers, réalisations choisies, Eugène en plein écran, index des services, méthode, le test, Lola et Saint-Exupéry, appel final |
| Services | Table de graphiste en plein cadre, carte-sommaire des dix métiers | Les dix familles et leurs prestations, « En parler » prérempli |
| Réalisations | Sept projets qui s'assemblent en mosaïque | 27 réalisations filtrables (identité, print, web, 3D, réseaux), visionneuse, une adresse par projet (`?voir=id`) |
| L'agence | Portrait de Lola dans un grand cercle | Méthode Ikigai (toucher un cercle l'explique), quoi, comment, pourquoi, atelier, valeurs |
| Contact | Le test « Devrais-je travailler avec Ikigai ? » | Formulaire simulé rempli par le test, coordonnées, plan schématique, réseaux |
| 404 | Disque jaune perdu sur une feuille | Retour à l'accueil |

Pages du site actuel non reprises en v1 (disponibles en v2) : page « Le test » à part, Actualités (6 articles de 2020 et 2021), mentions légales, politique de confidentialité, conditions générales de vente.

## À fournir par Ikigai Création (à compléter)

- Mentions légales : à compléter (éditeur Ikigai Création SRL, BCE 0718.898.672, siège boulevard Général Wahis 14 bte 46, 1030 Schaerbeek ; numéro de TVA ; responsable de publication).
- Hébergeur du site final : à compléter. Pour la maquette : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse à vérifier au moment de la mise en ligne). Le site actuel indique OVH alors qu'il est construit avec Wix : à corriger.
- Politique de confidentialité (RGPD) : à compléter, liée depuis le formulaire.
- Conditions générales de vente : à compléter (elles existent sur le site actuel).
- Assurances professionnelles : à compléter si elles doivent figurer.
- Crédits des illustrations générées : dix images créées avec Grok (table de graphiste, atelier, esquisse des cercles, plateau vidéo, mur de planification, prise de vue, illustration, formation, coin de rendez-vous, 404). Elles portent la mention « Illustration générée », à garder sur le site final.

### Retiré ou remplacé faute d'information

- Horaires : aucun sur le site actuel. Remplacé par « Réponse rapide, planning respecté » et « Appelez ou écrivez : la réponse arrive vite » (Contact).
- Tarifs : aucun. Pas de section tarifs.
- Chiffres (années d'expérience, nombre de clients) : non affichés. Le site personnel de Lola indique « 10 ans d'expérience » sans date : à confirmer avant de l'ajouter.
- Témoignages et logos clients : aucun sur le site actuel, aucun affiché. Une recommandation de Profirst (2011) existe sur lolagoossens.com : à confirmer si Ikigai veut l'utiliser.
- Légendes des réalisations : le site actuel n'en a pas. Elles reprennent le nom lisible sur chaque création et le type de travail (Accueil, Réalisations, Services) : **liste à confirmer** (AS Services, Benoît Toussaint, Acelis, Lion Care, MC, Eventimmo, L'Os à moelle, La Brasserie @Home, B-Jardin, Salon Ambroisine, Eugène, Logosphère, Team Out, God Save the 90's, Medi-Market, et les sites sans nom lisible : café, développeur immobilier, repas à l'école, services à domicile, gestion de véhicules, danseuse ; montre en 3D).
- Le test : les libellés de la deuxième question ne sont pas lisibles sur le site actuel (images). Ils sont formulés d'après l'offre (projet précis, idée à structurer, rien de précis, juste curieux). Les textes de résultat (100, 96, 90, 82, 78, 20 % et « curieux ») sont ceux du site actuel ; la correspondance entre les choix et les résultats est à valider.
- Photos de l'atelier : aucune. Les ambiances viennent des illustrations générées, jamais présentées comme le vrai bureau.

### Incohérences relevées sur le site actuel

- Le bouton e-mail des pages de résultat du test pointe vers « hello@ikigaireation.com » (faute de frappe) : les messages n'arrivent pas.
- Commune : « 1030 Schaerbeek » dans les mentions, « 1030 Brussels » ailleurs.
- Deux adresses e-mail (hello@ikigaicreation.com et info@lolagoossens.com).
- Lien LinkedIn de la page Contact vers une adresse d'administration.
- Blog arrêté en décembre 2021.

## À la mise en ligne définitive

- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête `X-Robots-Tag` dans `vercel.json`), le formulaire simulé (le brancher sur un vrai envoi), les mentions « à compléter » du pied de page (les remplacer par les vraies pages), la phrase « Maquette de démonstration ».
- Garder : la mention « Illustration générée » sur les images créées par IA.

## Travailler sur la maquette

- Textes : `donnees/textes/fr.json` ; réalisations : `donnees/realisations.json` ; services : `donnees/services.json` ; réglages : `donnees/site.json`.
- Pages : `source/pages/*.mjs`, puis `node outils/generer.mjs` (ne jamais modifier les `.html` à la main).
- Images : `plan-images.json`, puis `node <bibliotheque-maquettes>/images/produire.mjs plan-images.json`.
- Audit : `node _audit/audit.mjs` (voir `_audit/README.md`).
