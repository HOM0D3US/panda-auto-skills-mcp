---
name: video-ia-huggingface-wan
description: Prepare des workflows et prompts de generation video open-source rapides (Wan 2.1 CausVid, Wan 2.2 Lightning sur Hugging Face) pour creer des plans B-roll courts (480p/720p).
---
# Video IA Hugging Face (Wan 2.1 / Wan 2.2)

1. **Modele & resolution** : Wan 2.1 `1.3B` -> `480p`, `14B` -> `720p`. Wan 2.2 Lightning : attention a l'effet ralenti en 4 etapes (ajuster le nombre d'etapes ou la vitesse au montage).
2. **Prompt physique clair** : une seule action sur 3 a 5 s + mouvement camera simple (`slow dolly in`, `gentle pan`).
3. **Montage propre** : raccorder via `montage-ffmpeg-pro` et respecter la charte EON IVOIRE (vrai logo + filigrane mobile).
