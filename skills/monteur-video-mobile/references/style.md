# Créer le style du créateur

À lire tant que le créateur n'a pas de style validé dans son studio (`mon-studio/style/`).
Le but : un habillage qui lui ressemble, qu'on reconnaît d'une vidéo à l'autre, et qu'aucun autre
créateur n'a. Ce skill ne fournit volontairement aucun style tout fait.

## 1. Ce qu'on prend chez lui (sans lui poser de question)

Dans l'ordre, ce qui est disponible :
1. ce qu'il a écrit dans son prompt : couleurs, police, ambiance (« sobre », « fun », « premium »…),
   une vidéo ou une chaîne qu'il aime ;
2. ses images : logo, photo de profil, miniature, capture de sa chaîne (dans les rushes ou joints) ;
3. ses rushes eux-mêmes : couleurs du décor, de ses vêtements, lumière (une capture tous les
   quelques plans suffit) ;
4. le sujet de la vidéo et sa niche.

Une vidéo de référence sert à comprendre des **principes** (rythme, densité de texte, type de
transitions) ; on n'en copie jamais les éléments reconnaissables (logo, mise en page signature,
police propriétaire, personnages).

## 2. Trois pistes, un seul arrêt

Construire **2 ou 3 pistes** nettement différentes, chacune avec :
- une **palette** de 4–6 couleurs (fond, texte, accent, accent 2), tirées de ses couleurs ou de son
  décor, contraste lisible sur téléphone ;
- un **duo de polices** (titres / texte), pris dans Fontsource (polices Google, licence OFL) et
  choisi pour sa niche ; jamais deux fois le même duo par défaut ; suivre `typography.md` de
  `/hyperframes-creative` (script de découverte des polices) pour éviter les choix de réflexe ;
- un **traitement** : à plat, néon, brut, éditorial, collage, rétro, minimal… ;
- une **signature de mouvement** : vitesse des entrées, courbes, type de transition, place du texte
  par rapport au visage.

Point de départ possible : un style neutre de HyperFrames (`projet.mjs presets`, `projet.mjs preset`),
mais **toujours personnalisé** (palette, polices, au moins un élément propre) : un preset brut n'est
pas un style de créateur.

Dessiner chaque piste sur 2 cellules du storyboard (un plan face caméra habillé, un écran texte ou
chiffre), en tête du plan, numérotées « style 1 / 2 / 3 ». Recommander une piste. Le créateur
choisit dans la même réponse que le plan (« style 2, OK pour le reste »).

## 3. Écrire le style

Une fois la piste choisie, dans le projet :
- `frame.md` : la spec au format `references/design-spec.md` de `/hyperframes-creative` (tokens de
  couleurs, polices, tailles, à faire / à ne pas faire) ;
- `design/atoms.css` : les classes prêtes à coller (titre, mot-clé, sous-titre, carte, bandeau,
  vignette caméra, appel à l'abonnement…) avec les `@font-face` en
  `url("fonts/<famille>-latin-<graisse>-<normal|italic>.woff2")`, puis `projet.mjs polices <projet>` ;
- `design/MOTION.md` : les gestes (entrées, sorties, transitions, zooms caméra) avec durées et
  courbes, et les sons associés ;
- `design/showcase.html` : une planche d'aperçu (hook, mot-clé, chiffre, liste, face caméra
  habillée, tuto, appel à l'abonnement, fin).

Garder le style dans le studio dès qu'il est validé : `projet.mjs garder-style <projet> ~/HyperFrames/mon-studio`.

## 4. L'appel à l'abonnement

Le dessiner dans le style choisi (pas de modèle fourni) : nom et @ de sa chaîne, sa photo si elle
est disponible (sinon ses initiales), un geste d'abonnement lisible en 3–4 s, un son discret.
Sous-composition `compositions/abonnement.html`, gardée dans `mon-studio/style/design/` pour les
vidéos suivantes. Ne jamais afficher un nombre d'abonnés (il change, il serait faux).

## 5. Changer de style plus tard

S'il demande un autre style : refaire 2–3 pistes, l'ancien `frame.md` est gardé dans
`.review/styles-precedents/`. Rhabiller ce qui existe sans changer structure, textes ni durées
validés. Prévenir que c'est coûteux après le montage (tout est à rhabiller).
