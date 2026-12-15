// ---------- 1. RÉGLAGES ----------
const LIKES_MINIMUM = 3;      // likes nécessaires pour trouver un style
const NOMBRE_TENUES = 4;      // tenues proposées à l'écran 05
const DISTANCE_SWIPE = 90;    // pixels à parcourir pour valider un swipe
const VITESSE_SWIPE = 0.5;    // un geste court mais rapide compte aussi (px/ms)
const DUREE_SORTIE = 280;     // durée de sortie d'une carte (ms)

// ---------- 2. ÉTAT ----------
let cartes = CARTES;          // paquet en cours
let indexCarte = 0;
let likes = [];
let gardees = new Set();      // images des tenues gardées avec le cœur
let ecranActuel = "bienvenue";
let avantInscription = "tenues";
let avantRecherche = "accueil-neutre";
let filtreRecherche = "tout";  // "tout", "tenues" ou "pieces"
let carteEnSortie = false;
let minuterie = null;
let minuterieMessage = null;

// ---------- 3. RACCOURCIS ----------
const $ = (id) => document.getElementById(id);
const pile = $("pile");

// Crée un élément : creer("p", "petit", "Bonjour")
function creer(balise, classe = "", texte = "") {
  const el = document.createElement(balise);
  el.className = classe;
  el.textContent = texte;
  return el;
}

function creerImage(fichier, alt = "") {
  const img = creer("img");
  img.src = "Images/cartes/" + fichier;
  img.alt = alt;
  img.draggable = false;
  return img;
}

function creerIcone(nom) {
  const modele = document.createElement("template");
  modele.innerHTML = `<svg aria-hidden="true"><use href="#i-${nom}"/></svg>`;
  return modele.content.firstChild;
}

// ---------- 4. TEXTES ----------
document.documentElement.lang = LANGUE;
document.querySelectorAll("[data-texte]").forEach((el) => { el.textContent = t(el.dataset.texte); });
document.querySelectorAll("[data-label]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.label)); });
document.querySelectorAll("[data-placeholder]").forEach((el) => {
  el.placeholder = t(el.dataset.placeholder);
  el.setAttribute("aria-label", el.placeholder);
});

// ---------- 5. NAVIGATION ----------
function allerA(nom) {
  if (nom === "inscription") preparerInscription();
  if (nom === "accueil-perso") afficherAccueilPerso();
  if (nom === "recherche") ouvrirRecherche();
  $("ecran-" + ecranActuel).classList.remove("actif");
  ecranActuel = nom;
  const ecran = $("ecran-" + nom);
  ecran.classList.add("actif");
  ecran.querySelectorAll(".defile").forEach((zone) => { zone.scrollTop = 0; });
  ecran.querySelector("h1").focus({ preventScroll: true });
}

function afficherMessage(texte) {
  clearTimeout(minuterieMessage);
  $("message").textContent = texte;
  $("message").classList.add("visible");
  minuterieMessage = setTimeout(() => $("message").classList.remove("visible"), 1800);
}

// ---------- 6. SWIPE : AFFICHAGE ----------
function demarrerSwipe(paquet) {
  clearTimeout(minuterie); // oublie une animation restée en cours
  carteEnSortie = false;
  if (paquet === CARTES) likes = [];
  cartes = paquet;
  indexCarte = 0;
  allerA("swipe");
  afficherPile();
}

function creerCarte(carte) {
  const el = creer("article", "carte");
  const etiquettes = creer("div", "etiquettes");
  etiquettes.append(
    creer("span", "etiquette", t(carte.tenue ? "swipe.tenue" : "swipe.piece")),
    creer("span", "etiquette", t("nom." + carte.styles[0]))
  );
  el.append(
    creerImage(carte.image),
    etiquettes,
    creer("h2", "sous-titre", carte.nom),
    creer("p", "petit", carte.detail),
    creer("span", "tampon tampon-oui", t("swipe.oui")),
    creer("span", "tampon tampon-non", t("swipe.non"))
  );
  el.querySelectorAll(".tampon").forEach((tampon) => tampon.setAttribute("aria-hidden", "true"));
  return el;
}

// Affiche la carte du moment et les deux suivantes, derrière elle
function afficherPile() {
  pile.replaceChildren();
  cartes.slice(indexCarte, indexCarte + 3).reverse().forEach((carte) => pile.append(creerCarte(carte)));
  Array.from(pile.children).reverse().forEach((el, rang) => {
    el.style.setProperty("--rang", rang);
    if (rang > 0) el.setAttribute("aria-hidden", "true");
  });
  if (pile.lastElementChild) activerGeste(pile.lastElementChild);

  const total = cartes.length;
  $("progression-remplie").style.width = (indexCarte / total) * 100 + "%";
  $("progression").setAttribute("aria-valuemax", total);
  $("progression").setAttribute("aria-valuenow", indexCarte);
  $("compteur").textContent = Math.min(indexCarte + 1, total) + "/" + total;
  if (cartes[indexCarte]) $("annonce").textContent = cartes[indexCarte].nom;
}

// ---------- 7. SWIPE : GESTE ----------
function activerGeste(el) {
  let departX = 0;
  let departTemps = 0;
  let dx = 0;
  let enCours = false;

  el.addEventListener("pointerdown", (e) => {
    if (carteEnSortie || !e.isPrimary) return;
    enCours = true;
    departX = e.clientX;
    departTemps = performance.now();
    dx = 0;
    el.setPointerCapture(e.pointerId);
    el.classList.add("en-main");
  });

  el.addEventListener("pointermove", (e) => {
    if (!enCours) return;
    dx = e.clientX - departX;
    el.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
    el.style.setProperty("--oui", Math.max(0, Math.min(1, dx / DISTANCE_SWIPE)));
    el.style.setProperty("--non", Math.max(0, Math.min(1, -dx / DISTANCE_SWIPE)));
  });

  function relacher(annule) {
    if (!enCours) return;
    enCours = false;
    el.classList.remove("en-main");
    const vitesse = Math.abs(dx) / Math.max(1, performance.now() - departTemps);
    const valide = Math.abs(dx) > DISTANCE_SWIPE || (Math.abs(dx) > 30 && vitesse > VITESSE_SWIPE);

    if (valide && !annule) {
      repondre(dx > 0);
    } else {
      el.style.transform = "";
      el.style.setProperty("--oui", 0);
      el.style.setProperty("--non", 0);
    }
  }
  el.addEventListener("pointerup", () => relacher(false));
  el.addEventListener("pointercancel", () => relacher(true));
}

// ---------- 8. SWIPE : RÉPONSE ----------
function repondre(aime) {
  const el = pile.lastElementChild;
  if (carteEnSortie || !el) return;
  carteEnSortie = true;

  const carte = cartes[indexCarte];
  likes = likes.filter((c) => c !== carte); // une carte revue ne compte qu'une fois
  if (aime) likes.push(carte);
  el.style.setProperty(aime ? "--oui" : "--non", 1);
  el.style.transform = `translateX(${aime ? 130 : -130}%) rotate(${aime ? 18 : -18}deg)`;

  minuterie = setTimeout(() => {
    carteEnSortie = false;
    if (ecranActuel !== "swipe") return; // la personne est revenue en arrière
    indexCarte++;
    afficherPile();
    if (indexCarte >= cartes.length) terminerSwipe();
  }, DUREE_SORTIE);
}

function terminerSwipe() {
  if (likes.length < LIKES_MINIMUM) return allerA("perdu");
  afficherStyle();
  afficherTenues();
  afficherRevelation();
  allerA("revelation");
}

// ---------- 8 bis. RÉVÉLATION ----------
// Place finale des vêtements autour du titre : x et y en % de l'écran depuis le centre, r en degrés
const PLACES = [
  { x: -34, y: -33, r: -12 }, { x: 33, y: 27, r: 10 }, { x: 34, y: -31, r: 9 },
  { x: -33, y: 28, r: -8 },   { x: 0, y: -37, r: 4 },  { x: 0, y: 29, r: -4 }
];

// L'animation est dans style.css (partie 10 bis). Ici on prépare les vêtements likés et le rythme.
function afficherRevelation() {
  const vedettes = likes.slice(-PLACES.length);
  $("envol").replaceChildren(...vedettes.map((carte, i) => {
    const el = creer("div", "envol-carte");
    const { x, y, r } = PLACES[i];
    el.style.cssText = `--x:${x}cqw; --y:${y}cqh; --r:${r}deg; --i:${i}`;
    const flotte = creer("div");
    flotte.append(creerImage(carte.image));
    el.append(flotte);
    return el;
  }));
  $("revelation-compte").textContent = t("revelation.compte", { n: likes.length });
  $("revelation-titre").setAttribute("aria-label", t("revelation.titre").replaceAll("|", " "));
  $("revelation-titre").replaceChildren(...t("revelation.titre").split("|").map((ligne, i) => {
    const masque = creer("span", "ligne");
    const texte = creer("span", "", ligne);
    texte.style.setProperty("--i", i);
    masque.append(texte);
    return masque;
  }));
  // Les couleurs arrivent quand tous les vêtements sont passés
  $("ecran-revelation").style.setProperty("--depart", 0.5 + vedettes.length * 0.24 + "s");
}

// Toucher l'écran : on va directement à la fin de l'animation
$("ecran-revelation").addEventListener("click", (e) => {
  if (e.target.closest("button")) return;
  $("ecran-revelation").getAnimations({ subtree: true }).forEach((a) => {
    if (a.effect.getTiming().iterations !== Infinity) a.finish();
  });
});

// ---------- 9. CALCUL DU STYLE ----------
// Premier style d'une carte likée : 2 points. Style secondaire : 1 point.
// Renvoie [{ style, part }], du plus fort au plus faible. Les parts font 100 au total.
function calculerProfil() {
  const points = {};
  likes.forEach((carte) => carte.styles.forEach((style, i) => {
    points[style] = (points[style] || 0) + (i === 0 ? 2 : 1);
  }));
  const total = Object.values(points).reduce((a, b) => a + b, 0);
  const profil = Object.entries(points)
    .map(([style, p]) => ({ style, exact: (p / total) * 100, part: Math.floor((p / total) * 100) }))
    .sort((a, b) => b.exact - a.exact);

  // Les points perdus à l'arrondi vont aux plus grands restes
  let reste = 100 - profil.reduce((somme, s) => somme + s.part, 0);
  [...profil].sort((a, b) => (b.exact - b.part) - (a.exact - a.part))
    .forEach((s) => { if (reste-- > 0) s.part++; });
  return profil;
}

function phraseStyle(profil) {
  const a = t("nom." + profil[0].style);
  if (profil.length === 1) return t("style.un", { a });
  const b = t("nom." + profil[1].style);
  const serre = profil[0].exact - profil[1].exact < 8;
  return t(serre ? "style.partage" : "style.deux", { a, b });
}

// ---------- 10. ÉCRAN 04 : TON STYLE ----------
function afficherStyle() {
  const profil = calculerProfil();
  $("style-titre").textContent = phraseStyle(profil);
  $("style-detail").textContent = likes.length < 5 ? t("style.debut") : t("style.sur", { n: likes.length });

  $("style-vignettes").replaceChildren(...likes.slice(-3).map((c) => creerImage(c.image, c.nom)));

  $("style-barres").replaceChildren(...profil.slice(0, 3).map(({ style, part }) => {
    const ligne = creer("div", "barre-style");
    const fond = creer("div", "barre-fond");
    const rempli = creer("div");
    rempli.style.width = part + "%";
    fond.append(rempli);
    ligne.append(creer("span", "", t("nom." + style)), creer("span", "compteur", part + "%"), fond);
    return ligne;
  }));

  // Les 5 couleurs les plus présentes dans les likes
  const nombre = {};
  likes.forEach((c) => c.couleurs.forEach((nom) => { nombre[nom] = (nombre[nom] || 0) + 1; }));
  const top = Object.keys(nombre).sort((a, b) => nombre[b] - nombre[a]).slice(0, 5);
  $("style-couleurs").replaceChildren(...top.map((nom) => {
    const rond = creer("span");
    rond.style.background = COULEURS[nom];
    rond.setAttribute("role", "img");
    rond.setAttribute("aria-label", nom);
    return rond;
  }));
}

// ---------- 11. ÉCRAN 05 : TENUES ----------
// Note chaque tenue selon le profil, puis garde les mieux notées
function choisirTenues() {
  const part = Object.fromEntries(calculerProfil().map((s) => [s.style, s.exact]));
  const note = (tenue) => (part[tenue.styles[0]] || 0) * 2 + (part[tenue.styles[1]] || 0);
  return [...TENUES].sort((a, b) => note(b) - note(a)).slice(0, NOMBRE_TENUES).map((tenue) => {
    const raison = [...tenue.styles].sort((a, b) => (part[b] || 0) - (part[a] || 0))[0];
    return { ...tenue, raison: part[raison] ? t("tenues.raison", { a: t("nom." + raison) }) : t("tenues.autre") };
  });
}

function creerTenue(tenue) {
  const el = creer("article", "tenue");
  const coeur = creer("button", "coeur");
  coeur.setAttribute("aria-label", t("commun.enregistrer") + " : " + tenue.nom);
  coeur.setAttribute("aria-pressed", gardees.has(tenue.image));
  coeur.append(creerIcone("coeur"));
  coeur.addEventListener("click", () => {
    if (!gardees.delete(tenue.image)) gardees.add(tenue.image);
    coeur.setAttribute("aria-pressed", gardees.has(tenue.image));
  });
  el.append(coeur, creerImage(tenue.image), creer("h2", "", tenue.nom), creer("p", "", tenue.raison));
  return el;
}

function afficherTenues() {
  $("grille-tenues").replaceChildren(...choisirTenues().map(creerTenue));
}

// ---------- 12. INSCRIPTION ----------
function preparerInscription() {
  avantInscription = ecranActuel;
  const styleTrouve = likes.length >= LIKES_MINIMUM;
  $("inscription-titre").textContent = t(styleTrouve ? "inscription.titre" : "inscription.titreNeutre");
}

function quitterInscription() {
  $("formulaire").reset();
  allerA(likes.length >= LIKES_MINIMUM ? "accueil-perso" : "accueil-neutre");
}

// ---------- 13. ACCUEILS ----------
function afficherFiltres(id, noms) {
  $(id).replaceChildren(...noms.map((nom, i) => {
    const bouton = creer("button", "filtre" + (i === 0 ? " filtre-actif" : ""), nom);
    if (i > 0) bouton.addEventListener("click", () => afficherMessage(t("commun.horsPrototype")));
    return bouton;
  }));
}

function afficherAccueilPerso() {
  const styles = calculerProfil().slice(0, 2).map((s) => t("nom." + s.style));
  afficherFiltres("filtres-perso", [t("accueil.pourToi"), ...styles, t("accueil.tenues")]);
  $("fil-perso").replaceChildren(...choisirTenues().map(creerTenue));
}

afficherFiltres("filtres-neutre", [t("accueil.tendances"), t("accueil.selfies"), t("accueil.tenues")]);
$("fil-neutre").replaceChildren(...["reco_robe.jpg", "reco_cuir_jean.jpg", "reco_satin.jpg"].map((image) =>
  creerTenue({ ...TENUES.find((x) => x.image === image), raison: t("accueil.tendance") })
));

document.querySelectorAll(".navigation").forEach((nav) => {
  ["communaute", "calendrier", "ajouter", "style", "garderobe"].forEach((nom, i) => {
    const bouton = creer("button", nom === "ajouter" ? "nav-plus" : "");
    bouton.append(creerIcone(nom === "ajouter" ? "plus" : nom));
    if (i === 0) {
      bouton.setAttribute("aria-current", "page");
      bouton.append(creer("span", "", t("nav." + nom)));
    } else {
      bouton.setAttribute("aria-label", t("nav." + nom));
      bouton.addEventListener("click", () => afficherMessage(t("commun.horsPrototype")));
    }
    nav.append(bouton);
  });
});

// ---------- 14. RECHERCHE DE STYLE ----------
const champ = $("champ-recherche");
const toutesLesPieces = [...TENUES, ...CARTES, ...CARTES_PLUS];

// "Bohème" et "boheme" doivent donner le même résultat
function simplifier(texte) {
  return texte.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

// Tous les mots qui permettent de trouver un article
function motsDe(article) {
  return simplifier([
    article.nom, article.detail,
    ...article.styles.map((s) => t("nom." + s) + " " + STYLES[s].mots),
    ...article.couleurs.map((c) => t("couleur." + c))
  ].join(" ")).split(/[^a-z0-9]+/);
}

// Chaque mot cherché doit être le début d'un mot de l'article.
// Les articles dont c'est le style principal passent devant.
function chercher(demande) {
  const mots = simplifier(demande).split(/[^a-z0-9]+/).filter(Boolean);
  const principal = (a) => mots.some((m) => simplifier(t("nom." + a.styles[0])).startsWith(m));
  return toutesLesPieces
    .filter((a) => { const index = motsDe(a); return mots.every((m) => index.some((mot) => mot.startsWith(m))); })
    .sort((a, b) => principal(b) - principal(a));
}

function lancerRecherche(texte) {
  champ.value = texte;
  filtreRecherche = "tout";
  afficherRecherche();
  $("recherche-resultats").scrollTop = 0;
}

function creerTuile(style, detail = "") {
  const tuile = creer("button", "tuile");
  const texte = creer("div");
  texte.append(creer("strong", "", t("nom." + style)));
  if (detail) texte.append(creer("span", "compteur", detail));
  tuile.append(creerImage(STYLES[style].image), texte);
  tuile.addEventListener("click", () => lancerRecherche(t("nom." + style)));
  return tuile;
}

// Remet la recherche à zéro et adapte les idées au profil
function ouvrirRecherche() {
  avantRecherche = ecranActuel;
  champ.value = "";
  const zone = $("recherche-profil");

  if (likes.length >= LIKES_MINIMUM) {
    const profil = calculerProfil().slice(0, 2);
    const tuiles = creer("div", "tuiles");
    tuiles.append(...profil.map(({ style, part }) => creerTuile(style, part + "%")));
    zone.replaceChildren(creer("h2", "mini-titre", t("recherche.tonStyle")), tuiles);
  } else {
    // Pas encore de style : on propose le swipe
    const banniere = document.querySelector(".banniere").cloneNode(true);
    const bouton = banniere.querySelector("button");
    bouton.removeAttribute("id");
    bouton.addEventListener("click", () => demarrerSwipe(CARTES));
    zone.replaceChildren(banniere);
  }
  afficherRecherche();
}

function afficherRecherche() {
  const demande = champ.value.trim();
  $("btn-effacer").hidden = !champ.value;
  $("recherche-idees").hidden = !!demande;
  $("recherche-resultats").hidden = !demande;
  if (!demande) return;

  const trouves = chercher(demande);
  const visibles = trouves.filter((a) => filtreRecherche === "tout" || a.tenue === (filtreRecherche === "tenues"));

  $("recherche-filtres").replaceChildren(...[["tout", "recherche.tout"], ["tenues", "accueil.tenues"], ["pieces", "recherche.pieces"]].map(([nom, cle]) => {
    const bouton = creer("button", "filtre" + (nom === filtreRecherche ? " filtre-actif" : ""), t(cle));
    bouton.setAttribute("aria-pressed", nom === filtreRecherche);
    bouton.addEventListener("click", () => { filtreRecherche = nom; afficherRecherche(); });
    return bouton;
  }));
  $("recherche-filtres").hidden = !trouves.length;

  $("recherche-nombre").textContent = !trouves.length ? t("recherche.vide", { q: demande })
    : visibles.length === 1 ? t("recherche.nombreUn") : t("recherche.nombre", { n: visibles.length });

  $("recherche-grille").replaceChildren(...visibles.map((a) =>
    creerTenue({ ...a, raison: a.styles.map((s) => t("nom." + s)).join(", ") })
  ));

  // Aucun résultat : on propose les styles existants
  $("recherche-secours").replaceChildren(...(trouves.length ? [] : Object.keys(STYLES)).map((style) => {
    const bouton = creer("button", "filtre", t("nom." + style));
    bouton.addEventListener("click", () => lancerRecherche(t("nom." + style)));
    return bouton;
  }));
}

$("recherche-styles").replaceChildren(...Object.keys(STYLES).map((style) => creerTuile(style)));
$("recherche-couleurs").replaceChildren(...Object.keys(COULEURS).map((nom) => {
  const rond = creer("button");
  rond.style.background = COULEURS[nom];
  rond.setAttribute("aria-label", t("couleur." + nom));
  rond.addEventListener("click", () => lancerRecherche(t("couleur." + nom)));
  return rond;
}));

champ.addEventListener("input", () => { filtreRecherche = "tout"; afficherRecherche(); });
champ.addEventListener("keydown", (e) => { if (e.key === "Enter") champ.blur(); });
$("btn-effacer").addEventListener("click", () => { champ.value = ""; afficherRecherche(); champ.focus(); });
$("btn-retour-recherche").addEventListener("click", () => allerA(avantRecherche));

// ---------- 15. BOUTONS ET CLAVIER ----------
document.querySelectorAll("[data-vers]").forEach((b) => b.addEventListener("click", () => allerA(b.dataset.vers)));
document.querySelectorAll("[data-encore]").forEach((b) => b.addEventListener("click", () => demarrerSwipe(CARTES_PLUS)));
document.querySelectorAll("[data-hors]").forEach((b) => b.addEventListener("click", () => afficherMessage(t("commun.horsPrototype"))));

$("btn-swiper").addEventListener("click", () => demarrerSwipe(CARTES));
$("btn-banniere").addEventListener("click", () => demarrerSwipe(CARTES));
$("btn-oui").addEventListener("click", () => repondre(true));
$("btn-non").addEventListener("click", () => repondre(false));
$("btn-retour-inscription").addEventListener("click", () => allerA(avantInscription));
$("btn-plus-tard").addEventListener("click", quitterInscription);
$("formulaire").addEventListener("submit", (e) => {
  e.preventDefault(); // prototype : rien n'est envoyé
  quitterInscription();
});

document.addEventListener("keydown", (e) => {
  if (e.repeat || ecranActuel !== "swipe") return;
  if (e.key === "ArrowRight") repondre(true);
  if (e.key === "ArrowLeft") repondre(false);
});
