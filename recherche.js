// Écran de recherche, ouvert par la loupe : "Utilisateurs" (comme dans l'app) ou "Styles" (notre solution).
// Chargé après script.js et onglets.js : réutilise creer(), creerAction(), creerTenue(), simplifier()…

// ---------- 1. OUVERTURE ET CHOIX ----------
let avantRecherche = "accueil-perso";
let modeRecherche = null;           // "utilisateurs" ou "styles", null tant que rien n'est choisi
let sousOnglet = "suggestion";      // "suggestion", "suivis" ou "abonnes"
let filtreStyles = "tout";          // "tout", "tenues" ou "pieces"
const ecartes = new Set();          // suggestions fermées avec la croix

const champPersonne = $("champ-personne");
const champStyle = $("champ-style");

function ouvrirRecherche() {
  avantRecherche = ecranActuel;
  champPersonne.value = "";
  champStyle.value = "";
  sousOnglet = "suggestion";
  afficherIdees();
  choisirMode(null); // on redemande à chaque ouverture
  allerA("recherche");
}

function choisirMode(mode) {
  modeRecherche = mode;
  $("recherche-titre").textContent = t(mode ? "recherche.titre." + mode : "recherche.titre");
  $("recherche-depart").hidden = !!mode;
  $("choix-recherche").hidden = !mode;
  document.querySelectorAll("#choix-recherche button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === mode));
  $("panneau-utilisateurs").hidden = mode !== "utilisateurs";
  $("panneau-styles").hidden = mode !== "styles";
  $("btn-ajouter-ami").style.visibility = mode === "utilisateurs" ? "" : "hidden";
  if (mode === "utilisateurs") afficherUtilisateurs();
  if (mode === "styles") afficherResultats();
}

document.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => choisirMode(b.dataset.mode)));
document.querySelectorAll(".btn-recherche").forEach((b) => b.addEventListener("click", ouvrirRecherche));
$("btn-fermer-recherche").addEventListener("click", () => {
  if (avantRecherche === "accueil-neutre") afficherFil("neutre"); // met à jour les boutons "Suivi"
  allerA(avantRecherche);
});

// Croix qui vide un champ
function brancherEffacer(champ, bouton, afficher) {
  champ.addEventListener("input", () => { bouton.hidden = !champ.value; afficher(); });
  champ.addEventListener("keydown", (e) => { if (e.key === "Enter") champ.blur(); });
  bouton.addEventListener("click", () => { champ.value = ""; bouton.hidden = true; afficher(); champ.focus(); });
}
brancherEffacer(champPersonne, $("btn-effacer-personne"), () => afficherUtilisateurs());
brancherEffacer(champStyle, $("btn-effacer-style"), () => { filtreStyles = "tout"; afficherResultats(); });

// ---------- 2. UTILISATEURS ----------
// Les personnes qui partagent le style trouvé au swipe passent devant
function personnesTriees() {
  if (likes.length < LIKES_MINIMUM) return PERSONNES;
  const part = Object.fromEntries(calculerProfil().map((s) => [s.style, s.exact]));
  const note = (p) => (part[p.styles[0]] || 0) * 2 + (part[p.styles[1]] || 0);
  return [...PERSONNES].sort((a, b) => note(b) - note(a));
}

function afficherUtilisateurs() {
  $("btn-effacer-personne").hidden = !champPersonne.value;
  $("sous-onglets").replaceChildren(...["suggestion", "suivis", "abonnes"].map((nom) => {
    const bouton = creer("button", nom === sousOnglet ? "choisi" : "", nom === "suivis" ? texteSuivis() : t("recherche." + nom));
    bouton.setAttribute("aria-pressed", nom === sousOnglet);
    bouton.addEventListener("click", () => {
      sousOnglet = nom;
      champPersonne.value = "";
      afficherUtilisateurs();
    });
    return bouton;
  }));

  const demande = simplifier(champPersonne.value).replace(/^@/, "");
  const zone = $("utilisateurs-contenu");
  if (demande) {
    const trouves = PERSONNES.filter((p) => simplifier(p.nom + " " + p.pseudo).includes(demande));
    return zone.replaceChildren(...listeOuVide(trouves, t("recherche.personneVide", { q: champPersonne.value.trim() })));
  }
  if (sousOnglet === "suivis") return zone.replaceChildren(...listeOuVide(PERSONNES.filter((p) => suivis.has(p.pseudo)), t("recherche.suivisVide")));
  if (sousOnglet === "abonnes") return zone.replaceChildren(...listeOuVide([], t("recherche.abonnesVide")));

  const proposees = personnesTriees().filter((p) => !ecartes.has(p.pseudo));
  const blocs = [];
  if (proposees.length) blocs.push(creer("h2", "recherche-section", t("recherche.suggere")), ...creerSuggestions(proposees));
  blocs.push(creer("h2", "recherche-section", t("recherche.connais")),
    creerContact("contacts", "contacts"), creerContact("ami", "inviter"));
  zone.replaceChildren(...blocs);
}

function texteSuivis() {
  return t(suivis.size < 2 ? "recherche.suivisUn" : "recherche.suivis", { n: suivis.size });
}

function listeOuVide(personnes, messageVide) {
  return personnes.length ? personnes.map(creerPersonne) : [creer("p", "fil-vide", messageVide)];
}

function creerBoutonSuivre(personne, classe) {
  const bouton = creer("button", classe);
  const afficher = () => {
    const suivi = suivis.has(personne.pseudo);
    bouton.textContent = t(suivi ? "fil.suivi" : "fil.suivre");
    bouton.classList.toggle("suivi", suivi);
    bouton.setAttribute("aria-label", bouton.textContent + " : " + personne.nom);
  };
  bouton.addEventListener("click", () => {
    if (!suivis.delete(personne.pseudo)) suivis.add(personne.pseudo);
    afficher();
    $("sous-onglets").children[1].textContent = texteSuivis();
  });
  afficher();
  return bouton;
}

// Ligne d'une personne, dans les résultats et dans "Suivis"
function creerPersonne(personne) {
  const ligne = creer("div", "personne");
  const textes = creer("div", "personne-texte");
  textes.append(creer("strong", "", personne.nom), creer("span", "", "@" + personne.pseudo),
    creer("small", "", personne.styles.map((s) => t("nom." + s)).join(", ")));
  ligne.append(creerAvatar(personne.nom), textes, creerBoutonSuivre(personne, "suivre"));
  return ligne;
}

// Cartes à faire défiler sur le côté, avec leurs points
function creerSuggestions(personnes) {
  const liste = creer("div", "suggestions");
  const points = creer("div", "points");
  points.setAttribute("aria-hidden", "true");
  liste.append(...personnes.map((personne) => {
    const carte = creer("article", "suggestion");
    const fermer = creerAction("croix", t("recherche.ecarter") + " : " + personne.nom, () => {
      ecartes.add(personne.pseudo);
      const position = liste.scrollLeft;
      afficherUtilisateurs();
      const nouvelle = document.querySelector(".suggestions");
      if (nouvelle) nouvelle.scrollLeft = position;
    });
    const etiquettes = creer("div", "suggestion-styles");
    etiquettes.append(...personne.styles.map((s) => creer("span", "", t("nom." + s))));
    const pieces = creer("div", "suggestion-pieces");
    pieces.append(...personne.pieces.map((fichier) => {
      const fond = creer("div");
      fond.append(creerImage(fichier));
      return fond;
    }));
    carte.append(fermer, creer("small", "", t("recherche.suggere")), creerAvatar(personne.nom),
      creer("strong", "", personne.nom), creer("span", "", "@" + personne.pseudo),
      etiquettes, pieces, creerBoutonSuivre(personne, "suggestion-suivre"));
    return carte;
  }));
  points.append(...personnes.map((_, i) => creer("i", i === 0 ? "choisi" : "")));

  // Quand le défilement s'arrête, la carte la plus proche se place au centre
  let attente;
  liste.addEventListener("scroll", () => {
    const pas = liste.firstChild.offsetWidth + 10;
    const rang = Math.max(0, Math.min(personnes.length - 1, Math.round(liste.scrollLeft / pas)));
    Array.from(points.children).forEach((p, i) => p.classList.toggle("choisi", i === rang));
    clearTimeout(attente);
    attente = setTimeout(() => {
      if (!liste.isConnected || telephone.classList.contains("en-defilement")) return;
      if (Math.abs(liste.scrollLeft - rang * pas) > 2) liste.scrollTo({ left: rang * pas, behavior: "smooth" });
    }, 120);
  });
  return [liste, points];
}

function creerContact(icone, nom) {
  const ligne = creer("div", "personne contact");
  const rond = creer("span", "contact-rond");
  rond.append(creerIcone(icone));
  const textes = creer("div", "personne-texte");
  textes.append(creer("strong", "", t(`recherche.${nom}`)), creer("span", "", t(`recherche.${nom}Detail`)));
  const bouton = creer("button", "contact-bouton", t(`recherche.${nom}Bouton`));
  bouton.addEventListener("click", horsPrototype);
  ligne.append(rond, textes, bouton);
  return ligne;
}
$("btn-ajouter-ami").addEventListener("click", horsPrototype);

// ---------- 3. STYLES ----------

// Tous les mots qui permettent de trouver un article
function motsDe(article) {
  return simplifier([
    article.nom, article.detail,
    ...article.styles.map((s) => t("nom." + s) + " " + STYLES[s].mots),
    ...article.couleurs.map((c) => t("couleur." + c))
  ].join(" ")).split(/[^a-z0-9]+/);
}

// Chaque mot cherché doit être le début d'un mot de l'article.
// Les articles du genre choisi passent devant, puis ceux dont c'est le style principal.
function chercherStyle(demande) {
  const mots = simplifier(demande).split(/[^a-z0-9]+/).filter(Boolean);
  if (!mots.length) return [];
  const principal = (a) => mots.some((m) => simplifier(t("nom." + a.styles[0])).startsWith(m));
  const { cartes: premieres, plus, tenues } = paquetsChoisis();
  const duGenre = new Set([...premieres, ...plus, ...tenues]);
  return TOUS_LES_ARTICLES
    .filter((a) => { const index = motsDe(a); return mots.every((m) => index.some((mot) => mot.startsWith(m))); })
    .sort((a, b) => duGenre.has(b) - duGenre.has(a) || principal(b) - principal(a));
}

function lancerRecherche(texte) {
  champStyle.value = texte;
  filtreStyles = "tout";
  afficherResultats();
  $("panneau-styles").scrollTop = 0;
}

function creerTuile(style, detail = "") {
  const tuile = creer("button", "tuile");
  const texte = creer("div");
  texte.append(creer("strong", "", t("nom." + style)));
  if (detail) texte.append(creer("span", "compteur", detail));
  // Image du style dans le genre choisi, sinon l'image habituelle
  const { cartes: premieres, plus, tenues } = paquetsChoisis();
  const duGenre = [...premieres, ...plus, ...tenues];
  const habituelle = duGenre.some((a) => a.image === STYLES[style].image);
  const autre = duGenre.find((a) => a.styles[0] === style);
  tuile.append(creerImage(habituelle || !autre ? STYLES[style].image : autre.image), texte);
  tuile.addEventListener("click", () => lancerRecherche(t("nom." + style)));
  return tuile;
}

// Avant de chercher : le style de la personne, ou le swipe si elle ne l'a pas encore fait
function afficherIdees() {
  $("styles-tous").replaceChildren(...Object.keys(STYLES).map((style) => creerTuile(style)));
  const zone = $("recherche-profil");
  if (likes.length >= LIKES_MINIMUM) {
    const tuiles = creer("div", "tuiles");
    tuiles.append(...calculerProfil().slice(0, 2).map(({ style, part }) => creerTuile(style, part + "%")));
    return zone.replaceChildren(creer("h2", "recherche-section", t("recherche.tonStyle")), tuiles);
  }
  const banniere = creer("div", "banniere");
  const textes = creer("div");
  textes.append(creer("strong", "", t("recherche.sansStyle")), creer("small", "", t("accueil.banniereDetail")));
  const bouton = creer("button", "bouton bouton-noir", t("accueil.swiper"));
  bouton.addEventListener("click", () => demarrerSwipe());
  banniere.append(textes, bouton);
  zone.replaceChildren(banniere);
}

function afficherResultats() {
  const demande = champStyle.value.trim();
  $("btn-effacer-style").hidden = !champStyle.value;
  $("styles-idees").hidden = !!demande;
  $("styles-resultats").hidden = !demande;
  if (!demande) return;

  const trouves = chercherStyle(demande);
  const visibles = trouves.filter((a) => filtreStyles === "tout" || a.tenue === (filtreStyles === "tenues"));
  $("styles-filtres").hidden = !trouves.length;
  $("styles-filtres").replaceChildren(...["tout", "tenues", "pieces"].map((nom) => {
    const bouton = creer("button", "filtre" + (nom === filtreStyles ? " filtre-actif" : ""), t("recherche." + nom));
    bouton.setAttribute("aria-pressed", nom === filtreStyles);
    bouton.addEventListener("click", () => { filtreStyles = nom; afficherResultats(); });
    return bouton;
  }));
  $("styles-nombre").textContent = !trouves.length ? t("recherche.vide", { q: demande })
    : visibles.length === 1 ? t("recherche.nombreUn") : t("recherche.nombre", { n: visibles.length });
  $("styles-grille").replaceChildren(...visibles.map((a) =>
    creerTenue({ ...a, raison: a.styles.map((s) => t("nom." + s)).join(", ") })));

  // Aucun résultat : on propose les styles existants
  $("styles-secours").replaceChildren(...(trouves.length ? [] : Object.keys(STYLES)).map((style) => {
    const bouton = creer("button", "filtre", t("nom." + style));
    bouton.addEventListener("click", () => lancerRecherche(t("nom." + style)));
    return bouton;
  }));
}

$("styles-couleurs").replaceChildren(...Object.keys(COULEURS).map((nom) => {
  const rond = creer("button");
  rond.style.background = COULEURS[nom];
  rond.setAttribute("aria-label", t("couleur." + nom));
  rond.addEventListener("click", () => lancerRecherche(t("couleur." + nom)));
  return rond;
}));
