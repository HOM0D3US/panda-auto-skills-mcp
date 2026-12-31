---
name: video-drama-skill
description: "video-drama-skill — Vidéo dramatique (court métrage / scène / teaser)."
---

# video-drama-skill — Vidéo dramatique (court métrage / scène / teaser)

## Objet
Concevoir et monter une vidéo dramatique : script, découpage, rythme émotionnel, sous-titres, musique, cohérence des plans.

## Déclencheurs
"video drama", "scène dramatique", "court métrage", "scénario", "découpage", "montage émotionnel", "narration vidéo".

## Outils
`script_writer`, `storyboard_ai`, `video_editor`, `caption_generator`, `tts`, `ffmpeg`.

## Modèles (via DSH / LiteLLM)
- `nvidia-nemotron` — scénario, raisonnement narratif, beats émotionnels.
- `nvidia-super-vl` — vision, cohérence des plans et raccords.
- `nvidia-lightning` — résumés rapides et retouches légères.

## Workflow
1. Brief : sujet, ton, durée cible, format (16:9 ou 9:16), personnages.
2. Écriture du script avec beats émotionnels (incident déclencheur, montée, climax, résolution).
3. Storyboard généré : découpage plan par plan, durée, type de coupe (hard cut, J-cut, L-cut, match cut, jump cut, cross-dissolve — voir MOTION-DESIGN.md).
4. Génération des plans / rushs (Vidogrid) ou utilisation des rushs fournis.
5. Montage : pacing émotionnel (narratif 3-8s/shot, drame tendu 1.5-3s), sous-titres synchronisés, musique sur les temps forts.
6. Brouillon 720p → validation au timecode → final 1080p.

## Sortie
`script.md`, `storyboard.md` (ou HTML), vidéo brouillon, vidéo final.

## Règles
- Appliquer les 12 principes du motion design (MOTION-DESIGN.md).
- Respecter les specs de découpage et timing (MOTION-DESIGN.md).
- Hook dans les 3 premières secondes si format court (TikTok/Reels).

## Exemple d'invocation
`/skill video-drama-skill "scène dramatique 90s : un technico-commercial EnR présente une solution solaire à un client hésitant"`
