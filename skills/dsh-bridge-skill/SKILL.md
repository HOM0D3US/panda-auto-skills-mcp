---
name: dsh-bridge-skill
description: "dsh-bridge-skill — Pont Claude Desktop ↔ DeepSeek Harness."
---

# dsh-bridge-skill — Pont Claude Desktop ↔ DeepSeek Harness

## Objet
Faire exécuter par DeepSeek Harness (DSH) une compétence lourde en arrière-plan, sans bloquer le chat Claude. Claude invoque DSH ; DSH retourne le résultat.

## Déclencheurs
"dsh", "deepseek harness", "exécuter via DSH", "tâche arrière-plan", "headless", "dsh headless".

## Outils
`dsh.cmd` (via `AI-Setup\scripts\start-dsh.cmd`), LiteLLM proxy `http://127.0.0.1:4000/v1`.

## Fonctionnement
- `dsh headless "<question>"` : exécute une requête via le provider `litellm` configuré dans `cordis.patch.yml` (base `http://127.0.0.1:4000/v1`, clé `LITELLM_MASTER_KEY`), retourne la réponse texte.
- `dsh web` : lance l'interface web DSH sur `127.0.0.1:3080` (optionnelle, suivi visuel).
- Le bridge ne stocke jamais de clé : `LITELLM_MASTER_KEY` est lu depuis l'environnement chargé par `start-dsh.cmd` à partir de `AI-Setup\.env`, jamais copié dans `.dsh`.

## Exemple d'usage
`/skill dsh-bridge-skill "génère un plan de placement produit pour la scène 3"` → DSH headless traite et retourne le plan à Claude.

## Sécurité
- Pas de secret exposé par ce skill.
- Respecter la limite : max 100 requêtes/jour sans demander (règle du double).
