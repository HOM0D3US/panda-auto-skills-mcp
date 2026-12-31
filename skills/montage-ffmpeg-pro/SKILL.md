---
name: montage-ffmpeg-pro
description: Monte, coupe, nettoie les silences, normalise l'audio (-14 LUFS) et verifie techniquement une video avec FFmpeg (inspire de kajisho5/ffmpeg-skill).
---
# Montage FFmpeg Pro

## Etapes

1. **Mesurer avant d'agir** avec `ffprobe` (duree, fps, resolution, couleur, audio).
2. **Coupe sans perte** par copie de flux quand possible ; re-encodage uniquement pour filtres, coupes precises ou changements de format.
3. **Audio propre** : passe-haut `85 Hz`, normalisation `-14 LUFS`, crete `-1.5 dBTP`.
4. **Verification apres export** : re-mesure `ffprobe` + extraction d'images cles.
