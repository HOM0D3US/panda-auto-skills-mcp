---
name: youtube-resource-indexer
description: "Indexeur Ressources YouTube : Crée index_ressources.json et INDEX_RESSOURCES.md, recherche par mot-clé. Declencheurs : indexer chaîne youtube, scraper ressources, recherche ressource youtube, index ressources."
---

# Skill 07 — Scraping et indexation de ressources YouTube

**Projet :** Tous projets  
**Référence technologique :** yt-dlp, JSON, Markdown, recherche par mot-clé  
**Triggers :** "indexer chaîne youtube", "scraper ressources", "recherche ressource youtube", "index ressources"

## Description
Ce skill permet de scraper toutes les vidéos d'une chaîne YouTube, d'extraire les titres, descriptions, liens partagés, hashtags, dates et durées, et de créer un index searchable (JSON + Markdown). L'index est ensuite consultable par le Directeur Artistique pour s'inspirer des ressources déjà partagées.

## Fichiers produits

| Fichier | Contenu |
|---------|---------|
| `index_ressources.json` | Base de données structurée (titre, URL, liens, hashtags, date, durée, vues) |
| `INDEX_RESSOURCES.md` | Version lisible à la main, vidéo par vidéo |

## Installation
```bash
pip install yt-dlp requests python-dotenv
```

## Utilisation

### 1. Indexer une chaîne
```bash
python index_chaine.py
```
Le script parcourt jusqu'à 200 vidéos de la chaîne configurée (par défaut `@AliouTONOU`).

### 2. Rechercher une ressource
```bash
python recherche_ressource.py "Veo 3"
python recherche_ressource.py "Gemini Pro"
python recherche_ressource.py "IA gratuite"
```
Affiche les résultats classés par pertinence (titre > description > hashtags > liens).

## Intégration avec le Directeur Artistique
Le `main.py` (skill 06) peut consulter cet index avant d'écrire un prompt, afin de reprendre les outils, liens et astuces déjà validés par la chaîne de référence.

## Triggers associés
- "indexer chaîne youtube"
- "scraper ressources"
- "recherche ressource youtube"
