# Design system Whering

Reconstitué à partir de 23 captures de l'app (15 décembre 2026), pour le prototype « swipe de style ».

**Ce document n'est pas la charte officielle de Whering.** Les valeurs sont mesurées sur des captures compressées :
- couleurs : exactes à une ou deux unités près ;
- tailles et espacements : à 1 px près environ ;
- arrondis : à 1 ou 2 px près.

Unité : px, pour un écran de 390 de large. Chaque valeur est marquée **[app]** (observée) ou **[proto]** (ajoutée pour notre fonctionnalité).

---

## 1. Principes

1. **Le vêtement d'abord.** Pièces détourées, sur fond clair, sans décor. [app]
2. **Le vert citron, c'est l'action.** Il signale le bouton principal, l'élément actif ou une nouveauté. [app]
3. **Le violet, c'est la marque.** Accueil, inscription, en-têtes de profil. Les écrans d'usage restent blancs et gris. [app]
4. **Trois voix typographiques.** Serif pour l'émotion, sans-serif pour l'interface, mono pour les chiffres. [app]

---

## 2. Couleurs

| Nom | Valeur | Usage | Source |
|---|---|---|---|
| `vert` | `#C8FF00` | Bouton principal, interrupteur actif, jour en cours, bandeau | [app] |
| `noir` | `#242424` | Texte, bouton secondaire, bouton +, filtre actif | [app] |
| `blanc` | `#FFFFFF` | Fond, champs, cartes sur fond gris | [app] |
| `gris-fond` | `#F5F5F5` | Cartes du fil, fonds d'écran, filtres inactifs | [app] |
| `gris-trait` | `#E6E6E6` | Contours et séparateurs légers | [app], approché |
| `gris-desactive` | `#D7D7D7` | Bouton désactivé | [app] |
| `gris-texte` | `#6A6A6A` | Onglets inactifs, texte secondaire | [app] |
| `violet` | `#A992EC` | Splash, accueil, inscription | [app] |
| `lilas` | `#CEB4FD` | En-tête de la garde-robe, accordéon | [app] |
| `lilas-clair` | `#E6D7FF` | En-tête des statistiques | [app] |
| `lilas-avatar` | `#F0E8FF` | Fond de l'avatar | [app] |
| `bleu` | `#00C3FF` | Progression du profil, ajout à la garde-robe | [app] |
| `orange` | `#FF7415` | Statistiques, pastilles de nombre | [app] |

**Dégradé d'accueil** [app] : `linear-gradient(#A992EC 42%, #F7F4FE 100%)`, de haut en bas.

### Contrastes

| Association | Rapport | Utilisation |
|---|---|---|
| Noir sur vert | 13,1 | Oui |
| Noir sur blanc | 15,5 | Oui |
| Noir sur violet | 5,9 | Oui |
| Gris texte sur blanc | 5,4 | Oui |
| Blanc sur vert | 1,2 | Jamais |
| Blanc sur bleu | 2,0 | À éviter. L'app le fait sur ses accordéons, nous ne le reprenons pas |
| Blanc sur orange | 2,7 | À éviter, même remarque |

Minimum visé : 4,5 pour le texte courant, 3 pour les grands titres (règle WCAG AA).

---

## 3. Typographie

| Rôle | Police | Fidélité |
|---|---|---|
| Titres | **Instrument Serif** | Choix de nos maquettes. Plus étroite que celle de l'app, qui n'est pas identifiée. **Alike** est plus proche en largeur |
| Interface | **Manrope** | Formes et largeurs identiques aux captures |
| Chiffres et données | **Space Mono** | Formes et largeurs très proches des captures |

| Style | Police | Taille / interligne | Graisse | Exemple dans l'app |
|---|---|---|---|---|
| Titre Accueil | Instrument Serif | 44 / 45 | 400 | « Aime ta garde-robe » |
| Titre Écran | Instrument Serif | 36 / 39 | 400 | « Inscrivons-nous » |
| Titre En-tête | Instrument Serif | 28 / 30 | 400 | « Hé Flora! », « Style » |
| Interface Titre | Manrope | 18 à 20 / 24 | 700 | « Mes statistiques » |
| Interface Section | Manrope | 14 / 20 | 700 | « Thoughts » |
| Interface Bouton | Manrope | 15 / 20 | 600 | « Commencer » |
| Interface Corps | Manrope | 16 / 23 | 400 | « Rejoins des millions… » |
| Interface Petit | Manrope | 13 / 18 | 400 | Filtres, légendes |
| Interface Légende | Manrope | 11 / 14 | 600 | « Communauté » dans la barre du bas |
| Données Normal | Space Mono | 13 à 14 / 18 | 400 | « 1/1 Tenues portées » |
| Données Gras | Space Mono | 11 à 12 / 16 | 700 | « 17 Articles » |

Les tailles des titres sont celles du prototype. Instrument Serif est étroite : elle demande environ 6 px de plus qu'Alike pour la même présence. Pour essayer Alike, changer `--police-titre` dans `style.css` et réduire les titres d'autant.

---

## 4. Espacements et arrondis

**Espacements** : 4, 8, 12, 16, 20, 24, 40.
- Marge latérale : 20. Largeur utile : 350. [app]
- Marge de la grille de vêtements : 16, avec 10 entre les colonnes. [app]
- Entre deux filtres : 8. [app]

| Arrondi | Éléments |
|---|---|
| 5 | Boutons, étiquettes, jours du calendrier, vignettes |
| 8 | Champs, accordéons, recherche, menu du bas |
| 10 | Cartes du fil, cartes de statistiques, bandeau vert |
| 12 | Carte vêtement, petites icônes noires |
| 18 | Grandes cartes : « Scan photos of you », cartes à swiper |
| Complet | Avatar, raccourcis, filtres, bouton + |

**Ombres** : très rares. Les plans se séparent par la couleur de fond. Ombre douce seulement sur ce qui flotte : `0 10px 30px rgb(36 36 36 / 0.16)`. [proto]

---

## 5. Composants

### Boutons

| Type | Fond | Texte | Hauteur | Usage |
|---|---|---|---|---|
| Vert | `vert` | `noir` | 48 à 50 | Action principale, une seule par écran |
| Noir | `noir` | `blanc` | 48 | Action forte secondaire, « Partager » |
| Blanc | `blanc` | `noir` | 48 à 50 | Alternative sur fond violet |
| Désactivé | `gris-desactive` | `blanc` | 48 | Formulaire incomplet |
| Petit vert | `vert` | `noir` | 20 à 32 | « Suivre », « Sauvegarder » |
| Discret | aucun | `noir` | 50 | « Passer », « Plus tard » [proto] |

### Champ de saisie [app]
350 × 69, fond blanc, arrondi 8, texte à 17 du bord, œil à droite pour un mot de passe. Le prototype Figma utilise 60 de haut pour tout faire tenir sur un écran.

### Filtre (pilule) [app]
Hauteur 32, 10 de chaque côté. Inactif : `gris-fond`. Actif : `noir`, texte blanc.

### Onglets [app]
Texte centré. Actif : Manrope 700 et trait noir de 2 en dessous. Inactif : `gris-texte`.

### Cartes
- **Fil** [app] : 350 de large, fond `gris-fond`, arrondi 10. Auteur en haut, tenue au centre, actions sous la carte.
- **Vêtement** [app] : 174 × 232, fond blanc, arrondi 12. Œil à gauche, cœur à droite.
- **Swipe** [proto] : 350 de large, fond blanc sur écran `gris-fond`, arrondi 22. Image, étiquettes (type et style), nom, détail. Deux cartes visibles derrière.
- **Tenue proposée** [proto] : deux par ligne, fond blanc, arrondi 18. Cœur en haut à droite, nom, raison du choix.

### Barre de navigation [app]
Communauté, Calendrier, **+**, Style, Garde-robe. Hauteur 94, avec la zone système. Bouton + : 56, noir, halo blanc. Libellé affiché seulement sur l'onglet actif.

### Autres [app]
- Interrupteur : 50 × 24, vert quand il est actif.
- Pastille de nombre : orange, texte en Space Mono gras.
- Étiquette « NEW » / « PAID » : Space Mono gras, vert et noir.
- Menu du bas : fond blanc, lignes de 58, séparateurs fins, écran assombri derrière.

### Icônes
24 × 24, trait de 1,7 environ, extrémités arrondies. Dans la barre du bas : pleines, noires si actives et grises sinon. Les icônes du prototype sont redessinées, pas extraites de l'app.

---

## 6. Notre fonctionnalité : le swipe [proto]

| Élément | Règle |
|---|---|
| Geste | Droite : j'aime. Gauche : pas pour moi |
| Validation | Au-delà de 90 px, ou geste court et rapide |
| Retour visuel | Étiquette « J'aime » verte ou « Pas pour moi » noire |
| Boutons | ✕ blanc et ♥ vert, 72 de diamètre, toujours visibles |
| Clavier | Flèches gauche et droite |
| Progression | Barre noire et compteur en Space Mono gras |
| Mouvement | 280 ms. Supprimé si la personne a réduit les animations |

Le swipe n'est jamais le seul moyen de répondre : les boutons font la même chose.

### Révélation du style [proto]
Écran animé entre le swipe et les statistiques, environ 4 secondes.

| Temps | Ce qui se passe |
|---|---|
| 1 | Fond noir : les derniers vêtements likés (6 au maximum) s'empilent |
| 2 | Trois vagues recouvrent l'écran : violet, lilas, vert |
| 3 | Les vêtements s'écartent, « On a cerné ton style… » monte ligne par ligne |
| 4 | Le bouton « Découvre-le » arrive et ouvre les statistiques |

Toucher l'écran passe à la fin. Si la personne a réduit les animations, l'écran final s'affiche directement.

### Recherche de style [proto]
Remplace l'écran « Ma communauté » derrière la loupe de l'accueil. La recherche de personnes reste accessible par un lien en bas.

| Élément | Règle |
|---|---|
| Champ | Style, pièce ou couleur. Accents et majuscules ignorés |
| Avant de chercher | « Ton style » si le swipe est fait, sinon bannière verte vers le swipe. Puis tous les styles et les couleurs |
| Tuile de style | Deux par ligne, 76 de haut, fond blanc, arrondi 12, image et nom |
| Résultats | Deux par ligne, filtres Tout, Tenues, Pièces, et nombre de résultats |
| Aucun résultat | Proposer les styles existants, jamais un écran vide |

---

## 7. Ton

- **On tutoie.** L'app mélange « tu » (« Aime ta garde-robe ») et « vous » (« Rejoignez »). Nous gardons « tu ».
- Phrases courtes, verbe en premier : « Montre-nous tes goûts en 60 secondes ».
- Jamais de reproche : « On n'a pas encore trouvé ton style », pas « Échec ».
- Ne pas demander d'importer des vêtements pendant l'onboarding.

### Même style sur tous les écrans
L'écran A1 des maquettes utilise un fond beige, une autre police et des boutons arrondis. Dans le prototype, il reprend les couleurs, la police et les boutons des autres écrans.

### À ne pas reproduire
Défauts visibles sur les captures : « Télécharger » coupé sur deux lignes, « Habillez-moi » tronqué, « Utilisation du dressing » qui dépasse de sa carte, français et anglais mélangés.

---

## 8. Variables CSS

```css
:root {
  /* Couleurs */
  --vert: #c8ff00;
  --noir: #242424;
  --blanc: #ffffff;
  --gris: #f5f5f5;
  --gris-trait: #e6e6e6;
  --gris-desactive: #d7d7d7;
  --gris-texte: #6a6a6a;
  --violet: #a992ec;
  --lilas: #ceb4fd;
  --lilas-clair: #e6d7ff;
  --lilas-avatar: #f0e8ff;
  --bleu: #00c3ff;
  --orange: #ff7415;

  /* Arrondis */
  --arrondi-bouton: 5px;
  --arrondi-champ: 8px;
  --arrondi-carte: 10px;
  --arrondi-vetement: 12px;
  --arrondi-grande-carte: 18px;

  /* Polices */
  --police-titre: "Instrument Serif", serif;
  --police-interface: "Manrope", sans-serif;
  --police-donnees: "Space Mono", monospace;
}
```

---

## 9. À demander à Whering

1. Le nom de la police des titres et sa licence.
2. La charte officielle, pour remplacer les valeurs mesurées.
3. Les icônes et le logo en SVG.
