/* Page 404 : un disque jaune perdu sur une grande feuille. */
import { html } from '../../outils/gabarit.mjs';
import { img, surtitre } from '../gabarits/composants.mjs';

export const page = { cle: '404', fichier: '404', partage: false, sansEffet: true };

export default (c) => html`
<section class="ouv ouv-404 ecran" id="debut">
  ${img(c, 'grok/erreur-404', { classe: 'ouv-fond', priorite: true })}
  <span class="disque-404" data-iris-centre="disque" aria-hidden="true"></span>
  <div class="ouv-carte">
    ${surtitre(c.t('erreur.surtitre'))}
    <h1 class="ouv-titre" data-anime="gsap"><span class="l"><span class="li">${c.t('erreur.titre')}</span></span></h1>
    <p class="ouv-chapo" data-anime="gsap">${c.t('erreur.texte')}</p>
    <p class="ouv-actions" data-anime="gsap">${c.lien('accueil', { classe: 'bouton', texte: c.t('erreur.accueil'), attrs: 'data-action-principale' })} ${c.lien('realisations', { classe: 'lien-fleche', texte: c.t('erreur.realisations') })}</p>
    <p class="ouv-info" data-info-cle data-anime="gsap"><span class="point-jaune" aria-hidden="true"></span>${c.site.contact.telephone}</p>
  </div>
</section>
`;
