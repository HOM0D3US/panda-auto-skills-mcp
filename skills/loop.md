# loop — Tâches récurrentes

## Référence technologique
- **Cron-like** — exécution planifiée (toutes les X minutes/heures).
- **Modèle** : NVIDIA nemotron-3.5-lightning-30b-a3b.

## Déclencheurs
"every X minutes", "loop", "recurring", "tâche récurrente", "automatisé".

## Outils
`python-Main.py`, `dsh-headless`, `cron`, `task-scheduler`.

## Workflow
1. Définir la tâche et l'intervalle.
2. Exécuter de manière idempotente (sûr à répéter).
3. Logger chaque exécution (fichier + pidfile).
4. Auto-redémarrage en cas d'échec.
5. Notification sur fin ou erreur.

## Exemples de boucles
- Health check (5m) : litellm, freellmapi, hermes.
- Memory consolidation (1h).
- Video render queue (10m).
- Marketing content calendar (6h).
