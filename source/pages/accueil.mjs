/* Accueil d'Ikigai Création (direction « La méthode Ikigai »).
   1 ouverture : titre et les quatre cercles de la méthode (on attrape un cercle, il revient)
   2 ruban des dix métiers (mots géants)   3 réalisations choisies (rangée qui glisse au défilement)
   4 Eugène en plein écran   5 index des dix métiers   6 méthode sur fond marine (trois cercles du logo)
   7 le test (premier choix, suite sur Contact)   8 Lola et Saint-Exupéry (les mots se posent comme des pierres)
   9 appel final sur l'esquisse des cercles. */
import { html, brut } from '../../outils/gabarit.mjs';
import { img, venn, troisCercles, surtitre } from '../gabarits/composants.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'realisations/eugene-emballages-1600.webp' };

const PROFILS = ['agence', 'societe', 'personne', 'asbl', 'fournisseur', 'autre'];

export default (c) => {
  const choix = c.donnees.realisations.filter((r) => r.accueil);
  const mots = c.s('accueil.ouverture.titreA');
  return html`
<section class="ouv ouv-accueil ecran" id="debut">
  <div class="ouv-texte">
    ${surtitre(c.t('accueil.ouverture.surtitre'))}
    <h1 class="ouv-titre" data-anime="gsap"><span class="l"><span class="li">${mots}</span></span> <span class="l"><span class="li"><em class="surligne">${c.t('accueil.ouverture.titreMot')}</em></span></span> <span class="l"><span class="li">${c.t('accueil.ouverture.titreB')}</span></span></h1>
    <p class="ouv-chapo masque-ecran-tres-bas" data-anime="gsap">${c.t('accueil.ouverture.texte')}</p>
    <p class="ouv-actions" data-anime="gsap">
      ${c.lien('contact', { ancre: 'formulaire', classe: 'bouton', texte: c.t('accueil.ouverture.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('realisations', { classe: 'lien-fleche masque-ecran-tres-bas', texte: c.t('accueil.ouverture.secondaire') })}
    </p>
    <p class="ouv-info" data-info-cle data-anime="gsap"><span class="point-jaune" aria-hidden="true"></span>${c.t('accueil.ouverture.info')}</p>
  </div>
  <div class="ouv-venn">
    ${venn(c, { classe: 'venn--accueil', iris: true, attrs: 'data-effet="cercles-ikigai" data-grille="manipuler" data-visuel data-boucle-css' })}
    <p class="venn-aide" aria-hidden="true"><span class="aide-souris">${c.t('accueil.ouverture.aide')}</span><span class="aide-tactile">${c.t('accueil.ouverture.aideTactile')}</span><span class="aide-sans">${c.t('accueil.ouverture.sansQuatre')}</span></p>
  </div>
</section>

<section class="metiers" id="metiers" aria-labelledby="metiers-titre">
  <h2 id="metiers-titre" class="visuellement-cache">${c.t('accueil.metiers.titre')}</h2>
  <div class="metiers-ruban" data-fx="mots-geants" data-fx-force="22" aria-hidden="true" data-ruban data-visuel>
    <p data-fx-rangee>${c.t('accueil.metiers.rangee1')}</p>
    <p data-fx-rangee data-sens="-1" class="metiers-italique">${c.t('accueil.metiers.rangee2')}</p>
  </div>
</section>

<section class="choix" id="realisations">
  <div class="conteneur choix-tete">
    <div>
      ${surtitre(c.t('accueil.realisations.surtitre'))}
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.realisations.titre')}</h2>
    </div>
    <div class="choix-intro">
      <p>${c.t('accueil.realisations.texte')}</p>
      ${c.lien('realisations', { classe: 'lien-fleche', texte: c.t('accueil.realisations.tout') })}
    </div>
  </div>
  <div class="choix-fenetre" tabindex="0" role="region" aria-label="${c.s('accueil.realisations.region')}">
    <ul class="choix-piste" data-galerie>
      ${choix.map((r) => html`<li class="choix-carte">
        <a href="${c.url('realisations', '', 'voir=' + r.id)}" data-libelle="${c.libelle('realisations')}">
          ${img(c, r.image, { alt: r.alt, classe: 'choix-media', sizes: '(max-width: 760px) 80vw, 34vw' })}
          <span class="choix-legende"><strong>${r.client}</strong><span>${r.type}</span></span>
        </a>
      </li>`)}
    </ul>
  </div>
</section>

<section class="plein" id="eugene" data-fx="plein-ecran" data-fx-depart="inset(18% 22% 18% 22% round 28px)" style="--fx-longueur: 190svh">
  <div data-collant>
    ${img(c, 'eugene-plein', { alt: c.s('accueil.plein.legende') })}
    <p class="plein-mots" aria-hidden="true"><span data-fx-ecarte="g">${c.t('accueil.plein.mot1')}</span><span data-fx-ecarte="d">${c.t('accueil.plein.mot2')}</span></p>
    <p class="plein-legende" data-fx-apres><span>${c.t('accueil.plein.legende')}</span> ${c.lien('realisations', { params: 'voir=eugene-emballages', classe: 'lien-fleche', texte: c.t('accueil.plein.lien') })}</p>
  </div>
</section>

<section class="index" id="services">
  <div class="conteneur index-grille">
    <div class="index-tete">
      ${surtitre(c.t('accueil.services.surtitre'))}
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.services.titre')}</h2>
      <p data-anime>${c.t('accueil.services.texte')}</p>
      <p data-anime>${c.lien('services', { classe: 'lien-fleche', texte: c.t('accueil.services.tout') })}</p>
    </div>
    <ol class="index-liste" data-anime="cascade">
      ${c.donnees.services.map((s, i) => html`<li>
        <a class="index-lien" href="${c.url('services', s.id)}" data-libelle="${c.libelle('services')}"${s.image ? brut(` data-apercu="${c.donnees.images[s.image] ? '/assets/images/' + (c.donnees.images[s.image].fichiers.find((f) => /-(640|1168)\.webp$/.test(f)) || c.donnees.images[s.image].fichiers[0]) : ''}"`) : ''}>
          <span class="index-num">${String(i + 1).padStart(2, '0')}</span>
          <span class="index-titre">${s.titre}</span>
          <span class="index-court">${s.prestations.slice(0, 2).join(' · ')}</span>
          <span class="index-rond" aria-hidden="true"></span>
        </a>
      </li>`)}
    </ol>
  </div>
</section>

<section class="methode fond-marine" id="methode">
  <div class="conteneur methode-grille">
    <div class="methode-tete">
      ${surtitre(c.t('accueil.methode.surtitre'))}
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.methode.titre')}</h2>
      <p data-anime>${c.lien('agence', { ancre: 'methode', classe: 'lien-fleche', texte: c.t('accueil.methode.lien') })}</p>
    </div>
    <ol class="methode-etapes" data-effet="trois-cercles" data-visuel>
      ${[1, 2, 3].map((n) => html`<li class="etape etape-${n}">
        <span class="etape-cercle ec-${n}" aria-hidden="true"><i class="ec-plein"></i>${n === 3 ? brut('<i class="ec-anneau"></i>') : ''}</span>
        <div><h3>${c.t(`accueil.methode.e${n}Titre`)}</h3><p>${c.t(`accueil.methode.e${n}Texte`)}</p></div>
      </li>`)}
    </ol>
    <p class="methode-fin" data-anime="mots">${c.t('accueil.methode.fin')}</p>
  </div>
</section>

<section class="test" id="test">
  <div class="conteneur test-grille">
    <div class="test-tete">
      ${surtitre(c.t('accueil.test.surtitre'))}
      <h2 class="titre-section" data-anime="lignes">${c.tb('accueil.test.titre')}</h2>
      <p data-anime>${c.t('accueil.test.texte')}</p>
    </div>
    <div class="test-carte" data-effet="anneau-test">
      <svg class="anneau" viewBox="0 0 120 120" aria-hidden="true"><circle class="anneau-fond" cx="60" cy="60" r="52"/><circle class="anneau-trait" cx="60" cy="60" r="52" pathLength="1"/></svg>
      <p class="test-question">${c.t('accueil.test.question')}</p>
      <ul class="test-choix">
        ${PROFILS.map((p) => html`<li>${c.lien('contact', { ancre: 'debut', params: 'profil=' + p, classe: 'pastille', texte: c.t('test.profils.' + p) })}</li>`)}
      </ul>
      <p class="test-suite">${c.t('accueil.test.suite')}</p>
    </div>
  </div>
</section>

<section class="lola" id="lola">
  <div class="conteneur lola-grille">
    <div class="lola-portrait-cadre">
      ${img(c, 'lola', { alt: c.s('accueil.lola.alt'), classe: 'lola-portrait', sizes: '(max-width: 760px) 70vw, 30vw', attrs: 'data-fx="zoom" data-fx-force="12"' })}
      ${troisCercles('lola-cercles')}
    </div>
    <div class="lola-texte">
      ${surtitre(c.t('accueil.lola.surtitre'))}
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.lola.titre')}</h2>
      <p data-anime>${c.t('accueil.lola.texte')}</p>
      <p data-anime>${c.lien('agence', { classe: 'lien-fleche', texte: c.t('accueil.lola.lien') })}</p>
    </div>
  </div>
  <figure class="pierres conteneur" data-effet="pierres">
    <blockquote><p class="pierres-texte">${c.s('accueil.lola.citation').split(' ').map((m) => html`<span class="pierre">${m}</span> `)}</p></blockquote>
    <figcaption>${c.t('accueil.lola.auteur')}</figcaption>
  </figure>
</section>

<section class="fin fin-accueil" id="fin">
  ${img(c, 'grok/appel-esquisse', { classe: 'fin-fond', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="conteneur fin-contenu">
    <div class="fin-carte">
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.fin.titre')}</h2>
      <p data-anime>${c.t('accueil.fin.texte')}</p>
      <p class="fin-actions" data-anime>
        ${c.lien('contact', { ancre: 'formulaire', classe: 'bouton', texte: c.t('accueil.fin.action'), attrs: 'data-survol="magnetique"' })}
        ${c.lien('contact', { classe: 'bouton bouton--contour', texte: c.t('accueil.fin.test') })}
      </p>
    </div>
  </div>
</section>
`;
};
