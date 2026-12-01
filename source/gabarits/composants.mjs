/* Composants communs aux pages d'Ikigai Création : schéma de la méthode (quatre cercles), image d'après
   donnees/images.json (cadrage calculé par le pipeline), étiquette de surtitre, appel final. */
import { html, brut } from '../../outils/gabarit.mjs';

/* Image du pipeline : cadrage et cadrage téléphone repris de donnees/images.json. */
export function img(c, nom, o = {}) {
  const e = (c.donnees.images || {})[nom] || {};
  return c.media({
    nom,
    alt: o.alt ?? e.alt ?? '',
    cadrage: o.cadrage || e.cadrage || '50% 50%',
    cadrageMobile: o.cadrageMobile || (e.mobile && e.mobile.cadrage) || undefined,
    sizes: o.sizes || '100vw',
    priorite: !!o.priorite,
    classe: o.classe || '',
    ratio: o.ratio,
    legende: o.legende,
    attrs: o.attrs || '',
  });
}

/* Les quatre cercles de la méthode Ikigai (schéma publié par Ikigai Création), centre jaune.
   Cercles : haut (ce que l'on aime faire), gauche (nos talents), droite (le monde en a besoin), bas (rémunéré).
   Le centre est l'intersection exacte des quatre cercles (r = 160, centres à 110 du milieu). */
export const CERCLES = [['aime', 300, 190], ['talents', 190, 300], ['besoin', 410, 300], ['remunere', 300, 410]];
export const CENTRE = 'M256.1 256.1 A160 160 0 0 1 343.9 256.1 A160 160 0 0 1 343.9 343.9 A160 160 0 0 1 256.1 343.9 A160 160 0 0 1 256.1 256.1 Z';

export function venn(c, { classe = '', iris = false, attrs = '', libelles = true, boutons = false } = {}) {
  return html`<div class="venn ${classe}"${brut(attrs ? ' ' + attrs : '')}>
  <svg class="venn-svg" viewBox="0 0 600 600" aria-hidden="true" focusable="false">
    ${CERCLES.map(([k, x, y]) => html`<g class="venn-ecart" data-cle="${k}"><g class="venn-cercle" data-cle="${k}"><g class="venn-flotte" data-cle="${k}"><circle class="venn-fond" cx="${x}" cy="${y}" r="160"/><circle class="venn-trait" cx="${x}" cy="${y}" r="160" pathLength="1"/></g></g></g>`)}
    <path class="venn-centre"${iris ? brut(' data-iris-centre="disque"') : ''} d="${CENTRE}"/>
    <text class="venn-mot" x="300" y="309" text-anchor="middle">IKIGAI</text>
  </svg>
  ${libelles ? html`<ul class="venn-libelles">
    ${CERCLES.map(([k]) => boutons
      ? html`<li class="venn-libelle venn-libelle--${k}"><button type="button" class="venn-bouton" data-cle="${k}" aria-pressed="false"><strong>${c.t('accueil.methodeCercles.' + k)}</strong><span>${c.t('accueil.methodeCercles.' + k + 'Sous')}</span></button></li>`
      : html`<li class="venn-libelle venn-libelle--${k}"><strong>${c.t('accueil.methodeCercles.' + k)}</strong><span>${c.t('accueil.methodeCercles.' + k + 'Sous')}</span></li>`)}
  </ul>` : ''}
</div>`;
}

/* Les trois cercles du logo (contour, plein, plein doublé d'un contour). */
export const troisCercles = (classe = '') => html`<span class="trois-cercles ${classe}" aria-hidden="true"><i class="tc tc-1"></i><i class="tc tc-2"></i><i class="tc tc-3"><b></b></i></span>`;

export const surtitre = (texte) => html`<p class="surtitre"><span class="surtitre-point" aria-hidden="true"></span>${texte}</p>`;
