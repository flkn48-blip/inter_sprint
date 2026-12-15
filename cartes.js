// Noms et détails : à traduire ici pour la version anglaise.
// Images : déposer le fichier dans Images/cartes et changer "image".
// styles : le premier compte double dans le calcul du profil.

const COULEURS = {
  noir: "#000000", blanc: "#ffffff", gris: "#b9b9b9", marine: "#1b2340",
  denim: "#8fb3d1", ciel: "#9cc4f5", rose: "#f06cab", creme: "#eee3d3",
  orange: "#f0522a", vert: "#6b9a2f", marron: "#6b4034", jaune: "#f2d64b"
};

// ---------- 15 cartes de la première session ----------
const CARTES = [
  { image: "tenue_automne.jpg",   tenue: true,  nom: "Pull vert, jupe marron",      detail: "Veste crème, écharpe, ballerines", styles: ["boheme"],                  couleurs: ["vert", "marron", "creme"] },
  { image: "pantalon_marine.jpg", tenue: false, nom: "Pantalon droit marine",       detail: "Coupe nette, taille haute",        styles: ["minimal", "classique"],    couleurs: ["marine"] },
  { image: "hoodie_rose.jpg",     tenue: false, nom: "Sweat à capuche rose",        detail: "Zippé, coupe ample",               styles: ["streetwear", "colore"],    couleurs: ["rose"] },
  { image: "tenue_cuir.jpg",      tenue: true,  nom: "Blouson cuir, jupe satinée",  detail: "Bottes hautes noires",             styles: ["rock"],                    couleurs: ["noir", "blanc"] },
  { image: "chemise_bleue.jpg",   tenue: false, nom: "Chemise bleu clair",          detail: "Ample, manches longues",           styles: ["classique", "minimal"],    couleurs: ["ciel"] },
  { image: "robe_dentelle.jpg",   tenue: false, nom: "Robe en dentelle noire",      detail: "Courte, manches longues",          styles: ["romantique", "rock"],      couleurs: ["noir"] },
  { image: "tenue_rue.jpg",       tenue: true,  nom: "Sweat rose, cargo noir",      detail: "Bottes hautes noires",             styles: ["streetwear"],              couleurs: ["rose", "noir"] },
  { image: "pull_gris.jpg",       tenue: false, nom: "Pull gris torsadé",           detail: "Court, col en V",                  styles: ["minimal"],                 couleurs: ["gris"] },
  { image: "robe_arcenciel.jpg",  tenue: false, nom: "Robe à bandes colorées",      detail: "Nœud bleu, jupe évasée",           styles: ["colore"],                  couleurs: ["orange", "marine", "jaune"] },
  { image: "tenue_bureau.jpg",    tenue: true,  nom: "Chemise bleue, pantalon marine", detail: "Escarpins noirs",               styles: ["classique", "minimal"],    couleurs: ["ciel", "marine"] },
  { image: "cargo_noir.jpg",      tenue: false, nom: "Pantalon cargo noir",         detail: "Large, poches plaquées",           styles: ["streetwear"],              couleurs: ["noir"] },
  { image: "jupe_satin.jpg",      tenue: false, nom: "Jupe en satin blanc",         detail: "Courte, petit nœud",               styles: ["romantique", "minimal"],   couleurs: ["blanc"] },
  { image: "tenue_fete.jpg",      tenue: true,  nom: "Sweat multicolore, jupe orange", detail: "Escarpins noirs",               styles: ["colore"],                  couleurs: ["orange", "jaune", "ciel"] },
  { image: "blouson_cuir.jpg",    tenue: false, nom: "Blouson en cuir noir",        detail: "Col chemise, coupe courte",        styles: ["rock"],                    couleurs: ["noir"] },
  { image: "tenue_douce.jpg",     tenue: true,  nom: "Haut noué, jean large",       detail: "Sandales fines",                   styles: ["romantique", "boheme"],    couleurs: ["creme", "denim"] }
];

// ---------- 10 cartes de plus (écrans A1 et 06) ----------
const CARTES_PLUS = [
  { image: "jean_clair.jpg",         tenue: false, nom: "Jean droit clair",       detail: "Taille haute",            styles: ["minimal", "streetwear"], couleurs: ["denim"] },
  { image: "haut_creme.jpg",         tenue: false, nom: "Haut noué crème",        detail: "Manches longues",         styles: ["romantique", "minimal"], couleurs: ["creme"] },
  { image: "botte_noire.jpg",        tenue: false, nom: "Botte haute noire",      detail: "Cuir souple, talon plat", styles: ["rock"],                  couleurs: ["noir"] },
  { image: "jupe_orange.jpg",        tenue: false, nom: "Jupe longue orange",     detail: "Motif vagues",            styles: ["boheme", "colore"],      couleurs: ["orange"] },
  { image: "escarpin_noir.jpg",      tenue: false, nom: "Escarpin noir",          detail: "Talon compensé argenté",  styles: ["classique", "rock"],     couleurs: ["noir", "gris"] },
  { image: "jean_large.jpg",         tenue: false, nom: "Jean large délavé",      detail: "Ceinture croisée",        styles: ["streetwear", "minimal"], couleurs: ["denim"] },
  { image: "hoodie_arcenciel.jpg",   tenue: false, nom: "Sweat multicolore",      detail: "Étoile et pois",          styles: ["colore", "streetwear"],  couleurs: ["ciel", "rose", "jaune"] },
  { image: "sandale.jpg",            tenue: false, nom: "Sandale à brides crème", detail: "Plate, détail doré",      styles: ["minimal", "boheme"],     couleurs: ["creme"] },
  { image: "short_denim.jpg",        tenue: false, nom: "Short en jean brodé",    detail: "Taille haute",            styles: ["boheme", "streetwear"],  couleurs: ["denim"] },
  { image: "pantalon_arcenciel.jpg", tenue: false, nom: "Pantalon arc-en-ciel",   detail: "Large, imprimé smileys",  styles: ["colore"],                couleurs: ["jaune", "ciel", "orange"] }
];

// ---------- Tenues proposées (écran 05 et accueil), jamais vues pendant le swipe ----------
const TENUES = [
  { image: "reco_gris_jean.jpg",     tenue: true, nom: "Gris doux et jean", detail: "Pull torsadé, jean droit, bottes",    styles: ["minimal", "streetwear"], couleurs: ["gris", "denim", "noir"] },
  { image: "reco_marine.jpg",        tenue: true, nom: "Marine net", detail: "Pull torsadé, pantalon droit, escarpins",           styles: ["minimal", "classique"], couleurs: ["gris", "marine", "noir"] },
  { image: "reco_chemise_cargo.jpg", tenue: true, nom: "Chemise et cargo", detail: "Chemise ample, pantalon cargo, escarpins",     styles: ["classique", "streetwear"], couleurs: ["ciel", "noir"] },
  { image: "reco_rose_jean.jpg",     tenue: true, nom: "Sweat rose du week-end", detail: "Sweat à capuche, jean large", styles: ["streetwear", "colore"], couleurs: ["rose", "denim"] },
  { image: "reco_cuir_jean.jpg",     tenue: true, nom: "Cuir et jean large", detail: "Blouson, jean large, escarpins",   styles: ["rock", "streetwear"], couleurs: ["noir", "denim"] },
  { image: "reco_dentelle.jpg",      tenue: true, nom: "Dentelle et bottes", detail: "Robe courte, bottes hautes",   styles: ["romantique", "rock"], couleurs: ["noir"] },
  { image: "reco_satin.jpg",         tenue: true, nom: "Crème et satin", detail: "Haut noué, jupe courte, sandales",       styles: ["romantique", "minimal"], couleurs: ["creme", "blanc"] },
  { image: "reco_vagues.jpg",        tenue: true, nom: "Jupe vagues", detail: "Haut noué, jupe longue, sandales",          styles: ["boheme", "colore"], couleurs: ["creme", "orange"] },
  { image: "reco_arcenciel.jpg",     tenue: true, nom: "Sweat qui réveille", detail: "Sweat multicolore, jean large",   styles: ["colore", "streetwear"], couleurs: ["ciel", "rose", "jaune", "denim"] },
  { image: "reco_robe.jpg",          tenue: true, nom: "Robe à bandes", detail: "Robe évasée, sandales",        styles: ["colore", "boheme"], couleurs: ["orange", "marine", "jaune", "creme"] }
];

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
