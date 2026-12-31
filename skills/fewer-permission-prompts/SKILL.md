---
name: fewer-permission-prompts
description: >
  Mode YOLO maîtrisé : exécuter immédiatement les actions locales réversibles et vérifiables sans
  demander à chaque étape, tout en bloquant secrets, actions destructives, élévation admin et
  publications externes. À utiliser pour "fewer prompts", "auto-approve", "moins de permissions",
  "yolo", "ne me demande pas à chaque fois".
---

# fewer-permission-prompts — Moins d'invites de permission

## Principe
Réduire les allers-retours **uniquement sur les actions sûres et réversibles**, jamais sur le risque.

## Auto-approuvé (exécuter + vérifier directement)
- Lectures de fichiers, listages, recherche, diagnostics, `status`, tests en lecture seule.
- Éditions de configs locales réversibles et scripts locaux (avec sauvegarde si sensible).
- Vérifications réseau locale (`127.0.0.1`), installs réversibles dans l'environnement utilisateur.
- Lancement / redémarrage des services locaux (`start-litellm.cmd`, FreeLLMAPI).

## Toujours demander l'accord explicite
- Accès, copie ou affichage de secrets API, tokens, mots de passe, `.env`.
- Actions destructives / irréversibles : suppression, formatage, `git reset --hard`, overwrite de médias.
- Élévation administrateur, modification du registre système, pare-feu.
- Publication externe, achat, envoi de message, appel API payant.
- Toute action sur `C:\Claude-dots\Video\le LABO 1.mp4` ou `%APPDATA%\Claude\claude_desktop_config.json` pendant que Claude est ouvert.

## Workflow
1. Classer l'action : réversible et locale → exécuter ; sinon → bloquer et présenter l'action exacte attendue.
2. Exécuter avec le moins de privilèges possible.
3. Vérifier par preuve : code de sortie, fichier créé, HTTP 200, log.
4. Rapporter en une ligne ce qui a été fait, sans jamais afficher de secret.

## Règle absolue
Aucune clé, token ou mot de passe en clair dans les prompts, les rapports ou `C:\Claude-dots`.
