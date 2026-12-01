/* Réalisations : sept projets qui s'assemblent en mosaïque à l'ouverture, puis la grille filtrable présentée en
   planches (quinze d'abord, trois en vedette, les autres derrière un bouton) et la visionneuse (chaque réalisation
   s'ouvre par son adresse : ?voir=id ; « Un projet comme celui-ci ? » ouvre le formulaire avec le métier choisi).
   Légendes : nom lu sur la création + type. */
import { html } from '../../outils/gabarit.mjs';
import { img, surtitre } from '../gabarits/composants.mjs';

export const page = { cle: 'realisations', fichier: 'realisations', imagePartage: 'realisations/acelis-papeterie-1600.webp' };

const MOSAIQUE = ['as-services-papeterie', 'cafe-site', 'lion-care-logo', 'eugene-pots', 'os-a-moelle-programme', 'eugene-emballages', 'medi-market-3d'];
const CATEGORIES = ['identite', 'print', 'web', '3d', 'reseaux'];
/* Les quinze plus parlants d'abord (trois en vedette, sur deux colonnes), les douze autres derrière un bouton. */
const ORDRE = ['eugene-emballages', 'benoit-toussaint-papeterie', 'os-a-moelle-programme', 'medi-market-3d', 'acelis-papeterie', 'eventimmo-affiche',
  'lion-care-logo', 'as-services-papeterie', 'cafe-site', 'salon-ambroisine-cd', 'brasserie-depliant', 'montre-3d', 'logosphere-site', 'eugene-pots', 'b-jardin-cartes'];
const VEDETTES = ['eugene-emballages', 'medi-market-3d', 'cafe-site'];
const PREMIERS = ORDRE.length;
/* Métier proposé dans le formulaire pour « Un projet comme celui-ci ? ». */
const SERVICE = { identite: 'offline', print: 'mise-en-page', web: 'online', '3d': 'design-3d', reseaux: 'online' };

export default (c) => {
  const tous = c.donnees.realisations;
  const R = [...ORDRE.map((id) => tous.find((r) => r.id === id)).filter(Boolean), ...tous.filter((r) => !ORDRE.includes(r.id))];
  const reste = R.length - PREMIERS;
  const par = (id) => R.find((r) => r.id === id);
  const grande = (r) => { const e = c.donnees.images[r.image]; const f = e ? (e.fichiers.find((x) => /-1600\.webp$/.test(x)) || e.fichiers[e.fichiers.length - 1]) : ''; return '/assets/images/' + f; };
  return html`
<section class="ouv ouv-real ecran" id="debut">
  <div class="ouv-texte">
    ${surtitre(c.t('realisations.ouverture.surtitre'))}
    <h1 class="ouv-titre" data-anime="gsap"><span class="l"><span class="li">${c.t('realisations.ouverture.titre')}</span></span></h1>
    <p class="ouv-chapo" data-anime="gsap">${c.t('realisations.ouverture.texte')}</p>
    <p class="ouv-actions" data-anime="gsap">${c.lien('contact', { ancre: 'formulaire', classe: 'bouton', texte: c.t('realisations.ouverture.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    <p class="ouv-info" data-info-cle data-anime="gsap">${c.t('realisations.ouverture.info', { n: R.length })}</p>
  </div>
  <div class="mosaique" data-effet="assemblage" data-superpose>
    ${MOSAIQUE.map((id, i) => { const r = par(id); return img(c, r.image, { alt: r.alt, classe: `tuile tuile-${i + 1}`, sizes: '(max-width: 760px) 50vw, 26vw', priorite: i === 5, attrs: i === 5 ? 'data-iris-centre' : '' }); })}
  </div>
</section>

<section class="galerie-real" id="galerie">
  <div class="conteneur">
    <div class="filtres" role="group" aria-label="${c.s('realisations.filtres')}">
      <button type="button" data-filtre="tout" aria-pressed="true">${c.t('realisations.tous')}</button>
      ${CATEGORIES.map((k) => html`<button type="button" data-filtre="${k}" aria-pressed="false">${c.t('realisations.categories.' + k)}</button>`)}
      <p class="filtres-compte" aria-live="polite"><span data-compte>${R.length}</span> ${c.t('realisations.compte')}</p>
    </div>
    <ul class="grille-real" data-premiers="${PREMIERS}">
      ${R.map((r, i) => { const v = VEDETTES.includes(r.id); return html`<li id="r-${r.id}" data-id="${r.id}" data-categorie="${r.categorie}" class="${[v ? 'vedette' : '', r.id === VEDETTES[1] ? 'vedette--droite' : '', i >= PREMIERS ? 'plus' : ''].filter(Boolean).join(' ')}">
        <button type="button" class="real-ouvrir" data-grande="${grande(r)}" data-alt="${r.alt}" data-client="${r.client}" data-type="${r.type}" data-categorie-nom="${c.s('realisations.categories.' + r.categorie)}" data-service="${SERVICE[r.categorie] || ''}" aria-label="${c.s('realisations.ouvrir')} : ${r.client}, ${r.type}">
          <span class="planche">${img(c, r.image, { alt: r.alt, classe: 'real-media', sizes: v ? '(max-width: 560px) 100vw, (max-width: 1000px) 100vw, 66vw' : '(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 33vw', attrs: 'data-anime="rideau"' })}</span>
          <span class="real-legende"><strong>${r.client}</strong><span>${r.type}</span></span>
        </button>
      </li>`; })}
    </ul>
    ${reste > 0 ? html`<p class="real-plus"><button type="button" class="bouton bouton--contour" data-plus data-moins="${c.s('realisations.moins')}" aria-expanded="false" hidden>${c.t('realisations.plus', { n: reste })}</button></p>` : ''}
    <p class="legendes-note">${c.t('realisations.legendes')}</p>
  </div>
</section>

<dialog class="visionneuse" aria-label="${c.s('realisations.visionneuse')}" data-recouvrement>
  <div class="vis-haut"><button type="button" class="vis-bouton" data-vis-fermer>${c.t('commun.fermer')}</button></div>
  <div class="vis-scene"></div>
  <div class="vis-bas">
    <p class="vis-legende" aria-live="polite"><span class="vis-categorie" data-vis-categorie></span><strong data-vis-client></strong><span data-vis-type></span></p>
    <a class="bouton vis-pareil" href="${c.url('contact', 'formulaire')}" data-vis-pareil data-base="${c.url('contact', 'formulaire')}">${c.t('realisations.pareil')}</a>
    <div class="vis-fleches">
      <button type="button" class="vis-bouton" data-vis-prec aria-label="${c.s('realisations.precedent')}">←</button>
      <button type="button" class="vis-bouton" data-vis-suiv aria-label="${c.s('realisations.suivant')}">→</button>
    </div>
  </div>
</dialog>

<section class="fin" id="fin">
  ${img(c, 'realisations/benoit-toussaint-papeterie', { alt: '', classe: 'fin-fond', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="conteneur fin-contenu">
    <div class="fin-carte">
      <h2 class="titre-section" data-anime="lignes">${c.t('realisations.fin.titre')}</h2>
      <p data-anime>${c.t('realisations.fin.texte')}</p>
      <p class="fin-actions" data-anime>
        ${c.lien('contact', { ancre: 'formulaire', classe: 'bouton', texte: c.t('realisations.fin.action') })}
        ${c.lien('services', { classe: 'bouton bouton--contour', texte: c.t('realisations.fin.services') })}
      </p>
    </div>
  </div>
</section>
`;
};
