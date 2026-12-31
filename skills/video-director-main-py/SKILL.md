---
name: video-director-main-py
description: "Monteur Vidéo Pro (main.py) : Lance main.py, orchestre DeepSeek Harness + VidoGrid, télécharge le MP4 final. Declencheurs : main.py, monteur vidéo pro, générer vidéo avec IA, orchestrateur vidéo, piloter vidogrid."
---

# Skill 06 — main.py Monteur vidéo professionnel

**Projet :** Motion design vidéo / Trading / Cybersécurité  
**Référence technologique :** Python, VidoGrid API REST v1, DeepSeek Harness / LiteLLM (port 3080), dotenv, requests  
**Triggers :** "main.py", "monteur vidéo pro", "générer vidéo avec IA", "orchestrateur vidéo", "piloter vidogrid"

## Description
Ce skill installe et configure le script `main.py` qui orchestre la production vidéo : DeepSeek Harness écrit le prompt, VidoGrid génère la vidéo, le script télécharge le MP4 et produit un rapport JSON.

## Fichiers requis

| Fichier | Rôle |
|---------|------|
| `main.py` | Orchestrateur Directeur Artistique (DSH + VidoGrid) |
| `.env` | Clés API : `VIDOGRID_API_KEY`, `DSH_BASE_URL`, `DSH_API_KEY`, etc. |
| `index_ressources.json` | Index des ressources YouTube (généré par le skill 07) |

## Prérequis
```bash
pip install yt-dlp requests python-dotenv
```

## Configuration (`.env`)
```env
VIDOGRID_API_KEY=vidogrid_xxxxxxxxxxxxxxxx
VIDOGRID_BASE_URL=https://api.vidogrid.ai/uapi/v1
DSH_BASE_URL=http://127.0.0.1:3080/v1
DSH_API_KEY=
DSH_MODEL=deepseek-chat
DSH_TEMPERATURE=0.7
DSH_MAX_TOKENS=1500
MAX_CREDITS_PER_RENDER=200
DEFAULT_RESOLUTION=720p
DEFAULT_DURATION=6
DEFAULT_ASPECT=16:9
```

## Lancement DeepSeek Harness
```powershell
powershell -ExecutionPolicy Bypass -File "C:\Users\pisti\AI-Setup\scripts\start-dsh.cmd"
```
(port 3080)

## Lancement du monteur
```bash
python main.py
```

## Workflow du script
1. DSH génère le prompt vidéo structuré (5 parties).
2. VidoGrid génère un brouillon 480p/6s (test pas cher).
3. L'utilisateur valide ou demande une refonte.
4. VidoGrid génère le final (1080p, durée choisie).
5. Téléchargement du MP4 + sauvegarde du rapport JSON.

## Triggers associés
- "main.py"
- "monteur vidéo pro"
- "générer vidéo avec IA"
- "orchestrateur vidéo"
