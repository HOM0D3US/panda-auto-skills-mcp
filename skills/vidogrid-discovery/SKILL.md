---
name: vidogrid-discovery
description: "Découverte VidoGrid : Configure VidoGrid, choisit le modèle optimal, règle format/durée/résolution. Declencheurs : vidogrid, générer vidéo IA, prompt vidéo, vidéo par IA, grok, veo, seedance, kling."
---

# Skill 02 — Découverte et configuration de VidoGrid

**Projet :** Motion design vidéo  
**Référence technologique :** VidoGrid (vidogrid.ai), Grok Imagine Video 1.5, Veo 3.1, Seedance 2.5, Kling 4.0, système de crédits  
**Triggers :** "vidogrid", "générer vidéo IA", "prompt vidéo", "vidéo par IA dans le navigateur"

## Description
VidoGrid est un studio de génération vidéo par intelligence artificielle. Ce n'est **pas** un montage classique (importer, couper, assembler des rushes). L'utilisateur écrit un prompt, choisit un modèle et des paramètres, et l'IA génère le clip vidéo.

## Ce qu'il faut savoir (lu dans la documentation officielle)

| Élément | Détail |
|---------|--------|
| Modèles vidéo | Veo 3.1, Seedance 2.5, Kling 4.0, Grok Imagine 1.5, Omni 1.1 Flash, Muse |
| Durées | 3s à 30s selon le modèle |
| Résolutions | 480p → 720p → 1080p → 4K (selon plan/crédits) |
| Formats | 9:16, 16:9, 1:1, 2:3, 3:2, jusqu'à 21:9 |
| Modes | Text-to-video, Image-to-video (first & last frame), Reference-to-video, Extend |
| Audio | Natif sur Veo, Seedance, Kling, Grok (activé par défaut) |
| Crédits | 20 gratuits/jour en trial ; chaque génération coûte des crédits ; échecs remboursés automatiquement |
| URL studio | `https://vidogrid.ai/app/video-gen/grok` |
| URL API | `https://api.vidogrid.ai/uapi/v1` |
| Documentation | `https://docs.vidogrid.ai/` |

## Étapes pour l'utilisateur
1. Créer un compte sur `vidogrid.ai`.
2. Récupérer sa clé API dans Settings → API keys.
3. La renseigner dans le fichier `.env` (`VIDOGRID_API_KEY`).
4. Donner un brief à l'agent Directeur Artistique (sujet, plateforme, ambiance).

## Triggers associés
- "vidogrid"
- "générer vidéo IA"
- "prompt vidéo"
