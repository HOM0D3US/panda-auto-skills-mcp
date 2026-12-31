---
name: browser-access
description: "Ouverture navigateur : Ouvre l'URL demandée dans le navigateur intégré, lit le contenu, guide l'utilisateur. Declencheurs : ouvre le navigateur, ouvre google, site web, outil dans le navigateur, page web."
---

# Skill 01 — Ouverture navigateur et accès outil web

**Projet :** Tous projets  
**Référence technologique :** Navigateur intégré OpenCode (`browser.tabs.open`, `browser.snapshot`, `browser.tabs.list`)  
**Triggers :** "ouvre le navigateur", "ouvre google", "outil web dans le navigateur", "site de montage dans le navigateur"

## Description
Ce skill permet d'ouvrir une page web dans le navigateur intégré de l'agent et d'en lire le contenu (snapshot DOM) sans que l'utilisateur n'ait à manipuler quoi que ce soit. Utile pour accéder à des outils en ligne (Google, VidoGrid, YouTube, Canva, Clipchamp, etc.) et en extraire les informations nécessaires.

## Étapes d'exécution

1. **Ouvrir l'URL** : `tools.browser.tabs.open({ url: "<URL>" })`
2. **Lister les onglets** : `tools.browser.tabs.list()` pour récupérer l'ID de l'onglet ouvert.
3. **Lire le contenu** : `tools.browser.snapshot({ tabID: "<id>" })` pour extraire le texte, les boutons, les champs de saisie et la structure de la page.
4. **Interagir si nécessaire** : `click`, `fill`, `select`, `wait`, `screenshot` selon les besoins.

## Exemple
```javascript
await tools.browser.tabs.open({ url: "https://www.google.com" });
const tabs = await tools.browser.tabs.list();
const tabId = tabs.tabs.find(t => t.url.includes("google")).id;
const page = await tools.browser.snapshot({ tabID: tabId });
```

## Limites
- L'agent ne peut pas se logger sur un site à la place de l'utilisateur.
- Certaines pages (YouTube en erreur de lecture, sites protégés) peuvent ne pas afficher leur contenu multimédia.
