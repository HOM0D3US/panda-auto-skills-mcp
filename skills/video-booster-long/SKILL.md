---
name: video-booster-long
description: "Video Booster Long (16:9 YouTube)."
---

---
name: video-booster-long
description: Workflow complet de montage video YouTube long format 16:9 (1920x1080) haute retention dans le style dynamique, elegant et motion design de Video Booster Edit (sous-titres animes mot par mot, minimum 8 a 10 B-rolls par tranche de 1m30-2m alternant plein ecran 2.5D et blocs a bords arrondis derriere le presentateur, effets frequents de texte geant detoure derriere le presentateur ET derriere les B-rolls, chapitrage cinema, split-screens, cartes luxe/soie liquide et sound design YouTube).
---

# Video Booster Long (16:9 YouTube)

Cette compétence transforme un rush brut horizontal en vidéo YouTube long format 16:9 (1920x1080) ultra-propre, dynamique et haute rétention, combinant sous-titres animés, B-rolls cinématographiques nombreux (minimum 8 à 10 par tranche de 1m30-2m) alternant plein écran 2.5D et blocs à bords arrondis placés derrière le présentateur, effets de profondeur (Behind-Subject) fréquents, split-screens et motion design éditorial.

## 5 Piliers Visuels et Sonores 16:9

### 1. Format 16:9 (1920x1080 px, 30/60 fps CFR)
- Suppression des silences > 0.6s avec micro-crossfade audio (20-30 ms).
- Micro-zooms souples (100% → 107%).
- Étalonnage contraste.
- Changements visuels toutes les 4 à 8 secondes.

### 2. Sous-titres animés dynamiques et Lower-Thirds
- Blocs courts de 3 à 5 mots en zone sûre basse.
- Entrée pop-bounce avec surbrillance active mot par mot sur fond pilule sombre translucide.
- Lower-thirds minimalistes placés en haut à gauche (marge 90 px) pour éviter toute collision avec les sous-titres.

### 3. Behind-Subject fréquent & B-Rolls nombreux (minimum 8 à 10 par tranche de 1m30-2m)
- Texte géant condensé avec lueur colorée derrière le présentateur sur chaque temps fort (4 à 5 fois par 2 min).
- Alternance de deux styles de B-rolls :
  - (a) B-rolls découpés en blocs flottants à bords arrondis (border-radius 28-36 px, ombre douce, entrée glissée) placés derrière le présentateur détourné.
  - (b) B-rolls plein écran 16:9 avec sujet détourné, mot clé géant en profondeur et zoom parallaxe 2.5D.

### 4. Chapitrage, Split-Screens et Cartes Motion Design
- Cartes chapitres 16:9 (1.8-2.5s).
- Barre de progression discrète en haut de l'écran.
- Mode split-screen : présentateur cadre arrondi d'un côté + pilules progressives de l'autre.
- Cartes Luxe sombres et cartes Soie Liquide bleu nuit/cyan.

### 5. Sound Design et Audio YouTube (-14 LUFS)
- Passe-haut 85 Hz.
- Compression douce (3:1).
- Normalisation -14 LUFS.
- SFX dosés avec finesse (sub-drops, whooshes sur chaque B-roll et transition, pops, risers).
- Nappe musicale moderne mixée à -22 à -26 dB sous la voix.

## Workflow d'exécution

1. Convertir les segments en CFR 30fps 1920x1080.
2. Supprimer les temps morts.
3. Découper les sous-titres synchronisés.
4. Préparer au minimum 8 à 10 B-rolls par tranche de 1m30-2m (répartis entre blocs arrondis derrière le présentateur et plein écran 2.5D).
5. Insérer les temps forts Behind-Subject, les chapitres et les split-screens.
6. Exécuter le rendu complet.
7. Vérifier visuellement une planche contact multi-scenes avant livraison.
8. Respecter les zones de sécurité YouTube 16:9 (marge 90 px, coin inférieur droit dégagé pour le bouton s'abonner et les écrans de fin).

## Déclencheurs
"video booster long", "vidéo booster long", "monte ma vidéo YouTube longue", "vidéo long format 16:9", "haute rétention YouTube", "style Video Booster", "B-rolls nombreux", "sous-titres animés mot par mot".

## Outils
`ffmpeg`, `ffprobe`, `video_editor`, `after_effects`, `blender`, `lottie`, `runwayml`, `nvidia-nim` (nemotron-3.5-super-vl pour l'analyse de scène).

## Sortie
Vidéo finale 1920x1080 16:9, planche contact de vérification, fichiers de sous-titres synchronisés, plan de B-rolls.

## Références
- NVIDIA nemotron-3.5-super-vl-120b-a12b (vision, cohérence visuelle).
- RunwayML (génération vidéo IA).
- MOTION-DESIGN.md (12 principes, easing, specs découpage/timing).
