---
name: motion-video-montage
description: "motion-video-montage — Montage vidéo."
---

# motion-video-montage — Montage vidéo

## Référence technologique
- **ffmpeg** — traitement vidéo en ligne de commande.
- **DaVinci Resolve API / Premiere Pro scripting** — montage broadcast professionnel.
- **RunwayML** — github.com/runwayml — génération vidéo IA.
- **NVIDIA nemotron-3.5-super-vl-120b-a12b** — analyse de scène, cohérence visuelle.
- **Modèle chinois** : Qwen3, DeepSeek-R1 (huggingface.co).

## Déclencheurs
"edit video", "montage", "cut", "render", "export", "motion-video-montage".

## Outils
`ffmpeg`, `ffprobe`, `davinci-resolve-api`, `premiere-pro-scripting`, `runwayml`.

## Workflow
1. Import des rushs.
2. Coupe : suppression des reprises et silences, voix à -14 LUFS.
3. Plan : liste des coupes avec temps et raisons, storyboard.
4. Montage : compositions, sous-titres, zooms, écritures, sons.
5. Brouillon 720p → validation → final 1080p à -14 LUFS.
6. Export multi-format (16:9, 9:16, 1:1).

## Sortie
Vidéo brouillon 720p, vidéo final 1080p, fichiers intermédiaires.

## Règles
- Coupe jamais au milieu d'une phrase.
- Hook dans les 3 premières secondes (format court).
- Relance visuelle toutes les 2-3 secondes (Short/TikTok).
