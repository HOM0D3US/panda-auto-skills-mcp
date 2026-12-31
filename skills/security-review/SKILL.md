---
name: security-review
description: >
  Audit de sécurité et de posture pour tout projet Windows local (cybersécurité, code, dépendances,
  secrets, configuration). À utiliser pour "security", "audit", "vulnerability", "scan sécurité",
  "faille", "CVE", "OWASP", "Snyk", "recherche de secrets", "durcissement" ou avant toute mise en
  production. Ne jamais afficher ni enregistrer de clé, token ou mot de passe en clair.
---

# security-review — Audit de sécurité

## Références technologiques
- **Snyk CLI** (`snyk test`, `snyk code test`, `snyk container test`) — scan des dépendances npm / pip / cargo / NuGet et du code.
- **OWASP** (Top 10, ASVS, Cheat Sheets) — référentiel de contrôles.
- **GitHub Code Security** — secret protection, Dependabot, CodeQL, branch protection.
- **Règles du dépôt** : `C:\Users\pisti\Documents\Projet par défaut\AGENTS.md`.

## Déclencheurs
"security", "audit", "vulnerability", "scan sécurité", "faille", "cve", "owasp", "snyk", "secret", "durcissement", "audit de code".

## Outils disponibles sur ce PC
- `snyk` (si installé, vérifier `snyk --version` avant usage ; sinon le signaler)
- `gh` (GitHub CLI, `gh api`, Code Security)
- `C:\Users\pisti\Documents\Projet par défaut\skill.sh check`
- Passerelle locale `http://127.0.0.1:4000` (ne jamais afficher la clé)

## Workflow
1. **Périmètre** : lister les fichiers / dépôts / dépendances ciblés. Ne rien modifier sans accord.
2. **Secrets** : rechercher clés API, tokens, mots de passe, fichiers `.env` versionnés, `claude_desktop_config.json`, `AI-Setup\.env`. **Masquer systématiquement la valeur** ; ne jamais écrire de secret dans `C:\Claude-dots` ni dans un rapport.
3. **Dépendances** : `snyk test` (ou `npm audit` / `pip-audit` en repli) ; lister CVE avec sévérité.
4. **Code** : OWASP Top 10 — injection, authentification, contrôle d'accès, crypto, config, SSRF, XSS, désérialisation, logs, composants vulnérables.
5. **Configuration & permissions** : moindre privilège, accès fichiers, scripts PowerShell (`-ExecutionPolicy Bypass` uniquement si nécessaire et explicité), points d'écoute locaux.
6. **Findings** : classer **CRITIQUE / ÉLEVÉ / MOYEN / FAIBLE** avec `chemin:ligne`, preuve (sans secret), impact, correction proposée.
7. **Auto-fix** : uniquement si réversible et validé par l'utilisateur ; vérifier par preuve après correction.

## Règles non négociables
- Aucun secret affiché, copié ou journalisé — jamais de valeur en clair, même dans un rapport « de preuve ».
- Ne jamais modifier ni supprimer `C:\Claude-dots\Video\le LABO 1.mp4`.
- Ne jamais éditer `%APPDATA%\Claude\claude_desktop_config.json` pendant que Claude Desktop est ouvert.
- Vérifier par preuve (code de sortie, HTTP, log), ne pas deviner.
- Demander confirmation avant toute action destructive ou irréversible.

## Sortie
Rapport court en français : Résumé (1–3 lignes) / Tableau des findings classés / Actions recommandées / Preuves / Manques ou outils absents.
