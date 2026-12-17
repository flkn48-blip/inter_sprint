// Noms et détails en français. Leur version anglaise est dans textes.js (ARTICLES_EN).
// Images : déposer le fichier dans Images/cartes et changer "image".
// styles : le premier compte double dans le calcul du profil.

const COULEURS = {
  noir: "#000000", blanc: "#ffffff", gris: "#b9b9b9", marine: "#1b2340",
  denim: "#8fb3d1", ciel: "#9cc4f5", rose: "#f06cab", creme: "#eee3d3",
  orange: "#f0522a", vert: "#6b9a2f", marron: "#6b4034", jaune: "#f2d64b",
  beige: "#cfc5bb", bordeaux: "#6e1f2b", rouge: "#c62a2f"
};

// ---------- Pièces et tenues du paquet Femme ----------
// L'ordre et le partage entre les deux sessions se règlent dans PAQUETS, en bas du fichier.
const CARTES = [
  { image: "tenue_automne.jpg",   tenue: true,  nom: "Pull vert, jupe marron",      detail: "Veste crème, écharpe, ballerines", styles: ["boheme"],                  couleurs: ["vert", "marron", "creme"] },
  { image: "pantalon_marine.jpg", tenue: false, nom: "Pantalon droit marine",       detail: "Coupe nette, taille haute",        styles: ["minimal", "classique"],    couleurs: ["marine"] },
  { image: "hoodie_rose.jpg",     tenue: false, nom: "Sweat à capuche rose",        detail: "Zippé, coupe ample",               styles: ["streetwear", "colore"],    couleurs: ["rose"] },
  { image: "tenue_cardigan.jpg",  tenue: true,  nom: "Cardigan noir, jupe portefeuille", detail: "Babies vichy, sac noir",      styles: ["japandi", "minimal"],      couleurs: ["noir", "gris", "blanc"] },
  { image: "tenue_cuir.jpg",     tenue: true,  nom: "Blouson cuir, jupe satinée",  detail: "Bottes hautes noires",             styles: ["rock"],                    couleurs: ["noir", "blanc"] },
  { image: "chemise_bleue.jpg",   tenue: false, nom: "Chemise bleu clair",          detail: "Ample, manches longues",           styles: ["classique", "minimal"],    couleurs: ["ciel"] },
  { image: "robe_dentelle.jpg",   tenue: false, nom: "Robe en dentelle noire",      detail: "Courte, manches longues",          styles: ["romantique", "rock"],      couleurs: ["noir"] },
  { image: "kimono_blanc.jpg",    tenue: false, nom: "Veste kimono blanche",        detail: "Manches larges, ceinture nouée",   styles: ["japandi", "minimal"],      couleurs: ["blanc"] },
  { image: "tenue_rue.jpg",       tenue: true,  nom: "Sweat rose, cargo noir",      detail: "Bottes hautes noires",             styles: ["streetwear"],              couleurs: ["rose", "noir"] },
  { image: "pull_gris.jpg",       tenue: false, nom: "Pull gris torsadé",           detail: "Court, col en V",                  styles: ["minimal"],                 couleurs: ["gris"] },
  { image: "tenue_brodee.jpg",    tenue: true,  nom: "Top brodé, pantalon à revers", detail: "Mocassins, bijoux dorés",         styles: ["japandi", "classique"],    couleurs: ["noir", "gris", "creme"] },
  { image: "bomber_noir.jpg",     tenue: false, nom: "Bomber noir",                 detail: "Nylon brillant, doublure orange",  styles: ["streetwear", "rock"],      couleurs: ["noir", "orange"] },
  { image: "tenue_bureau.jpg",    tenue: true,  nom: "Chemise bleue, pantalon marine", detail: "Escarpins noirs",               styles: ["classique", "minimal"],    couleurs: ["ciel", "marine"] },
  { image: "cargo_noir.jpg",      tenue: false, nom: "Pantalon cargo noir",         detail: "Large, poches plaquées",           styles: ["streetwear"],              couleurs: ["noir"] },
  { image: "jupe_satin.jpg",      tenue: false, nom: "Jupe en satin blanc",         detail: "Courte, petit nœud",               styles: ["romantique", "minimal"],   couleurs: ["blanc"] },
  { image: "pull_beige.jpg",      tenue: false, nom: "Pull beige col rond",         detail: "Maille douce, coupe droite",       styles: ["minimal", "classique"],    couleurs: ["beige"] },
  { image: "tenue_asymetrique.jpg", tenue: true, nom: "Chemise asymétrique, pantalon portefeuille", detail: "Collier de perles, mocassins", styles: ["japandi", "minimal"], couleurs: ["noir", "gris", "marron"] },
  { image: "tenue_fete.jpg",      tenue: true,  nom: "Sweat multicolore, jupe orange", detail: "Escarpins noirs",               styles: ["colore"],                  couleurs: ["orange", "jaune", "ciel"] },
  { image: "blouson_cuir.jpg",    tenue: false, nom: "Blouson en cuir noir",        detail: "Col chemise, coupe courte",        styles: ["rock"],                    couleurs: ["noir"] },
  { image: "tenue_douce.jpg",     tenue: true,  nom: "Haut noué, jean large",       detail: "Sandales fines",                   styles: ["romantique", "boheme"],    couleurs: ["creme", "denim"] }
];

// ---------- Pièces et tenues du paquet Femme, suite ----------
const CARTES_PLUS = [
  { image: "gilet_rouge.jpg",        tenue: false, nom: "Gilet à rayures rouges", detail: "Col blanc, coupe ample",  styles: ["colore", "streetwear"],  couleurs: ["rouge", "rose"] },
  { image: "baskets_roses.jpg",      tenue: false, nom: "Baskets roses",          detail: "Semelle rouge",           styles: ["colore", "streetwear"],  couleurs: ["rose", "rouge", "blanc"] },
  { image: "jean_clair.jpg",         tenue: false, nom: "Jean droit clair",       detail: "Taille haute",            styles: ["minimal", "streetwear"], couleurs: ["denim"] },
  { image: "ensemble_bordeaux.jpg",  tenue: true,  nom: "Ensemble bordeaux",      detail: "Veste et pantalon ballon, clous dorés", styles: ["streetwear", "rock"], couleurs: ["bordeaux"] },
  { image: "haut_creme.jpg",         tenue: false, nom: "Haut noué crème",        detail: "Manches longues",         styles: ["romantique", "minimal"], couleurs: ["creme"] },
  { image: "chemise_lavande.jpg",    tenue: false, nom: "Chemise bleu lavande",   detail: "Ajustée, poignets mousquetaires", styles: ["classique"],   couleurs: ["ciel"] },
  { image: "botte_noire.jpg",        tenue: false, nom: "Botte haute noire",      detail: "Cuir souple, talon plat", styles: ["rock"],                  couleurs: ["noir"] },
  { image: "maillot_foot.jpg",       tenue: false, nom: "Maillot de foot rétro",  detail: "Blanc et turquoise, col polo", styles: ["streetwear", "colore"], couleurs: ["blanc", "ciel"] },
  { image: "jupe_orange.jpg",        tenue: false, nom: "Jupe longue orange",     detail: "Motif vagues",            styles: ["boheme", "colore"],      couleurs: ["orange"] },
  { image: "doudoune_noire.jpg",     tenue: false, nom: "Doudoune noire à capuche", detail: "Matelassée, coupe droite", styles: ["minimal", "streetwear"], couleurs: ["noir"] },
  { image: "escarpin_noir.jpg",      tenue: false, nom: "Escarpin noir",          detail: "Talon compensé argenté",  styles: ["classique", "rock"],     couleurs: ["noir", "gris"] },
  { image: "pyjama_rose.jpg",        tenue: true,  nom: "Pyjama à visages",       detail: "Rose, motifs de fête",    styles: ["colore"],                couleurs: ["rose"] },
  { image: "jean_large.jpg",         tenue: false, nom: "Jean large délavé",      detail: "Ceinture croisée",        styles: ["streetwear", "minimal"], couleurs: ["denim"] },
  { image: "chemise_carreaux.jpg",   tenue: false, nom: "Chemise à carreaux",     detail: "Flanelle, rouge et bleu", styles: ["rock", "colore"],        couleurs: ["rouge", "marine", "orange"] },
  { image: "hoodie_arcenciel.jpg",   tenue: false, nom: "Sweat multicolore",      detail: "Étoile et pois",          styles: ["colore", "streetwear"],  couleurs: ["ciel", "rose", "jaune"] },
  { image: "sweat_zip_noir.jpg",     tenue: false, nom: "Sweat zippé à capuche",  detail: "Noir, capuche doublée",   styles: ["streetwear", "minimal"], couleurs: ["noir"] },
  { image: "sandale.jpg",            tenue: false, nom: "Sandale à brides crème", detail: "Plate, détail doré",      styles: ["minimal", "boheme"],     couleurs: ["creme"] },
  { image: "short_denim.jpg",        tenue: false, nom: "Short en jean brodé",    detail: "Taille haute",            styles: ["boheme", "streetwear"],  couleurs: ["denim"] }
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

// ---------- Garde-robe d'exemple (onglets Garde-robe et Style) ----------
// type : "hauts", "bas", "chaussures", "sacs" ou "accessoires". porte : nombre de fois portée.
// Ordre : du plus récent au plus ancien.
const GARDE_ROBE = [
  { image: "short_denim.jpg",      nom: "Short en jean brodé",    type: "bas",         couleurs: ["denim"],          porte: 4 },
  { image: "sandale.jpg",          nom: "Sandale à brides",       type: "chaussures",  couleurs: ["creme"],          porte: 2 },
  { image: "haut_creme.jpg",       nom: "Haut noué crème",        type: "hauts",       couleurs: ["creme"],          porte: 0 },
  { image: "botte_noire.jpg",      nom: "Botte haute noire",      type: "chaussures",  couleurs: ["noir"],           porte: 5 },
  { image: "echarpe_creme.jpg",    nom: "Écharpe à franges",      type: "accessoires", couleurs: ["creme"],          porte: 4 },
  { image: "jean_brut.jpg",        nom: "Jean large brut",        type: "bas",         couleurs: ["marine", "denim"], porte: 0 },
  { image: "pull_gris.jpg",        nom: "Pull gris torsadé",      type: "hauts",       couleurs: ["gris"],           porte: 4 },
  { image: "sac_papillons.jpg",    nom: "Sac papillons",          type: "sacs",        couleurs: ["creme", "noir"],  porte: 4 },
  { image: "debardeur_brun.jpg",   nom: "Débardeur brun",         type: "hauts",       couleurs: ["marron"],         porte: 0 },
  { image: "jean_clair.jpg",       nom: "Jean droit clair",       type: "bas",         couleurs: ["denim"],          porte: 0 },
  { image: "escarpin_noir.jpg",    nom: "Escarpin noir",          type: "chaussures",  couleurs: ["noir", "gris"],   porte: 0 },
  { image: "chemise_bleue.jpg",    nom: "Chemise bleu clair",     type: "hauts",       couleurs: ["ciel"],           porte: 0 },
  { image: "jupe_satin.jpg",       nom: "Jupe en satin blanc",    type: "bas",         couleurs: ["blanc"],          porte: 0 },
  { image: "blouson_cuir.jpg",     nom: "Blouson en cuir noir",   type: "hauts",       couleurs: ["noir"],           porte: 0 },
  { image: "cargo_noir.jpg",       nom: "Pantalon cargo noir",    type: "bas",         couleurs: ["noir"],           porte: 0 },
  { image: "hoodie_rose.jpg",      nom: "Sweat à capuche rose",   type: "hauts",       couleurs: ["rose"],           porte: 0 },
  { image: "robe_dentelle.jpg",    nom: "Robe en dentelle noire", type: "hauts",       couleurs: ["noir"],           porte: 0 }
];

// ---------- Recherche de style ----------
// Image de chaque style, et mots (français et anglais) qui mènent à lui dans la recherche
const STYLES = {
  minimal:    { image: "pull_gris.jpg",      mots: "minimaliste simple epure basique minimalist clean basic" },
  streetwear: { image: "tenue_rue.jpg",      mots: "street urbain sport large urban sporty baggy" },
  classique:  { image: "tenue_bureau.jpg",   mots: "bureau chic elegant travail classy office work smart" },
  rock:       { image: "tenue_cuir.jpg",     mots: "grunge edgy sombre dark leather" },
  romantique: { image: "robe_dentelle.jpg",  mots: "doux feminin soiree soft feminine evening" },
  boheme:     { image: "tenue_automne.jpg",  mots: "boho hippie naturel bohemian natural" },
  colore:     { image: "gilet_rouge.jpg", mots: "maximaliste vif arc-en-ciel fun couleurs maximalist bright rainbow color colorful colours" },
  japandi:    { image: "tenue_cardigan.jpg", mots: "japonais scandinave zen sobre kimono japanese scandinavian calm" }
};

// ---------- Recherche d'utilisateurs ----------
// Personnes fictives, les mêmes que dans le fil (MEMBRES dans script.js)
const PERSONNES = [
  { nom: "Léna", pseudo: "lena.mtl",    styles: ["minimal", "classique"],  pieces: ["chemise_bleue.jpg", "jean_large.jpg", "short_denim.jpg"] },
  { nom: "Noé",  pseudo: "noe_archive", styles: ["streetwear", "rock"],    pieces: ["hoodie_rose.jpg", "cargo_noir.jpg", "botte_noire.jpg"] },
  { nom: "Inès", pseudo: "ines.wears",  styles: ["romantique", "boheme"],  pieces: ["haut_creme.jpg", "jupe_satin.jpg", "sandale.jpg"] },
  { nom: "Sam",  pseudo: "samvintage",  styles: ["rock", "boheme"],        pieces: ["blouson_cuir.jpg", "jean_clair.jpg", "sac_papillons.jpg"] },
  { nom: "Maya", pseudo: "maya.looks",  styles: ["colore", "streetwear"],  pieces: ["hoodie_arcenciel.jpg", "gilet_rouge.jpg", "baskets_roses.jpg"] }
];

// ---------- Choix du genre, avant le swipe ----------
// Pièces et tenues qui n'existent que dans le paquet Homme
const CARTES_HOMME = [
  { image: "look_rouge.jpg",       tenue: true,  nom: "Gilet rouge, pantalon gris", detail: "Rayures et ceinture à anneaux",  styles: ["colore", "streetwear"],    couleurs: ["rouge", "rose", "gris"] },
  { image: "veste_creme.jpg",      tenue: false, nom: "Veste crème et écharpe",     detail: "Zippée, coupe droite",            styles: ["boheme", "classique"],     couleurs: ["creme", "marron"] },
  { image: "jean_brut.jpg",        tenue: false, nom: "Jean droit brut",            detail: "Taille haute, jambe large",       styles: ["classique", "minimal"],    couleurs: ["marine", "denim"] },
  { image: "h_bureau.jpg",         tenue: true,  nom: "Chemise bleue, pantalon marine", detail: "Coupe nette, ample en haut",  styles: ["classique", "minimal"],    couleurs: ["ciel", "marine"] },
  { image: "h_cuir_brut.jpg",      tenue: true,  nom: "Blouson cuir, jean brut",    detail: "Col chemise, jambe large",        styles: ["rock"],                    couleurs: ["noir", "denim"] },
  { image: "h_rue.jpg",            tenue: true,  nom: "Sweat rose, cargo noir",     detail: "Tout en volume",                  styles: ["streetwear"],              couleurs: ["rose", "noir"] },
  { image: "h_veste_brut.jpg",     tenue: true,  nom: "Veste crème, jean brut",     detail: "Écharpe marron à franges",        styles: ["boheme"],                  couleurs: ["creme", "marron", "denim"] },
  { image: "h_cuir_cargo.jpg",     tenue: true,  nom: "Blouson cuir, cargo noir",   detail: "Tout en noir",                    styles: ["rock", "streetwear"],      couleurs: ["noir"] },
  { image: "h_chemise_large.jpg",  tenue: true,  nom: "Chemise bleue, jean large",  detail: "Ample et clair",                  styles: ["minimal", "streetwear"],   couleurs: ["ciel", "denim"] },
  { image: "h_veste_cargo.jpg",    tenue: true,  nom: "Veste crème, cargo noir",    detail: "Écharpe marron à franges",        styles: ["streetwear", "boheme"],    couleurs: ["creme", "marron", "noir"] }
];
const TENUES_HOMME = [
  { image: "h_chemise_clair.jpg",  tenue: true, nom: "Chemise et jean clair", detail: "Chemise ample, jean droit",         styles: ["minimal", "classique"],    couleurs: ["ciel", "denim"] },
  { image: "h_chemise_cargo.jpg",  tenue: true, nom: "Chemise et cargo large", detail: "Chemise ample, pantalon cargo",    styles: ["classique", "streetwear"], couleurs: ["ciel", "noir"] },
  { image: "h_cuir_clair.jpg",     tenue: true, nom: "Cuir et jean clair",    detail: "Blouson court, jean droit",         styles: ["rock", "minimal"],         couleurs: ["noir", "denim"] },
  { image: "h_veste_marine.jpg",   tenue: true, nom: "Veste crème et marine", detail: "Écharpe, pantalon droit",           styles: ["boheme", "classique"],     couleurs: ["creme", "marron", "marine"] }
];

// ---------- Banque de tenues proposées (écran « Des tenues pour toi ») ----------
// Aucun de ces vêtements n'apparaît dans le swipe : la personne découvre du nouveau.
// Pièces découpées dans les images choisies par Flora
const BANQUE_HOMME = [
  { image: "t_noir.jpg", tenue: true, nom: "Tout noir, taille large", detail: "Derbies à œillets, ceinture étoile", styles: ["rock", "minimal"], couleurs: ["noir"] },
  { image: "t_sweat_vert.jpg", tenue: true, nom: "Sweat vert et pantalon forêt", detail: "T-shirt blanc, bottines camel", styles: ["streetwear", "boheme"], couleurs: ["vert", "blanc", "marron"] },
  { image: "t_pull_creme.jpg", tenue: true, nom: "Pull crème et cravate", detail: "Jean noir ample, sabots en daim", styles: ["japandi", "minimal"], couleurs: ["creme", "noir", "beige"] },
  { image: "t_pull_brun.jpg", tenue: true, nom: "Pull à motifs et jean brun", detail: "Bottines camel", styles: ["boheme", "streetwear"], couleurs: ["marron", "beige"] },
  { image: "t_carreaux_camo.jpg", tenue: true, nom: "Chemisette et pantalon forêt", detail: "Baskets sable", styles: ["streetwear", "boheme"], couleurs: ["marron", "vert", "beige"] },
  { image: "t_veste_blanche.jpg", tenue: true, nom: "Veste blanche, col noir", detail: "Jean brut ample, mocassins vernis", styles: ["minimal", "classique"], couleurs: ["blanc", "marine", "noir"] },
  { image: "t_cuir_brun.jpg", tenue: true, nom: "Cuir brun et cravate", detail: "Chemisette blanche, pantalon à pinces", styles: ["classique", "rock"], couleurs: ["marron", "blanc", "noir"] },
  { image: "t_gilet_rose.jpg", tenue: true, nom: "Gilet rose et short à pinces", detail: "Cravate, mocassins bruns", styles: ["colore", "classique"], couleurs: ["rose", "marron"] },
  { image: "t_polaire_orange.jpg", tenue: true, nom: "Polaire orange et jean brut", detail: "Baskets orange", styles: ["colore", "streetwear"], couleurs: ["orange", "blanc", "marine"] },
  { image: "t_veste_cravate.jpg", tenue: true, nom: "Veste de travail et cravate", detail: "Jean noir délavé, mocassins vernis", styles: ["classique", "streetwear"], couleurs: ["marron", "noir"] },
  { image: "t_vichy_rouge.jpg", tenue: true, nom: "Vichy rouge et jean large", detail: "Lunettes ovales brunes", styles: ["streetwear", "colore"], couleurs: ["rouge", "denim", "marron"] }
];
const BANQUE_FEMME = [
  { image: "t_manches_larges.jpg", tenue: true, nom: "Top brun à manches larges", detail: "Jean évasé, ceinture cloutée", styles: ["boheme", "romantique"], couleurs: ["marron", "marine"] },
  { image: "t_sweat_olive.jpg", tenue: true, nom: "Sweat olive et pantalon forêt", detail: "Débardeur blanc, sac brun", styles: ["streetwear", "boheme"], couleurs: ["vert", "blanc", "marron"] },
  { image: "t_total_denim.jpg", tenue: true, nom: "Total denim", detail: "Sweat zippé, casquette, baskets bleues", styles: ["streetwear", "minimal"], couleurs: ["denim", "ciel"] },
  { image: "t_jean_delave.jpg", tenue: true, nom: "Top blanc et jean délavé", detail: "Bottines camel, bijoux dorés", styles: ["minimal", "streetwear"], couleurs: ["blanc", "denim", "marron"] },
  { image: "t_bandeau_jaune.jpg", tenue: true, nom: "Bandeau jaune et jean large", detail: "Baskets jaunes, sac à fleur", styles: ["colore", "streetwear"], couleurs: ["jaune", "denim"] },
  { image: "t_top_soleil.jpg", tenue: true, nom: "Top soleil et jean déchiré", detail: "Sac à franges, bottines brunes", styles: ["boheme", "rock"], couleurs: ["marron", "denim"] },
  { image: "t_dentelle.jpg", tenue: true, nom: "Blouse en dentelle, mini en jean", detail: "Bottes souples, sac à franges", styles: ["romantique", "boheme"], couleurs: ["creme", "denim", "marron"] },
  { image: "t_pantalon_portefeuille.jpg", tenue: true, nom: "Top blanc, pantalon portefeuille", detail: "Sac imprimé, chaussures crème", styles: ["japandi", "classique"], couleurs: ["blanc", "gris", "creme"] },
  { image: "t_veste_grise.jpg", tenue: true, nom: "Veste col montant, pantalon ballon", detail: "Sac et baskets argentés", styles: ["japandi", "minimal"], couleurs: ["gris"] },
  { image: "t_polo_raye.jpg", tenue: true, nom: "Polo rayé et jean ballon", detail: "Casquette, sac en daim noir", styles: ["japandi", "colore"], couleurs: ["jaune", "noir", "marine"] }
];
// Les deux : sans les tenues qui partagent une pièce avec une autre tenue de la banque
const BANQUE_MIXTE = [...BANQUE_FEMME, ...BANQUE_HOMME]
  .filter((t) => !["t_carreaux_camo.jpg", "t_sweat_vert.jpg"].includes(t.image));

// Retrouve des articles par le nom de leur image : articles("jean_clair", "h_rue")
const TOUS_LES_ARTICLES = [...TENUES, ...CARTES, ...CARTES_PLUS, ...CARTES_HOMME, ...TENUES_HOMME, ...BANQUE_FEMME, ...BANQUE_HOMME];
function articles(...noms) {
  return noms.map((nom) => TOUS_LES_ARTICLES.find((a) => a.image === nom + ".jpg"));
}

// Version anglaise : remplace les noms et les détails
if (LANGUE === "en") {
  [...TOUS_LES_ARTICLES, ...GARDE_ROBE].forEach((a) => {
    const [nom, detail] = ARTICLES_EN[a.image] || [a.nom, a.detail];
    a.nom = nom;
    if (a.detail) a.detail = detail;
  });
}

// cartes : première session. plus : cartes suivantes. tenues : propositions. tendances : accueil sans compte
const PAQUETS = {
  femme: {
    cartes: articles("tenue_automne", "hoodie_rose", "tenue_cardigan", "tenue_cuir", "maillot_foot", "robe_dentelle", "tenue_bureau",
      "pull_gris", "tenue_brodee", "pyjama_rose", "jupe_satin", "blouson_cuir", "chemise_bleue", "tenue_douce", "pantalon_marine"),
    plus: articles("jean_clair", "tenue_rue", "ensemble_bordeaux", "kimono_blanc", "haut_creme", "bomber_noir", "chemise_lavande",
      "gilet_rouge", "botte_noire", "cargo_noir", "jupe_orange", "pull_beige", "doudoune_noire", "tenue_asymetrique",
      "escarpin_noir", "tenue_fete", "jean_large", "chemise_carreaux", "hoodie_arcenciel", "sweat_zip_noir", "sandale",
      "short_denim", "baskets_roses"),
    tenues: BANQUE_FEMME,
    tendances: articles("reco_robe", "reco_cuir_jean", "reco_satin")
  },
  homme: {
    cartes: articles("h_veste_brut", "pantalon_marine", "hoodie_rose", "bomber_noir", "h_cuir_brut", "maillot_foot", "cargo_noir",
      "h_rue", "pull_beige", "hoodie_arcenciel", "h_bureau", "pyjama_rose", "blouson_cuir", "veste_creme", "look_rouge"),
    plus: articles("h_chemise_large", "chemise_bleue", "doudoune_noire", "jean_brut", "jean_clair", "sweat_zip_noir", "h_cuir_cargo",
      "chemise_lavande", "chemise_carreaux", "jean_large", "h_veste_cargo", "baskets_roses"),
    tenues: BANQUE_HOMME,
    tendances: articles("h_veste_marine", "h_cuir_clair", "reco_rose_jean")
  },
  tout: {
    cartes: articles("tenue_automne", "h_cuir_brut", "hoodie_rose", "tenue_cardigan", "robe_dentelle", "h_bureau", "maillot_foot",
      "pull_gris", "tenue_brodee", "blouson_cuir", "h_rue", "pyjama_rose", "jupe_satin", "veste_creme", "look_rouge"),
    plus: articles("jean_brut", "kimono_blanc", "ensemble_bordeaux", "haut_creme", "cargo_noir", "chemise_lavande", "h_chemise_large",
      "tenue_douce", "jupe_orange", "bomber_noir", "doudoune_noire", "baskets_roses", "h_cuir_cargo", "pull_beige", "botte_noire",
      "chemise_bleue", "chemise_carreaux", "tenue_asymetrique", "h_veste_cargo", "sweat_zip_noir", "short_denim", "tenue_cuir",
      "pantalon_marine"),
    tenues: BANQUE_MIXTE,
    tendances: articles("reco_robe", "h_veste_marine", "reco_satin")
  }
};
