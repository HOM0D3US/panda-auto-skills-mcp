---
name: video-production-pipeline
description: "Pipeline Production Vidéo : Lance les 4 étapes : brief → inspiration → prompt+brouillon → final+livraison. Declencheurs : pipeline vidéo, workflow production, produire vidéo, brouillon puis final, 4 étapes vidéo."
---

# Skill 08 — Pipeline de production vidéo complet

**Projet :** Motion design vidéo  
**Référence technologique :** VidoGrid + DeepSeek Harness, pipeline 4 étapes, crédits, brouillon puis final  
**Triggers :** "pipeline vidéo", "workflow production", "produire vidéo", "brouillon puis final"

## Description
Ce skill définit le workflow opérationnel de bout en bout pour produire une vidéo avec VidoGrid, piloté par le Directeur Artistique et assisté par DeepSeek Harness.

## Les 4 étapes du pipeline

### Étape 01 — Brief
L'utilisateur fournit :
1. De quoi parle la vidéo (sujet, histoire)
2. Plateforme de destination (YouTube 16:9, Shorts 9:16, TikTok, Reels, Instagram…)
3. Ambiance souhaitée (joyeux, mystérieux, épique, calme, pub, tutoriel)
4. Image de référence (optionnel : photo à animer, personnage à garder, produit)

### Étape 02 — Inspiration (index)
Le Directeur Artistique consulte l'index des ressources YouTube (skill 07) pour retrouver des outils, liens ou astuces déjà partagés par la chaîne de référence (ex: Aliou TONOU).

### Étape 03 — Prompt + Brouillon
- DeepSeek Harness écrit le prompt vidéo (5 parties : sujet, action, caméra, style, son).
- VidoGrid génère un **brouillon 480p / 6s** (test pas cher, crédits optimisés).
- L'agent présente le résultat à l'utilisateur : "garde" ou "refait".
- Si refait : un seul ajustement de prompt, puis régénération.

### Étape 04 — Final et livraison
- VidoGrid génère le **final** (1080p, durée réelle, audio natif).
- Téléchargement du MP4.
- Rapport JSON sauvegardé (prompt, modèle, résolution, durée, crédits, fichiers).

## Tableau récapitulatif

| Étape | Outil | Sortie |
|-------|-------|--------|
| Brief | Utilisateur + DA | ProjectBrief |
| Inspiration | index_ressources.json | Liens, hashtags, outils |
| Prompt | DeepSeek Harness | Prompt vidéo structuré |
| Brouillon | VidoGrid (480p/6s) | MP4 test |
| Validation | Utilisateur | Go / No-go |
| Final | VidoGrid (1080p) | MP4 final + rapport |

## Règles de crédits
- Jamais de final 1080p/30s sans brouillon validé.
- Afficher le coût estimé avant chaque génération.
- Échecs remboursés automatiquement par VidoGrid.

## Triggers associés
- "pipeline vidéo"
- "workflow production"
- "produire vidéo"
- "brouillon puis final"
