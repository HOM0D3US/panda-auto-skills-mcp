#!/usr/bin/env node
// Bruitages fabriqués avec FFmpeg, sans bibliothèque ni téléchargement.
// Usage : node sons.mjs <dossier-de-sortie> [nom ...]     (sans nom : tous)
//         node sons.mjs --liste
// Chaque son sort en WAV 48 kHz stéréo, crête à −1 dBFS. Ce sont des sons de secours, propres
// mais simples : un vrai son (connecteur de sons, banque libre de droits) les remplace quand il y en a un.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const R = "(random(0)*2-1)"; // bruit blanc
const SONS = {
  // nom: [durée s, expression aevalsrc, filtres en plus, usage]
  "whoosh":       [0.7, `${R}*pow(sin(PI*t/0.7),2)`, "highpass=f=250,lowpass=f=3200", "passage, glissé, transition"],
  "whoosh-doux":  [1.0, `${R}*pow(sin(PI*t/1.0),3)`, "highpass=f=200,lowpass=f=1500", "carte qui se pose, mouvement lent"],
  "swish":        [0.32, `${R}*pow(sin(PI*t/0.32),2)`, "highpass=f=1400,lowpass=f=7000", "mot qui entre, punch rapide"],
  "fouet":        [0.25, `${R}*pow(sin(PI*pow(t/0.25,0.6)),4)`, "highpass=f=900,lowpass=f=9000", "whip, zoom rapide"],
  "clic":         [0.08, `0.9*sin(2*PI*2800*t)*exp(-t*320)+0.5*${R}*exp(-t*600)`, "highpass=f=800", "clic souris, case cochée"],
  "pop":          [0.16, `sin(2*PI*(950*t-2600*t*t))*exp(-t*28)`, "", "logo, émoji, pastille qui apparaît"],
  "ding":         [1.3, `0.6*sin(2*PI*1568*t)*exp(-t*4)+0.3*sin(2*PI*2349*t)*exp(-t*6)+0.12*sin(2*PI*3136*t)*exp(-t*9)`, "", "réussite, coche finale, lien"],
  "cloche":       [1.1, `0.5*sin(2*PI*880*t)*exp(-t*3)+0.3*sin(2*PI*2429*t)*exp(-t*5)+0.18*sin(2*PI*4752*t)*exp(-t*8)`, "", "cloche de notification"],
  "piece":        [0.6, `0.5*sin(2*PI*2490*t)*exp(-t*9)+0.4*sin(2*PI*3730*t-0.4)*exp(-t*7)*gte(t,0.06)`, "", "argent, gain"],
  "impact":       [1.2, `0.9*sin(2*PI*(110*t-40*t*t))*exp(-t*5)+0.5*${R}*exp(-t*28)`, "lowpass=f=2500", "mot-choc, arrivée d'un titre"],
  "impact-sub":   [2.0, `sin(2*PI*(75*t-12*t*t))*exp(-t*1.6)`, "lowpass=f=300", "révélation d'un chiffre (un seul gros par vidéo)"],
  "montee":       [2.0, `(0.55*${R}+0.45*sin(2*PI*(180*t+260*t*t)))*pow(t/2,2.2)`, "highpass=f=180,lowpass=f=6000", "riser : finit pile sur la coupe"],
  "montee-courte":[1.0, `(0.55*${R}+0.45*sin(2*PI*(260*t+700*t*t)))*pow(t/1,2.2)`, "highpass=f=250,lowpass=f=7000", "petite montée avant un mot"],
  "glitch":       [0.4, `0.6*sgn(sin(2*PI*(300+500*mod(floor(t*28),4))*t))*lt(mod(t,0.07),0.045)`, "lowpass=f=4000", "glitch, coupe numérique"],
  "obturateur":   [0.18, `${R}*(exp(-t*90)+0.7*exp(-(t-0.07)*90)*gte(t,0.07))`, "highpass=f=1200,lowpass=f=8000", "capture d'écran"],
  "tape":         [0.06, `0.7*${R}*exp(-t*160)+0.4*sin(2*PI*1900*t)*exp(-t*220)`, "highpass=f=1500", "frappe d'une lettre (texte tapé)"],
};

// crête visée (dBFS) quand −1 serait trop fort : le glitch est une onde carrée, très dense
const CRETE = { glitch: -12 };

const args = process.argv.slice(2);
if (args[0] === "--liste" || !args.length) {
  for (const [n, [d, , , u]] of Object.entries(SONS)) console.log(`${n.padEnd(14)} ${d.toFixed(2)} s  ${u}`);
  if (!args.length) console.log("\nUsage : node sons.mjs <dossier> [nom ...]");
  process.exit(0);
}
const out = path.resolve(args[0]);
const noms = args.slice(1).length ? args.slice(1) : Object.keys(SONS);
fs.mkdirSync(out, { recursive: true });
let ok = 0;
for (const n of noms) {
  const s = SONS[n];
  if (!s) { console.error(`son inconnu : ${n} (voir --liste)`); continue; }
  const [d, expr, filtres] = s;
  const chain = [filtres, "afade=t=out:st=" + Math.max(0, d - 0.03).toFixed(3) + ":d=0.03", "aformat=channel_layouts=stereo", "alimiter=limit=0.89:level=false"]
    .filter(Boolean).join(",");
  const file = path.join(out, `${n}.wav`);
  const r = spawnSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-f", "lavfi", "-i",
    `aevalsrc='${expr}':s=48000:d=${d}`, "-af", chain, "-ar", "48000", "-c:a", "pcm_s16le", file], { stdio: "inherit" });
  if (r.status !== 0) { console.error(`échec : ${n}`); continue; }
  // crête ramenée à −1 dBFS (ou à CRETE[n]) (les expressions n'ont pas toutes la même force)
  const m = spawnSync("ffmpeg", ["-hide_banner", "-i", file, "-af", "volumedetect", "-f", "null", "-"], { encoding: "utf8" });
  const pic = parseFloat((/max_volume: (-?[\d.]+) dB/.exec(m.stderr || "") || [])[1]);
  const cible = CRETE[n] ?? -1;
  if (Number.isFinite(pic) && Math.abs(pic - cible) > 0.3) {
    const tmp = file.replace(/\.wav$/, ".tmp.wav");
    fs.renameSync(file, tmp);
    spawnSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-i", tmp, "-af", `volume=${(cible - pic).toFixed(2)}dB`, "-c:a", "pcm_s16le", file]);
    fs.rmSync(tmp, { force: true });
  }
  ok++;
}
console.log(`${ok} son(s) dans ${out}`);
process.exit(ok === noms.length ? 0 : 1);
