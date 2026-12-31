#!/usr/bin/env node
// Projet vidéo et mini-studio du créateur. Aucun style n'est fourni : chaque créateur a le sien,
// créé à sa première vidéo (references/style.md) et rangé dans son studio personnel.
//
//   node projet.mjs nouvelle <nom> [--format landscape|portrait|square] [--studio <dossier>] [--racine <dossier>]
//   node projet.mjs presets                                  styles neutres fournis par HyperFrames
//   node projet.mjs preset   <projet> <preset>               part d'un style neutre HyperFrames
//   node projet.mjs polices  <projet>                        polices citées en fonts/*.woff2 → fonts/
//   node projet.mjs sons     <projet> [nom ...]              bruitages générés → assets/sfx/
//   node projet.mjs garder-style <projet> <studio>           copie le style du projet dans le studio du créateur
//
// Racine par défaut : $MONTEUR_RACINE, sinon ~/HyperFrames. Studio du créateur : ~/HyperFrames/mon-studio.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ICI = path.dirname(fileURLToPath(import.meta.url));
const CACHE = path.join(os.homedir(), ".cache", "monteur-polices");
const PRESETS = [path.join(os.homedir(), ".claude", "skills", "hyperframes-creative", "frame-presets"), path.join(os.homedir(), ".claude", "skills", "hyperframes", "assets", "frame-presets")].find((p) => fs.existsSync(p)) || path.join(os.homedir(), ".claude", "skills", "hyperframes", "assets", "frame-presets");
const WIN = process.platform === "win32";

const argv = process.argv.slice(2);
const cmd = argv[0];
const flags = {};
const pos = [];
for (let i = 1; i < argv.length; i++) {
  const a = argv[i];
  if (a.startsWith("--")) flags[a.slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : true;
  else pos.push(a);
}
const ROOT = path.resolve(typeof flags.racine === "string" ? flags.racine : process.env.MONTEUR_RACINE || path.join(os.homedir(), "HyperFrames"));
const STUDIO = path.resolve(typeof flags.studio === "string" ? flags.studio : path.join(ROOT, "mon-studio"));

const fail = (m) => { console.error(`Erreur : ${m}`); process.exit(1); };
const lireJson = (f, d) => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch { return d; } };
const ecrireJson = (f, o) => fs.writeFileSync(f, JSON.stringify(o, null, 2) + "\n", "utf8");

function projetDe(p) {
  if (!p) fail("indique le dossier du projet.");
  const dir = path.isAbsolute(p) ? p : fs.existsSync(path.resolve(p)) ? path.resolve(p) : path.join(ROOT, p);
  if (!fs.existsSync(path.join(dir, "index.html")) && !fs.existsSync(path.join(dir, "hyperframes.json"))) fail(`« ${dir} » n'est pas un projet HyperFrames.`);
  return dir;
}

// ── Polices Fontsource (licence OFL) : un fichier « <famille>-latin-<graisse>-<normal|italic>.woff2 »
//    se télécharge par npm (@fontsource/<famille>), sinon par le CDN jsDelivr.
async function police(fichier, dest) {
  const i = fichier.indexOf("-latin-");
  if (i < 0) return false;
  const pkg = fichier.slice(0, i);
  const cache = path.join(CACHE, pkg, fichier);
  if (!fs.existsSync(cache)) {
    const dossier = path.join(CACHE, pkg);
    fs.mkdirSync(dossier, { recursive: true });
    if (!fs.existsSync(path.join(dossier, "package"))) {
      const r = spawnSync("npm", ["pack", `@fontsource/${pkg}`, "--silent", "--pack-destination", dossier], { encoding: "utf8", shell: WIN });
      const tgz = fs.readdirSync(dossier).find((f) => f.endsWith(".tgz"));
      if (r.status === 0 && tgz) {
        spawnSync("tar", ["-xzf", tgz], { cwd: dossier, stdio: "ignore", shell: WIN });
        fs.rmSync(path.join(dossier, tgz), { force: true });
      }
    }
    const dansPkg = path.join(dossier, "package", "files", fichier);
    if (fs.existsSync(dansPkg)) fs.copyFileSync(dansPkg, cache);
    if (!fs.existsSync(cache)) {
      try {
        const res = await fetch(`https://cdn.jsdelivr.net/npm/@fontsource/${pkg}/files/${fichier}`);
        if (res.ok) fs.writeFileSync(cache, Buffer.from(await res.arrayBuffer()));
      } catch {}
    }
  }
  if (!fs.existsSync(cache)) return false;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(cache, dest);
  return true;
}

function fichiersTexte(projet) {
  const out = [];
  const voir = (d) => {
    if (!fs.existsSync(d)) return;
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory() && !["node_modules", "assets", "renders", "fonts", ".hyperframes", ".review"].includes(e.name)) voir(p);
      else if (/\.(css|html)$/.test(e.name)) out.push(p);
    }
  };
  voir(projet);
  return out;
}

async function polices(projet) {
  const voulus = new Set();
  for (const f of fichiersTexte(projet))
    for (const m of fs.readFileSync(f, "utf8").matchAll(/url\(["']?(?:\.\.\/)*fonts\/([\w.-]+\.woff2)["']?\)/g)) voulus.add(m[1]);
  const manquent = [];
  for (const f of voulus) if (!(await police(f, path.join(projet, "fonts", f)))) manquent.push(f);
  console.log(`Polices : ${voulus.size - manquent.length}/${voulus.size} dans fonts/`);
  if (manquent.length) console.log(`  introuvables (nom Fontsource attendu : famille-latin-700-normal.woff2) : ${manquent.join(", ")}`);
}

function presets() {
  if (!fs.existsSync(PRESETS)) return [];
  return fs.readdirSync(PRESETS, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
}

function garderAncien(projet) {
  const cible = path.join(projet, "frame.md");
  if (!fs.existsSync(cible)) return;
  const garde = path.join(projet, ".review", "styles-precedents");
  fs.mkdirSync(garde, { recursive: true });
  fs.copyFileSync(cible, path.join(garde, `frame-${new Date().toISOString().replace(/[:.]/g, "-")}.md`));
}

// Le style du créateur (frame.md + design/ + fonts/) copié du studio vers le projet.
function styleDuStudio(projet) {
  const s = path.join(STUDIO, "style");
  if (!fs.existsSync(path.join(s, "frame.md"))) return false;
  garderAncien(projet);
  fs.copyFileSync(path.join(s, "frame.md"), path.join(projet, "frame.md"));
  for (const d of ["design", "fonts"]) {
    if (fs.existsSync(path.join(s, d))) {
      fs.rmSync(path.join(projet, d), { recursive: true, force: true });
      fs.cpSync(path.join(s, d), path.join(projet, d), { recursive: true });
    }
  }
  const conf = lireJson(path.join(projet, "studio.json"), {});
  conf.style = "style du créateur";
  ecrireJson(path.join(projet, "studio.json"), conf);
  console.log(`Style du créateur repris depuis ${s}`);
  return true;
}

function equiper(projet, format) {
  for (const d of ["assets/rushes", "assets/sfx", "renders", ".review", "design"]) fs.mkdirSync(path.join(projet, d), { recursive: true });
  const conf = lireJson(path.join(projet, "studio.json"), {});
  conf.cree_le ||= new Date().toISOString();
  conf.format = format;
  conf.etape ||= "brief";
  ecrireJson(path.join(projet, "studio.json"), conf);
  fs.writeFileSync(path.join(projet, ".gitignore"), ["assets/rushes/", "renders/", "node_modules/", "*.mp4", "*.mov", "*.mkv", "*.m4a", ".cache/", ""].join("\n"), "utf8");
  const md = path.join(projet, "CLAUDE.md");
  const repere = "<!-- monteur-video-mobile -->";
  const bloc = `${repere}
# Projet vidéo — à lire en premier

Charger le skill \`monteur-video-mobile\` avant toute action. L'état du projet est dans
\`studio.json\` (champ \`etape\`), \`BRIEF.md\`, \`PLAN.md\`, \`frame.md\` + \`design/\`, et le profil du
créateur dans son studio (\`profil.md\`) : les relire, ne jamais redemander ce qu'ils disent.
Messages courts (lecture sur téléphone).
${repere}

`;
  const actuel = fs.existsSync(md) ? fs.readFileSync(md, "utf8") : "";
  fs.writeFileSync(md, bloc + actuel.replace(new RegExp(`${repere}[\\s\\S]*?${repere}\\s*`), ""), "utf8");
}

if (cmd === "nouvelle") {
  const nom = pos[0];
  if (!nom || !/^[a-z0-9][a-z0-9-]*$/.test(nom)) fail("nom invalide : minuscules, chiffres et tirets (ex. : mon-tuto-ia).");
  fs.mkdirSync(ROOT, { recursive: true });
  const projet = path.join(ROOT, nom);
  if (fs.existsSync(projet)) fail(`le dossier ${projet} existe déjà (reprendre le projet au lieu de le recréer).`);
  const format = typeof flags.format === "string" ? flags.format : "landscape";
  const r = spawnSync("npx", ["--yes", "hyperframes", "init", nom, "--non-interactive", "--resolution", format], { cwd: ROOT, stdio: "inherit", shell: WIN });
  if (r.status !== 0 || !fs.existsSync(projet)) fail("hyperframes init a échoué (lancer scripts/installer.sh puis réessayer).");
  equiper(projet, format);
  if (!styleDuStudio(projet)) console.log("Pas encore de style du créateur : le créer (references/style.md).");
  console.log(`\nProjet prêt : ${projet}`);
} else if (cmd === "presets") {
  const p = presets();
  console.log(p.length ? p.join("\n") : "Aucun preset : installer les skills HyperFrames (scripts/installer.sh).");
} else if (cmd === "preset") {
  const projet = projetDe(pos[0]);
  const nom = pos[1];
  if (!nom || !presets().includes(nom)) fail(`preset inconnu. Presets : ${presets().join(", ") || "aucun"}`);
  garderAncien(projet);
  const src = path.join(PRESETS, nom);
  fs.copyFileSync(path.join(src, "FRAME.md"), path.join(projet, "frame.md"));
  fs.mkdirSync(path.join(projet, "design"), { recursive: true });
  for (const f of fs.readdirSync(src)) if (f !== "FRAME.md") fs.copyFileSync(path.join(src, f), path.join(projet, "design", f));
  const conf = lireJson(path.join(projet, "studio.json"), {});
  conf.style = `preset ${nom} (à personnaliser)`;
  ecrireJson(path.join(projet, "studio.json"), conf);
  console.log(`Preset « ${nom} » posé en frame.md : le personnaliser aux couleurs du créateur avant de dessiner.`);
} else if (cmd === "polices") {
  await polices(projetDe(pos[0]));
} else if (cmd === "sons") {
  const projet = projetDe(pos[0]);
  process.exit(spawnSync(process.execPath, [path.join(ICI, "sons.mjs"), path.join(projet, "assets", "sfx"), ...pos.slice(1)], { stdio: "inherit" }).status ?? 1);
} else if (cmd === "garder-style") {
  const projet = projetDe(pos[0]);
  const dest = path.join(path.resolve(pos[1] || STUDIO), "style");
  if (!fs.existsSync(path.join(projet, "frame.md"))) fail("le projet n'a pas de frame.md.");
  fs.rmSync(dest, { recursive: true, force: true });
  fs.mkdirSync(dest, { recursive: true });
  fs.copyFileSync(path.join(projet, "frame.md"), path.join(dest, "frame.md"));
  for (const d of ["design", "fonts"]) if (fs.existsSync(path.join(projet, d))) fs.cpSync(path.join(projet, d), path.join(dest, d), { recursive: true });
  console.log(`Style gardé dans ${dest}`);
} else {
  console.log(fs.readFileSync(fileURLToPath(import.meta.url), "utf8").split("\n").slice(1, 13).map((l) => l.replace(/^\/\/ ?/, "")).join("\n"));
}
