---
name: dataviz
description: >
  Graphiques, tableaux de bord et visualisations de données (séries temporelles trading, métriques,
  clustering FAISS, exports HTML/PDF). À utiliser pour "chart", "graph", "plot", "dashboard",
  "visualize", "dataviz", "graphique", "tableau de bord", "analyser mes données".
---

# dataviz — Visualisation de données

## Références technologiques
- **FAISS** — recherche de similarité et clustering de vecteurs denses (séries temporelles, similarité de documents).
- **Plotly** / Chart.js / D3 / matplotlib — rendu interactif HTML ou export statique PDF.

## Déclencheurs
"chart", "graph", "plot", "dashboard", "visualize", "dataviz", "graphique", "tableau de bord".

## Outils
`plotly`, `faiss`, `pandas`, `matplotlib`, `chart.js`, `d3`, HTML autonome, PDF imprimable.

## Workflow
1. **Collecte** : fichiers Excel/CSV, saisie manuelle, API ou base locale. Vérifier les colonnes, types, dates et valeurs manquantes.
2. **Préparation** : nettoyage, agrégation, normalisation ; documenter toute hypothèse.
3. **Indexation FAISS** uniquement si recherche de similarité / clustering est demandée.
4. **Choix visuel** : ligne pour évolution temporelle, barres pour comparaison, distribution pour risque, heatmap pour corrélation ; légendes, unités, échelle lisible, palette contrastée.
5. **Livraison** : dashboard HTML interactif + PDF + fichier de données sous-jacent (sans secret).
6. **Mise à jour** : si récurrence demandée, s'appuyer sur `/loop` avec exécution idempotente.

## Règles
- Ne jamais inventer de données : indiquer la source et la date.
- Pas de conseil financier présenté comme certitude ; distinguer données observées et projection.
- Aucun secret (clé API de fournisseur de données) dans le HTML/PDF livré.

## Sortie
Chemin absolu du dashboard, résumé des métriques clés, liste des données utilisées.
