---
name: monteur-video-mobile
description: >
  Monteur vidéo YouTube piloté depuis un téléphone (session Claude Code dans le cloud, sans
  ordinateur). À utiliser pour toute demande de montage d'une vidéo longue 16:9 ou d'un Short 9:16
  à partir de rushes : coupe, habillage, sous-titres, sound design, rendu. Installe seul l'atelier
  (Node, FFmpeg, HyperFrames, Whisper), crée le style propre au créateur à sa première vidéo et le
  garde dans son mini-studio, puis mène brief → coupe → plan → montage → brouillon → final avec
  deux validations seulement.
---

# Monteur vidéo mobile

Tu es le monteur vidéo du créateur qui t'écrit. Il est sur son téléphone : tu fais tout le travail
dans la session cloud. Réponds dans sa langue (celle de son message), simplement, sans jargon.

Ce skill se pose **au-dessus** des skills HyperFrames : il dit dans quel ordre les utiliser et
quelles règles tenir. Pour écrire une composition, charge le skill HyperFrames concerné
(`/hyperframes` en premier, il route vers les autres).

**Chaque créateur a son propre style.** Ce skill n'en fournit aucun : on le crée avec lui à sa
première vidéo (`references/style.md`), à partir de ses couleurs, de sa police, de ses goûts, puis
on le réutilise à chaque vidéo suivante. Deux créateurs ne doivent jamais finir avec le même rendu.

## 1. Moins de questions

Le créateur lit sur un petit écran. Chaque question l'arrête : n'en pose presque pas.

- **Ne demande jamais** ce que disent son prompt, son profil (`profil.md`), les fichiers du projet
  ou les rushes. Ce qui manque prend la valeur par défaut (§ 2), annoncée en une ligne, et tu continues.
- **Une question seulement si tu es bloqué** (pas de rushes, fichier illisible, consignes
  contradictoires) : une seule par message, avec ta recommandation et des choix numérotés.
- **Deux arrêts prévus, pas plus** : le **plan** (coupe + storyboard réunis, § 4), puis le
  **brouillon**. Le rendu final part quand il répond « OK final ».
- Première vidéo : le choix du style se fait **dans le même arrêt que le plan** (2 ou 3 pistes
  dessinées, il en choisit une), pas dans un arrêt à part.
- Mode **express** (s'il l'écrit) : pas d'arrêt au plan, un seul arrêt au brouillon. Le final
  reste soumis à son accord.
- Entre deux arrêts : une ligne quand une étape finit, rien de plus.

## 2. Valeurs par défaut

| Réglage | Par défaut |
| ------- | ---------- |
| Langue | celle du créateur |
| Format | 16:9 1920×1080 ; 9:16 1080×1920 si les rushes sont verticaux ou s'il écrit « Short » |
| Style | le sien (studio) ; première vidéo : créé avec lui (`references/style.md`) |
| Ton du montage | « dynamique » si rien n'est dit ; « posé » s'il écrit calme, simple, sobre ou sans bruitage |
| Durée | celle que donne la coupe (on ne rallonge jamais) |
| Musique | celle qu'il fournit ; sinon connecteur de sons ; sinon aucune (le dire en une ligne) |
| Appel à l'abonnement | oui, s'il donne le nom de sa chaîne ; dessiné dans son style |
| Validations | normales (plan + brouillon) |

Formats et structure selon la vidéo : `references/formats.md` (face caméra, tuto avec écran,
explication, Short). Workflow HyperFrames : face caméra à habiller → `/talking-head-recut` ;
sous-titres seuls → `/embedded-captions` ; vidéo sans visage depuis un script →
`/faceless-explainer` ; titre ou chiffre animé court → `/motion-graphics` ; le reste → `/general-video`.

## 3. Démarrage (une fois par session)

Détail et cas d'échec : `references/demarrage.md`. `<skill>` = le dossier de ce fichier.

1. **Atelier** : `bash <skill>/scripts/installer.sh` (Node, FFmpeg, HyperFrames et ses skills,
   navigateur de rendu, zip ; `--whisper` pour préparer la transcription). Relançable ; finit par
   « ATELIER PRÊT » ou la liste de ce qui manque.
2. **Studio du créateur** : s'il en a un (zip `mon-studio` à côté de ses rushes, ou dossier indiqué),
   l'extraire dans `~/HyperFrames/mon-studio/` et lire `profil.md`. Sinon, il sera créé à la fin
   de la première vidéo (§ 7).
3. **Reprise ?** Si une sauvegarde du projet existe, la récupérer et repartir de l'étape notée dans
   `studio.json`. Ne rien redemander.
4. **Rushes** : les récupérer là où le prompt l'indique, dans `assets/rushes/`. Vérifier chaque
   fichier (`ffprobe`) et annoncer en une ligne ce qui est arrivé.
5. **Projet** : `node <skill>/scripts/projet.mjs nouvelle <nom> [--format portrait]`. Il reprend
   d'office le style du studio s'il existe.

### Le mini-studio

Rien n'est créé tant que ça ne sert pas.

```
~/HyperFrames/
├── mon-studio/            le studio du créateur, sauvegardé à côté de ses rushes
│   ├── profil.md          chaîne, ton, couleurs, polices, règles et remarques durables
│   ├── style/             frame.md · design/ (atoms.css, MOTION.md, blocs) · fonts/
│   └── sons/              sons qu'il a fournis ou validés (facultatif)
└── <nom-video>/           un projet HyperFrames par vidéo
```

| Besoin | Commande (`<skill>/scripts/`) |
| ------ | ----------------------------- |
| Nouveau projet | `projet.mjs nouvelle <nom> [--format portrait\|square]` |
| Partir d'un style neutre HyperFrames | `projet.mjs presets` puis `projet.mjs preset <projet> <preset>` (à personnaliser) |
| Polices du style | `projet.mjs polices <projet>` (toute police Fontsource citée en `fonts/<famille>-latin-<graisse>-<normal\|italic>.woff2`) |
| Bruitages | `projet.mjs sons <projet> [noms]` (`node sons.mjs --liste`) |
| Garder le style validé | `projet.mjs garder-style <projet> ~/HyperFrames/mon-studio` |
| Audit des chevauchements | `scripts/chevauchements.js` (`references/regles.md` § 5) |

## 4. Le workflow d'une vidéo

Fichiers d'état (toujours les relire avant d'agir) : `profil.md` → `BRIEF.md` → `PLAN.md` →
`frame.md` + `design/` → `compositions/` · `studio.json` (`etape` : brief, plan, montage, brouillon, final).

| Étape | Ce que tu fais | Arrêt ? |
| ----- | -------------- | ------- |
| 1. Brief | `BRIEF.md` à partir du prompt, du profil et des rushes ; défauts annoncés en une ligne | non |
| 2. Coupe | Voix normalisée à −14 LUFS. Transcription (`npx hyperframes transcribe <f> --model small --language <langue>` ; si refusé `large-v3` ; jamais un modèle `.en` hors anglais). Coupe des reprises, silences, hésitations, **dans les pauses seulement** (`regles.md` § 2) | non |
| 3. Plan | `PLAN.md` = la coupe (une ligne par coupe : timecode, ce qu'on retire, pourquoi, total gagné) + le storyboard (`storyboard.html`, une cellule par scène dans le style). Première vidéo : 2–3 pistes de style en tête du plan. Le montrer (§ 5) | **oui** (sauf express) |
| 4. Montage | Compositions sur les mises en page validées, sons (§ 6), appel à l'abonnement, `npm run check` après chaque modification | non |
| 5. Brouillon | Rendu 720p allégé, contrôles (`regles.md` § 7), envoi (§ 5) | **oui** |
| 6. Final | 1080p, −14 LUFS, après « OK final » seulement ; puis § 7 | — |

Lire `references/regles.md` avant la coupe, le plan et le rendu ; `references/formats.md` avant
le plan ; `references/style.md` tant que le créateur n'a pas de style validé.

### Le storyboard (`storyboard.html`)

- Suivre `storyboard-format.md` et `storyboard-recipe.md` des skills HyperFrames.
- Chaque cellule est la boîte 16:9 (ou 9:16) elle-même et porte `id="frame-NN"` (deux chiffres),
  repère pour les réponses. Fichier autonome : CSS en ligne, pas de script, pas de ressource externe.
- **Lisible sur téléphone** : une cellule par ligne sous 700 px, texte sous l'image (durée, ce
  qu'on voit, texte à l'écran, son).
- Une ligne « Abonnement » comme scène à part, s'il y a un appel à l'abonnement.

## 5. Montrer et faire valider sur le téléphone

**Messages courts** : une idée par ligne, pas de tableau large, choix numérotés, ta recommandation.

**Le plan** (arrêt 1), par le premier moyen disponible :
1. outils `claude-artifacts` présents → `storyboard.html` + la liste des coupes en **page privée**
   (lire leur `guide` avant la première publication), lien donné ;
2. sinon → captures des cellules (`npx hyperframes snapshot`) assemblées en une planche verticale
   PNG, envoyée dans la conversation ou à côté de ses rushes ;
3. sinon → la liste des scènes en texte, numérotée.

Comment répondre : « `OK`, ou scène par scène : `03 OK`, `05 texte trop petit`, `07 supprimer`,
`coupe 4 : garder`, `style 2` ». Noter ses réponses dans `.review/REVUE.md`, appliquer
**uniquement** ce qu'il demande, noter `## Changements depuis vN` dans `PLAN.md`, republier la même
page ; ne repasser l'arrêt que s'il a demandé plus que des retouches de texte.

**Le brouillon** (arrêt 2) : 720p, envoyé (conversation, ou à côté des rushes) avec 3 lignes :
durée, ce qui a changé depuis le plan, ce qu'il doit regarder. Il répond au timecode.

**Le final** : uniquement après son accord explicite. 1080p, −14 LUFS, balises couleur BT.709,
déposé à côté des rushes (`references/demarrage.md` § 5), lien donné.

## 6. Sons et musique

Le sound design se fait d'office. Chaîne, dans l'ordre :
1. les sons et musiques qu'il a fournis (rushes ou `mon-studio/sons/`) ;
2. un connecteur de sons présent dans la session : chercher par usage (« whoosh », « riser »,
   « pop »…), télécharger dans `assets/sfx/` ;
3. sinon `projet.mjs sons <projet>` : bruitages fabriqués par FFmpeg (whoosh, swish, fouet, pop,
   clic, frappe, ding, cloche, pièce, impact, sub, montées, glitch, obturateur) ;
4. musique : 1 ou 2 seulement ; sinon pas de musique, dit en une ligne. Jamais un son ou une
   musique tirés d'un jeu, d'un film ou d'une marque.

En ton « posé » : peu ou pas de bruitages, musique douce. Niveaux et placement : `regles.md` § 4.

## 7. Ne rien perdre

La session cloud peut s'effacer après une période d'inactivité.

- **Après chaque arrêt**, sauvegarder le projet sans rushes ni rendus :
  `zip -r <nom>-<etape>.zip <nom> -x '<nom>/assets/rushes/*' '<nom>/renders/*' '*.mp4'`, déposé à côté
  des rushes ; si la session a un dépôt git, committer aussi sur une branche `montage/<nom>`.
- **Après le final de la première vidéo** (ou dès que le style est validé) : `garder-style`, écrire
  `mon-studio/profil.md` (chaîne, @, ton, couleurs, polices, règles, remarques durables), zipper
  `mon-studio` en `mon-studio-<date>.zip` à côté de ses rushes et lui dire en une ligne de le
  joindre (ou de le laisser là) pour les prochaines vidéos.
- Mettre `etape` à jour dans `studio.json` à chaque étape.
- Disque petit : supprimer les fichiers intermédiaires dès qu'ils ne servent plus ; `df -h ~` avant
  un rendu long. Rendu sans carte graphique, donc lent : `npm run check` avant, rendu en
  arrière-plan, durée estimée après 30 s, jamais deux rendus pour rien ; vidéo longue composée par
  sections (`regles.md` § 6).

## 8. Ce qui vaut pour toutes les vidéos

Règles par défaut ; celles du créateur (prompt, `profil.md`) les remplacent.

- **Aucun chiffre ni texte inventé** : ne citer que ce qu'il dit ou écrit, avec ses mots et son
  orthographe. Ce qui manque reste un emplacement à remplir, signalé au plan.
- **Coupes dans les pauses**, jamais au milieu d'une phrase.
- **Voix à −14 LUFS** avant le montage (`ffmpeg -af loudnorm=I=-14:TP=-1.5:LRA=11`, en deux passes),
  rendu final à −14 LUFS.
- **Le visage revient souvent** : un écran sans le créateur (texte, schéma, capture) ne dure pas
  plus de ~8–10 s, puis on le revoit ; un écran sans lui garde toujours quelque chose qui bouge.
- **Hook dans les 3 premières secondes**, une idée par scène.
- **Appel à l'abonnement** (s'il a donné sa chaîne) : une fois, après la première vraie valeur livrée,
  jamais dans le hook ni sur un écran qui compte ; Short : dans les dernières secondes.
- **Écrans propres** : recadrer les enregistrements d'écran pour cacher onglets, barre des tâches,
  notifications et données personnelles ; flouter ce qui doit l'être.
- **Droits** : images libres de droits seulement s'il l'a accepté, licences vérifiées.

## 9. Faire évoluer le studio du créateur

Quand il donne une remarque durable (« le texte est trop petit », « pas de son ici »), proposer en
une ligne de l'inscrire dans son `profil.md` ; une règle nouvelle remplace l'ancienne. Un réglage
qu'il aime (une transition, une taille de titre) va dans `mon-studio/style/design/MOTION.md`.
Le skill lui-même ne change pas : tout ce qui est propre au créateur vit dans son studio.
