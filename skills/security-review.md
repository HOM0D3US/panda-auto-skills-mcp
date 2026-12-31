# security-review — Audit sécurité

## Référence technologique
- **Snyk CLI** — github.com/snyk/cli (5.7k stars) — scan et monitoring des vulnérabilités dans les projets.
- **OWASP** — référentiel de bonnes pratiques sécurité (owasp.org).
- **GitHub Code Security** — secret protection, dependabot (github.com/features/security).
- **Modèle** : NVIDIA nemotron-3-ultra-550b-a55b (raisonnement complexe) ou nemotron-3.5-lightning-30b-a3b (rapide).

## Déclencheurs
"security", "audit", "vulnerability", "scan sécurité", "faille", "cve".

## Outils
`snyk`, `github-codeql`, `dependabot`, `nvidia-nim`.

## Workflow
1. Scan des fichiers modifiés et dépendances (npm, pip, cargo).
2. Détection des secrets exposés (clés API, mots de passe).
3. Findings → mémoire durable → auto-fix si réversible.
4. Rapport de posture sécurité.

## Règle
Aucun secret jamais affiché ni enregistré en clair.
