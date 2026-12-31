---
name: style-analyzer-montage
description: "Style Analyzer Montage — Analyse et création de skill de style réutilisable."
---

---
name: style-analyzer-montage
description: Analyse détaillée du style de montage d'une vidéo source (rythme, animations, typographie, transitions, B-rolls, sound design) et création directe d'un skill réutilisable nommé pour reproduire ce style sur des futurs rushs, adapté à une palette de couleurs personnalisée.
---

# Style Analyzer Montage — Analyse et création de skill de style réutilisable

Cette compétence analyse en détail le style de montage d'une vidéo de référence (lien ou extrait MP4) et crée directement un skill réutilisable nommé pour reproduire exactement ce style sur des futurs rushs, adapté à la palette de couleurs de l'utilisateur.

## Déclencheurs
"analyse style de montage", "style analyzer montage", "creer skill montage", "skill style video", "analyser cette vidéo", "reproduire ce style de montage", "montage dynamique shorts", "style video booster", "style [nom]".

## Paramètres à personnaliser
- **Lien ou extrait vidéo** : Lien direct vers la vidéo source ou importation d'un court extrait MP4 (recommandé pour l'analyse image par image des animations visuelles).
- **Nom du skill** : Intitulé clair pour réactiver la configuration plus tard (ex. `Montage-Dynamique-Shorts`, `Style-Luxe-Cinema`, `Video-Booster-Minimal`).
- **Palette de couleurs** : Codes hexadécimaux de la charte graphique (ex. `#0F172A`, `#3B82F6`, `#F59E0B`).

## Méthodologie d'analyse (6 dimensions)

### 1. Rythme de montage
- Durée moyenne par plan (cuts par minute).
- Type de coupes dominantes (hard cut, J-cut, L-cut, jump cut, match cut, cross-dissolve).
- Changements visuels par tranche de temps (toutes les X secondes).
- Micro-zooms et micro-mouvements de caméra.

### 2. Animations et motion design
- Effets d'entrée/sortie des textes et graphismes (pop, bounce, slide, fade, scale).
- Zooms et parallaxe (2.5D, Behind-Subject).
- Fréquence des animations texte (mot par mot, phrase par phrase).
- Effets de profondeur et détourage.

### 3. Typographie
- Polices utilisées (titre, corps, lower-thirds).
- Tailles, graisses, couleurs par hiérarchie.
- Styles de surbrillance et de mise en évidence active.
- Fonds et pilules de texte (bordure, rayon, opacité).

### 4. Transitions
- Types de transitions entre scènes.
- Durée et easing des transitions.
- Éléments de liaison (barre de progression, chapitres, cartes).

### 5. B-rolls et habillages visuels
- Nombre et placement des B-rolls par unité de temps.
- Styles de B-rolls (plein écran, blocs flottants, bords arrondis, derrière le présentateur).
- Split-screens et compositions multi-couches.
- Cartes et infographies (style luxe, soie liquide, minimal).

### 6. Sound design
- Niveau audio cible (LUFS, ex. -14 LUFS pour YouTube).
- SFX et leur placement (sub-drops, whooshes, pops, risers).
- Nappe musicale (volume relatif à la voix, ex. -22 à -26 dB).
- Passe-haut, compression, normalisation.

## Workflow d'exécution

1. **Import** : Recevoir le lien YouTube ou l'extrait MP4 de la vidéo de référence.
2. **Analyse structurelle** : Identifier le rythme, les coupes, les changements visuels.
3. **Analyse visuelle image par image** (si extrait MP4 importé) : typographie, animations, B-rolls, effets de profondeur.
4. **Analyse sonore** : extraire la piste audio, identifier les SFX et le mix.
5. **Création du skill** : Générer un fichier skill réutilisable nommé `[NOM DU SKILL].md` dans `C:\Users\pisti\.claude\skills\` encapsulant tous les paramètres observés.
6. **Adaptation couleurs** : Remplacer les couleurs observées par la palette hexadécimale fournie par l'utilisateur.
7. **Enregistrement** : Sauvegarder le skill et confirmer sa disponibilité pour réutilisation ultérieure.

## Sortie
- Un skill réutilisable nommé `[NOM DU SKILL].md` dans `C:\Users\pisti\.claude\skills\`.
- Le skill contient : rythme, animations, typographie, transitions, B-rolls, sound design, palette de couleurs adaptée, et workflow de reproduction.
- Confirmation de création et instructions pour réactiver le skill plus tard.

## Outils
`video_editor`, `ffmpeg`, `ffprobe`, `nvidia-nim` (nemotron-3.5-super-vl-120b-a12b pour l'analyse visuelle image par image), `runwayml` (référence génération), `MOTION-DESIGN.md` (12 principes, easing, specs découpage/timing).

## Références
- NVIDIA nemotron-3.5-super-vl-120b-a12b (analyse de scène, cohérence visuelle).
- RunwayML (style de génération vidéo).
- MOTION-DESIGN.md (tokens easing, durée, 12 principes, specs vidéo).
- Snyk CLI (scan sécurité si nécessaire sur les fichiers importés).

## Exemple d'utilisation
```
Analyse le style de cette vidéo : https://youtube.com/watch?v=XXXX
Crée le skill "Montage-Luxe-Court" avec ma palette #0F172A, #3B82F6, #F59E0B
```
