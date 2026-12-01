/* Contact : le test « Devrais-je travailler avec Ikigai ? » en ouverture (textes de résultat repris du site actuel),
   puis un formulaire court (nom, e-mail, message ; le reste replié et prérempli par le test ou par Services),
   un tampon IKIGAI qui se pose à l'envoi (simulé), et les coordonnées. */
import { html } from '../../outils/gabarit.mjs';
import { img, surtitre, testeur } from '../gabarits/composants.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/contact-rencontre-1280.webp' };

const PROFILS = ['agence', 'societe', 'personne', 'asbl', 'fournisseur', 'autre'];
const BESOINS = ['precis', 'idee', 'rien', 'curieux'];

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
    <p class="ouv-info" data-info-cle data-anime="gsap">${c.t('contact.ouverture.info')}</p>
  </div>
  ${testeur(c, { iris: true })}
</section>

<section class="formulaire-section" id="formulaire">
  <div class="conteneur form-grille">
    <div class="form-tete">
      ${surtitre(c.t('contact.formulaire.surtitre'))}
      <h2 class="titre-section" data-anime="lignes">${c.t('contact.formulaire.titre')}</h2>
      <p data-anime>${c.t('contact.formulaire.texte')}</p>
      <p class="form-direct" data-anime>${c.t('contact.formulaire.direct')} <span class="selectionnable">${ct.email}</span></p>
    </div>
    <form class="formulaire" data-formulaire data-grille="retour" action="#" method="post" data-anime>
      <div class="champs-2">
        <div class="champ"><label for="f-nom">${c.t('contact.formulaire.nom')}</label><input id="f-nom" name="nom" type="text" autocomplete="name" required></div>
        <div class="champ"><label for="f-email">${c.t('contact.formulaire.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
      </div>
      <div class="champ"><label for="f-message">${c.t('contact.formulaire.message')}</label><textarea id="f-message" name="message" required></textarea></div>
      <details class="preciser" data-preciser>
        <summary>${c.t('contact.formulaire.preciser')}</summary>
        <div class="champs-2">
          <div class="champ"><label for="f-societe">${c.t('contact.formulaire.societe')}</label><input id="f-societe" name="societe" type="text" autocomplete="organization"></div>
          <div class="champ"><label for="f-tel">${c.t('contact.formulaire.telephone')}</label><input id="f-tel" name="telephone" type="tel" autocomplete="tel"></div>
          <div class="champ"><label for="f-profil">${c.t('contact.formulaire.profil')}</label><select id="f-profil" name="profil"><option value=""></option>${PROFILS.map((p) => html`<option value="${p}">${c.s('test.profils.' + p)}</option>`)}</select></div>
          <div class="champ"><label for="f-besoin">${c.t('contact.formulaire.besoin')}</label><select id="f-besoin" name="besoin"><option value=""></option>${BESOINS.map((b) => html`<option value="${b}">${c.s('test.besoins.' + b)}</option>`)}</select></div>
        </div>
        <div class="champ"><label for="f-service">${c.t('contact.formulaire.service')}</label><select id="f-service" name="service"><option value="">${c.s('contact.formulaire.serviceTous')}</option>${c.donnees.services.map((s) => html`<option value="${s.id}">${s.titre}</option>`)}</select></div>
      </details>
      <div class="champ"><label class="case"><input type="checkbox" name="rgpd" required><span>${c.t('contact.formulaire.rgpd')} <span class="mention-donnees">${c.t('contact.formulaire.rgpdLien')}</span></span></label></div>
      <div class="champ"><label class="case"><input type="checkbox" name="newsletter"><span>${c.t('contact.formulaire.newsletter')}</span></label></div>
      <div class="form-pied"><button type="submit" class="bouton">${c.t('contact.formulaire.envoyer')}</button></div>
      <div class="envoi-zone">
        <p data-message-envoi hidden tabindex="-1" data-texte="${c.s('contact.formulaire.simule')}"></p>
        <span class="tampon" aria-hidden="true"><b>IKIGAI</b><i>${c.t('contact.formulaire.tampon')}</i></span>
      </div>
    </form>
  </div>
</section>

<section class="coordonnees" id="coordonnees">
  ${img(c, 'grok/contact-rencontre', { classe: 'fin-fond', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="conteneur">
    <div class="coord-carte">
      ${surtitre(c.t('contact.coordonnees.surtitre'))}
      <h2 class="titre-section" data-anime="lignes">${c.t('contact.coordonnees.titre')}</h2>
      <dl class="coord-liste">
        <div><dt>${c.t('contact.coordonnees.telephone')}</dt><dd><a href="tel:${ct.telephoneLien}">${ct.telephone}</a></dd></div>
        <div><dt>${c.t('contact.coordonnees.email')}</dt><dd class="email-ligne"><span class="selectionnable" id="email-texte">${ct.email}</span><button type="button" class="copier" data-copier="${ct.email}" data-cible="#email-texte" data-fait="${c.s('commun.copie')}">${c.t('commun.copier')}</button></dd></div>
        <div><dt>${c.t('contact.coordonnees.adresse')}</dt><dd>${ct.adresse}</dd></div>
        <div><dt>${c.t('contact.coordonnees.reseaux')}</dt><dd class="reseaux">${(c.site.reseaux || []).map((r) => html`<a href="${r.url}" target="_blank" rel="noopener">${r.nom}<span class="visuellement-cache"> ${c.s('commun.nouvelOnglet')}</span></a>`)}</dd></div>
      </dl>
      <p class="coord-actions"><a class="bouton bouton--contour" href="${itineraire}" target="_blank" rel="noopener">${c.t('contact.coordonnees.itineraire')}<span class="visuellement-cache"> ${c.s('commun.nouvelOnglet')}</span></a></p>
      <p class="mention-donnees">${c.t('contact.coordonnees.rdv')}</p>
    </div>
  </div>
</section>
`;
};
