/* Contact : le test « Devrais-je travailler avec Ikigai ? » en ouverture (textes de résultat repris du site actuel),
   puis le formulaire simulé rempli par le test, et les coordonnées avec un plan schématique de Bruxelles. */
import { html } from '../../outils/gabarit.mjs';
import { img, surtitre } from '../gabarits/composants.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/contact-rencontre-1280.webp' };

const PROFILS = ['agence', 'societe', 'personne', 'asbl', 'fournisseur', 'autre'];
const BESOINS = ['precis', 'idee', 'rien', 'curieux'];
const RES = ['r100', 'r96', 'r90', 'r82', 'r78', 'r20', 'curieux'];

export default (c) => {
  const ct = c.site.contact;
  const itineraire = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Boulevard Général Wahis 14, 1030 Schaerbeek');
  return html`
<section class="ouv ouv-contact ecran" id="debut">
  <div class="ouv-texte">
    ${surtitre(c.t('contact.ouverture.surtitre'))}
    <h1 class="ouv-titre" data-anime="gsap"><span class="l"><span class="li">${c.tb('contact.ouverture.titre')}</span></span></h1>
    <p class="ouv-chapo masque-ecran-tres-bas" data-anime="gsap">${c.t('contact.ouverture.texte')}</p>
    <p class="ouv-actions" data-anime="gsap"><a class="bouton" href="#formulaire" data-action-principale data-survol="magnetique">${c.t('contact.ouverture.ecrire')}</a> <a class="lien-fleche" href="tel:${ct.telephoneLien}">${ct.telephone}</a></p>
    <p class="ouv-info" data-info-cle data-anime="gsap"><span class="point-jaune" aria-hidden="true"></span>${c.t('contact.ouverture.info')}</p>
  </div>
  <div class="testeur" id="test" data-effet="testeur">
    <div class="testeur-haut">
      <div class="testeur-anneau" data-iris-centre="disque" data-visuel>
        <svg viewBox="0 0 120 120" aria-hidden="true"><circle class="anneau-fond" cx="60" cy="60" r="52"/><circle class="anneau-trait" cx="60" cy="60" r="52" pathLength="1"/></svg>
        <p class="testeur-pourcent" aria-live="polite"><span data-pourcent data-curieux="${c.s('contact.ouverture.curieux')}">0 %</span><small>${c.t('contact.ouverture.anneau')}</small></p>
      </div>
      <div>
        <p class="testeur-etape" data-etape data-modele="${c.s('contact.ouverture.etape')}" data-fin="${c.s('contact.ouverture.merci')}">${c.t('contact.ouverture.etape', { n: 1 })}</p>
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
        <a class="bouton" href="#formulaire">${c.t('contact.ouverture.ecrire')}</a>
        <a class="bouton bouton--contour" href="tel:${ct.telephoneLien}">${c.t('contact.ouverture.appeler')}</a>
        <button type="button" class="bouton bouton--contour" data-recommencer>${c.t('contact.ouverture.recommencer')}</button>
        ${c.lien('accueil', { classe: 'lien-simple', texte: c.t('contact.ouverture.rien') })}
      </p>
    </div>
  </div>
</section>

<section class="formulaire-section" id="formulaire">
  <div class="conteneur form-grille">
    <div class="form-tete">
      ${surtitre(c.t('contact.formulaire.surtitre'))}
      <h2 class="titre-section" data-anime="lignes">${c.t('contact.formulaire.titre')}</h2>
      <p data-anime>${c.t('contact.formulaire.texte')}</p>
    </div>
    <form class="formulaire" data-formulaire action="#" method="post" data-anime>
      <div class="champs-2">
        <div class="champ"><label for="f-nom">${c.t('contact.formulaire.nom')}</label><input id="f-nom" name="nom" type="text" autocomplete="name" required></div>
        <div class="champ"><label for="f-societe">${c.t('contact.formulaire.societe')}</label><input id="f-societe" name="societe" type="text" autocomplete="organization"></div>
        <div class="champ"><label for="f-email">${c.t('contact.formulaire.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
        <div class="champ"><label for="f-tel">${c.t('contact.formulaire.telephone')}</label><input id="f-tel" name="telephone" type="tel" autocomplete="tel"></div>
        <div class="champ"><label for="f-profil">${c.t('contact.formulaire.profil')}</label><select id="f-profil" name="profil"><option value=""></option>${PROFILS.map((p) => html`<option value="${p}">${c.s('test.profils.' + p)}</option>`)}</select></div>
        <div class="champ"><label for="f-besoin">${c.t('contact.formulaire.besoin')}</label><select id="f-besoin" name="besoin"><option value=""></option>${BESOINS.map((b) => html`<option value="${b}">${c.s('test.besoins.' + b)}</option>`)}</select></div>
      </div>
      <div class="champ"><label for="f-service">${c.t('contact.formulaire.service')}</label><select id="f-service" name="service"><option value="">${c.s('contact.formulaire.serviceTous')}</option>${c.donnees.services.map((s) => html`<option value="${s.id}">${s.titre}</option>`)}</select></div>
      <div class="champ"><label for="f-message">${c.t('contact.formulaire.message')}</label><textarea id="f-message" name="message" required></textarea></div>
      <div class="champ"><label class="case"><input type="checkbox" name="rgpd" required><span>${c.t('contact.formulaire.rgpd')} <span class="mention-donnees">${c.t('contact.formulaire.rgpdLien')}</span></span></label></div>
      <div class="champ"><label class="case"><input type="checkbox" name="newsletter"><span>${c.t('contact.formulaire.newsletter')}</span></label></div>
      <div class="form-pied"><button type="submit" class="bouton">${c.t('contact.formulaire.envoyer')}</button></div>
      <p data-message-envoi hidden tabindex="-1" data-texte="${c.s('contact.formulaire.simule')}"></p>
    </form>
  </div>
</section>

<section class="coordonnees" id="coordonnees">
  ${img(c, 'grok/contact-rencontre', { classe: 'fin-fond', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="conteneur coord-grille">
    <div class="coord-carte">
      ${surtitre(c.t('contact.coordonnees.surtitre'))}
      <h2 class="titre-section" data-anime="lignes">${c.t('contact.coordonnees.titre')}</h2>
      <dl class="coord-liste">
        <div><dt>${c.t('contact.coordonnees.telephone')}</dt><dd><a href="tel:${ct.telephoneLien}">${ct.telephone}</a></dd></div>
        <div><dt>${c.t('contact.coordonnees.email')}</dt><dd class="email-ligne"><span class="selectionnable" id="email-texte">${ct.email}</span><button type="button" class="copier" data-copier="${ct.email}" data-cible="#email-texte" data-fait="${c.s('commun.copie')}">${c.t('commun.copier')}</button></dd></div>
        <div><dt>${c.t('contact.coordonnees.adresse')}</dt><dd>${ct.adresse}</dd></div>
        <div><dt>${c.t('contact.coordonnees.reseaux')}</dt><dd class="reseaux">${(c.site.reseaux || []).map((r) => html`<a href="${r.url}" target="_blank" rel="noopener">${r.nom}<span class="visuellement-cache"> ${c.s('commun.nouvelOnglet')}</span></a>`)}</dd></div>
      </dl>
      <p class="mention-donnees">${c.t('contact.coordonnees.rdv')}</p>
    </div>
    <figure class="plan" data-visuel>
      <svg viewBox="0 0 520 400" role="img" aria-label="${c.s('contact.coordonnees.carte')}" data-fx="trace">
        <path class="plan-route" d="M30 330 C 140 300, 220 250, 300 180 S 430 70, 500 40" />
        <path class="plan-route" d="M20 120 C 120 150, 220 190, 330 210 S 470 260, 510 300" />
        <path class="plan-canal" d="M60 390 C 120 330, 170 290, 205 230 S 250 120, 300 20" />
        <circle class="plan-zone" cx="392" cy="130" r="62" />
        <path class="plan-ceinture" d="M200 175 L 290 150 L 330 235 L 270 300 L 185 270 Z" />
        <text class="plan-texte" x="222" y="232">Centre</text>
        <text class="plan-texte" x="250" y="44">Canal</text>
        <circle class="plan-point" cx="392" cy="130" r="13" />
        <text class="plan-texte plan-texte--fort" x="338" y="104">Schaerbeek</text>
        <text class="plan-texte" x="300" y="166">Bd Général Wahis</text>
      </svg>
      <figcaption><p>${c.t('contact.coordonnees.carte')} <a class="lien-fleche" href="${itineraire}" target="_blank" rel="noopener">${c.t('contact.coordonnees.itineraire')}<span class="visuellement-cache"> ${c.s('commun.nouvelOnglet')}</span></a></p></figcaption>
    </figure>
  </div>
</section>
`;
};
