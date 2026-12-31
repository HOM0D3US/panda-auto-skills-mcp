# workflow-authoring — Workflows multi-agents

## Référence technologique
- **LangGraph** — github.com/langchain-ai/langgraph (46.3k stars) — orchestration d'agents résilients, état partagé, boucles de rétroaction.
- **Modèle** : NVIDIA nemotron-3-ultra-550b-a55b (planification) + nemotron-3.5-lightning-30b-a3b (exécution rapide).

## Déclencheurs
"workflow", "orchestrate agents", "pipeline multi-agents", "automatisation".

## Outils
`langgraph`, `langchain`, `nvidia-nim`, `dsh-headless`.

## Workflow
1. Définir les agents spécialisés (recherche, analyse, écriture, relecture).
2. Configurer l'état partagé et les transitions.
3. Déployer en boucle ou à la demande.
4. Monitoring des exécutions.

## Sortie
Workflow déployé, logs d'exécution, résultats par agent.
