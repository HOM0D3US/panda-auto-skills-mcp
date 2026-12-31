// Audit des chevauchements d'habillage — à exécuter dans la page d'aperçu du projet
// (`npx hyperframes preview --background`, puis http://localhost:<port>/api/projects/<projet>/preview).
// Parcourt la timeline par pas de 0,25 s et liste les paires d'éléments visibles dont les boîtes
// se recouvrent : [{ de, a, paire, pire_px }].
//
// Éléments audités : ceux qui portent `data-habillage` (cartes, panneaux, logos), les textes
// `data-ecriture` (on mesure leurs mots visibles) et la caméra `data-camera` quand elle n'est pas
// plein cadre. `data-chevauche-ok` exclut un élément ; un même `data-groupe` autorise un empilement
// voulu. L'outil ne voit pas les visages : les vérifier sur des captures.
(() => {
  const id = Object.keys(window.__timelines)[0];
  const tl = window.__timelines[id];
  const root = document.querySelector("[data-composition-id]");
  const R = root.getBoundingClientRect();
  const W = parseFloat(root.dataset.width) || 1920;
  const H = parseFloat(root.dataset.height) || 1080;
  const k = W / R.width;
  const dur = parseFloat(root.dataset.duration) || tl.duration();
  const MARGE = 6;

  const opacite = (el) => {
    let o = 1;
    for (let e = el; e && e !== root.parentElement; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.visibility === "hidden" || cs.display === "none") return 0;
      o *= parseFloat(cs.opacity);
    }
    return o;
  };
  const boite = (el) => {
    const r = el.getBoundingClientRect();
    return { x0: (r.left - R.left) * k, y0: (r.top - R.top) * k, x1: (r.right - R.left) * k, y1: (r.bottom - R.top) * k };
  };
  const union = (bs) => bs.reduce((a, b) => ({ x0: Math.min(a.x0, b.x0), y0: Math.min(a.y0, b.y0), x1: Math.max(a.x1, b.x1), y1: Math.max(a.y1, b.y1) }));
  const dansCadre = (b) => b.x1 > 0 && b.y1 > 0 && b.x0 < W && b.y0 < H && b.x1 - b.x0 > 4 && b.y1 - b.y0 > 4;
  const nom = (el) => (el.id ? "#" + el.id : el.tagName.toLowerCase() + "." + [...el.classList].join("."));

  function visibles() {
    const out = [];
    for (const el of root.querySelectorAll("[data-habillage]")) {
      if (el.hasAttribute("data-chevauche-ok") || opacite(el) < 0.35) continue;
      const b = boite(el);
      if (dansCadre(b)) out.push({ nom: nom(el), el, b });
    }
    for (const el of root.querySelectorAll("[data-ecriture]")) {
      if (el.hasAttribute("data-chevauche-ok")) continue;
      const parts = [...el.querySelectorAll("span")].filter((s) => opacite(s) > 0.35);
      const bs = parts.length ? parts.map(boite) : opacite(el) > 0.35 ? [boite(el)] : [];
      if (!bs.length) continue;
      const b = union(bs);
      if (dansCadre(b)) out.push({ nom: nom(el), el, b });
    }
    for (const cam of root.querySelectorAll("[data-camera]")) {
      const b = boite(cam);
      if (b.x1 - b.x0 < W * 0.98 && opacite(cam) > 0.35) out.push({ nom: nom(cam), el: cam, b });
    }
    return out;
  }

  const ouverts = new Map();
  const finis = [];
  for (let t = 0; t <= dur; t += 0.25) {
    tl.seek(t, false);
    const v = visibles();
    const vus = new Set();
    for (let i = 0; i < v.length; i++)
      for (let j = i + 1; j < v.length; j++) {
        const A = v[i], B = v[j];
        if (A.el.contains(B.el) || B.el.contains(A.el)) continue;
        if (A.el.dataset.groupe && A.el.dataset.groupe === B.el.dataset.groupe) continue;
        const w = Math.min(A.b.x1, B.b.x1) - Math.max(A.b.x0, B.b.x0);
        const h = Math.min(A.b.y1, B.b.y1) - Math.max(A.b.y0, B.b.y0);
        if (w <= MARGE || h <= MARGE) continue;
        const cle = A.nom + " × " + B.nom;
        vus.add(cle);
        const o = ouverts.get(cle) || { paire: cle, de: t, a: t, pire_px: "", aire: 0 };
        o.a = t;
        if (w * h > o.aire) { o.aire = w * h; o.pire_px = Math.round(w) + "×" + Math.round(h); }
        ouverts.set(cle, o);
      }
    for (const [cle, o] of ouverts) if (!vus.has(cle)) { finis.push(o); ouverts.delete(cle); }
  }
  for (const o of ouverts.values()) finis.push(o);
  tl.seek(0, false);
  return finis.sort((x, y) => x.de - y.de).map(({ paire, de, a, pire_px }) => ({ de, a, paire, pire_px }));
})();
