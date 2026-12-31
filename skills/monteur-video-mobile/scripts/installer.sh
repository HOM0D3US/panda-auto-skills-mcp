#!/usr/bin/env bash
# Installe l'atelier de montage dans une session Claude Code cloud (Linux).
# Relançable sans risque : ne réinstalle que ce qui manque.
#   bash installer.sh            Node, FFmpeg, HyperFrames (+ skills), navigateur de rendu, zip
#   bash installer.sh --whisper  en plus : prépare la transcription française (moteur + modèle « small »)
set -u
MANQUE=()
ok() { echo "OK   $*"; }
ko() { echo "MANQUE $*"; MANQUE+=("$*"); }
SUDO=""
if [ "$(id -u)" != "0" ] && command -v sudo >/dev/null 2>&1; then SUDO="sudo"; fi
APT_MAJ=0
apt_installer() {
  command -v apt-get >/dev/null 2>&1 || return 1
  if [ "$APT_MAJ" = 0 ]; then $SUDO apt-get update -qq >/dev/null 2>&1; APT_MAJ=1; fi
  DEBIAN_FRONTEND=noninteractive $SUDO apt-get install -y -qq "$@" >/dev/null 2>&1
}

# 1. Node 20 ou plus
node_ok() { command -v node >/dev/null 2>&1 && [ "$(node -p 'process.versions.node.split(".")[0]')" -ge 20 ]; }
if ! node_ok; then
  if command -v apt-get >/dev/null 2>&1; then
    curl -fsSL https://deb.nodesource.com/setup_22.x 2>/dev/null | $SUDO -E bash - >/dev/null 2>&1
    apt_installer nodejs
  fi
fi
node_ok && ok "Node $(node -v)" || ko "Node 20+ (https://nodejs.org)"

# 2. FFmpeg (ffprobe vient avec)
command -v ffmpeg >/dev/null 2>&1 || apt_installer ffmpeg
command -v ffmpeg >/dev/null 2>&1 && ok "FFmpeg $(ffmpeg -version | head -1 | awk '{print $3}')" || ko "FFmpeg"

# 3. Outils de sauvegarde et polices de secours du navigateur
for p in zip unzip; do command -v $p >/dev/null 2>&1 || apt_installer $p; done
command -v zip >/dev/null 2>&1 && ok "zip" || ko "zip"
fc-list 2>/dev/null | grep -qi "noto color emoji" || apt_installer fonts-noto-color-emoji fonts-liberation fontconfig

# 4. HyperFrames (CLI global : plus rapide que npx à chaque appel)
if node_ok; then
  command -v hyperframes >/dev/null 2>&1 || npm install -g hyperframes >/dev/null 2>&1 || $SUDO npm install -g hyperframes >/dev/null 2>&1
  if command -v hyperframes >/dev/null 2>&1; then ok "HyperFrames $(hyperframes --version 2>/dev/null | tail -1)"
  elif npx --yes hyperframes --version >/dev/null 2>&1; then ok "HyperFrames (via npx)"
  else ko "HyperFrames (npm install -g hyperframes)"; fi
  HF="hyperframes"; command -v hyperframes >/dev/null 2>&1 || HF="npx --yes hyperframes"

  # 5. Skills HyperFrames pour Claude Code (/hyperframes, /hyperframes-core, ...)
  if ls "$HOME/.claude/skills" 2>/dev/null | grep -q '^hyperframes'; then ok "skills HyperFrames déjà là"
  else
    $HF skills >/dev/null 2>&1 || npx --yes skills add heygen-com/hyperframes -y >/dev/null 2>&1
    ls "$HOME/.claude/skills" 2>/dev/null | grep -q '^hyperframes' && ok "skills HyperFrames installés (lire leurs SKILL.md dans ~/.claude/skills/ s'ils n'apparaissent pas encore)" || ko "skills HyperFrames (npx skills add heygen-com/hyperframes)"
  fi

  # 6. Navigateur de rendu (Chrome sans interface)
  $HF browser ensure >/dev/null 2>&1 && ok "navigateur de rendu" || ko "navigateur de rendu (hyperframes browser ensure)"

  # 7. Transcription française (optionnel : sinon elle s'installe au premier « transcribe »)
  if [ "${1:-}" = "--whisper" ]; then
    T="$(mktemp -d)"
    ffmpeg -hide_banner -loglevel error -f lavfi -i "sine=frequency=440:duration=1" -ar 16000 -ac 1 "$T/essai.wav"
    (cd "$T" && $HF transcribe essai.wav --model small --language fr >/dev/null 2>&1) && ok "Whisper (modèle small, français)" || ko "Whisper (hyperframes transcribe … --model small --language fr)"
    rm -rf "$T"
  fi
fi

# Bilan
df -h "$HOME" 2>/dev/null | awk 'NR==2 {print "Disque libre : " $4}'
if [ ${#MANQUE[@]} -eq 0 ]; then echo "ATELIER PRÊT"; else echo "À REGARDER : ${MANQUE[*]}"; exit 1; fi
