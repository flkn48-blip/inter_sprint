// Onglets Agenda, Style (Habille-moi) et Garde-robe, d'après les captures de Whering.
// Chargé après script.js : réutilise creer(), creerImage(), creerIcone(), creerAction(), allerA(), t().

// ---------- 1. ÉTAT ----------
const PSEUDO = "@flnk";
const RANGEES = { 2: ["hauts", "bas"], 3: ["hauts", "bas", "chaussures"], 4: ["hauts", "bas", "chaussures", "sacs"] };
const TYPES = ["tout", "accessoires", "sacs", "bas", "chaussures", "hauts"];
const FILTRE_VIDE = { type: "tout", tri: "recent", couleurs: [] };

// Un look : une image toute prête, ou une liste de pièces de GARDE_ROBE
const looks = [{ image: "look_denim.jpg", nom: LANGUE === "en" ? ARTICLES_EN["look_denim.jpg"][0] : "Pull gris, short en jean" }];
const planning = {};            // "2026-12-15" → look
const favoris = new Set();
const cachees = new Set();
const epingles = new Set();     // rangées que les dés ne changent pas

let jourChoisi = aMinuit(new Date());
let moisVu = jourChoisi;
let jourAPlanifier = null;      // jour en attente d'un look, depuis l'agenda
let nombreRangees = 3;
let filtre = { ...FILTRE_VIDE };
let brouillon = null;           // filtre en cours de réglage, avant "Appliquer"
let retourFiltre = "garderobe";
let recherche = "";
let voirFavoris = false;
let voirCachees = false;
let compteurActif = "articles";

const estInvite = () => telephone.classList.contains("invite");
const mesPieces = () => (estInvite() ? [] : GARDE_ROBE); // vide tant que le swipe n'est pas fait
const image = (nom) => GARDE_ROBE.find((piece) => piece.image === nom);

// ---------- 2. ACCÈS AUX ONGLETS ----------
function ouvrirOnglet(nom) {
  jourAPlanifier = null;
  if (nom === "communaute") return allerA(estInvite() ? "accueil-neutre" : "accueil-perso");
  if (nom === "calendrier") ouvrirAgenda(aMinuit(new Date()));
  if (nom === "style") ouvrirHabiller();
  if (nom === "garderobe") ouvrirGardeRobe();
}

// Raccourcis de l'accueil et menu du bouton +
function ouvrirRaccourci(nom) {
  if (nom === "creer") ouvrirOnglet("style");
  else if (nom === "planifier") ouvrirOnglet("calendrier");
  else horsPrototype();
}

// Une image si le look est tout prêt, sinon ses pièces empilées
function creerLook(look) {
  if (look.image) return creerImage(look.image, look.nom);
  const el = creer("div", "look-pieces");
  el.append(...look.pieces.map((piece) => creerImage(piece.image, piece.nom)));
  return el;
}

// ---------- 3. DATES ----------
function aMinuit(date) { return new Date(date.getFullYear(), date.getMonth(), date.getDate()); }
function plusJours(date, n) { return new Date(date.getFullYear(), date.getMonth(), date.getDate() + n); }
function cle(date) { return [date.getFullYear(), date.getMonth() + 1, date.getDate()].join("-"); }
function rangSemaine(date) { return (date.getDay() + 6) % 7; } // lundi = 0
function enLettres(date, options) { return date.toLocaleDateString(LANGUE === "en" ? "en-GB" : LANGUE, options); }
function lookDu(date) { return estInvite() ? undefined : planning[cle(date)]; }

// Exemples : aujourd'hui, dans 2 et 3 jours, et une pièce portée il y a 5 jours
[0, 2, 3].forEach((n) => { planning[cle(plusJours(new Date(), n))] = looks[0]; });
planning[cle(plusJours(new Date(), -5))] = { pieces: [image("botte_noire.jpg")] };

// ---------- 4. AGENDA ----------
function ouvrirAgenda(date) {
  jourChoisi = date;
  afficherAgenda();
  allerA("agenda");
}

function afficherAgenda() {
  const lundi = plusJours(jourChoisi, -rangSemaine(jourChoisi));
  $("semaine").replaceChildren(...[0, 1, 2, 3, 4, 5, 6].map((n) => {
    const date = plusJours(lundi, n);
    const choisi = cle(date) === cle(jourChoisi);
    const bouton = creer("button", choisi ? "choisi" : "");
    bouton.setAttribute("aria-label", enLettres(date, { weekday: "long", day: "numeric", month: "long" }));
    bouton.setAttribute("aria-pressed", choisi);
    bouton.append(
      creer("span", "", enLettres(date, { weekday: "narrow" })),
      creer("b", "", date.getDate()),
      creer("i", lookDu(date) ? "prevu" : "")
    );
    bouton.addEventListener("click", () => {
      jourChoisi = date;
      afficherAgenda();
      $("semaine").children[n].focus({ preventScroll: true });
    });
    return bouton;
  }));

  const look = lookDu(jourChoisi);
  const carte = $("agenda-look");
  carte.classList.toggle("vide", !look);
  if (!look) {
    const planifier = creer("button", "bouton bouton-vert", t("agenda.planifier"));
    planifier.addEventListener("click", () => {
      if (estInvite()) return allerA("inscription");
      jourAPlanifier = jourChoisi;
      ouvrirHabiller();
    });
    carte.replaceChildren(creer("p", "", t("agenda.vide")), planifier);
    return;
  }
  const occasion = creer("button", "agenda-occasion");
  occasion.append(creerIcone("plus"), t("agenda.occasion"));
  occasion.addEventListener("click", horsPrototype);
  const selfie = creerAction("photo", t("agenda.selfie"));
  selfie.className = "agenda-selfie";
  const visuel = creerLook(look);
  visuel.classList.add("agenda-visuel");
  carte.replaceChildren(visuel, selfie, occasion);
}

// ---------- 5. CALENDRIER DU MOIS ----------
function afficherMois() {
  const premier = new Date(moisVu.getFullYear(), moisVu.getMonth(), 1);
  const nombre = new Date(moisVu.getFullYear(), moisVu.getMonth() + 1, 0).getDate();
  const aujourdhui = new Date();
  const ceMois = aujourdhui.getFullYear() === premier.getFullYear() && aujourdhui.getMonth() === premier.getMonth();
  $("mois-nom").textContent = enLettres(premier, { month: "long", year: "numeric" });

  const cases = [];
  for (let n = 0; n < 7; n++) {
    const lettre = creer("span", ceMois && n === rangSemaine(aujourdhui) ? "choisi" : "", enLettres(new Date(2024, 0, 1 + n), { weekday: "narrow" }));
    lettre.setAttribute("aria-hidden", "true");
    cases.push(lettre);
  }
  for (let n = 1; n <= nombre; n++) {
    const date = new Date(moisVu.getFullYear(), moisVu.getMonth(), n);
    const bouton = creer("button", cle(date) === cle(aujourdhui) ? "aujourdhui" : "");
    bouton.setAttribute("aria-label", enLettres(date, { weekday: "long", day: "numeric", month: "long" }));
    bouton.append(creer("b", "", n));
    if (lookDu(date)) bouton.append(creerLook(lookDu(date)));
    if (n === 1) bouton.style.gridColumnStart = rangSemaine(date) + 1;
    bouton.addEventListener("click", () => ouvrirAgenda(date));
    cases.push(bouton);
  }
  $("mois-grille").replaceChildren(...cases);
}

function changerMois(n) {
  moisVu = new Date(moisVu.getFullYear(), moisVu.getMonth() + n, 1);
  afficherMois();
}

$("btn-mois").addEventListener("click", () => { moisVu = jourChoisi; afficherMois(); allerA("mois"); });
$("btn-mois-avant").addEventListener("click", () => changerMois(-1));
$("btn-mois-apres").addEventListener("click", () => changerMois(1));
$("btn-fermer-mois").addEventListener("click", () => allerA("agenda"));
$("btn-fermer-banniere").addEventListener("click", () => $("mois-banniere").remove());

// ---------- 6. STYLE : HABILLE-MOI ----------
const pieceAuCentre = { hauts: "debardeur_brun.jpg", bas: "jean_brut.jpg", chaussures: "botte_noire.jpg", sacs: "sac_papillons.jpg" };

function ouvrirHabiller() {
  allerA("habiller"); // d'abord visible : les rangées ont besoin de leur largeur pour se centrer
  afficherRangees();
}

function afficherRangees() {
  $("rangees").replaceChildren(...RANGEES[nombreRangees].map(creerRangee));
  $("rangees").querySelectorAll(".rangee").forEach((rangee) => {
    const pieces = Array.from(rangee.children);
    centrer(rangee, Math.max(0, pieces.findIndex((p) => p.dataset.image === pieceAuCentre[rangee.dataset.type])), "instant");
  });
  document.querySelectorAll("[data-rangs]").forEach((b) => b.setAttribute("aria-pressed", Number(b.dataset.rangs) === nombreRangees));
}

function creerRangee(type) {
  const bloc = creer("div", "rangee-bloc");
  const rangee = creer("div", "rangee");
  rangee.dataset.type = type;
  // La rangée des sacs accueille aussi les accessoires
  const types = type === "sacs" ? ["sacs", "accessoires"] : [type];
  const pieces = GARDE_ROBE.filter((p) => types.includes(p.type) && !cachees.has(p.image) && bonneCouleur(p));
  if (!pieces.length) {
    bloc.append(creer("p", "fil-vide", t("garderobe.aucun")));
    return bloc;
  }
  rangee.append(...pieces.map((piece, n) => {
    const bouton = creer("button");
    bouton.dataset.image = piece.image;
    bouton.append(creerImage(piece.image, piece.nom));
    bouton.addEventListener("click", () => centrer(rangee, n));
    return bouton;
  }));

  // Quand la rangée s'arrête, la pièce la plus proche vient se placer au centre
  let attente;
  rangee.addEventListener("scroll", () => {
    clearTimeout(attente);
    attente = setTimeout(() => {
      if (!rangee.isConnected || !rangee.clientWidth || telephone.classList.contains("en-defilement")) return;
      const rang = rangAuCentre(rangee);
      pieceAuCentre[type] = pieces[rang].image;
      if (Math.abs(rangee.scrollLeft - rang * rangee.firstChild.offsetWidth) > 2) centrer(rangee, rang);
    }, 110);
  });

  const epingle = creerAction("epingle", t("habiller.epingler"), (bouton) => {
    if (!epingles.delete(type)) epingles.add(type);
    bouton.setAttribute("aria-pressed", epingles.has(type));
  });
  epingle.className = "epingle";
  epingle.setAttribute("aria-pressed", epingles.has(type));
  bloc.append(rangee, epingle);
  return bloc;
}

function rangAuCentre(rangee) {
  const rang = Math.round(rangee.scrollLeft / rangee.firstChild.offsetWidth);
  return Math.max(0, Math.min(rangee.children.length - 1, rang));
}

function centrer(rangee, rang, behavior = "smooth") {
  const borne = Math.max(0, Math.min(rangee.children.length - 1, rang));
  pieceAuCentre[rangee.dataset.type] = rangee.children[borne].dataset.image;
  const doux = behavior === "smooth" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  rangee.scrollTo({ left: borne * rangee.firstChild.offsetWidth, behavior: doux ? "smooth" : "instant" });
}

// Molette au-dessus d'une rangée : une pièce à la fois (appelé par script.js)
let derniereMolette = 0;
function tournerRangee(rangee, e) {
  if (Math.abs(e.deltaX) >= Math.abs(e.deltaY) || e.timeStamp - derniereMolette < 260) return;
  derniereMolette = e.timeStamp;
  centrer(rangee, rangAuCentre(rangee) + Math.sign(e.deltaY));
}

$("btn-des").addEventListener("click", () => {
  $("rangees").querySelectorAll(".rangee").forEach((rangee) => {
    const nombre = rangee.children.length;
    if (epingles.has(rangee.dataset.type) || nombre < 2) return;
    const actuel = rangAuCentre(rangee);
    centrer(rangee, (actuel + 1 + Math.floor(Math.random() * (nombre - 1))) % nombre); // jamais la même
  });
});

document.querySelectorAll("[data-rangs]").forEach((b) => b.addEventListener("click", () => {
  nombreRangees = Number(b.dataset.rangs);
  afficherRangees();
}));

$("btn-sauvegarder").addEventListener("click", () => {
  const pieces = Array.from($("rangees").querySelectorAll(".rangee"), (r) => image(pieceAuCentre[r.dataset.type]));
  if (!pieces.length) return;
  const look = { pieces };
  looks.unshift(look);
  if (!jourAPlanifier) return afficherMessage(t("habiller.sauvegarde"));
  planning[cle(jourAPlanifier)] = look;
  ouvrirAgenda(jourAPlanifier);
  afficherMessage(t("habiller.planifie", { jour: enLettres(jourAPlanifier, { weekday: "long", day: "numeric" }) }));
  jourAPlanifier = null;
});
$("btn-filtre-style").addEventListener("click", () => ouvrirFiltre("habiller"));

// ---------- 7. GARDE-ROBE ----------
function bonneCouleur(piece) {
  return !filtre.couleurs.length || piece.couleurs.some((c) => filtre.couleurs.includes(c));
}

function piecesFiltrees() {
  const mots = simplifier(recherche);
  const pieces = GARDE_ROBE.filter((p) =>
    (filtre.type === "tout" || p.type === filtre.type) && bonneCouleur(p) &&
    (!voirFavoris || favoris.has(p.image)) && cachees.has(p.image) === voirCachees &&
    simplifier(p.nom).includes(mots));
  if (filtre.tri === "ancien") pieces.reverse();
  if (filtre.tri === "plusPorte") pieces.sort((a, b) => b.porte - a.porte);
  if (filtre.tri === "moinsPorte") pieces.sort((a, b) => a.porte - b.porte);
  return pieces;
}

// Recherche sans tenir compte des accents ni des majuscules
function simplifier(texte) {
  return texte.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function ouvrirGardeRobe() {
  const invite = estInvite();
  if (invite) compteurActif = "articles";
  $("profil-nom").textContent = invite ? t("vide.nom") : PRENOM;
  $("profil-pseudo").textContent = invite ? "" : PSEUDO;
  afficherCompteurs();
  afficherContenu();
  allerA("garderobe");
}

function afficherCompteurs() {
  const nombres = estInvite() ? { articles: 0, looks: 0, selfies: 0, lookbooks: 0 }
    : { articles: GARDE_ROBE.length, looks: looks.length, selfies: 0, lookbooks: 1 };
  $("compteurs").replaceChildren(...Object.entries(nombres).map(([nom, n]) => {
    const bouton = creer("button", nom === compteurActif ? "choisi" : "");
    bouton.setAttribute("aria-pressed", nom === compteurActif);
    bouton.append(creer("b", "", n), t("garderobe." + nom));
    bouton.addEventListener("click", () => {
      if (nom === "lookbooks" && n) return horsPrototype();
      compteurActif = nom;
      afficherCompteurs();
      afficherContenu();
    });
    return bouton;
  }));
}

let profilACompleter = true;
function afficherContenu() {
  const zone = $("garderobe-contenu");
  if (compteurActif !== "articles") {
    const liste = compteurActif === "looks" && !estInvite() ? looks : [];
    const grille = creer("div", "garderobe-grille");
    grille.append(...liste.map((look) => {
      const carte = creer("article", "piece piece-look");
      carte.append(creerLook(look));
      return carte;
    }));
    return zone.replaceChildren(liste.length ? grille : creer("p", "fil-vide", t("fil.vide")));
  }

  if (estInvite()) return zone.replaceChildren(creerGardeRobeVide());

  const blocs = [];
  if (profilACompleter) blocs.push(creerBanniereProfil());

  const categories = creer("div", "categories");
  categories.append(...TYPES.map((type) => {
    const bouton = creer("button", filtre.type === type ? "choisi" : "");
    bouton.setAttribute("aria-pressed", filtre.type === type);
    const rond = creer("span");
    const exemple = GARDE_ROBE.find((p) => p.type === (type === "tout" ? "accessoires" : type));
    rond.append(creerImage(exemple.image));
    bouton.append(rond, t("type." + type));
    bouton.addEventListener("click", () => {
      filtre.type = type;
      Array.from(categories.children).forEach((b) => {
        b.classList.toggle("choisi", b === bouton);
        b.setAttribute("aria-pressed", b === bouton);
      });
      afficherGrille();
    });
    return bouton;
  }));

  const outils = creer("div", "garderobe-outils");
  const champ = creer("label");
  const saisie = creer("input");
  saisie.type = "search";
  saisie.value = recherche;
  saisie.placeholder = t("garderobe.rechercher");
  saisie.setAttribute("aria-label", saisie.placeholder);
  saisie.addEventListener("input", () => { recherche = saisie.value; afficherGrille(); });
  champ.append(creerIcone("loupe-pleine"), saisie);
  const favorisBouton = creerAction("coeur", t("garderobe.favoris"), (b) => {
    voirFavoris = !voirFavoris;
    b.setAttribute("aria-pressed", voirFavoris);
    afficherGrille();
  });
  favorisBouton.setAttribute("aria-pressed", voirFavoris);
  const cacheesBouton = creerAction("oeil-barre", t("garderobe.montrer"), (b) => {
    voirCachees = !voirCachees;
    b.setAttribute("aria-pressed", voirCachees);
    afficherGrille();
  });
  cacheesBouton.setAttribute("aria-pressed", voirCachees);
  const filtreBouton = creerAction("reglages", t("garderobe.filtrer"), () => ouvrirFiltre("garderobe"));
  filtreBouton.setAttribute("aria-pressed", filtre.tri !== "recent" || filtre.couleurs.length > 0);
  outils.append(champ, favorisBouton, cacheesBouton, filtreBouton);

  const grille = creer("div", "garderobe-grille");
  grille.id = "garderobe-grille";
  zone.replaceChildren(...blocs, categories, outils, grille);
  afficherGrille();
}

function afficherGrille() {
  const pieces = piecesFiltrees();
  const cartesPieces = pieces.map((piece) => {
    const carte = creer("article", "piece");
    const oeil = creerAction(cachees.has(piece.image) ? "oeil-barre" : "oeil", t("garderobe.cacher") + t("commun.deuxPoints") + piece.nom, () => {
      if (!cachees.delete(piece.image)) cachees.add(piece.image);
      afficherGrille();
    });
    oeil.className = "piece-oeil";
    oeil.setAttribute("aria-pressed", cachees.has(piece.image));
    const coeur = creerAction("coeur", t("garderobe.favori") + t("commun.deuxPoints") + piece.nom, (b) => {
      if (!favoris.delete(piece.image)) favoris.add(piece.image);
      b.setAttribute("aria-pressed", favoris.has(piece.image));
      if (voirFavoris) afficherGrille();
    });
    coeur.className = "piece-coeur";
    coeur.setAttribute("aria-pressed", favoris.has(piece.image));
    carte.append(creerImage(piece.image, piece.nom), oeil, coeur);
    return carte;
  });
  $("garderobe-grille").replaceChildren(...(cartesPieces.length ? cartesPieces : [creer("p", "fil-vide", t("garderobe.aucun"))]));
}

function creerBanniereProfil() {
  const el = creer("div", "completer");
  const textes = creer("button", "completer-texte");
  textes.append(creer("b", "", t("garderobe.completer")), creerTexteFort("span", "", t("garderobe.installation", { n: PROFIL_COMPLET })));
  textes.addEventListener("click", horsPrototype);
  const fermer = creerAction("croix", t("commun.fermer"), () => { profilACompleter = false; el.remove(); });
  el.append(creerIcone("personne"), textes, fermer);
  return el;
}

// Tant que le swipe n'est pas fait : on propose de trouver son style avant d'ajouter des vêtements
function creerGardeRobeVide() {
  const el = creer("div", "garderobe-vide");
  const rond = creer("span", "garderobe-vide-icone");
  rond.append(creerIcone("style"));
  const swiper = creer("button", "bouton bouton-vert", t("vide.swiper"));
  swiper.addEventListener("click", () => demarrerSwipe());
  const ajouter = creer("button", "lien", t("vide.ajouter"));
  ajouter.addEventListener("click", () => allerA("inscription"));
  el.append(rond, creer("h2", "titre", t("vide.titre")), creer("p", "corps", t("vide.detail")), swiper, ajouter);
  return el;
}

$("profil-lettre").textContent = PRENOM[0];
$("profil-part").textContent = PROFIL_COMPLET + "%";
$("profil-progres").style.strokeDasharray = PROFIL_COMPLET + " 100";
$("garderobe-defile").addEventListener("scroll", (e) => {
  $("compteurs").classList.toggle("colle", e.target.scrollTop > (estInvite() ? 167 : 145));
});

// Menu ⋮ : feuille qui monte du bas
function fermerFeuille() {
  if ($("feuille-menu").hidden) return;
  $("feuille-menu").hidden = true;
  $("btn-profil-menu").focus({ preventScroll: true });
}
[["envoyer", "partager"], ["ami", "ami"], ["roue", "roue"], ["aide", "aide"], ["etoile", "etoile"], ["sortie", "sortie"]].forEach(([icone, nom]) => {
  const bouton = creer("button");
  bouton.append(creerIcone(icone), t("menu." + nom));
  bouton.addEventListener("click", () => {
    fermerFeuille();
    if (nom === "sortie") allerA("bienvenue");
    else horsPrototype();
  });
  $("feuille").append(bouton);
});
$("btn-profil-menu").addEventListener("click", () => {
  $("feuille-menu").hidden = false;
  $("feuille").firstChild.focus({ preventScroll: true });
});
$("feuille-menu").addEventListener("click", (e) => { if (e.target === $("feuille-menu")) fermerFeuille(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") fermerFeuille(); });
document.querySelectorAll("[data-onglet-vers]").forEach((b) => b.addEventListener("click", () => ouvrirOnglet(b.dataset.ongletVers)));

// ---------- 8. FILTRE ----------
function ouvrirFiltre(retour) {
  retourFiltre = retour;
  brouillon = { ...filtre, couleurs: [...filtre.couleurs] };
  afficherFiltre();
  allerA("filtre");
}

function afficherFiltre() {
  const pilule = (texte, actif, action) => {
    const bouton = creer("button", "filtre-pilule", texte);
    bouton.append(creerIcone(actif ? "croix" : "plus"));
    bouton.setAttribute("aria-pressed", actif);
    bouton.addEventListener("click", () => { action(); afficherFiltre(); });
    return bouton;
  };
  const section = (titre, ...contenu) => {
    const el = creer("section");
    el.append(creer("h2", "", titre), ...contenu);
    return el;
  };
  const pilules = (...boutons) => { const el = creer("div", "filtre-pilules"); el.append(...boutons); return el; };
  const tri = (nom) => pilule(t("filtrer." + nom), brouillon.tri === nom, () => { brouillon.tri = brouillon.tri === nom ? "recent" : nom; });

  const couleurs = creer("div", "filtre-couleurs");
  couleurs.append(...Object.entries(COULEURS).map(([nom, valeur]) => {
    const bouton = creer("button");
    const rond = creer("span");
    rond.style.background = valeur;
    bouton.append(rond, t("couleur." + nom));
    bouton.setAttribute("aria-pressed", brouillon.couleurs.includes(nom));
    bouton.addEventListener("click", () => {
      brouillon.couleurs = brouillon.couleurs.includes(nom) ? brouillon.couleurs.filter((c) => c !== nom) : [...brouillon.couleurs, nom];
      afficherFiltre();
    });
    return bouton;
  }));

  const inactives = ["emplacement", "statut", "etiquettes"].map((nom) => {
    const bouton = creer("button", "filtre-inactif");
    bouton.append(creer("b", "", t("filtrer." + nom)), creerIcone("suite"), creer("small", "", t(`filtrer.${nom}Detail`)));
    bouton.addEventListener("click", horsPrototype);
    return bouton;
  });

  const position = $("filtre-corps").scrollTop;
  $("filtre-corps").replaceChildren(
    section(t("filtrer.categories"), creer("p", "", t("filtrer.categoriesDetail")),
      pilules(...TYPES.slice(1).map((type) => pilule(t("type." + type), brouillon.type === type, () => { brouillon.type = brouillon.type === type ? "tout" : type; })))),
    section(t("filtrer.trier"),
      creer("h3", "", t("filtrer.ligne")), pilules(tri("recent"), tri("ancien")),
      creer("h3", "", t("filtrer.utilisation")), pilules(tri("plusPorte"), tri("moinsPorte"))),
    section(t("filtrer.couleurs"), couleurs),
    ...inactives
  );
  $("filtre-corps").scrollTop = position;
  const identique = brouillon.type === filtre.type && brouillon.tri === filtre.tri &&
    [...brouillon.couleurs].sort().join() === [...filtre.couleurs].sort().join();
  $("btn-appliquer").disabled = identique;
}

function quitterFiltre() {
  if (retourFiltre === "habiller") return ouvrirHabiller();
  afficherContenu();
  allerA("garderobe");
}
$("btn-fermer-filtre").addEventListener("click", quitterFiltre);
$("btn-reinitialiser").addEventListener("click", () => { brouillon = { ...FILTRE_VIDE, couleurs: [] }; afficherFiltre(); });
$("btn-appliquer").addEventListener("click", () => { filtre = brouillon; compteurActif = "articles"; afficherCompteurs(); quitterFiltre(); });

// ---------- 9. STATISTIQUES ----------
function afficherStats() {
  const pieces = mesPieces();
  const portees = pieces.filter((p) => p.porte > 0);
  const utilisation = pieces.length ? Math.round((portees.length / pieces.length) * 100) : 0;
  const mesLooks = estInvite() ? [] : looks;
  const looksPortes = mesLooks.filter((look) => look.image).length; // le look d'exemple a été porté
  const part = mesLooks.length ? Math.round((looksPortes / mesLooks.length) * 100) : 0;

  const carte = (classe, ...contenu) => { const el = creer("section", "stats-carte " + classe); el.append(...contenu); return el; };
  const titreCompte = (texte, n) => { const el = creer("h2", "", texte); el.append(creer("b", "", n)); return el; };

  const valeur = carte("", creer("h2", "", t("stats.valeur")), creer("p", "stats-valeur", t("stats.montant")));
  const jauge = creer("div", "stats-jauge");
  jauge.style.setProperty("--part", utilisation + "%");
  const usage = carte("", creer("h2", "", t("stats.utilisation")), jauge, creer("p", "stats-valeur", utilisation + "%"));
  const anneau = creer("div", "stats-anneau");
  anneau.style.setProperty("--part", part + "%");
  anneau.append(creer("b", "", part + "%"));
  const tenues = carte("large", anneau, creer("p", "stats-mono", t("stats.portees", { a: looksPortes, b: mesLooks.length })));

  const articles = creer("div", "rangee-vignettes categories");
  articles.append(...pieces.slice(0, 8).map((p) => { const v = creer("div"); v.append(creerImage(p.image, p.nom)); return v; }));
  const nouvelles = creer("div", "rangee-vignettes categories");
  nouvelles.append(...mesLooks.map((look) => { const v = creer("div"); v.append(creerLook(look)); return v; }));

  // Volets colorés
  const volet = (classe, titre, ...contenu) => {
    const el = creer("details", "stats-volet " + classe);
    const haut = creer("summary", "", titre);
    haut.append(creerIcone("bas"));
    const corps = creer("div");
    corps.append(...contenu);
    el.append(haut, corps);
    return el;
  };
  const lignes = TYPES.slice(1).map((type) => {
    const n = pieces.filter((p) => p.type === type).length;
    const ligne = creer("p", "stats-ligne", t("type." + type));
    ligne.append(creer("b", "", n));
    return ligne;
  });
  const favori = [...pieces].sort((a, b) => b.porte - a.porte)[0];
  const jamais = creer("p", "stats-ligne", t("stats.jamais"));
  jamais.append(creer("b", "", pieces.length - portees.length + "/" + pieces.length));

  $("stats-corps").replaceChildren(
    valeur, usage, tenues,
    carte("large", titreCompte(t("stats.articles"), pieces.length), articles),
    carte("large", titreCompte(t("stats.tenues"), mesLooks.length), nouvelles),
    volet("bleu", t("stats.contenu"), ...lignes),
    volet("orange", t("stats.usage"), creer("p", "stats-ligne", t("stats.favori", { a: favori ? favori.nom : "–" })), jamais),
    volet("lilas", t("stats.longevite"), creer("p", "stats-ligne", t("stats.bientot")))
  );
}
$("btn-stats").addEventListener("click", () => { afficherStats(); allerA("stats"); });
$("btn-fermer-stats").addEventListener("click", () => allerA("garderobe"));
