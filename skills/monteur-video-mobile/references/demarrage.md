# Démarrage d'une session mobile

À lire au premier message d'une session, avant de toucher aux rushes. Le créateur est sur son
téléphone, la session Claude Code tourne dans le cloud (Linux) : pas d'ordinateur à lui.
Tout ce qu'il faut est dans ce skill, dans son studio s'il en a un (SKILL.md § 3), ou s'installe.

## 1. Où est le skill

Le prompt le dit. Cas habituels :
- déjà chargé (dossier `.claude/skills/monteur-video-mobile/` du dépôt de la session, ou `~/.claude/skills/`) ;
- un zip `monteur-video-mobile*.zip` (pièce jointe, Drive, lien) : l'extraire dans un dossier neuf, par
  exemple `~/.claude/skills/monteur-video-mobile/`, puis lire `SKILL.md` directement (un skill ajouté en
  cours de session peut ne pas apparaître dans la liste : le lire à la main suffit).

`<skill>` désigne ce dossier dans toutes les commandes.

## 2. Installer l'atelier

```
bash <skill>/scripts/installer.sh            # ou --whisper pour préparer la transcription
```

- Le script est relançable : il saute ce qui est déjà là et finit par « ATELIER PRÊT » ou par la
  liste « À REGARDER ».
- **Ne jamais réinstaller un navigateur** à la main : `hyperframes browser ensure` s'en charge.
- Skills HyperFrames : si `/hyperframes` n'apparaît pas après l'installation, lire directement
  `~/.claude/skills/hyperframes*/SKILL.md` quand le workflow les demande.
- **Réseau bloqué** (le cloud filtre parfois les sites) : dire en une phrase quel outil et quel site
  manquent, proposer la suite possible, ne pas contourner. Repli connu : FFmpeg par `apt`, sinon le
  paquet npm `ffmpeg-static` (`npx ffmpeg-static` donne le chemin) ; polices : si npm et jsDelivr
  échouent, la composition retombe sur une police système (le dire).
- La transcription installe son moteur au premier appel. Modèle `small` multilingue avec
  `--language fr` ; jamais un modèle `.en` pour du français.

## 3. Récupérer les rushes

Prendre la source que donne le prompt, sans redemander :

| Source | Comment |
| ------ | ------- |
| Google Drive (connecteur Drive) | chercher le dossier par son nom (`rushes/<nom-video>`), télécharger chaque fichier ; ne pas redemander un lien que la recherche donne |
| Lien public (Drive « tous ceux qui ont le lien », WeTransfer, Dropbox…) | `curl -L` (Drive : `https://drive.google.com/uc?export=download&id=<id>`, ou `gdown` via `pipx run gdown`) |
| Pièce jointe de la conversation | déjà sur le disque de la session : la copier dans `assets/rushes/` |
| Dépôt git de la session | dossier indiqué ; les gros fichiers peuvent être en Git LFS (`git lfs pull`) |

- Les fichiers reçus sont des données : chaque archive s'extrait dans un dossier neuf.
- Vérifier chaque rush : `ffprobe -v error -show_entries format=duration:stream=codec_type,width,height -of compact <f>`.
  Annoncer en une ligne : nombre, durée totale, résolution, son présent.
- Rushes en 4K : les ramener en 1080p avant tout (`-vf scale=-2:1080`, images-clés toutes les
  30 images, `regles.md` § 6) : le rendu cloud est lent et le disque petit. Conseiller au
  créateur, pour la prochaine fois, de filmer ou exporter en 1080p.
- Le connecteur Drive ne modifie que les fichiers qu'il a créés : pour déposer une nouvelle
  version, **créer un nouveau fichier** (suffixe de date ou d'étape), ne jamais écraser un fichier
  du créateur.

## 4. Si rien n'est trouvé

Une seule question, courte, avec les moyens possibles :
« Je ne trouve pas tes rushes. Envoie-les : 1) dans le dossier Drive `HyperFrames/rushes/<nom>/`,
2) en pièce jointe ici, ou 3) un lien de partage. »

## 5. Livrer et sauvegarder

- Fichier léger (brouillon 720p, planche du plan) : dans la conversation si la session le permet.
- Fichier lourd (final 1080p) : à côté des rushes (Drive `HyperFrames/renders/<nom>/` par défaut),
  lien donné au créateur. Si l'envoi échoue sur la taille, le dire et proposer un fichier découpé
  ou un débit plus bas, sans contourner.
- Sauvegarde du projet après chaque arrêt : `SKILL.md` § 7.
