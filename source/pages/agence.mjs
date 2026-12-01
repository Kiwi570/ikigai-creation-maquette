/* L'agence : portrait de Lola dans un grand cercle, la méthode Ikigai (toucher un cercle l'explique ; toutes les
   explications restent lisibles dans la liste), « Quoi ? Comment ? Pourquoi ? », l'atelier, les trois valeurs. */
import { html } from '../../outils/gabarit.mjs';
import { img, venn, troisCercles, surtitre } from '../gabarits/composants.mjs';

export const page = { cle: 'agence', fichier: 'agence', imagePartage: 'lola-800.webp' };

const CLES = ['aime', 'talents', 'besoin', 'remunere'];

export default (c) => html`
<section class="ouv ouv-agence ecran" id="debut">
  <div class="ouv-texte">
    ${surtitre(c.t('agence.ouverture.surtitre'))}
    <h1 class="ouv-titre" data-anime="gsap"><span class="l"><span class="li">${c.t('agence.ouverture.titre')}</span></span></h1>
    <p class="ouv-chapo" data-anime="gsap">${c.t('agence.ouverture.texte')}</p>
    <p class="ouv-actions" data-anime="gsap">${c.lien('contact', { ancre: 'formulaire', classe: 'bouton', texte: c.t('agence.ouverture.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    <p class="ouv-info" data-info-cle data-anime="gsap"><span class="point-jaune" aria-hidden="true"></span>${c.t('agence.ouverture.info')}</p>
  </div>
  <div class="agence-portrait">
    ${img(c, 'lola', { alt: c.s('agence.ouverture.alt'), sizes: '(max-width: 760px) 68vw, 36vw', priorite: true, attrs: 'data-iris-centre="disque" data-fx="zoom" data-fx-force="8"' })}
    ${troisCercles()}
  </div>
</section>

<section class="methode-ikigai" id="methode">
  <div class="conteneur mi-grille">
    ${venn(c, { classe: 'venn--agence', boutons: true, attrs: 'data-fx="trace"' })}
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
    <ol class="valeurs-grille" data-effet="trois-cercles" data-visuel>
      ${[1, 2, 3].map((n) => html`<li class="valeur">
        <span class="etape-cercle ec-${n}" aria-hidden="true"><i class="ec-plein"></i>${n === 3 ? html`<i class="ec-anneau"></i>` : ''}</span>
        <h3>${c.t('agence.valeurs.v' + n)}</h3>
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
