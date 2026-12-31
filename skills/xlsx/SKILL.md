---
name: xlsx
description: >
  Lecture, création et modification de classeurs Excel (.xlsx) : suivi de portefeuille, devis,
  paiements, tableaux de bord, formules et mise en forme. À utiliser pour "xlsx", "excel",
  "tableur", "feuille de calcul", "devis", "paiement", "classeur".
---

# xlsx — Lecture / écriture Excel

## Références technologiques
**OpenPyXL / pandas** / xlsxwriter en Python (Windows, `PYTHONUTF8=1` si accents).

## Déclencheurs
"xlsx", "excel", "tableur", "feuille de calcul", "devis", "paiement", "classeur".

## Outils
`openpyxl`, `pandas`, `xlsxwriter`, `csv`.

## Workflow
1. **Lire** le classeur existant : feuilles, en-têtes, types, formules présentes, plages nommées.
2. **Sauvegarder une copie** avant modification si le fichier est utilisateur ou non versionné.
3. **Écrire** les données en préservant les formules et la mise en forme existantes.
4. **Calculs** : totaux, taxes, marges, rendements ; vérifier par recalcul indépendant (pas de `#REF!`, `#VALUE!`, `#DIV/0!`).
5. **Mise en forme** : en-têtes figés, largeurs de colonnes, formats dates/devises, mise en forme conditionnelle.
6. **Vérifier** en relisant le fichier écrit (`openpyxl.load_workbook`) puis rapporter le chemin absolu.

## Règles
- Ne jamais écraser un fichier utilisateur sans copie de sauvegarde ou accord explicite.
- Aucune clé API, token ou donnée privée hors du périmètre demandé.
- Vérifier les formules par preuve, ne pas supposer le résultat.

## Sortie
Fichier `.xlsx` prêt à l'emploi + résumé des feuilles, totaux vérifiés et chemin absolu.
