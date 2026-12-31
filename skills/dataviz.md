# dataviz — Graphiques, dashboards, visualisations

## Référence technologique
- **FAISS** — github.com/facebookresearch/faiss (42.1k stars) — recherche de similarité et clustering de vecteurs denses (séries temporelles trading, similarité de documents).
- **Modèle** : NVIDIA nemotron-3.5-lightning-30b-a3b.

## Déclencheurs
"chart", "graph", "plot", "dashboard", "visualize", "dataviz", "graphique".

## Outils
`faiss`, `plotly`, `chart.js`, `d3`, `matplotlib`, `html`, `pdf`.

## Workflow
1. Collecte des données (CRM, spreadsheet, saisie manuelle, API).
2. Indexation vectorielle avec FAISS si recherche de similarité.
3. Génération de graphiques et dashboards HTML.
4. Export PDF programmé.
5. Mise à jour automatique via boucle.

## Sortie
Dashboard HTML interactif, PDF report, fichier de données sous-jacentes.
