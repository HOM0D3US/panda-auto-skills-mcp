---
name: workflow-authoring
description: >
  Conception et orchestration de workflows multi-agents résilients (LangGraph : état partagé,
  transitions, boucles de rétroaction, reprise sur erreur), avec branchement sur les outils locaux
  et la passerelle LiteLLM. À utiliser pour "workflow", "orchestrate agents", "pipeline
  multi-agents", "automatisation", "agent graph".
---

# workflow-authoring — Workflows multi-agents

## Références technologiques
- **LangGraph** — état partagé, nœuds, arêtes conditionnelles, boucles, checkpoints.
- **Passerelle locale** `http://127.0.0.1:4000` (format Anthropic `/v1/messages`) + `start-dsh.cmd`.
- **Orchestrateur du dépôt** : `C:\Users\pisti\Documents\Projet par défaut\MAIN.py`, `harness.yaml`.

## Déclencheurs
"workflow", "orchestrate agents", "pipeline multi-agents", "automatisation", "agent graph", "langgraph".

## Outils
`langgraph`, `langchain`, `nvidia-nim` via LiteLLM, `dsh-headless`, `MAIN.py`.

## Workflow
1. **Définir les rôles** : recherche → analyse → écriture → relecture ; un rôle = un nœud, une responsabilité.
2. **Contrat d'état** : schéma explicite (entrées, sorties, erreurs, source), sans secret dans l'état persisté.
3. **Transitions** : conditions de succès / échec, retries bornés, boucle de relecture, point d'arrêt humain avant action irréversible.
4. **Exécution** : logs par nœud, identifiant d'exécution, reprise depuis checkpoint si disponible.
5. **Surveillance** : dès que le workflow doit tourner à intervalle fixe, brancher `/loop` (idempotence + pidfile).
6. **Validation** : vérifier chaque sortie par preuve avant de passer au nœud suivant.

## Règles
- Jamais de clé ou token dans l'état, les logs ou les prompts partagés.
- Toute action destructive ou externe nécessite une validation humaine explicite dans le graphe.
- Ne jamais éditer `claude_desktop_config.json` pendant que Claude Desktop est ouvert.

## Sortie
Graphe / script déployé, logs d'exécution, résultat par nœud, commande de relance exacte.
