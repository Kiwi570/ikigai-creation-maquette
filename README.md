# Ikigai Création · maquette

Maquette du futur site d'Ikigai Création (communication visuelle et stratégie marketing, Bruxelles), direction « La méthode Ikigai » : papier, marine et jaune du logo, Bodoni Moda et Jost, les quatre cercles de la méthode publiée par Ikigai comme fil du site.

Adresse prévue : https://ikigai-creation-maquette.vercel.app

## Pages

| Page | Ouverture | Contenu |
|---|---|---|
| Accueil | Les quatre cercles de la méthode, remplis de quatre vraies réalisations (on en attrape un, sa photo et son étiquette le suivent, il revient) ; Lola en une ligne | Marques accompagnées, six réalisations choisies (défilement et flèches), le test complet jouable sur place, Eugène en plein écran, les dix métiers sur deux colonnes, méthode en quatre temps, Lola et Saint-Exupéry, appel final |
| Services | Table de graphiste en plein cadre, signe des quatre cercles | Les dix métiers en tiroirs (un ouvert à la fois, image collante sur ordinateur), exemple réel, « En parler » qui choisit le métier dans le formulaire |
| Réalisations | Sept projets qui s'assemblent en mosaïque | Planches (l'image posée sur un carton), quinze projets d'abord dont trois en vedette, les douze autres sur demande, filtres, visionneuse avec le métier et « Un projet comme celui-ci ? », une adresse par projet (`?voir=id`) |
| L'agence | Portrait de Lola dans un grand cercle | Méthode Ikigai (toucher un cercle l'explique et le remplit d'une réalisation), quoi, comment, pourquoi, atelier, valeurs en mots géants |
| Contact | Le test « Devrais-je travailler avec Ikigai ? » | Formulaire court (nom, e-mail, message ; le reste replié, prérempli par le test ou par Services), tampon IKIGAI à l'envoi, coordonnées et bouton Itinéraire, réseaux |
| 404 | Disque jaune perdu sur une feuille | Retour à l'accueil |

Pages du site actuel non reprises (disponibles dans une prochaine version) : page « Le test » à part, Actualités (6 articles de 2020 et 2021), mentions légales, politique de confidentialité, conditions générales de vente.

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
- Ruban de l'accueil : les noms des marques sont ceux lus sur les réalisations (même liste à confirmer que les légendes).
- Cercles de l'accueil et de L'agence : les réalisations qui les remplissent illustrent la méthode ; elles ne disent pas que ces projets ont suivi tel cercle.
- Méthode en quatre temps : le quatrième (« y'aura plus qu'à ») reprend la formule du site actuel ; sa phrase d'explication est à valider.
- Photos de l'atelier : aucune. Les ambiances viennent des illustrations générées, jamais présentées comme le vrai bureau.

### Incohérences relevées sur le site actuel

- Le bouton e-mail des pages de résultat du test pointe vers « hello@ikigaireation.com » (faute de frappe) : les messages n'arrivent pas.
- Commune : « 1030 Schaerbeek » dans les mentions, « 1030 Brussels » ailleurs.
- Deux adresses e-mail (hello@ikigaicreation.com et info@lolagoossens.com).
- Lien LinkedIn de la page Contact vers une adresse d'administration.
- Blog arrêté en décembre 2021.

### Pour aller plus loin (à fournir, rien n'a été inventé)

- Deux ou trois témoignages de clients, avec leur accord.
- Des photos de Lola au travail (une seule photo pour l'instant).
- Délais habituels ou fourchettes de prix, si Ikigai veut les montrer.
- Les trois projets dont Ikigai est la plus fière, avec deux phrases sur chacun (contexte, résultat).
- Un avant / après d'une identité refaite.

## À la mise en ligne définitive

- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête `X-Robots-Tag` dans `vercel.json`), le formulaire simulé (le brancher sur un vrai envoi), les mentions « à compléter » du pied de page (les remplacer par les vraies pages), la phrase « Maquette de démonstration ».
- Garder : la mention « Illustration générée » sur les images créées par IA.

## Travailler sur la maquette

- Textes : `donnees/textes/fr.json` ; réalisations : `donnees/realisations.json` ; services : `donnees/services.json` ; réglages : `donnees/site.json`.
- Pages : `source/pages/*.mjs`, puis `node outils/generer.mjs` (ne jamais modifier les `.html` à la main).
- Images : `plan-images.json`, puis `node <bibliotheque-maquettes>/images/produire.mjs plan-images.json`.
- Audit : `node _audit/audit.mjs` (voir `_audit/README.md`).
