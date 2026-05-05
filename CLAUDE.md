# REVIORA MOTORS — Fiche de mission projet

## Contexte client
- Nom : Reviora Motors
- Instagram : @revioramotors (2120 followers)
- Activité : Vente et/ou location de véhicules de sport et de luxe (Porsche 911, Mustang Shelby, Mercedes…)
- Slogan actuel : "Entreprise de véhicules motorisés — Uniquement sur rendez-vous"
- Appel client prévu le 06/05/2025 à 09h30 — objectifs précis à définir après cet appel

## Objectifs du site (à confirmer après appel client)
Le type exact de site n'est pas encore défini. Les options envisagées sont :
- Landing page one-scroll percutante
- Site vitrine multi-sections
- Site e-commerce avec fiches véhicules et prise de rendez-vous
→ Le CLAUDE.md sera mis à jour après l'appel du 06/05 à 09h30

## Ce qu'on construit pour la V1 (ce soir)
Un site HTML/CSS/JS une seule page avec :
1. Un hero animé plein écran (style Tesla Cybertruck) — voiture centrale, titre percutant, ambiance cinématographique
2. Des sections scrollables en dessous : présentation, galerie véhicules, contact
Objectif : avoir un aperçu impressionnant à montrer au client demain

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
- Animations : CSS transitions + JS Intersection Observer pour les effets au scroll
- Police : Google Fonts (chargement via CDN)
- Images : placeholders dark/cinématographiques en attendant les vraies photos du client
- Responsive : mobile-first

## Structure des fichiers
```
Projet Reviora Motors/
├── index.html          # Page unique (toutes les sections)
├── style.css           # Styles globaux + animations
├── script.js           # Scroll reveal, navbar, parallax
├── logo reviora.jpg    # Logo officiel du client (blanc sur fond sombre)
└── CLAUDE.md
```
- Le logo `logo reviora.jpg` est utilisé dans la navbar (fixe en haut) et dans le footer
- Le fichier est référencé avec son nom exact incluant l'espace : `src="logo reviora.jpg"`

## Sections de la V1
1. HERO — Plein écran, voiture centrée, titre "L'EXCELLENCE EN MOUVEMENT" ou similaire, bouton CTA "Découvrir"
2. PRÉSENTATION — Qui est Reviora Motors, 2-3 phrases, chiffres clés
3. GALERIE — Grid de véhicules avec hover effect
4. CONTACT — Formulaire simple + mention "Sur rendez-vous uniquement"
5. FOOTER — Logo + réseaux sociaux

## Règles importantes pour Claude Code
- Toujours privilegier la qualité visuelle sur la quantité de contenu
- Chaque animation doit être fluide (pas de saccades)
- Le site doit être impressionnant dès le premier scroll
- Utiliser des images de voitures via Unsplash API ou URLs directes (voitures de sport, fond sombre)
- Ne jamais utiliser de couleurs criardes ou de design "cheap"
- Penser "showroom de luxe", pas "site de concessionnaire classique"
