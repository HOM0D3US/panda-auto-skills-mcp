---
name: product-placement-skill
description: "product-placement-skill — Placement de produits dans la vidéo."
---

# product-placement-skill — Placement de produits dans la vidéo

## Objet
Intégrer naturellement une marque / un produit dans une scène vidéo (placement de produits) : repérage des zones d'insertion, génération des visuels, montage cohérent, mesure d'impact.

## Déclencheurs
"placement de produit", "product placement", "intégrer marque", "insert produit", "placement scénarisé", "vidéo pub", "sponsoring".

## Outils
`vidogrid_api`, `image_generation`, `video_editor`, `placement_tracker`, `ffmpeg`.

## Modèles (via DSH / LiteLLM)
- `nvidia-super-vl` — analyse de scène, cohérence visuelle (ombre, perspective, échelle).
- `nvidia-nemotron` — stratégie de placement, choix des beats narratifs.
- `dsh-mistral` — exécution via DeepSeek Harness headless.

## Workflow
1. Lecture du rush / storyboard existant.
2. Repérage des zones libres et des beats compatibles avec une insertion produit.
3. Proposition de 2-3 emplacements (objet tenu, fond, écran, vêtement, accessoire).
4. Génération des visuels produits (Vidogrid / image gen) adaptés à l'éclairage et à l'angle.
5. Intégration au montage (ffmpeg / Vidogrid) avec vérification de cohérence.
6. Brouillon 720p → validation → final 1080p.
7. Mémorisation du placement (marque, produit, timecode, scène) en mémoire durable.

## Sortie
`placement-plan.md` (timecodes, zones, visuels), vidéo brouillon, vidéo final après OK explicite.

## Règles de sécurité
- 1 produit par beat max (ne pas surcharger la scène).
- Jamais de marque concurrente sans accord explicite.
- Respect des droits d'image et des marques.
- Aucun secret ni clé dans les prompts.

## Exemple d'invocation
`/skill product-placement-skill "intégrer la boisson X dans la scène 3 du vidéo drama Y"`
