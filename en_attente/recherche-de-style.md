# Recherche de style (mise de côté)

Retirée du prototype le 15 décembre 2026, pour être placée ailleurs. Le code ci-dessous fonctionnait derrière la loupe des deux accueils. Rien ici n'est chargé par le prototype.

## 1. `index.html`

Icône, avec les autres `<symbol>` :

```html
    <symbol id="i-recherche" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/></symbol>
```

Bouton qui ouvre la recherche, à mettre là où on la veut :

```html
        <button class="bouton-loupe" data-vers="recherche" data-label="recherche.ouvrir"><svg><use href="#i-recherche"/></svg></button>
```

Écran, juste avant `<p class="message" id="message">` :

```html
    <!-- 07 : RECHERCHE DE STYLE (ouverte par la loupe des accueils) -->
    <section class="ecran ecran-gris" id="ecran-recherche">
      <header class="barre">
        <button class="bouton-retour" id="btn-retour-recherche" data-label="commun.retour"><svg><use href="#i-retour"/></svg></button>
        <h1 class="titre titre-entete" tabindex="-1" data-texte="recherche.titre"></h1>
      </header>
      <div class="zone-recherche">
        <svg aria-hidden="true"><use href="#i-recherche"/></svg>
        <input class="champ" id="champ-recherche" type="text" enterkeyhint="search" autocomplete="off" data-placeholder="recherche.champ">
        <button id="btn-effacer" data-label="recherche.effacer" hidden><svg><use href="#i-croix"/></svg></button>
      </div>

      <!-- Avant de chercher -->
      <div class="defile" id="recherche-idees">
        <div id="recherche-profil"></div>
        <h2 class="mini-titre" data-texte="recherche.styles"></h2>
        <div class="tuiles" id="recherche-styles"></div>
        <h2 class="mini-titre" data-texte="recherche.couleurs"></h2>
        <div class="couleurs" id="recherche-couleurs"></div>
        <button class="lien lien-souligne" data-hors data-texte="recherche.personne"></button>
      </div>

      <!-- Résultats -->
      <div class="defile" id="recherche-resultats" hidden>
        <div class="filtres" id="recherche-filtres"></div>
        <p class="petit" id="recherche-nombre" role="status"></p>
        <div class="grille" id="recherche-grille"></div>
        <div class="filtres filtres-ligne" id="recherche-secours"></div>
      </div>
    </section>
```

## 2. `textes.js`

```js
    "recherche.ouvrir": "Rechercher un style",
    "recherche.titre": "Recherche de style",
    "recherche.champ": "Style, pièce ou couleur",
    "recherche.effacer": "Effacer la recherche",
    "recherche.tonStyle": "Ton style",
    "recherche.styles": "Tous les styles",
    "recherche.couleurs": "Par couleur",
    "recherche.personne": "Chercher une personne",
    "recherche.tout": "Tout",
    "recherche.pieces": "Pièces",
    "recherche.nombre": "{n} résultats",
    "recherche.nombreUn": "1 résultat",
    "recherche.vide": "Rien pour « {q} ». Essaie plutôt un de ces styles :",
```

## 3. `cartes.js`

À la fin du fichier.

```js
// ---------- Recherche de style ----------
// Image de chaque style, et mots qui mènent à lui dans la recherche
const STYLES = {
  minimal:    { image: "pull_gris.jpg",      mots: "minimaliste simple epure basique" },
  streetwear: { image: "tenue_rue.jpg",      mots: "street urbain sport large" },
  classique:  { image: "tenue_bureau.jpg",   mots: "bureau chic elegant travail" },
  rock:       { image: "tenue_cuir.jpg",     mots: "grunge edgy sombre" },
  romantique: { image: "robe_dentelle.jpg",  mots: "doux feminin soiree" },
  boheme:     { image: "tenue_automne.jpg",  mots: "boho hippie naturel" },
  colore:     { image: "robe_arcenciel.jpg", mots: "maximaliste vif arc-en-ciel fun couleurs" }
};
```

## 4. `script.js`

Avec l'état, en haut :

```js
let avantRecherche = "accueil-neutre";
let filtreRecherche = "tout";  // "tout", "tenues" ou "pieces"
```

Dans `allerA`, avec les autres `if` :

```js
if (nom === "recherche") ouvrirRecherche();
```

Avant la partie « Boutons et clavier » :

```js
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
```

## 5. `style.css`

```css
/* ---------- 16. RECHERCHE DE STYLE ---------- */
[hidden] { display: none !important; }
.bouton-loupe { display: grid; place-items: center; width: 44px; height: 44px; margin: -6px -8px -6px auto; }
.bouton-loupe + .bouton-mini { margin-left: 18px; }
#ecran-recherche .defile { flex: 1; margin: 0 -20px; padding: 2px 20px 24px; }
#ecran-recherche .mini-titre { margin: 18px 0 10px; }
#recherche-profil .mini-titre { margin-top: 4px; }
#recherche-profil .banniere { margin: 0; }
.zone-recherche { position: relative; flex: none; }
.zone-recherche .champ { height: 52px; padding: 0 48px; }
.zone-recherche .champ::placeholder { color: var(--gris-texte); }
.zone-recherche > svg { position: absolute; left: 15px; top: 15px; width: 22px; height: 22px; pointer-events: none; }
#btn-effacer { position: absolute; right: 4px; top: 4px; display: grid; place-items: center; width: 44px; height: 44px; }
#btn-effacer svg { width: 18px; }
.tuiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.tuile { display: flex; align-items: center; gap: 10px; min-height: 76px; padding: 8px 12px 8px 8px; border-radius: var(--arrondi-carte); background: var(--blanc); text-align: left; }
.tuile img { flex: none; width: 46px; height: 60px; object-fit: contain; }
.tuile strong, .tuile span { display: block; }
.tuile strong { font-size: 14px; font-weight: 600; }
.tuile strong::first-letter, .grille .tenue p::first-letter { text-transform: uppercase; }
#recherche-couleurs { display: grid; grid-template-columns: repeat(6, 44px); justify-content: space-between; gap: 10px 0; }
#recherche-couleurs button { width: 44px; height: 44px; border-radius: 50%; box-shadow: inset 0 0 0 1px rgb(36 36 36 / 0.14); }
.lien-souligne { width: 100%; margin-top: 12px; text-decoration: underline; text-underline-offset: 3px; }
#ecran-recherche .filtre { background: var(--blanc); }
#ecran-recherche .filtre-actif { background: var(--noir); }
#recherche-nombre { margin-top: 12px; }
.filtres-ligne { flex-wrap: wrap; margin: 14px 0 0; }
```
