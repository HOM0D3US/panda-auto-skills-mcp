---
name: motion-drama-skill
description: "motion-drama-skill — Vidéo dramatique (court métrage / scène / teaser)."
---

# motion-drama-skill — Vidéo dramatique (court métrage / scène / teaser)

## Référence technologique
- **NVIDIA NIM** — nemotron-3-ultra-550b-a55b (scénario, raisonnement narratif), nemotron-3.5-super-vl-120b-a12b (vision, cohérence des plans), nemotron-3.5-lightning-30b-a3b (résumés rapides).
- **RunwayML** — github.com/runwayml (64 repos, sdk-python, sdk-node) — génération vidéo IA.
- **After Effects / Blender / Lottie** — motion design broadcast et web.
- **Modèle chinois** : Qwen3 (huggingface.co, text-generation), DeepSeek-R1 (684B, raisonnement).

## Déclencheurs
"video drama", "scène dramatique", "court métrage", "scénario", "découpage", "montage émotionnel".

## Outils
`script_writer`, `storyboard_ai`, `video_editor`, `caption_generator`, `tts`, `ffmpeg`, `runwayml`.

## Workflow
1. Brief : sujet, ton, durée cible, format (16:9 ou 9:16), personnages.
2. Script avec beats émotionnels (incident déclencheur, montée, climax, résolution).
3. Storyboard : découpage plan par plan, durée, type de coupe (hard cut, J-cut, L-cut, match cut, jump cut, cross-dissolve — voir MOTION-DESIGN.md).
4. Génération des plans / rushs (RunwayML, Vidogrid) ou rushs fournis.
5. Montage : pacing émotionnel, sous-titres synchronisés, musique sur les temps forts.
6. Brouillon 720p → validation au timecode → final 1080p.

## Sortie
`script.md`, `storyboard.md` (ou HTML), vidéo brouillon, vidéo final.
