/* Services, v2 : ouverture en plein cadre (table de graphiste) avec le signe des quatre cercles, puis les dix métiers
   en tiroirs (module offre-a-tiroirs de la bibliothèque) : un seul ouvert à la fois, colonne d'images collante sur
   ordinateur, « En parler » ouvre le formulaire avec le métier déjà choisi. Prestations réelles du site actuel. */
import { html } from '../../outils/gabarit.mjs';
import { img, venn, surtitre, minuscule } from '../gabarits/composants.mjs';

export const page = { cle: 'services', fichier: 'services', imagePartage: 'grok/services-ouverture-1280.webp' };

export default (c) => {
  const S = c.donnees.services;
  const exemple = (id) => c.donnees.realisations.find((r) => r.id === id);
  return html`
<section class="ouv ouv-services ecran" id="debut">
  ${img(c, 'grok/services-ouverture', { classe: 'ouv-fond', priorite: true, attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
  <div class="badge-dix badge-venn" data-iris-centre="disque" aria-hidden="true"><i></i><i></i><i></i><i></i><b></b></div>
  <div class="ouv-carte">
    ${surtitre(c.t('services.ouverture.surtitre'))}
    <h1 class="ouv-titre" data-anime="gsap"><span class="l"><span class="li">${c.t('services.ouverture.titre')}</span></span></h1>
    <p class="ouv-chapo" data-anime="gsap">${c.t('services.ouverture.texte')}</p>
    <p class="ouv-actions" data-anime="gsap">${c.lien('contact', { ancre: 'formulaire', classe: 'bouton', texte: c.t('services.ouverture.action'), attrs: 'data-action-principale data-survol="magnetique"' })} <a class="lien-fleche" href="#metiers" data-sans-transition>${c.t('services.ouverture.voir')}</a></p>
    <p class="ouv-info" data-info-cle data-anime="gsap">${c.t('services.ouverture.info')}</p>
  </div>
</section>

<section class="ofr" id="metiers" data-effet="offre">
  <div class="conteneur">
    <div class="ofr__tete">
      ${surtitre(c.t('services.metiers.surtitre'))}
      <h2 class="titre-section" data-anime="lignes">${c.t('services.metiers.titre')}</h2>
      <p class="ofr__intro" data-anime>${c.t('services.metiers.texte')}</p>
    </div>
    <div class="ofr__corps">
      <ol class="ofr__tiroirs">
        ${S.map((s, i) => {
          const ex = s.exemple ? exemple(s.exemple) : null;
          const visuel = s.image
            ? img(c, s.image, { alt: s.alt, classe: 'ofr__image', sizes: '(max-width: 959px) 92vw, 40vw' })
            : html`<figure class="ofr__image ofr__image--venn">${venn(c, { classe: 'venn--petit', libelles: false })}<figcaption class="visuellement-cache">${c.t('services.strategieVisuel')}</figcaption></figure>`;
          return html`<li class="ofr__tiroir" id="${s.id}" data-sujet="${s.titre}">
          <h3 class="ofr__titre"><button type="button" class="ofr__poignee" aria-expanded="${i === 0 ? 'true' : 'false'}"><span class="ofr__num">${String(i + 1).padStart(2, '0')}</span><span class="ofr__nom">${s.titre}</span><span class="ofr__resume">${s.prestations.slice(0, 3).join(' · ')}</span></button></h3>
          <div class="ofr__contenu"><div class="ofr__interieur">
            ${visuel}
            <p>${s.texte}</p>
            <ul class="prestations" aria-label="${c.s('services.prestations')}">${s.prestations.map((p) => html`<li>${p}</li>`)}</ul>
            ${ex ? html`<p class="famille-exemple">${`${c.s('services.exemple')} : ${ex.client}, ${minuscule(ex.type)}.`} ${c.lien('realisations', { params: 'voir=' + ex.id, classe: 'lien-simple', texte: c.t('accueil.plein.lien') })}</p>` : ''}
            <p><a class="bouton ofr__parler" href="${c.url('contact', 'formulaire', 'service=' + s.id)}">${c.t('services.enParler')}</a></p>
          </div></div>
        </li>`;
        })}
      </ol>
    </div>
  </div>
</section>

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
