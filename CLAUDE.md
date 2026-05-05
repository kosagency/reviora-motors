# REVIORA MOTORS — Fiche de mission projet

## Contexte client
- Nom : Reviora Motors
- Instagram : @revioramotors (2120 followers)
- Activité : Vente et/ou location de véhicules de sport et de luxe (Porsche 911, Mustang Shelby, Mercedes…)
- Slogan actuel : "Entreprise de véhicules motorisés — Uniquement sur rendez-vous"
- Appel client prévu le 06/05/2025 à 09h30 — objectifs précis à définir après cet appel

## Objectifs du site — V1 livrée, V2 en cours
- Type choisi : site vitrine one-page premium, HTML/CSS/JS vanilla
- V1 livrée : hero plein écran, présentation, galerie grid, contact
- V2 en cours : refonte visuelle complète, niveau showroom cinématographique

## Ce qu'on construit pour la V2
Objectif : passer du "site vitrine propre" au "site de supercar premium" — le visiteur Instagram doit retrouver exactement l'univers qu'il connaît.

### Changements majeurs V1 → V2
1. **Hero** : la photo plein écran disparaît. La voiture "flotte" dans l'obscurité sur fond noir pur, comme la Tesla Cybertruck (ref: `ref-hero-tesla.webp`). Dégradé radial sous la voiture = sol réfléchissant poli. Specs techniques flottantes aux 4 coins.
2. **Section véhicules** (ex-galerie grid) : 3 scènes immersives indépendantes, chaque voiture dans son propre espace de noir. Au hover : rotation 3D CSS + annotations techniques flottantes avec lignes dorées.
3. **Curseur personnalisé** : point doré + cercle lag (désactivé mobile).
4. **Animations** : GSAP + ScrollTrigger remplace l'IntersectionObserver vanilla.
5. **Titre hero** : animation lettre par lettre (GSAP stagger).

### Véhicules présentés (V2)
1. **Porsche 911 Carrera** — 450 CH / 293 KM/H / 3.9s 0-100
2. **Ford Mustang Shelby GT500** — 760 CH / 290 KM/H / 3.3s 0-100
3. **Mercedes-AMG GT** — 585 CH / 310 KM/H / 3.2s 0-100

## Identité visuelle
### Logo
- Texte : "REVIORA" en majuscules (typographie futuriste/géométrique) + "motors" en plus petit dessous à droite
- Couleurs logo : blanc sur noir

### Palette de couleurs
- Fond principal : #0A0A0A (noir profond)
- Fond secondaire : #111111 (noir légèrement plus clair)
- Texte principal : #FFFFFF (blanc pur)
- Texte secondaire : #999999 (gris clair)
- Accent 1 : #C9A84C (or/doré — touche de luxe)
- Accent 2 : #8B1E1E (bordeaux foncé — option alternative)
- Séparateurs : #222222

### Typographie
- Titres : font géométrique moderne (ex: Rajdhani, Orbitron, ou Space Grotesk — Google Fonts)
- Corps de texte : font propre et lisible (ex: Inter ou DM Sans)
- Style : tout en majuscules pour les grands titres, lettrage espacé (letter-spacing élevé)

### Ambiance générale
- Inspiré de : Tesla.com, sites de supercars premium
- Photographique : parkings béton, éclairage dramatique latéral, voitures en contre-jour
- Minimaliste : beaucoup d'espace vide, peu de texte, fort impact visuel
- Cinématographique : animations fluides au scroll, transitions douces

## Stack technique
- HTML5 / CSS3 / JavaScript vanilla uniquement
- Pas de framework (pas de React, Vue, etc.)
- **Animations V2 : GSAP 3.12 + ScrollTrigger** (CDN cdnjs) — remplace l'IntersectionObserver vanilla
- Police : Google Fonts (chargement via CDN) — Rajdhani + Inter
- Images : URLs Unsplash directes (voitures sport sur fond sombre) en attendant photos client
- Responsive : mobile-first

## Structure des fichiers
```
Projet Reviora Motors/
├── index.html               # Page unique (toutes les sections)
├── style.css                # Styles globaux + animations
├── script.js                # GSAP animations, curseur, scroll
├── logo reviora.jpg         # Logo officiel du client (blanc sur fond sombre)
├── ref-hero-tesla.webp      # Référence ambiance hero (Tesla Cybertruck)
├── ref-style-maxcolor.webp  # Référence profondeur / dégradé sous voiture
├── ref-site-luxury-rental.webp  # Référence structure layout
├── ref-instagram-reviora.webp   # Référence univers visuel client
└── CLAUDE.md
```
- Le logo `logo reviora.jpg` est utilisé dans la navbar (fixe en haut) et dans le footer
- Référencé avec son nom exact incluant l'espace : `src="logo reviora.jpg"`

## Sections de la V2
1. **HERO** — Fond noir pur, voiture Porsche 911 flottante centrée (~55% largeur), dégradé radial sol, titre animé lettre par lettre, specs flottantes aux 4 coins, CTA "Découvrir"
2. **PRÉSENTATION** — Qui est Reviora Motors, 3 stats clés, reveal au scroll
3. **VÉHICULES** (ex-galerie) — 3 scènes immersives : Porsche 911, Mustang Shelby, Mercedes-AMG GT. Hover = rotation 3D + annotations techniques flottantes dorées
4. **CONTACT** — Formulaire simple + "Sur rendez-vous uniquement"
5. **FOOTER** — Logo + réseaux sociaux

## Règles importantes pour Claude Code
- Toujours privilegier la qualité visuelle sur la quantité de contenu
- Chaque animation doit être fluide (pas de saccades)
- Le site doit être impressionnant dès le premier scroll
- Utiliser des images de voitures via Unsplash API ou URLs directes (voitures de sport, fond sombre)
- Ne jamais utiliser de couleurs criardes ou de design "cheap"
- Penser "showroom de luxe", pas "site de concessionnaire classique"
