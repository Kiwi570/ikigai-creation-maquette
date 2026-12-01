/* L'agence : portrait de Lola dans un grand cercle, la méthode Ikigai (toucher un cercle l'explique et le remplit
   d'une réalisation ; toutes les explications restent lisibles dans la liste), « Quoi ? Comment ? Pourquoi ? »,
   l'atelier, les trois valeurs en mots géants. */
import { html } from '../../outils/gabarit.mjs';
import { img, venn, troisCercles, surtitre, minuscule } from '../gabarits/composants.mjs';

export const page = { cle: 'agence', fichier: 'agence', imagePartage: 'lola-800.webp' };

const CLES = ['aime', 'talents', 'besoin', 'remunere'];
/* Une réalisation pour illustrer chaque cercle (elle remplit le cercle touché). */
const EXEMPLES = { aime: 'eugene-emballages', talents: 'medi-market-3d', besoin: 'benoit-toussaint-papeterie', remunere: 'eventimmo-affiche' };

export default (c) => {
  const R = Object.fromEntries(c.donnees.realisations.map((r) => [r.id, r]));
  const fichier = (nom) => { const e = c.donnees.images[nom]; return e ? '/assets/images/' + (e.fichiers.find((f) => /-640\.webp$/.test(f)) || e.fichiers[0]) : ''; };
  const photos = Object.fromEntries(CLES.map((k) => [k, fichier('realisations/' + EXEMPLES[k])]));
  return html`
<section class="ouv ouv-agence ecran" id="debut">
  <div class="ouv-texte">
    ${surtitre(c.t('agence.ouverture.surtitre'))}
    <h1 class="ouv-titre" data-anime="gsap"><span class="l"><span class="li">${c.t('agence.ouverture.titre')}</span></span></h1>
    <p class="ouv-chapo" data-anime="gsap">${c.t('agence.ouverture.texte')}</p>
    <p class="ouv-actions" data-anime="gsap">${c.lien('contact', { ancre: 'formulaire', classe: 'bouton', texte: c.t('agence.ouverture.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    <p class="ouv-info" data-info-cle data-anime="gsap">${c.t('agence.ouverture.info')}</p>
  </div>
  <div class="agence-portrait">
    ${img(c, 'lola', { alt: c.s('agence.ouverture.alt'), sizes: '(max-width: 760px) 68vw, 36vw', priorite: true, attrs: 'data-iris-centre="disque" data-fx="zoom" data-fx-force="8"' })}
    ${troisCercles()}
  </div>
</section>

<section class="methode-ikigai" id="methode">
  <div class="conteneur mi-grille">
    <div class="mi-schema">
      ${venn(c, { classe: 'venn--agence', boutons: true, photos, attrs: 'data-fx="trace"' })}
      <p class="mi-legende" aria-live="polite" data-legende-cercle data-vide="${c.s('agence.methode.legendeVide')}" data-legendes="${JSON.stringify(Object.fromEntries(CLES.map((k) => [k, c.s('agence.methode.legende', { client: R[EXEMPLES[k]].client, type: minuscule(R[EXEMPLES[k]].type) })])))}">${c.t('agence.methode.legendeVide')}</p>
    </div>
    <div>
      ${surtitre(c.t('agence.methode.surtitre'))}
      <h2 class="titre-section" data-anime="lignes">${c.t('agence.methode.titre')}</h2>
      <p>${c.t('agence.methode.texte')}</p>
      <ul class="mi-liste" data-anime="cascade">
        ${CLES.map((k) => html`<li data-cle="${k}"><span><strong>${c.t('accueil.methodeCercles.' + k)}.</strong> ${c.t('agence.methode.' + k + 'Texte')}</span></li>`)}
        <li class="mi-centre"><span><strong>${c.t('accueil.methodeCercles.centre')}.</strong> ${c.t('agence.methode.centreTexte')}</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="questions" id="questions">
  <div class="conteneur">
    ${surtitre(c.t('agence.questions.surtitre'))}
    <h2 class="titre-section" data-anime="lignes">${c.t('agence.questions.titre')}</h2>
    <p>${c.t('agence.questions.texte')}</p>
    <div class="questions-grille" data-anime="cascade">
      <article class="question"><h3>${'Quoi ?'}</h3><p>${c.t('agence.questions.quoi')}</p></article>
      <article class="question"><h3>${'Comment ?'}</h3><p>${c.t('agence.questions.comment')}</p></article>
      <article class="question question--pourquoi"><h3><em>${'Pourquoi ?'}</em></h3><p>${c.t('agence.questions.pourquoi')}</p></article>
    </div>
  </div>
</section>

<section class="atelier-bande" id="atelier">
  ${img(c, 'grok/atelier', { classe: 'fin-fond', attrs: 'data-fx="parallaxe" data-fx-force="10"' })}
  <div class="conteneur fin-contenu">
    <div class="fin-carte">
      <h2 class="titre-section" data-anime="lignes">${c.t('agence.atelier.titre')}</h2>
      <p data-anime>${c.t('agence.atelier.texte')}</p>
    </div>
  </div>
</section>

<section class="valeurs fond-marine" id="valeurs">
  <div class="conteneur">
    ${surtitre(c.t('agence.valeurs.surtitre'))}
    <h2 class="titre-section" data-anime="lignes">${c.t('agence.valeurs.titre')}</h2>
    <ol class="valeurs-mots" data-effet="trois-cercles" data-visuel>
      ${[1, 2, 3].map((n) => html`<li class="valeur valeur-${n}">
        <span class="etape-cercle ec-${n}" aria-hidden="true"><i class="ec-plein"></i>${n === 3 ? html`<i class="ec-anneau"></i>` : ''}</span>
        <h3 class="valeur-mot">${c.t('agence.valeurs.v' + n)}</h3>
        <p>${c.t('agence.valeurs.v' + n + 'Texte')}</p>
      </li>`)}
    </ol>
  </div>
</section>

<section class="fin" id="fin">
  ${img(c, 'realisations/as-services-papeterie', { alt: '', classe: 'fin-fond', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="conteneur fin-contenu">
    <div class="fin-carte">
      <h2 class="titre-section" data-anime="lignes">${c.t('agence.fin.titre')}</h2>
      <p data-anime>${c.t('agence.fin.texte')}</p>
      <p class="fin-actions" data-anime>
        ${c.lien('contact', { ancre: 'formulaire', classe: 'bouton', texte: c.t('agence.fin.action') })}
        ${c.lien('contact', { classe: 'bouton bouton--contour', texte: c.t('agence.fin.test') })}
      </p>
    </div>
  </div>
</section>
`;
};
