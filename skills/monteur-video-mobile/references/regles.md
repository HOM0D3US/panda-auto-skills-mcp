# Règles de montage

Règles générales, valables quel que soit le style. Celles du créateur (prompt, `profil.md`) priment.

## 1. Le hook

- Les 3 premières secondes disent pourquoi rester : la promesse, le résultat, la question ou le
  problème. Pas de logo, pas d'intro, pas de « salut tout le monde » s'il existe une meilleure phrase.
- Si la meilleure phrase est plus loin dans les rushes, proposer de la remonter en ouverture (au
  plan, comme une coupe) ; ne jamais inventer une phrase.
- Le hook a le montage le plus dense de la vidéo : image qui change, mot-clé à l'écran, son.

## 2. La coupe

- Couper les reprises (garder la dernière bonne prise), les faux départs, les hésitations, les
  silences trop longs (> 0,4–0,6 s en dynamique, > 0,8 s en posé).
- **Toujours dans une pause** : jamais au milieu d'un mot ni d'une phrase ; laisser 2–3 images
  d'air avant et après la voix ; fondu audio de 10–20 ms à chaque coupe pour éviter les clics.
- Une coupe saute au visage : la masquer par un changement de cadre (zoom de 10–15 %), un insert
  ou une transition, pas en la laissant brute deux fois de suite.
- Ne jamais couper une information (chiffre, étape, nom) : dans le doute, la garder et la signaler.
- Si plusieurs caméras ou un son séparé : un seul son principal, les autres coupés.
- Lister chaque coupe dans `PLAN.md` en clair (timecode, ce qu'on retire, pourquoi) avec le total gagné.

## 3. Rythme et habillage

- **Dynamique** : plans de 2,5–4 s, relance visuelle (changement de cadre, mot, insert) toutes les
  3–5 s. **Posé** : plans de 5–10 s, relance toutes les 8–12 s, peu de texte.
- Un écran sans le visage (texte, schéma, capture) : ~8–10 s au plus, quelque chose qui bouge au
  moins toutes les 1,5–2 s, puis retour au visage.
- Chaque apparition tombe sur un mot ou un temps de la voix (table des mots de la transcription).
  Entrées courtes (0,2–0,4 s), sorties encore plus courtes.
- Texte à l'écran : court (2–5 mots), repris de la voix, grand et lisible sur téléphone ; jamais
  sur le visage ; un seul style d'écriture à la fois.
- Zooms sur le visage : variés (avant, arrière, léger glissé), jamais deux plans de suite au même
  cadre ; ne jamais montrer un bord vide (le décalage ne dépasse pas ce que le zoom couvre).
- Enregistrement d'écran : zoom sur ce qui est nommé ou cliqué, et vérifier sur une capture que
  l'élément est bien dans le cadre zoomé.
- Vertical (9:16) : tout reste dans les zones sûres (les bords haut et bas sont masqués par
  l'interface de l'application) ; les habillages se placent autour des sous-titres, jamais dessus.

## 4. Son

- Voix d'abord : normalisée à −14 LUFS avant le montage, rien n'est plus fort qu'elle.
- Musique sous la voix à −20 / −24 dB (un peu plus haut sans voix), qui change d'ambiance aux
  changements de partie ; atténuée automatiquement sous la voix (`/hyperframes-audio`).
- Bruitages : chaque son souligne quelque chose qui se voit (mouvement = whoosh, apparition = pop
  ou clic, révélation = impact, avant une révélation = montée qui finit pile sur la coupe). Varier ;
  pas le même son cinq fois de suite.
- Placer la **crête** du son sur l'image de l'événement, pas le début du fichier.
- Chaque `<audio>` a un `id` et est enfant direct de la racine (sinon muet au rendu).
- Après le rendu, remesurer : si la bande-son est plus basse que prévu, remplacer la piste audio
  par le mix sans réencoder l'image (`-map 0:v -map 1:a -c:v copy`).

## 5. Placement

- Deux habillages ne se recouvrent pas, sauf empilement voulu ; une entrée arrive de l'extérieur de
  sa zone, jamais en traversant un voisin.
- Contrôle avant tout rendu : `npx hyperframes preview --background`, ouvrir l'aperçu et exécuter
  `scripts/chevauchements.js` (marquer `data-habillage`, `data-ecriture`, `data-camera` sur les
  éléments) ; corriger jusqu'à ne garder que des croisements d'une image dans une transition.
- L'outil ne voit pas les visages : regarder une capture de chaque scène face caméra
  (`npx hyperframes snapshot --at …`).

## 6. Rendu

- Ré-encoder les rushes avec des images-clés rapprochées (`-g 30`) et en 1080p avant de les poser.
- Capturer les moments clés en image avant de rendre (une capture = secondes, un rendu = minutes).
- Les effets lourds (`filter: blur`, `backdrop-filter`, grands dégradés, `clip-path`) coûtent cher :
  vers 40 par composition le rendu peut peindre du noir. Composer une vidéo longue **par sections**,
  assembler ensuite ; une retouche ne coûte alors qu'une section.
- Vérifier les passages noirs (`ffmpeg -vf blackdetect`) sur tout rendu long.
- Vider le cache quand rien ne tourne (`hyperframes clean`) ; l'historique
  (`~/.cache/hyperframes/history`) peut grossir de plusieurs Go : le vider après le final.
- Fichier final : 1080p, −14 LUFS, balises de couleur BT.709 (`-colorspace bt709 -color_primaries
  bt709 -color_trc bt709`), sinon les visages peuvent virer.

## 7. Contrôles avant de livrer

- [ ] Aucun texte ni chiffre qui ne vient pas du créateur.
- [ ] Hook dans les 3 premières secondes.
- [ ] Aucun écran sans visage trop long ; rien de figé plus de 2 s sur un écran sans lui.
- [ ] Aucune coupe au milieu d'un mot ; pas de clic audio aux coupes.
- [ ] Aucun recouvrement (audit § 5) ; rien sur le visage ; zones sûres en 9:16.
- [ ] Écrans propres (onglets, notifications, données personnelles cachés).
- [ ] Appel à l'abonnement présent (s'il a donné sa chaîne).
- [ ] −14 LUFS mesuré sur le fichier rendu ; pas de passage noir.

## 8. Méthode

- Construire par plans de 4 à 10 s, puis assembler.
- Une retouche = une chose changée, tout le reste identique.
- Blocage technique : chercher la solution (documentation, `hyperframes docs`, essai) avant de
  déranger le créateur.
