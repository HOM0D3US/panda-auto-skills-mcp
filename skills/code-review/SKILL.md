---
name: code-review
description: >
  Revue de code et de pull/merge requests : bugs, régressions, vulnérabilités, qualité et
  propositions de correction. À utiliser pour "review", "check code", "find bugs", "revue de code",
  "pull request", "merge request", "diff", "relire ce code". Combine analyse GitHub PR / GitLab MR
  et workflow multi-agents (LangGraph : recherche → analyse → écriture → relecture).
---

# code-review — Revue de code

## Références technologiques
- **GitHub PR / GitLab MR** (`gh pr diff`, `gh pr checks`, API GitLab).
- **LangGraph** — workflow multi-agent : recherche → analyse → écriture → relecture.
- Compléter avec `/security-review` dès qu'un finding touche à la sécurité ou aux secrets.

## Déclencheurs
"review", "check code", "find bugs", "revue de code", "pull request", "merge request", "diff", "relire".

## Outils
`gh`, `git` (chemin complet si absent du PATH : `%LOCALAPPDATA%\hermes\tools\git-2.56.1+1-win32-x64\cmd\git.exe`), `diff-parser`, `python -m py_compile` pour Python.

## Workflow
1. **Lecture du diff / PR** : périmètre exact, fichiers ajoutés/modifiés/supprimés, contexte métier.
2. **Contrôles fonctionnels** : logique, cas limites, gestion d'erreurs, concurrence, régressions, compatibilité Windows.
3. **Contrôles de sécurité** : OWASP, validation des entrées, secrets en clair, permissions, dépendances → déléguer à `/security-review` si nécessaire.
4. **Qualité** : lisibilité, duplication, complexité, nommage, tests manquants → `/simplify` pour le refactoring.
5. **Propositions** : corrections concrètes avec `chemin:ligne`, extrait avant/après, niveau de risque.
6. **Relecture** : vérifier que chaque proposition ne casse pas le comportement attendu ; ne pas appliquer sans accord.

## Sortie
Score de risque (FAIBLE / MOYEN / ÉLEVÉ / CRITIQUE), liste des commentaires PR prêts à poster, fichiers à modifier, vérifications à relancer. Aucun secret dans la sortie.
