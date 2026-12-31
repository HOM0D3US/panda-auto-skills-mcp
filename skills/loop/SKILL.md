---
name: loop
description: >
  Tâches récurrentes et planifiées (type cron / Planificateur de tâches Windows) : health check des
  services locaux, consolidation mémoire, file de rendu, rappels. À utiliser pour "every X minutes",
  "loop", "recurring", "tâche récurrente", "automatisé", "toutes les X minutes", "surveiller".
---

# loop — Tâches récurrentes

## Référence technologique
Exécution planifiée (cron-like / Planificateur de tâches Windows), scripts locaux `MAIN.py`, `start-dsh.cmd`, automatisation OpenCode.

## Déclencheurs
"every X minutes", "loop", "recurring", "tâche récurrente", "automatisé", "toutes les X minutes", "surveiller".

## Outils
`python MAIN.py`, `dsh-headless`, `cron` / Planificateur Windows, fichier de log + pidfile.

## Workflow
1. **Définir** la tâche, l'intervalle, le périmètre et les critères de succès/échec.
2. **Idempotence** : exécutable N fois sans doublon ni corruption (écriture atomique, verrou).
3. **Verrou** : pidfile pour éviter les chevauchements ; nettoyage à la sortie.
4. **Logs** : horodatage, code de sortie, résultat court ; **aucun secret** dans les logs.
5. **Robustesse** : timeout, retries bornés, auto-redémarrage des services locaux si sûr et réversible.
6. **Notification** : signaler l'échec ou la fin selon le besoin, sans disclosure de clé.

## Boucles utiles sur ce PC
- Health check (5 min) : `127.0.0.1:4000` (LiteLLM), `127.0.0.1:31415` (FreeLLMAPI), Hermes.
- Consolidation mémoire (1 h).
- File de rendu vidéo (10 min).
- Calendrier de contenu (6 h).

## Règles
- Ne jamais planifier d'action destructive ni d'envoi externe sans validation humaine.
- Ne jamais stocker de clé dans la définition de la tâche planifiée : lire depuis `AI-Setup\.env` / config locale.

## Sortie
Commande ou tâche planifiée créée, chemin du log, intervalle, critère de succès, test d'une exécution.
