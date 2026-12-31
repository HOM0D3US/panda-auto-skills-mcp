---
name: simplify
description: >
  Nettoyage et refactoring sans changement de comportement : suppression du code mort, réduction
  de la complexité, fonctions plus petites et mieux nommées. À utiliser pour "simplify", "clean up",
  "refactor", "nettoyer", "alléger", "simplifier ce fichier".
---

# simplify — Nettoyage et refactoring

## Référence technologique
Refactoring standard (Martin Fowler, Clean Code), outils locaux selon le langage : `black` / `ruff`, `prettier`, `eslint`, `ast-parser`.

## Déclencheurs
"simplify", "clean up", "refactor", "nettoyer", "alléger", "simplifier".

## Workflow
1. Lire le code cible et établir la liste des comportements à préserver (vérifiable par commande ou test).
2. Supprimer : code mort, imports inutilisés, redondances, variables temporaires superflues.
3. Simplifier : conditions imbriquées, boucles, early-returns, noms explicites.
4. Découper en fonctions petites et nommées ; limiter les effets de bord.
5. Vérifier l'équivalence fonctionnelle par preuve (`python -m py_compile`, commande de statut, sortie avant/après).

## Règles
- Aucun changement de comportement ni de contrat public sans validation explicite.
- Pas de « nettoyage » opportuniste hors du périmètre demandé.
- Ne jamais toucher aux secrets ni aux fichiers protégés (`C:\Claude-dots\Video\le LABO 1.mp4`).

## Sortie
Diff avant/après, métriques de complexité (lignes, profondeur, fonctions), preuve de vérification.
