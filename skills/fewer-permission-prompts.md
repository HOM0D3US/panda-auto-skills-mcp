# fewer-permission-prompts — Réduction des invites de permission

## Référence technologique
- **YOLO mode** — actions réversibles auto-approuvées (AGENTS.md).
- **Modèle** : NVIDIA nemotron-3.5-lightning-30b-a3b.

## Déclencheurs
"fewer prompts", "auto-approve", "moins de permissions", "yolo".

## Règles
- **Auto-approuvé** : lectures, éditions de configs locales, scripts, vérifications, installs réversibles.
- **Demande utilisateur** : secrets API, actions destructives/irréversibles, élévation admin, publication/achat externe.
- Jamais de clé affichée ni enregistrée en clair.

## Workflow
1. Évaluer si l'action est réversible.
2. Si oui → exécuter immédiatement + vérifier (code de sortie, fichier, HTTP 200).
3. Si non → bloquer et présenter l'action exacte attendue.
