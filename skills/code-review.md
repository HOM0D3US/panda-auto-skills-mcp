# code-review — Revue de code

## Référence technologique
- **GitHub PR / GitLab MR** — revue de pull requests et merge requests.
- **LangGraph** — github.com/langchain-ai/langgraph (46.3k stars) — workflow multi-agent de revue (recherche → analyse → écriture → relecture).
- **Modèle** : NVIDIA nemotron-3-ultra-550b-a55b.

## Déclencheurs
"review", "check code", "find bugs", "revue de code", "pull request", "merge request".

## Outils
`github-api`, `gitlab-api`, `langgraph`, `diff-parser`.

## Workflow
1. Lecture du diff / PR.
2. Analyse des bugs, vulnérabilités, régressions.
3. Propositions de corrections concrètes.
4. Refactoring suggéré.

## Sortie
Commentaires sur le PR, liste des fichiers à modifier, score de risque.
