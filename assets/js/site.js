/* Ikigai Création · effets propres (direction « La méthode Ikigai »). Le socle gère l'ouverture, le voile
   (forme « quatre »), l'en-tête, le menu, les mesures et la bibliothèque d'effets posée par attributs.
   Effets du plan (data-effet) : cercles-ikigai (accueil, on attrape un cercle), trois-cercles (méthode et valeurs),
   pierres (citation), assemblage (mosaïque des réalisations), testeur (le test, accueil et Contact),
   offre (Services en tiroirs, module offre-a-tiroirs). Le tampon IKIGAI se pose à l'envoi du formulaire. */
import { demarrer, versObjet, quand, suivre, lacher } from './socle/index.js?v=2';
import { init as offreATiroirs } from './modules/offre-a-tiroirs.js?v=2';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const html = document.documentElement;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const anime = () => ['intro', 'voile'].includes(html.dataset.arrivee) && !html.classList.contains('secours');
const ordi = () => window.matchMedia('(min-width: 761px)').matches;
const souris = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const vivantes = []; /* animations d'entrée à arrêter dans l'état final */

/* ---------- Ouverture de chaque page : titre ligne à ligne, surlignage, textes, visuel de la page ---------- */
function departOuverture() {
  const h1 = $('.ouv-titre[data-anime="gsap"]');
  const autres = $$('.ouv [data-anime="gsap"]:not(.ouv-titre)');
  gsap.set('.ouv-titre .li', { yPercent: 115, y: 0 });
  gsap.set(autres, { y: 18, opacity: 0 });
  if ($('.ouv .surligne')) gsap.set('.ouv .surligne', { '--s': 0 });
  if (h1) h1.classList.add('vu');
  autres.forEach((e) => e.classList.add('vu'));
  departVisuel();
}
function animerOuverture(tl, t) {
  tl.to('.ouv-titre .li', { yPercent: 0, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' }, t)
    .to('.ouv [data-anime="gsap"]:not(.ouv-titre)', { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: 'power2.out' }, t + 0.2);
  if ($('.ouv .surligne')) tl.to('.ouv .surligne', { '--s': 1, duration: 0.5, ease: 'power2.inOut' }, t + 0.45);
  animerVisuel(tl, t);
  return tl;
}
function finalOuverture() {
  gsap.set('.ouv-titre .li', { yPercent: 0, y: 0 });
  gsap.set('.ouv [data-anime="gsap"]:not(.ouv-titre)', { y: 0, opacity: 1 });
  if ($('.ouv .surligne')) gsap.set('.ouv .surligne', { '--s': 1 });
  $$('.ouv [data-anime="gsap"]').forEach((e) => e.classList.add('vu'));
  finalVisuel();
}

/* Visuel propre à chaque ouverture. Jamais l'objet d'ouverture lui-même ([data-iris-centre]) avant versObjet. */
const tuilesMobiles = () => $$('.mosaique .tuile:not([data-iris-centre])');
const DISPERSION = [[-60, -40, -7], [70, -50, 6], [40, 30, -5], [90, 10, 8], [-80, 30, 5], [0, 0, 0], [-40, 60, -6]];
function departVisuel() {
  if ($('.venn--accueil')) {
    gsap.set('.venn--accueil .venn-trait', { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.set('.venn--accueil .venn-libelle, .venn--accueil .venn-mot, .venn-aide', { opacity: 0 });
    gsap.set('.venn--accueil .venn-photo', { opacity: 0 });
  }
  if ($('.mosaique')) {
    $$('.mosaique .tuile').forEach((t, i) => { if (!t.hasAttribute('data-iris-centre')) { const [x, y, r] = DISPERSION[i] || [0, 0, 0]; gsap.set(t, { x, y, rotation: r, opacity: 0 }); } });
  }
  if ($('.badge-dix')) gsap.set('.badge-dix', { scale: 0.4, opacity: 0 });
  if ($('.ouv-agence')) gsap.set('.agence-portrait .trois-cercles', { x: -30, opacity: 0 });
  if ($('.ouv .testeur')) gsap.set('.ouv .testeur-choix:not([hidden]) li', { y: 14, opacity: 0 });
}
function animerVisuel(tl, t) {
  if ($('.venn--accueil')) {
    tl.to('.venn--accueil .venn-trait', { strokeDashoffset: 0, duration: 1.0, stagger: 0.08, ease: 'power2.inOut' }, t - 0.1)
      .to('.venn--accueil .venn-photo', { opacity: 1, duration: 0.8, stagger: 0.09, ease: 'power2.out' }, t)
      .to('.venn--accueil .venn-mot', { opacity: 1, duration: 0.3 }, t + 0.1)
      .to('.venn--accueil .venn-libelle', { opacity: 1, duration: 0.4, stagger: 0.05 }, t + 0.3)
      .to('.venn-aide', { opacity: 1, duration: 0.35 }, t + 0.5);
  }
  if ($('.mosaique')) tl.to(tuilesMobiles(), { x: 0, y: 0, rotation: 0, opacity: 1, duration: 0.9, stagger: 0.05, ease: 'power3.out' }, t - 0.05);
  if ($('.badge-dix')) tl.to('.badge-dix', { scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(1.8)' }, t + 0.3);
  if ($('.ouv-agence')) tl.to('.agence-portrait .trois-cercles', { x: 0, opacity: 1, duration: 0.7 }, t + 0.35);
  if ($('.ouv .testeur')) tl.to('.ouv .testeur-choix:not([hidden]) li', { y: 0, opacity: 1, duration: 0.45, stagger: 0.04 }, t + 0.3);
}
function finalVisuel() {
  gsap.set('.venn--accueil .venn-trait', { strokeDasharray: 1, strokeDashoffset: 0 });
  gsap.set('.venn--accueil .venn-libelle, .venn--accueil .venn-mot, .venn-aide, .venn--accueil .venn-photo', { opacity: 1 });
  gsap.set(tuilesMobiles(), { x: 0, y: 0, rotation: 0, opacity: 1 });
  gsap.set('.badge-dix', { scale: 1, opacity: 1 });
  gsap.set('.agence-portrait .trois-cercles', { x: 0, opacity: 1 });
  gsap.set('.testeur-choix li', { y: 0, opacity: 1 });
}

/* ---------- Accueil : les quatre cercles de la méthode (remplis de réalisations) ---------- */
const DIRECTIONS = { aime: [0, -1], talents: [-1, 0], besoin: [1, 0], remunere: [0, 1] };
function cerclesIkigai() {
  const venn = $('.venn--accueil');
  if (!venn) return;
  const svg = $('svg', venn), centre = $('.venn-centre', venn), mot = $('.venn-mot', venn), aide = $('.venn-aide');
  const cles = Object.keys(DIRECTIONS);
  const ecartPrincipal = Object.fromEntries(cles.map((k) => [k, $(`.venn-ecart[data-cle="${k}"]:has(> .venn-cercle)`, venn)]));
  const bouge = Object.fromEntries(cles.map((k) => [k, $$(`.venn-cercle[data-cle="${k}"], .vm-cercle[data-cle="${k}"]`, venn)]));
  const etiquette = Object.fromEntries(cles.map((k) => [k, $(`.venn-libelle--${k}`, venn)]));
  const pos = Object.fromEntries(cles.map((k) => [k, { x: 0, y: 0 }]));
  /* Les étiquettes suivent leur cercle (écart au défilement + main), en pixels. */
  const placerEtiquettes = () => {
    const f = svg.getBoundingClientRect().width / 600;
    cles.forEach((k) => {
      const li = etiquette[k], g = ecartPrincipal[k];
      if (!li || !g) return;
      const x = (+gsap.getProperty(g, 'x') + pos[k].x) * f, y = (+gsap.getProperty(g, 'y') + pos[k].y) * f;
      li.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    });
    if (aide && ecartPrincipal.remunere) aide.classList.toggle('loin', +gsap.getProperty(ecartPrincipal.remunere, 'y') > 3);
  };
  /* Au défilement, les cercles s'écartent : sans les quatre, plus d'ikigai. */
  cles.forEach((k, i) => {
    const [dx, dy] = DIRECTIONS[k];
    gsap.fromTo($$(`.venn-ecart[data-cle="${k}"]`, venn), { x: 0, y: 0 }, { x: dx * 46, y: dy * 46, ease: 'none', onUpdate: i === 0 ? placerEtiquettes : undefined, scrollTrigger: { trigger: '.ouv-accueil', start: 'top top', end: 'bottom top', scrub: 0.5 } });
  });
  gsap.fromTo([centre, mot], { scale: 1, svgOrigin: '300 300' }, { scale: 0.55, svgOrigin: '300 300', ease: 'none', scrollTrigger: { trigger: '.ouv-accueil', start: 'top top', end: 'bottom top', scrub: 0.5 } });

  /* On attrape un cercle : il suit (photo et étiquette comprises), l'ikigai pâlit, puis il revient avec un ressort. */
  const appliquer = () => {
    let d = 0;
    cles.forEach((k) => { gsap.set(bouge[k], { x: pos[k].x, y: pos[k].y }); d = Math.max(d, Math.hypot(pos[k].x, pos[k].y)); });
    const k = Math.max(0, Math.min(1, 1 - (d - 12) / 70));
    gsap.set(centre, { opacity: 0.12 + 0.88 * k });
    if (aide) aide.classList.toggle('sans-quatre', d > 46);
    placerEtiquettes();
  };
  $$('.venn-cercle', venn).forEach((g) => {
    const p = pos[g.dataset.cle];
    let depart = null, echelle = 1;
    g.addEventListener('pointerdown', (e) => {
      if (e.button > 0) return;
      gsap.killTweensOf(p);
      echelle = 600 / Math.max(1, svg.getBoundingClientRect().width);
      depart = { x: e.clientX, y: e.clientY, px: p.x, py: p.y };
      g.classList.add('tire'); venn.classList.add('en-main');
      try { g.setPointerCapture(e.pointerId); } catch {}
    });
    g.addEventListener('pointermove', (e) => {
      if (!depart) return;
      let x = depart.px + (e.clientX - depart.x) * echelle, y = depart.py + (e.clientY - depart.y) * echelle;
      const n = Math.hypot(x, y), max = 150;
      if (n > max) { x *= max / n; y *= max / n; }
      p.x = x; p.y = y;
      appliquer();
    });
    const lacherCercle = () => {
      if (!depart) return;
      depart = null;
      g.classList.remove('tire'); venn.classList.remove('en-main');
      gsap.to(p, { x: 0, y: 0, duration: 1.15, ease: 'elastic.out(1, 0.42)', onUpdate: appliquer, onComplete: appliquer });
    };
    g.addEventListener('pointerup', lacherCercle);
    g.addEventListener('pointercancel', lacherCercle);
    g.addEventListener('lostpointercapture', lacherCercle);
  });
  window.addEventListener('resize', placerEtiquettes, { passive: true });
}

/* ---------- Accueil : réalisations choisies, défilement natif (doigt, molette, clavier) et deux flèches ---------- */
function defilement() {
  $$('[data-defile]').forEach((fen) => {
    const fl = fen.parentElement.querySelector('[data-fleches]');
    if (!fl) return;
    fl.hidden = false;
    const prec = $('[data-prec]', fl), suiv = $('[data-suiv]', fl);
    const pas = () => { const c = $('li', fen); return c ? c.getBoundingClientRect().width + 24 : fen.clientWidth * 0.8; };
    const etat = () => {
      const max = fen.scrollWidth - fen.clientWidth - 2;
      prec.disabled = fen.scrollLeft <= 2; suiv.disabled = fen.scrollLeft >= max;
    };
    prec.addEventListener('click', () => fen.scrollBy({ left: -pas(), behavior: 'smooth' }));
    suiv.addEventListener('click', () => fen.scrollBy({ left: pas(), behavior: 'smooth' }));
    fen.addEventListener('scroll', etat, { passive: true });
    window.addEventListener('resize', etat, { passive: true });
    etat();
  });
}

/* ---------- Accueil : aperçu de l'image d'un métier, qui suit la souris (créé au premier survol) ---------- */
function apercuMetiers() {
  const liste = $('.index-liste');
  if (!liste || !souris()) return;
  let boite = null, image = null, x = null, y = null;
  const creer = () => {
    boite = document.createElement('div');
    boite.className = 'index-apercu';
    boite.setAttribute('aria-hidden', 'true');
    boite.setAttribute('data-audit-ignorer', '');
    image = document.createElement('img');
    image.alt = '';
    boite.appendChild(image);
    document.body.appendChild(boite);
    x = gsap.quickTo(boite, 'x', { duration: 0.45, ease: 'power3' });
    y = gsap.quickTo(boite, 'y', { duration: 0.45, ease: 'power3' });
  };
  liste.addEventListener('pointerover', (e) => {
    const a = e.target.closest('[data-apercu]');
    if (!a || e.pointerType !== 'mouse') return;
    if (!boite) { creer(); gsap.set(boite, { x: e.clientX + 24, y: e.clientY - 90 }); }
    if (image.getAttribute('src') !== a.dataset.apercu) image.src = a.dataset.apercu;
    gsap.to(boite, { opacity: 1, scale: 1, duration: 0.3, overwrite: 'auto' });
  });
  liste.addEventListener('pointermove', (e) => { if (boite && e.pointerType === 'mouse') { x(e.clientX + 24); y(e.clientY - 90); } });
  liste.addEventListener('pointerout', (e) => {
    if (!boite) return;
    const vers = e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('[data-apercu]');
    if (!vers) gsap.to(boite, { opacity: 0, scale: 0.92, duration: 0.25, overwrite: 'auto' });
  });
  window.addEventListener('scroll', () => { if (boite && +getComputedStyle(boite).opacity > 0) gsap.to(boite, { opacity: 0, duration: 0.2, overwrite: 'auto' }); }, { passive: true });
}

/* ---------- Trois cercles du logo qui se remplissent au défilement (méthode, valeurs) ---------- */
function troisCercles() {
  $$('[data-effet="trois-cercles"]').forEach((liste) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: liste, start: 'top 78%', end: 'bottom 52%', scrub: 0.6 } });
    const c1 = $('.ec-1', liste), p2 = $('.ec-2 .ec-plein', liste), p3 = $('.ec-3 .ec-plein', liste), a3 = $('.ec-3 .ec-anneau', liste);
    if (c1) tl.fromTo(c1, { scale: 0.5 }, { scale: 1, duration: 1, ease: 'back.out(2)' }, 0);
    if (p2) tl.fromTo(p2, { scale: 0 }, { scale: 1, duration: 1, ease: 'power2.out' }, 0.8);
    if (p3) tl.fromTo(p3, { scale: 0 }, { scale: 1, duration: 1, ease: 'power2.out' }, 1.6);
    if (a3) tl.fromTo(a3, { x: 0 }, { x: 22, duration: 0.8, ease: 'power2.out' }, 2.4);
  });
}

/* ---------- Citation : les mots se posent comme des pierres ---------- */
function pierres() {
  const mots = $$('.pierre');
  if (!mots.length || !anime()) return;
  gsap.set(mots, { y: -34, opacity: 0, rotation: (i) => ((i % 5) - 2) * 0.8 });
  const a = gsap.to(mots, { y: 0, opacity: 1, rotation: 0, duration: 0.75, stagger: 0.045, ease: 'bounce.out', paused: true });
  vivantes.push(() => a.progress(1));
  ST.create({ trigger: '.pierres', start: 'top 82%', once: true, onEnter: () => a.play() });
}

/* ---------- Réalisations : la mosaïque s'écarte doucement au défilement ---------- */
function assemblage() {
  const tuiles = $$('.mosaique .tuile');
  if (!tuiles.length) return;
  tuiles.forEach((t, i) => {
    gsap.fromTo(t, { yPercent: 0 }, { yPercent: [-8, 6, -14, 10, -4, 4, -10][i] || 0, ease: 'none', scrollTrigger: { trigger: '.ouv-real', start: 'top top', end: 'bottom top', scrub: 0.5 } });
  });
}

/* ---------- Réalisations : filtres et visionneuse (chaque réalisation a son adresse : ?voir=id) ---------- */
function galerie() {
  const grille = $('.grille-real');
  if (!grille) return;
  const items = $$('li[data-categorie]', grille);
  const compte = $('[data-compte]');
  const boutons = $$('button[data-filtre]');
  const plus = $('[data-plus]');
  const textePlus = plus ? plus.textContent : '';
  let filtre = 'tout', deplie = false;
  /* « Tout » montre les quinze premiers, puis les autres sur demande ; un métier montre tous ses projets. */
  const appliquer = (animer) => {
    const visibles = [];
    items.forEach((li) => {
      const ok = filtre === 'tout' ? (deplie || !li.classList.contains('plus')) : li.dataset.categorie === filtre;
      li.classList.toggle('cache', !ok); if (ok) visibles.push(li);
    });
    if (compte) compte.textContent = visibles.length;
    if (plus) { plus.hidden = filtre !== 'tout'; plus.textContent = deplie ? plus.dataset.moins : textePlus; plus.setAttribute('aria-expanded', String(deplie)); }
    return visibles;
  };
  appliquer();
  /* Filet : après un grand saut (ancre, retour), une planche déjà dans l'écran est révélée même si l'observateur l'a manquée. */
  let attente = 0;
  const filet = () => {
    clearTimeout(attente);
    attente = setTimeout(() => {
      const h = window.innerHeight;
      $$('[data-anime="rideau"]:not(.vu)', grille).forEach((f) => {
        const r = f.getBoundingClientRect();
        if (r.height && r.bottom > 0 && r.top < h * 0.9) { f.classList.add('vu'); setTimeout(() => f.classList.add('fx-fini'), 2400); }
      });
    }, 180);
  };
  window.addEventListener('scroll', filet, { passive: true });
  quand('pret', filet);
  boutons.forEach((b) => b.addEventListener('click', () => {
    filtre = b.dataset.filtre;
    boutons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const visibles = appliquer();
    gsap.fromTo(visibles, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.03, overwrite: 'auto' });
    const haut = $('#galerie').getBoundingClientRect().top;
    if (haut < 0) window.scrollTo({ top: window.scrollY + haut - 80, behavior: 'auto' });
    ST && ST.refresh();
  }));
  if (plus) plus.addEventListener('click', () => {
    deplie = !deplie;
    appliquer();
    const nouveaux = items.filter((li) => li.classList.contains('plus') && !li.classList.contains('cache'));
    if (deplie) { gsap.fromTo(nouveaux, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.04, overwrite: 'auto' }); const p = $('button', nouveaux[0]); if (p) p.focus({ preventScroll: true }); }
    ST && ST.refresh();
  });

  const dlg = $('.visionneuse');
  if (!dlg) return;
  let img = null; const scene = $('.vis-scene', dlg), client = $('[data-vis-client]', dlg), type = $('[data-vis-type]', dlg);
  const categorie = $('[data-vis-categorie]', dlg), pareil = $('[data-vis-pareil]', dlg);
  let courant = 0, retour = null;
  const liste = () => items.filter((li) => !li.classList.contains('cache'));
  const montrer = (li) => {
    const l = liste(); courant = Math.max(0, l.indexOf(li));
    const b = $('.real-ouvrir', li);
    if (!img) { img = document.createElement('img'); scene.appendChild(img); }
    img.src = b.dataset.grande; img.alt = b.dataset.alt;
    client.textContent = b.dataset.client; type.textContent = b.dataset.type;
    if (categorie) categorie.textContent = b.dataset.categorieNom || '';
    if (pareil) { const u = new URL(pareil.dataset.base, location.href); if (b.dataset.service) u.searchParams.set('service', b.dataset.service); pareil.href = u.pathname + u.search + u.hash; }
    const u = new URL(location.href); u.searchParams.set('voir', li.dataset.id); history.replaceState(history.state, '', u);
  };
  const ouvrir = (li) => {
    retour = document.activeElement;
    montrer(li);
    if (!dlg.open) { dlg.showModal(); suivre(dlg); html.classList.add('defilement-bloque'); }
    gsap.fromTo(img, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.35 });
  };
  const fermer = () => { if (dlg.open) dlg.close(); };
  dlg.addEventListener('close', () => {
    lacher(dlg); html.classList.remove('defilement-bloque');
    const u = new URL(location.href); u.searchParams.delete('voir'); history.replaceState(history.state, '', u);
    if (retour && retour.focus) retour.focus();
  });
  const pas = (n) => { const l = liste(); if (!l.length) return; montrer(l[(courant + n + l.length) % l.length]); gsap.fromTo(img, { opacity: 0, x: n * 24 }, { opacity: 1, x: 0, duration: 0.3 }); };
  $$('.real-ouvrir', grille).forEach((b) => b.addEventListener('click', () => ouvrir(b.closest('li'))));
  $('[data-vis-fermer]', dlg).addEventListener('click', fermer);
  $('[data-vis-prec]', dlg).addEventListener('click', () => pas(-1));
  $('[data-vis-suiv]', dlg).addEventListener('click', () => pas(1));
  dlg.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') pas(-1); if (e.key === 'ArrowRight') pas(1); });
  let x0 = null;
  $('.vis-scene', dlg).addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  $('.vis-scene', dlg).addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 50) pas(e.clientX < x0 ? 1 : -1); x0 = null; });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) fermer(); });
  const voir = new URLSearchParams(location.search).get('voir');
  if (voir) {
    const li = items.find((x) => x.dataset.id === voir);
    if (li && li.classList.contains('cache')) { deplie = true; appliquer(); }
    if (li) quand('pret', () => setTimeout(() => ouvrir(li), 250));
  }
}

/* ---------- L'agence : toucher un cercle de la méthode l'explique ---------- */
function methodeAgence() {
  const venn = $('.venn--agence');
  if (!venn) return;
  const boutons = $$('.venn-bouton', venn), legende = $('[data-legende-cercle]');
  boutons.forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.cle, deja = b.getAttribute('aria-pressed') === 'true';
    boutons.forEach((x) => x.setAttribute('aria-pressed', String(!deja && x === b)));
    $$('.venn-cercle', venn).forEach((g) => g.classList.toggle('actif', !deja && g.dataset.cle === k));
    $$('.venn-photo', venn).forEach((im) => im.classList.toggle('montre', !deja && im.dataset.cle === k));
    $$('.mi-liste li[data-cle]').forEach((li) => li.classList.toggle('actif', !deja && li.dataset.cle === k));
    if (legende) { let l = {}; try { l = JSON.parse(legende.dataset.legendes); } catch {} legende.textContent = deja ? legende.dataset.vide : (l[k] || ''); }
  }));
}

/* ---------- Contact : le test « Devrais-je travailler avec Ikigai ? » ---------- */
const RESULTATS = {
  agence: { precis: 'r96', idee: 'r90', rien: 'r82' },
  societe: { precis: 'r100', idee: 'r90', rien: 'r82' },
  personne: { precis: 'r100', idee: 'r90', rien: 'r82' },
  asbl: { precis: 'r100', idee: 'r90', rien: 'r82' },
  fournisseur: { precis: 'r78', idee: 'r78', rien: 'r78' },
  autre: { precis: 'r90', idee: 'r90', rien: 'r20' },
};
const POURCENT = { r100: 100, r96: 96, r90: 90, r82: 82, r78: 78, r20: 20 };
function testeur() {
  const t = $('.testeur');
  if (!t) return;
  const trait = $('.anneau-trait', t), chiffre = $('[data-pourcent]', t), etape = $('[data-etape]', t), question = $('[data-question]', t);
  const l1 = $('[data-choix-profil]', t), l2 = $('[data-choix-besoin]', t), res = $('[data-resultat]', t), ecrire = $('[data-ecrire]', t);
  const form = $('#formulaire form');
  const cible = t.dataset.formulaireCible || '#formulaire';
  let profil = null;
  const valeur = { v: 0 };
  const anneau = (pct, texte, vite) => {
    gsap.to(valeur, { v: pct, duration: vite ? 0 : 0.9, ease: 'power3.out', onUpdate: () => {
      trait.style.strokeDashoffset = String(1 - valeur.v / 100);
      chiffre.textContent = texte ?? `${Math.round(valeur.v)} %`;
    } });
  };
  const allerEtape = (n) => {
    etape.textContent = etape.dataset.modele.replace('{n}', n);
    question.textContent = n === 1 ? question.dataset.q1 : question.dataset.q2;
  };
  /* Le formulaire reçoit les choix : sur la même page directement (et « Préciser » s'ouvre), sinon par l'adresse. */
  const transmettre = (b) => {
    if (form) {
      if (form.profil) form.profil.value = profil || '';
      if (form.besoin) form.besoin.value = b || '';
      const d = $('[data-preciser]', form); if (d && (profil || b)) d.open = true;
    } else if (ecrire) {
      const u = new URL(cible, location.href);
      if (profil) u.searchParams.set('profil', profil);
      if (b) u.searchParams.set('besoin', b);
      ecrire.href = u.pathname + u.search + u.hash;
    }
  };
  const choisirProfil = (p, vite) => {
    profil = p;
    $$('button', l1).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.profil === p)));
    l1.hidden = true; l2.hidden = false; res.hidden = true;
    allerEtape(2); anneau(35, null, vite);
    if (!vite) gsap.fromTo($$('li', l2), { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.05 });
    transmettre(null);
  };
  const resultat = (besoin, vite) => {
    const cle = besoin === 'curieux' ? 'curieux' : (RESULTATS[profil] || RESULTATS.autre)[besoin];
    l2.hidden = true; res.hidden = false;
    etape.textContent = etape.dataset.fin; question.textContent = question.dataset.merci;
    $$('[data-r]', res).forEach((p) => { p.hidden = p.dataset.r !== cle; });
    if (cle === 'curieux') anneau(100, chiffre.dataset.curieux, vite); else anneau(POURCENT[cle], null, vite);
    transmettre(besoin);
    if (!vite) gsap.fromTo(res, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 });
  };
  $$('button', l1).forEach((b) => b.addEventListener('click', () => { choisirProfil(b.dataset.profil); $('button', l2).focus({ preventScroll: true }); }));
  $$('button', l2).forEach((b) => b.addEventListener('click', () => { resultat(b.dataset.besoin); $('[data-recommencer]', t).focus({ preventScroll: true }); }));
  $('[data-recommencer]', t).addEventListener('click', () => {
    profil = null; l1.hidden = false; l2.hidden = true; res.hidden = true;
    $$('button', l1).forEach((b) => b.setAttribute('aria-pressed', 'false'));
    allerEtape(1); anneau(0);
    transmettre(null);
    $('button', l1).focus({ preventScroll: true });
  });
  /* Arrivée avec des choix déjà faits (?profil=societe&besoin=precis, depuis le test de l'accueil). */
  const q = new URLSearchParams(location.search), p = q.get('profil'), b = q.get('besoin');
  if (p && RESULTATS[p]) { choisirProfil(p, true); if (b && (b === 'curieux' || RESULTATS[p][b])) resultat(b, true); }
}

/* ---------- Contact : « Préciser » s'ouvre si un champ facultatif est déjà rempli ; tampon IKIGAI à l'envoi ---------- */
function formulaireContact() {
  const f = $('[data-formulaire]');
  if (!f) return;
  const d = $('[data-preciser]', f);
  if (d && $$('select, input', d).some((c) => c.value)) d.open = true;
  const tampon = $('.tampon', f), msg = $('[data-message-envoi]', f);
  f.addEventListener('submit', () => setTimeout(() => {
    if (!tampon || !msg || msg.hidden) return;
    tampon.classList.add('pose');
    gsap.fromTo(tampon, { scale: 2.2, opacity: 0, rotation: -24 }, { scale: 1, opacity: 1, rotation: -12, duration: 0.5, ease: 'back.out(2.2)' });
  }, 0));
}

/* ---------- Contact : copier l'adresse e-mail ---------- */
function copier() {
  $$('[data-copier]').forEach((b) => b.addEventListener('click', async () => {
    const texte = b.dataset.copier;
    try { await navigator.clipboard.writeText(texte); } catch {
      const r = document.createRange(); const s = $(b.dataset.cible); if (s) { r.selectNodeContents(s); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); }
    }
    const avant = b.dataset.libelle || b.textContent;
    b.dataset.libelle = avant;
    b.textContent = b.dataset.fait;
    setTimeout(() => { b.textContent = avant; }, 2200);
  }));
}

demarrer({
  preparer() {
    if (!gsap) return;
    if (anime()) departOuverture();
    cerclesIkigai();
    defilement();
    apercuMetiers();
    troisCercles();
    pierres();
    assemblage();
    galerie();
    methodeAgence();
    testeur();
    formulaireContact();
    copier();
    $$('[data-effet="offre"]').forEach((r) => offreATiroirs(r, { ouvert: 0, unSeul: true, visuels: true }));
  },
  /* Intro (2,3 s) : les trois cercles du logo se rejoignent dans le cercle plein, qui glisse jusqu'à l'objet
     d'ouverture de la page ([data-iris-centre]) ; le panneau s'ouvre en cercle depuis lui, et la page se met en place. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.intro-logo .ic-contour', { xPercent: -80, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.45 }, 0.05)
      .fromTo('.intro-logo .ic-double', { xPercent: 80, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.45 }, 0.05)
      .fromTo('.intro-mot', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.12)
      .fromTo('.ouverture-ligne', { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.3)
      .to('.intro-logo .ic-contour', { left: '35.2%', duration: 0.36, ease: 'power2.in' }, 0.62)
      .to('.intro-logo .ic-double', { left: '35.2%', duration: 0.36, ease: 'power2.in' }, 0.62)
      .to('.intro-mot, .ouverture-ligne', { opacity: 0, y: -8, duration: 0.28, ease: 'power2.in' }, 0.66)
      .to('.intro-logo .ic-contour, .intro-logo .ic-double', { opacity: 0, duration: 0.1 }, 0.96);
    versObjet(tl, { a: 1.0, duree: 0.42, ouverture: 0.72, echelleMax: 3.2 });
    if (anime()) animerOuverture(tl, 1.3);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    finalOuverture();
    vivantes.forEach((f) => f());
  },
  arrivee() {
    if (!gsap || !anime()) return;
    animerOuverture(gsap.timeline({ defaults: { ease: 'power3.out' } }), 0.1);
  },
});
