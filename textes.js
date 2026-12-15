// Tous les textes de l'interface.
// Pour la version anglaise : ajouter un bloc "en" avec les mêmes clés,
// puis remplacer LANGUE par "en". Les mots entre {accolades} sont remplis par script.js.

const LANGUE = "fr";

const TEXTES = {
  fr: {
    "commun.retour": "Retour",
    "commun.horsPrototype": "Pas prévu dans ce prototype",
    "commun.enregistrer": "Enregistrer la tenue",

    "bienvenue.titre": "Trouve des tenues qui te ressemblent",
    "bienvenue.sousTitre": "Swipe les looks que tu aimes. On les transforme en idées de tenues pour toi.",
    "bienvenue.explorer": "Explorer l'app",
    "bienvenue.commencer": "Commencer",
    "bienvenue.connexion": "Déjà un compte ? Connexion",

    "invitation.etiquette": "60 secondes",
    "invitation.titre": "Montre-nous tes goûts en 60 secondes",
    "invitation.sousTitre": "Pas besoin d'ajouter tes vêtements. Réagis aux looks, on fait le reste.",
    "invitation.comment": "Comment ça marche",
    "invitation.droite": "Swipe à droite",
    "invitation.droiteDetail": "Sur les tenues et pièces que tu aimes",
    "invitation.gauche": "Swipe à gauche",
    "invitation.gaucheDetail": "Sur celles qui ne sont pas toi",
    "invitation.style": "Découvre ton style",
    "invitation.styleDetail": "Et tes premières idées de tenues",
    "invitation.commencer": "C'est parti",
    "invitation.passer": "Passer",

    "swipe.titre": "Ça te plaît ?",
    "swipe.oui": "J'aime",
    "swipe.non": "Pas pour moi",
    "swipe.progression": "Progression",
    "swipe.aide": "À droite si tu aimes · À gauche pour passer",
    "swipe.tenue": "Tenue",
    "swipe.piece": "Pièce",

    "revelation.compte": "{n} coups de cœur",
    "revelation.titre": "On a|cerné|ton style…", // une barre | = une nouvelle ligne
    "revelation.bouton": "Découvre-le",

    "style.etiquette": "Ton style",
    "style.un": "Très {a}",
    "style.deux": "Surtout {a}, un peu {b}",
    "style.partage": "Entre {a} et {b}",
    "style.debut": "Ton style se dessine. Swipe encore plus tard pour l'affiner.",
    "style.sur": "D'après tes {n} likes.",
    "style.couleurs": "Tes couleurs",
    "style.suite": "Voir mes tenues",

    "perdu.titre": "On n'a pas encore trouvé ton style",
    "perdu.sousTitre": "Il nous faut au moins 3 likes. Swipe 10 cartes de plus et on y verra plus clair.",
    "perdu.astuce": "Astuce : aime tout ce que tu pourrais porter, même si ce n'est pas parfait.",
    "perdu.encore": "Swiper 10 de plus",
    "perdu.explorer": "Explorer quand même",

    "tenues.titre": "Des tenues pour toi",
    "tenues.sousTitre": "Choisies d'après tes likes. Touche le cœur pour en garder une.",
    "tenues.raison": "Parce que tu aimes le style {a}",
    "tenues.autre": "Pour changer un peu",
    "tenues.suite": "J'ai tout vu",
    "tenues.explorer": "Explorer Whering",

    "vu.titre": "Tu as tout vu",
    "vu.sousTitre": "Swipe encore pour affiner ton style, ou découvre le reste de Whering.",
    "vu.encore": "Swiper 10 de plus",

    "inscription.titre": "Garde ton style",
    "inscription.titreNeutre": "Crée ton compte",
    "inscription.sousTitre": "Inscris-toi pour retrouver des tenues qui te ressemblent.",
    "inscription.email": "E-mail",
    "inscription.motDePasse": "Mot de passe",
    "inscription.ou": "ou",
    "inscription.conditions": "J'accepte les Termes et conditions et la Politique de confidentialité.",
    "inscription.idees": "Envoie-moi des idées de tenues et des tips de style. (facultatif)",
    "inscription.creer": "Créer mon compte",
    "inscription.plusTard": "Plus tard",

    "accueil.perso": "Hé toi !",
    "accueil.neutre": "Communauté",
    "accueil.connexion": "Rejoins-nous",
    "accueil.banniere": "Ton fil en 60 secondes",
    "accueil.banniereDetail": "Swipe, on trouve ton style.",
    "accueil.swiper": "Swiper",
    "accueil.pourToi": "Pour toi",
    "accueil.tendances": "Tendances",
    "accueil.selfies": "Selfies",
    "accueil.tenues": "Tenues",
    "accueil.tendance": "En ce moment sur Whering",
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

    "nav.communaute": "Communauté",
    "nav.calendrier": "Calendrier",
    "nav.ajouter": "Ajouter",
    "nav.style": "Style",
    "nav.garderobe": "Garde-robe",

    "nom.minimal": "minimal", "nom.classique": "classique", "nom.streetwear": "streetwear",
    "nom.rock": "rock", "nom.romantique": "romantique", "nom.boheme": "bohème", "nom.colore": "coloré",

    "couleur.noir": "noir", "couleur.blanc": "blanc", "couleur.gris": "gris", "couleur.marine": "bleu marine",
    "couleur.denim": "bleu jean", "couleur.ciel": "bleu ciel", "couleur.rose": "rose", "couleur.creme": "crème",
    "couleur.orange": "orange", "couleur.vert": "vert", "couleur.marron": "marron", "couleur.jaune": "jaune"
  }
};

// Renvoie un texte. Exemple : t("style.un", { a: "minimal" })
function t(cle, valeurs = {}) {
  let texte = TEXTES[LANGUE][cle] || cle;
  for (const nom in valeurs) texte = texte.replace("{" + nom + "}", valeurs[nom]);
  return texte;
}
