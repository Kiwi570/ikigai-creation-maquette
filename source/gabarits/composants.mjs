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

export function venn(c, { classe = '', iris = false, attrs = '', libelles = true, boutons = false, photos = null } = {}) {
  /* photos : { aime: '/assets/images/…webp', … } → chaque cercle montre une réalisation dans sa partie propre
     (masque : son disque moins les trois autres). Les copies des cercles dans les masques portent les mêmes
     groupes (.venn-ecart, .vm-cercle) pour suivre l'écart au défilement et la main. Intersections papier, centre jaune. */
  const P = photos ? CERCLES.filter(([k]) => photos[k]) : [];
  const DIR = { aime: [0, -1], talents: [-1, 0], besoin: [1, 0], remunere: [0, 1] };
  const copie = (j, x, y, fill) => html`<g class="venn-ecart" data-cle="${j}"><g class="vm-cercle" data-cle="${j}"><circle cx="${x}" cy="${y}" r="160" fill="${fill}"/></g></g>`;
  const defs = P.length ? html`<defs>${P.map(([k]) => html`<mask id="vm-${k}" maskUnits="userSpaceOnUse" x="-300" y="-300" width="1200" height="1200"><rect x="-300" y="-300" width="1200" height="1200" fill="black"/>${CERCLES.filter(([j]) => j === k).map(([j, x, y]) => copie(j, x, y, 'white'))}${CERCLES.filter(([j]) => j !== k).map(([j, x, y]) => copie(j, x, y, 'black'))}</mask>`)}</defs>
    <g class="venn-photos">${P.map(([k, x, y]) => html`<g mask="url(#vm-${k})"><g class="venn-ecart" data-cle="${k}"><g class="vm-cercle" data-cle="${k}"><image class="venn-photo" data-cle="${k}" href="${photos[k]}" x="${x + DIR[k][0] * 70 - 170}" y="${y + DIR[k][1] * 70 - 170}" width="340" height="340" preserveAspectRatio="xMidYMid slice"/></g></g></g>`)}</g>` : '';
  return html`<div class="venn ${classe}${P.length ? ' venn--photos' : ''}"${brut(attrs ? ' ' + attrs : '')}>
  <svg class="venn-svg" viewBox="0 0 600 600" aria-hidden="true" focusable="false">
    ${defs}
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

/* Type d'une réalisation en milieu de phrase : seule la première lettre passe en minuscule (« aménagement 3D »). */
export const minuscule = (t) => (t ? t.charAt(0).toLowerCase() + t.slice(1) : t);

export const surtitre = (texte) => html`<p class="surtitre"><span class="surtitre-point" aria-hidden="true"></span>${texte}</p>`;

/* Le test « Devrais-je travailler avec Ikigai ? » (textes de résultat du site actuel). Le même sur l'accueil et sur Contact.
   formulaire : adresse du formulaire (même page : '#formulaire' ; autre page : l'adresse de Contact, les choix y sont ajoutés). */
const PROFILS = ['agence', 'societe', 'personne', 'asbl', 'fournisseur', 'autre'];
const BESOINS = ['precis', 'idee', 'rien', 'curieux'];
const RES = ['r100', 'r96', 'r90', 'r82', 'r78', 'r20', 'curieux'];
export function testeur(c, { iris = false, formulaire = '#formulaire', id = 'test', rien } = {}) {
  const ct = c.site.contact;
  return html`<div class="testeur" id="${id}" data-effet="testeur" data-formulaire-cible="${formulaire}">
    <div class="testeur-haut">
      <div class="testeur-anneau"${iris ? brut(' data-iris-centre="disque"') : ''} data-visuel>
        <svg viewBox="0 0 120 120" aria-hidden="true"><circle class="anneau-fond" cx="60" cy="60" r="52"/><circle class="anneau-trait" cx="60" cy="60" r="52" pathLength="1"/></svg>
        <p class="testeur-pourcent" aria-live="polite"><span data-pourcent data-curieux="${c.s('contact.ouverture.curieux')}">0 %</span><small>${c.t('contact.ouverture.anneau')}</small></p>
      </div>
      <div>
        <p class="testeur-etape" data-etape data-modele="${c.s('contact.ouverture.etape')}" data-fin="${c.s('contact.ouverture.resultat')}">${c.t('contact.ouverture.etape', { n: 1 })}</p>
        <p class="testeur-question" data-question data-q1="${c.s('contact.ouverture.q1')}" data-q2="${c.s('contact.ouverture.q2')}" data-merci="${c.s('contact.ouverture.merci')}">${c.t('contact.ouverture.q1')}</p>
      </div>
    </div>
    <ul class="testeur-choix" data-choix-profil>
      ${PROFILS.map((p) => html`<li><button type="button" class="pastille" data-profil="${p}" aria-pressed="false">${c.t('test.profils.' + p)}</button></li>`)}
    </ul>
    <ul class="testeur-choix" data-choix-besoin hidden>
      ${BESOINS.map((b) => html`<li><button type="button" class="pastille" data-besoin="${b}">${c.t('test.besoins.' + b)}</button></li>`)}
    </ul>
    <div class="testeur-resultat" data-resultat hidden>
      ${RES.map((r) => html`<p data-r="${r}" hidden>${c.t('test.resultats.' + r)}</p>`)}
      <p class="testeur-actions">
        <a class="bouton" href="${formulaire}" data-ecrire>${c.t('contact.ouverture.ecrire')}</a>
        <a class="bouton bouton--contour" href="tel:${ct.telephoneLien}">${c.t('contact.ouverture.appeler')}</a>
        <button type="button" class="bouton bouton--contour" data-recommencer>${c.t('contact.ouverture.recommencer')}</button>
        ${rien || c.lien('accueil', { classe: 'lien-simple', texte: c.t('contact.ouverture.rien') })}
      </p>
    </div>
  </div>`;
}
