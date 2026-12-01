/* Services : ouverture en plein cadre (table de graphiste) avec une carte-sommaire des dix métiers,
   puis les dix familles en rangées image et texte, prestations réelles du site actuel. */
import { html } from '../../outils/gabarit.mjs';
import { img, venn, surtitre } from '../gabarits/composants.mjs';

export const page = { cle: 'services', fichier: 'services', imagePartage: 'grok/services-ouverture-1280.webp' };

export default (c) => {
  const S = c.donnees.services;
  const exemple = (id) => c.donnees.realisations.find((r) => r.id === id);
  return html`
<section class="ouv ouv-services ecran" id="debut">
  ${img(c, 'grok/services-ouverture', { classe: 'ouv-fond', priorite: true, attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
  <div class="badge-dix" data-iris-centre="disque" aria-hidden="true"><strong>10</strong><span>métiers</span></div>
  <div class="ouv-carte">
    ${surtitre(c.t('services.ouverture.surtitre'))}
    <h1 class="ouv-titre" data-anime="gsap"><span class="l"><span class="li">${c.t('services.ouverture.titre')}</span></span></h1>
    <p class="ouv-chapo" data-anime="gsap">${c.t('services.ouverture.texte')}</p>
    <nav aria-label="${c.s('services.ouverture.sommaire')}" data-anime="gsap">
      <ul class="sommaire-metiers">${S.map((s, i) => html`<li><a href="#${s.id}" data-sans-transition><span>${String(i + 1).padStart(2, '0')}</span>${s.court}</a></li>`)}</ul>
    </nav>
    <p class="ouv-actions" data-anime="gsap">${c.lien('contact', { ancre: 'formulaire', classe: 'bouton', texte: c.t('services.ouverture.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    <p class="ouv-info" data-info-cle data-anime="gsap"><span class="point-jaune" aria-hidden="true"></span>${c.t('services.ouverture.info')}</p>
  </div>
</section>

${S.map((s, i) => {
  const ex = s.exemple ? exemple(s.exemple) : null;
  const visuel = s.image
    ? img(c, s.image, { alt: s.alt, classe: 'famille-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="zoom" data-fx-force="10"' })
    : html`<div class="famille-visuel" data-visuel>${venn(c, { classe: 'venn--petit', libelles: false, attrs: 'data-fx="trace"' })}<p class="visuellement-cache">${c.t('services.strategieVisuel')}</p></div>`;
  return html`<section class="famille" id="${s.id}">
  <div class="conteneur famille-grille">
    ${visuel}
    <div class="famille-texte">
      <p class="famille-num">${String(i + 1).padStart(2, '0')}</p>
      <h2 data-anime="lignes">${s.titre}</h2>
      <p>${s.texte}</p>
      <ul class="prestations" aria-label="${c.s('services.prestations')}">${s.prestations.map((p) => html`<li>${p}</li>`)}</ul>
      ${ex ? html`<p class="famille-exemple">${`${c.s('services.exemple')} : ${ex.client}, ${ex.type.toLowerCase()}.`}</p>` : ''}
      <p>${c.lien('contact', { ancre: 'formulaire', params: 'service=' + s.id, classe: 'lien-fleche', texte: c.t('services.enParler') })}</p>
    </div>
  </div>
</section>`;
})}

<section class="fin" id="fin">
  ${img(c, 'grok/atelier', { classe: 'fin-fond', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="conteneur fin-contenu">
    <div class="fin-carte">
      <h2 class="titre-section" data-anime="lignes">${c.t('services.fin.titre')}</h2>
      <p data-anime>${c.t('services.fin.texte')}</p>
      <p class="fin-actions" data-anime>
        ${c.lien('contact', { ancre: 'formulaire', classe: 'bouton', texte: c.t('services.fin.action') })}
        ${c.lien('realisations', { classe: 'bouton bouton--contour', texte: c.t('services.fin.realisations') })}
      </p>
    </div>
  </div>
</section>
`;
};
