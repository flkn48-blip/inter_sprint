// ---------- 1. RÉGLAGES ----------
const LIKES_MINIMUM = 3;      // likes nécessaires pour trouver un style
const NOMBRE_TENUES = 4;      // tenues proposées à l'écran 05
const DISTANCE_SWIPE = 90;    // pixels à parcourir pour valider un swipe
const VITESSE_SWIPE = 0.5;    // un geste court mais rapide compte aussi (px/ms)
const DUREE_SORTIE = 280;     // durée de sortie d'une carte (ms)

// Personne fictive affichée sur l'accueil après l'inscription
const PRENOM = "Flora";
const PROFIL_COMPLET = 65;    // anneau bleu autour de l'avatar, en %

// ---------- 2. ÉTAT ----------
let genre = null;             // "femme", "homme" ou "tout", choisi avant le swipe
let cartes = CARTES;          // paquet en cours
let indexCarte = 0;
let likes = [];
let gardees = new Set();      // images des tenues gardées avec le cœur
const suivis = new Set();      // pseudos suivis, dans le fil et dans la recherche
let ecranActuel = "bienvenue";
let avantInscription = "tenues";
let montrerGeste = false;     // main animée sur la première carte
let carteEnSortie = false;
let minuterie = null;
let minuterieMessage = null;
let echelle = 1;              // taille de l'iPhone à l'écran (1 = taille réelle)
let tailleReelle = false;

// ---------- 3. RACCOURCIS ----------
const $ = (id) => document.getElementById(id);
const pile = $("pile");
const telephone = $("telephone"); // la classe "invite" y est ajoutée quand la personne n'a pas de compte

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

// Comme creer(), mais *un mot entre étoiles* devient <strong>
function creerTexteFort(balise, classe, texte) {
  const el = creer(balise, classe);
  texte.split("*").forEach((morceau, i) => el.append(i % 2 ? creer("strong", "", morceau) : morceau));
  return el;
}

function horsPrototype() {
  afficherMessage(t("commun.horsPrototype"));
}

// ---------- 4. TEXTES ----------
document.documentElement.lang = LANGUE;
document.title = t("commun.titrePage");
document.querySelectorAll("[data-texte]").forEach((el) => { el.textContent = t(el.dataset.texte); });
document.querySelectorAll("[data-label]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.label)); });
document.querySelectorAll("[data-placeholder]").forEach((el) => {
  el.placeholder = t(el.dataset.placeholder);
  el.setAttribute("aria-label", el.placeholder);
});

// ---------- 5. NAVIGATION ----------
function allerA(nom) {
  if (nom === "inscription") preparerInscription();
  if (nom === "accueil-perso") afficherFil("perso");
  if (nom.startsWith("accueil-")) telephone.classList.toggle("invite", nom === "accueil-neutre");
  fermerMenus();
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
// Paquets de cartes du genre choisi (les deux tant que rien n'est choisi)
function paquetsChoisis() {
  return PAQUETS[genre || "tout"];
}

// encore : true pour les cartes suivantes, sans perdre les likes déjà donnés
function demarrerSwipe(encore = false) {
  if (!genre) return allerA("invitation"); // il faut d'abord choisir
  clearTimeout(minuterie); // oublie une animation restée en cours
  carteEnSortie = false;
  if (!encore) likes = [];
  cartes = encore ? paquetsChoisis().plus : paquetsChoisis().cartes;
  indexCarte = 0;
  montrerGeste = !encore;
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
  if (montrerGeste) ajouterMain(pile.lastElementChild);

  const total = cartes.length;
  $("progression-remplie").style.width = (indexCarte / total) * 100 + "%";
  $("progression").setAttribute("aria-valuemax", total);
  $("progression").setAttribute("aria-valuenow", indexCarte);
  $("compteur").textContent = Math.min(indexCarte + 1, total) + "/" + total;
  if (cartes[indexCarte]) $("annonce").textContent = cartes[indexCarte].nom;
}

// ---------- 7. SWIPE : GESTE ----------
// Sur la toute première carte, une main dessinée montre le geste jusqu'au premier swipe
function ajouterMain(carte) {
  const main = creerIcone("main");
  main.classList.add("main-demo");
  const onde = creer("span", "main-onde");
  onde.setAttribute("aria-hidden", "true");
  carte.append(onde, main);
  carte.classList.add("demo");
}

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
    el.classList.remove("demo");
  });

  el.addEventListener("pointermove", (e) => {
    if (!enCours) return;
    dx = (e.clientX - departX) / echelle;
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
      if (montrerGeste) setTimeout(() => { if (montrerGeste && !enCours) el.classList.add("demo"); }, 900); // pas encore compris : on remontre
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
  montrerGeste = false;
  el.classList.remove("demo");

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
  afficherMonStyle();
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

// ---------- 8 ter. TON STYLE, UN SEUL, AU CENTRE ----------
// Montre seulement le style le plus fort. Les autres n'apparaissent qu'avec les pourcentages.
function afficherMonStyle() {
  const style = calculerProfil()[0].style;
  const look = tenuesClassees()[0]; // les suivantes sont pour l'écran des tenues

  $("mon-style-look").replaceChildren(creerImage(look.image, look.nom));
  $("mon-style-nom").textContent = t("nom." + style);
  $("mon-style-phrase").textContent = t("monStyle." + style);
}

// ---------- 9. CALCUL DU STYLE ----------
// Premier style d'une carte likée : 2 points. Style secondaire : 1 point.
// Renvoie [{ style, part }], du plus fort au plus faible. Les parts font 100 au total.
function calculerProfil() {
  const points = {};
  likes.forEach((carte) => carte.styles.forEach((style, i) => {
    points[style] = (points[style] || 0) + (i === 0 ? 2 : 1);
  }));
  return enPourcentages(Object.entries(points).map(([style, p]) => ({ style, exact: p })));
}

// Les styles montrés à l'écran : les 3 plus forts, dont le total fait 100
function profilAffiche() {
  return enPourcentages(calculerProfil().slice(0, 3));
}

// Trie les styles et transforme leurs valeurs en pourcentages entiers
function enPourcentages(styles) {
  const total = styles.reduce((somme, s) => somme + s.exact, 0);
  const profil = styles
    .map(({ style, exact }) => ({ style, exact: (exact / total) * 100, part: Math.floor((exact / total) * 100) }))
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
  const profil = profilAffiche();
  $("style-titre").textContent = phraseStyle(profil);
  $("style-detail").textContent = likes.length < 5 ? t("style.debut") : t("style.sur", { n: likes.length });

  $("style-vignettes").replaceChildren(...likes.slice(-3).map((c) => creerImage(c.image, c.nom)));

  $("style-barres").replaceChildren(...profil.map(({ style, part }) => {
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
    rond.setAttribute("aria-label", t("couleur." + nom));
    return rond;
  }));
}

// ---------- 11. ÉCRAN 05 : TENUES ----------
// Note chaque tenue selon le profil, puis garde les mieux notées
// Toute la banque, des tenues les plus proches du profil aux plus éloignées.
// La première illustre « Ton style, c'est… », les suivantes sont proposées : rien ne se répète.
function tenuesClassees() {
  const profil = calculerProfil();
  const part = Object.fromEntries(profil.map((s) => [s.style, s.exact]));
  const dominants = profil.slice(0, 2).map((s) => s.style);
  const note = (tenue) => (part[tenue.styles[0]] || 0) * 2 + (part[tenue.styles[1]] || 0)
    + (tenue.styles.some((s) => dominants.includes(s)) ? 1000 : 0) // d'abord les 2 styles dominants
    + (tenue.styles[0] === dominants[0] ? 1000 : tenue.styles[1] === dominants[0] ? 500 : 0);
  return [...paquetsChoisis().tenues].sort((a, b) => note(b) - note(a));
}

function choisirTenues() {
  const part = Object.fromEntries(calculerProfil().map((s) => [s.style, s.exact]));
  const dejaMontrees = [];

  return tenuesClassees().slice(1, NOMBRE_TENUES + 1).map((tenue) => {
    const style = [...tenue.styles].sort((a, b) => (part[b] || 0) - (part[a] || 0))[0];
    if (!part[style]) return { ...tenue, raison: t("tenues.autre") };
    const aimee = likeDuStyle(style, dejaMontrees);
    dejaMontrees.push(aimee);
    return { ...tenue, aimee, raison: t("tenues.raison", { a: t("nom." + style) }) };
  });
}

// Le like qui explique une tenue : une tenue plutôt qu'une pièce, et pas deux fois le même si possible
function likeDuStyle(style, dejaMontrees) {
  const note = (c) => (dejaMontrees.includes(c) ? 0 : 4) + (c.styles[0] === style ? 2 : 0) + (c.tenue ? 1 : 0);
  return likes.filter((c) => c.styles.includes(style)).sort((a, b) => note(b) - note(a))[0];
}

// "Parce que tu aimes le style rock", avec la miniature du like concerné
function creerRaison({ aimee, raison }) {
  if (!aimee) return creer("p", "", raison);
  const el = creer("div", "raison");
  el.append(creerImage(aimee.image, t("tenues.aimee", { a: aimee.nom })), creer("p", "", raison));
  return el;
}

function creerTenue(tenue) {
  const el = creer("article", "tenue");
  const coeur = creer("button", "coeur");
  coeur.setAttribute("aria-label", t("commun.enregistrer") + t("commun.deuxPoints") + tenue.nom);
  coeur.setAttribute("aria-pressed", gardees.has(tenue.image));
  coeur.append(creerIcone("coeur"));
  coeur.addEventListener("click", () => {
    if (!gardees.delete(tenue.image)) gardees.add(tenue.image);
    coeur.setAttribute("aria-pressed", gardees.has(tenue.image));
  });
  el.append(coeur, creerImage(tenue.image), creer("h2", "", tenue.nom), creerRaison(tenue));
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

// Renvoie le premier champ à corriger et le message à afficher, ou undefined si tout est bon
function champManquant() {
  const mdp = $("champ-mdp").value;
  if (!$("champ-email").value.includes("@")) return ["champ-email", "inscription.manqueEmail"];
  if (mdp.length < 6) return ["champ-mdp", "inscription.manqueMdp"];
  if (mdp !== $("champ-mdp2").value) return ["champ-mdp2", "inscription.manqueConfirmer"];
  if (!$("case-conditions").checked) return ["case-conditions", "inscription.manqueConditions"];
}

$("texte-conditions").replaceWith(creerTexteFort("span", "", t("inscription.conditions")));
document.querySelectorAll(".champ-secret button").forEach((oeil) => oeil.addEventListener("click", () => {
  const champ = oeil.previousElementSibling;
  champ.type = champ.type === "password" ? "text" : "password";
  oeil.setAttribute("aria-pressed", champ.type === "text");
}));

// ---------- 13. ACCUEILS (onglet Communauté de l'app) ----------
// Membres fictifs : remplacer par de vrais comptes de démonstration si besoin
const MEMBRES = ["lena.mtl", "noe_archive", "ines.wears", "samvintage", "maya.looks"];
const ARTICLES = [
  { image: "thoughts_1.jpg", titre: "What are you Whering at Lond…" },
  { image: "thoughts_2.jpg", titre: "Welcome to Kemi Alemoru's guest…" },
  { image: "thoughts_3.jpg", titre: "Zooey Gleaves best indie de…" }
];
const FILTRES = [
  { nom: "pourToi" },
  { nom: "selfies" },
  { nom: "styles", choix: ["tout", "parToi", "pourToi", "amis"] },
  { nom: "tenues" },
  { nom: "moodboards" },
  { nom: "pieces", choix: ["tout", "garderobe", "envies", "amis"] }
];
const filtreActif = { perso: "pourToi", neutre: "pourToi" };
const choixActif = { styles: "tout", pieces: "tout" };

function creerAvatar(nom) {
  return creer("span", "avatar-membre", nom[0].toUpperCase());
}

// Petit bouton avec une icône et un nom pour les lecteurs d'écran
function creerAction(icone, label, action = horsPrototype) {
  const bouton = creer("button");
  bouton.append(creerIcone(icone));
  bouton.setAttribute("aria-label", label);
  bouton.addEventListener("click", () => action(bouton));
  return bouton;
}

// Une publication du fil. genre : "style" (stylisé par…), "tenue" ou "piece"
function creerPublication(article, genre, membre, detail) {
  const el = creer("article", "publication");
  const carte = creer("div", "publication-carte");

  const auteur = creer("header", "auteur");
  const avatars = creer("div", genre === "style" ? "avatars avatars-duo" : "avatars");
  avatars.append(creerAvatar(membre));
  if (genre === "style") avatars.append(creerAvatar(PRENOM));
  const textes = creer("div", "auteur-texte");
  const titre = genre === "style" ? t("fil.stylise", { a: membre, b: t("fil.toi") })
    : genre === "piece" ? t("fil.ajoute", { a: membre }) : "*" + membre + "*";
  textes.append(creerTexteFort("p", "", titre), creer("small", "", detail));
  const dejaSuivi = suivis.has(membre);
  const suivre = creer("button", dejaSuivi ? "suivre suivi" : "suivre", t(dejaSuivi ? "fil.suivi" : "fil.suivre"));
  suivre.addEventListener("click", () => {
    const suivi = suivre.classList.toggle("suivi");
    if (suivi) suivis.add(membre);
    else suivis.delete(membre);
    suivre.textContent = t(suivi ? "fil.suivi" : "fil.suivre");
  });
  auteur.append(avatars, textes, suivre);

  carte.append(auteur, creerImage(article.image, article.nom));
  if (genre === "style") {
    const reagir = creer("button", "reagir");
    const emoji = creer("span", "", "🙌");
    emoji.setAttribute("aria-hidden", "true");
    reagir.append(emoji, t("fil.reagir"));
    reagir.addEventListener("click", horsPrototype);
    carte.append(reagir);
  }
  if (genre === "piece") {
    const ajouter = creerAction("ajout-garderobe", t("fil.garderobe"), () => afficherMessage(t("fil.ajoutee")));
    ajouter.className = "ajout-garderobe";
    carte.append(ajouter);
  }

  const actions = creer("div", "publication-actions");
  const coeur = creerAction("coeur", t("commun.enregistrer") + t("commun.deuxPoints") + article.nom, (bouton) => {
    if (!gardees.delete(article.image)) gardees.add(article.image);
    bouton.setAttribute("aria-pressed", gardees.has(article.image));
  });
  coeur.className = "coeur-fil";
  coeur.setAttribute("aria-pressed", gardees.has(article.image));
  actions.append(
    creerAction("moodboard", t("fil.moodboard")), coeur, creer("span", "espace"),
    creerAction("drapeau", t("fil.signaler")), creerAction("envoyer", t("fil.partager"))
  );
  el.append(carte, actions);
  return el;
}

function creerThoughts() {
  const section = creer("section", "thoughts");
  const haut = creer("header");
  const tout = creer("button", "", t("thoughts.tout"));
  tout.append(creerIcone("suite"));
  tout.addEventListener("click", horsPrototype);
  haut.append(creer("h2", "", t("thoughts.titre")), tout);
  const liste = creer("div", "thoughts-liste");
  liste.append(...ARTICLES.map((article) => {
    const bouton = creer("button");
    const img = creerImage(article.image);
    img.src = "Images/accueil/" + article.image;
    bouton.append(img, creer("span", "", article.titre));
    bouton.addEventListener("click", horsPrototype);
    return bouton;
  }));
  section.append(haut, liste);
  return section;
}

// Les publications selon le filtre choisi. Après le swipe, elles suivent le style de la personne.
function publicationsPour(type) {
  const perso = type === "perso";
  const filtre = filtreActif[type];
  const part = perso ? Object.fromEntries(calculerProfil().map((s) => [s.style, s.exact])) : {};
  const note = (a) => (part[a.styles[0]] || 0) * 2 + (part[a.styles[1]] || 0);
  const detail = (a) => {
    if (!perso) return t("fil.tendance");
    const style = [...a.styles].sort((x, y) => (part[y] || 0) - (part[x] || 0))[0];
    return part[style] ? t("fil.raison", { a: t("nom." + style) }) : t("fil.suggere");
  };
  const membre = (i) => MEMBRES[i % MEMBRES.length];

  if (filtre === "pieces") {
    const pieces = [...paquetsChoisis().plus, ...paquetsChoisis().cartes].filter((a) => !a.tenue);
    return pieces.sort((a, b) => note(b) - note(a)).slice(0, 6).map((a, i) => creerPublication(a, "piece", membre(i + 1), detail(a)));
  }
  const tenues = perso ? choisirTenues() : paquetsChoisis().tendances;
  if (filtre === "styles") return perso ? tenues.slice(0, 2).map((a, i) => creerPublication(a, "style", membre(i), detail(a))) : [];
  return tenues.map((a, i) => creerPublication(a, perso && filtre === "pourToi" && i === 0 ? "style" : "tenue", membre(i), detail(a)));
}

function creerFiltres(type) {
  const barre = creer("div", "filtres");
  FILTRES.forEach(({ nom, choix }) => {
    const actif = filtreActif[type] === nom;
    const libelle = t("filtre." + nom) + (choix ? ": " + t("choix." + choixActif[nom]) : "");
    const bouton = creer("button", "filtre" + (actif ? " filtre-actif" : ""), libelle);
    bouton.setAttribute("aria-pressed", actif);
    if (choix) {
      bouton.append(creerIcone("bas"));
      bouton.setAttribute("aria-haspopup", "true");
    }
    bouton.addEventListener("click", (e) => {
      e.stopPropagation();
      const dejaOuvert = !!document.querySelector(".menu-filtre");
      fermerMenus();
      if (nom === "selfies" || nom === "moodboards") return horsPrototype();
      const position = barre.scrollLeft;
      if (!actif) {
        filtreActif[type] = nom;
        afficherFil(type);
      }
      const nouvelle = document.querySelector(`[data-accueil="${type}"] .filtres`);
      nouvelle.scrollLeft = position;
      if (choix && !(actif && dejaOuvert)) ouvrirMenuFiltre(type, nom, choix, nouvelle);
    });
    barre.append(bouton);
  });
  return barre;
}

function ouvrirMenuFiltre(type, nom, choix, barre) {
  const pilule = barre.children[FILTRES.findIndex((f) => f.nom === nom)];
  pilule.scrollIntoView({ block: "nearest", inline: "center" });
  const menu = creer("div", "menu-filtre");
  menu.append(...choix.map((c) => {
    const bouton = creer("button", choixActif[nom] === c ? "choisi" : "", t("choix." + c));
    bouton.addEventListener("click", () => {
      const position = barre.scrollLeft;
      choixActif[nom] = c;
      fermerMenus();
      afficherFil(type);
      const nouvelle = document.querySelector(`[data-accueil="${type}"] .filtres`);
      nouvelle.scrollLeft = position;
      nouvelle.querySelector(".filtre-actif").scrollIntoView({ block: "nearest", inline: "nearest" });
    });
    return bouton;
  }));
  const cadre = barre.parentElement.getBoundingClientRect();
  const place = pilule.getBoundingClientRect();
  menu.style.left = (place.left - cadre.left) / echelle + "px";
  menu.style.top = (place.bottom - cadre.top) / echelle + barre.parentElement.scrollTop + "px";
  menu.style.width = place.width / echelle + "px";
  barre.parentElement.append(menu);
}

function afficherFil(type) {
  const zone = document.querySelector(`[data-accueil="${type}"]`);
  const raccourcis = creer("div", "raccourcis");
  raccourcis.append(...["telecharger", "creer", "planifier", "reviser", "lire"].map((nom) => {
    const bouton = creer("button");
    const rond = creer("span", "raccourci-rond");
    rond.append(creerIcone("raccourci-" + nom));
    bouton.append(rond, t("raccourci." + nom));
    bouton.addEventListener("click", () => ouvrirRaccourci(nom));
    return bouton;
  }));

  const publications = publicationsPour(type);
  // "Par toi" ou "amis" : un nouveau compte n'a encore rien ici
  const nom = filtreActif[type];
  if (["parToi", "amis", "garderobe", "envies"].includes(choixActif[nom])) publications.length = 0;
  if (!publications.length) publications.push(creer("p", "fil-vide", t("fil.vide")));
  if (nom === "pourToi") publications.splice(1, 0, creerThoughts());
  zone.replaceChildren(raccourcis, creerFiltres(type), ...publications);
}

$("accueil-bonjour").textContent = t("accueil.bonjour", { nom: PRENOM });
$("avatar-lettre").textContent = PRENOM[0];
$("avatar-part").textContent = PROFIL_COMPLET + "%";
$("avatar-progres").style.strokeDasharray = PROFIL_COMPLET + " 100";
afficherFil("neutre");

// Barre du bas et menu du bouton +
document.querySelectorAll(".pied").forEach((pied) => {
  const voile = creer("div", "voile");
  const menu = creer("div", "menu-plus");
  menu.append(...["telecharger", "planifier", "creer"].map((nom) => {
    const bouton = creer("button", "", t("raccourci." + nom));
    bouton.addEventListener("click", () => { fermerMenus(); ouvrirRaccourci(nom); });
    return bouton;
  }));
  voile.append(menu);
  voile.addEventListener("click", fermerMenus);

  const nav = creer("nav", "navigation");
  ["communaute", "calendrier", "ajouter", "style", "garderobe"].forEach((nom) => {
    const bouton = creer("button", nom === "ajouter" ? "nav-plus" : "");
    if (nom === "ajouter") {
      bouton.append(creerIcone("plus"));
      bouton.setAttribute("aria-label", t("nav.ajouter"));
      bouton.setAttribute("aria-expanded", "false");
      bouton.addEventListener("click", (e) => {
        e.stopPropagation();
        const ouvrir = !pied.classList.contains("ouvert");
        fermerMenus();
        pied.classList.toggle("ouvert", ouvrir);
        bouton.setAttribute("aria-expanded", ouvrir);
        bouton.setAttribute("aria-label", t(ouvrir ? "nav.fermer" : "nav.ajouter"));
      });
    } else {
      bouton.append(creerIcone("nav-" + nom));
      if (nom === pied.dataset.onglet) {
        bouton.setAttribute("aria-current", "page");
        bouton.append(creer("span", "", t("nav." + nom)));
      } else {
        bouton.setAttribute("aria-label", t("nav." + nom));
        bouton.addEventListener("click", () => ouvrirOnglet(nom)); // onglets.js
      }
    }
    nav.append(bouton);
  });
  pied.append(voile, nav);
});

function fermerMenus() {
  document.querySelectorAll(".menu-filtre").forEach((menu) => menu.remove());
  document.querySelectorAll(".pied.ouvert").forEach((pied) => {
    pied.classList.remove("ouvert");
    const plus = pied.querySelector(".nav-plus");
    plus.setAttribute("aria-expanded", "false");
    plus.setAttribute("aria-label", t("nav.ajouter"));
  });
}
document.addEventListener("click", (e) => { if (!e.target.closest(".menu-filtre, .nav-plus")) fermerMenus(); });

// ---------- 14. BOUTONS ET CLAVIER ----------
document.querySelectorAll("[data-vers]").forEach((b) => b.addEventListener("click", () => allerA(b.dataset.vers)));
document.querySelectorAll("[data-encore]").forEach((b) => b.addEventListener("click", () => demarrerSwipe(true)));
document.querySelectorAll("[data-hors]").forEach((b) => b.addEventListener("click", () => afficherMessage(t("commun.horsPrototype"))));

document.querySelectorAll("[data-connexion]").forEach((b) => b.addEventListener("click", quitterInscription));

$("btn-swiper").addEventListener("click", () => {
  if (!genre) return afficherMessage(t("genre.manque"));
  demarrerSwipe();
});
document.querySelectorAll("[data-genre]").forEach((b) => b.addEventListener("click", () => {
  genre = b.dataset.genre;
  document.querySelectorAll("[data-genre]").forEach((autre) => autre.setAttribute("aria-pressed", autre === b));
  afficherFil("neutre"); // l'accueil sans compte suit aussi ce choix
}));
$("btn-banniere").addEventListener("click", () => demarrerSwipe());
$("btn-oui").addEventListener("click", () => repondre(true));
$("btn-non").addEventListener("click", () => repondre(false));
$("btn-retour-inscription").addEventListener("click", () => allerA(avantInscription));
$("btn-plus-tard").addEventListener("click", quitterInscription);
$("formulaire").addEventListener("submit", (e) => {
  e.preventDefault(); // prototype : rien n'est envoyé
  const manque = champManquant();
  if (manque) {
    $(manque[0]).focus();
    return afficherMessage(t(manque[1]));
  }
  quitterInscription();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") fermerMenus();
  if (e.repeat || ecranActuel !== "swipe") return;
  if (e.key === "ArrowRight") repondre(true);
  if (e.key === "ArrowLeft") repondre(false);
});

// ---------- 15. IPHONE : TAILLE À L'ÉCRAN ----------
// Le téléphone garde ses vraies proportions. Il est seulement réduit s'il dépasse de la fenêtre.
function ajusterIphone() {
  const surTelephone = window.matchMedia("(max-width: 500px)").matches;
  const place = Math.min((window.innerHeight - 32) / 891, (window.innerWidth - 40) / 440);
  echelle = surTelephone || tailleReelle ? 1 : Math.min(1, place);
  $("iphone").style.transform = echelle === 1 ? "" : `scale(${echelle})`;
  document.body.classList.toggle("taille-reelle", tailleReelle);
  $("btn-taille").textContent = t(tailleReelle ? "cadre.ajuster" : "cadre.reel");
  $("btn-taille").hidden = surTelephone || place >= 1; // inutile si tout tient déjà
}
$("btn-taille").addEventListener("click", () => { tailleReelle = !tailleReelle; ajusterIphone(); });
window.addEventListener("resize", ajusterIphone);
ajusterIphone();

// ---------- 16. DÉFILEMENT COMME AU DOIGT ----------
// Au doigt et au trackpad, le défilement est natif. Ici on ajoute deux choses pour la souris :
// glisser le contenu, et faire défiler à la molette même au-dessus de l'en-tête ou du footer.

telephone.addEventListener("wheel", (e) => {
  const rangee = e.target.closest(".rangee");
  if (rangee) return tournerRangee(rangee, e); // onglets.js
  if (e.target.closest(".defile") || ecranActuel === "swipe") return;
  const zone = document.querySelector(".ecran.actif .defile");
  if (zone) zone.scrollTop += e.deltaY;
}, { passive: true });

telephone.addEventListener("pointerdown", (e) => {
  if (e.pointerType !== "mouse" || e.button !== 0 || e.target.closest("input")) return;
  const verticale = e.target.closest(".defile");
  const horizontale = e.target.closest(".filtres, .thoughts-liste, .rangee, .categories, .suggestions");
  if (!verticale && !horizontale) return;

  const depart = { x: e.clientX, y: e.clientY };
  let zone = null; // choisie au premier mouvement, selon sa direction
  let dernier = 0;
  let vitesse = 0;
  let temps = 0;

  function bouger(ev) {
    const dx = ev.clientX - depart.x;
    const dy = ev.clientY - depart.y;
    if (!zone) {
      if (Math.hypot(dx, dy) < 6) return;
      zone = horizontale && Math.abs(dx) > Math.abs(dy) ? horizontale : verticale;
      if (!zone) return finir();
      fermerMenus();
      telephone.classList.add("en-defilement");
      dernier = zone === horizontale ? ev.clientX : ev.clientY;
      temps = ev.timeStamp;
      return;
    }
    const position = zone === horizontale ? ev.clientX : ev.clientY;
    const pas = (dernier - position) / echelle;
    zone[zone === horizontale ? "scrollLeft" : "scrollTop"] += pas;
    vitesse = pas / Math.max(1, ev.timeStamp - temps);
    dernier = position;
    temps = ev.timeStamp;
  }

  function finir(ev) {
    window.removeEventListener("pointermove", bouger);
    window.removeEventListener("pointerup", finir);
    window.removeEventListener("pointercancel", finir);
    if (!zone) return;
    // Le clic qui suit un glissement ne doit pas activer le bouton sous la souris
    const bloquer = (clic) => { clic.stopPropagation(); clic.preventDefault(); };
    window.addEventListener("click", bloquer, { capture: true, once: true });
    setTimeout(() => {
      window.removeEventListener("click", bloquer, { capture: true });
      telephone.classList.remove("en-defilement");
    }, 0);
    if (zone.classList.contains("rangee")) {
      setTimeout(() => centrer(zone, Math.round((zone.scrollLeft + vitesse * 120) / zone.firstChild.offsetWidth)), 0); // onglets.js
      return;
    }
    // Petit élan, sauf si la souris s'est arrêtée avant de lâcher
    if (!ev || ev.timeStamp - temps > 60) return;
    const axe = zone === horizontale ? "scrollLeft" : "scrollTop";
    const cible = zone;
    (function elan() {
      vitesse *= 0.94;
      cible[axe] += vitesse * 16;
      if (Math.abs(vitesse) > 0.03) requestAnimationFrame(elan);
    })();
  }

  window.addEventListener("pointermove", bouger);
  window.addEventListener("pointerup", finir);
  window.addEventListener("pointercancel", finir);
});
