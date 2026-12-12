// Generates warm placeholder illustrations into /public/images (used as media-slot fallbacks until real photos are added).
// Real photos always win: fill data/media.ts and the illustration is no longer shown.
// Run: node scripts/generate-fallback-art.mjs
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const root = new URL("../public/images/", import.meta.url);
const out = (path, svg) => {
  const url = new URL(path, root);
  mkdirSync(new URL(".", url), { recursive: true });
  writeFileSync(url, svg.replace(/\n\s+/g, "\n"));
};
const products = JSON.parse(readFileSync(new URL("../data/products.json", import.meta.url)));
const recipes = JSON.parse(readFileSync(new URL("../data/recipes.json", import.meta.url)));

const BLUE = "#048ECF", BLUE_D = "#035C88", RED = "#AF2620", RED_D = "#7E1A16", INK = "#14181F", IVORY = "#FBF7F0", SAND = "#F1E8DA", TURMERIC = "#E0A526", GREEN = "#2E7D32";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function rng(seed) {
  let s = 0;
  for (const c of String(seed)) s = (s * 31 + c.charCodeAt(0)) >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

// ---------- logo mark: two interlocking diamonds ----------
const markPaths = (size = 100) => {
  const s = size;
  return `
  <g>
    <rect x="${s * 0.2}" y="${s * 0.2}" width="${s * 0.42}" height="${s * 0.42}" rx="${s * 0.04}" transform="rotate(45 ${s * 0.41} ${s * 0.41})" fill="${BLUE}"/>
    <rect x="${s * 0.38}" y="${s * 0.38}" width="${s * 0.42}" height="${s * 0.42}" rx="${s * 0.04}" transform="rotate(45 ${s * 0.59} ${s * 0.59})" fill="${RED}"/>
    <text x="${s * 0.41}" y="${s * 0.5}" font-family="Georgia, serif" font-weight="700" font-size="${s * 0.26}" fill="#fff" text-anchor="middle">F</text>
    <text x="${s * 0.59}" y="${s * 0.68}" font-family="Georgia, serif" font-weight="700" font-size="${s * 0.26}" fill="#fff" text-anchor="middle">F</text>
  </g>`;
};
out("logo-mark.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512">${markPaths(100)}</svg>`);

// ---------- defs shared by scenes ----------
const defs = (id) => `
<defs>
  <filter id="noise${id}" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="n"/>
    <feColorMatrix type="saturate" values="0"/>
    <feComponentTransfer><feFuncA type="table" tableValues="0 0.18"/></feComponentTransfer>
    <feBlend in="SourceGraphic" mode="multiply"/>
  </filter>
  <radialGradient id="stone${id}" cx="40%" cy="35%" r="85%">
    <stop offset="0" stop-color="#F7F0E4"/><stop offset="0.6" stop-color="#EFE4D1"/><stop offset="1" stop-color="#E3D3B8"/>
  </radialGradient>
  <radialGradient id="light${id}" cx="15%" cy="20%" r="70%">
    <stop offset="0" stop-color="#ffffff" stop-opacity="0.35"/><stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="brass${id}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#f3d27a"/><stop offset="0.35" stop-color="#c8962f"/><stop offset="0.7" stop-color="#8a6420"/><stop offset="1" stop-color="#e3b75a"/>
  </linearGradient>
  <radialGradient id="bowlShadow${id}"><stop offset="0.6" stop-color="#6b4a2a" stop-opacity="0.22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <radialGradient id="inner${id}" cx="50%" cy="50%" r="50%"><stop offset="0.75" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.45"/></radialGradient>
  <filter id="blur${id}"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="steam${id}"><feGaussianBlur stdDeviation="14"/></filter>
</defs>`;

// ---------- scattered whole spices ----------
const spice = {
  chilli: (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0 C 18 -4 46 2 70 18 C 52 16 24 12 2 8 Z" fill="#b3221b"/><path d="M4 2 C 20 0 40 4 60 14" stroke="#e24a35" stroke-width="2" fill="none" opacity=".7"/><path d="M0 4 C -6 2 -10 -4 -14 -10" stroke="#3d6b2a" stroke-width="4" stroke-linecap="round" fill="none"/></g>`,
  cardamom: (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><ellipse rx="13" ry="7" fill="#7c9a4a"/><path d="M-12 0 H12" stroke="#5a7533" stroke-width="1.5"/><ellipse rx="13" ry="7" fill="none" stroke="#4c6328" stroke-width="1"/></g>`,
  star: (x, y, a, s) => {
    let d = "";
    for (let i = 0; i < 8; i++) { const t = (i / 8) * Math.PI * 2; d += `<ellipse cx="${Math.cos(t) * 11}" cy="${Math.sin(t) * 11}" rx="11" ry="5" transform="rotate(${(t * 180) / Math.PI} ${Math.cos(t) * 11} ${Math.sin(t) * 11})" fill="#6b3a1e"/>`; }
    return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${d}<circle r="5" fill="#4a2612"/></g>`;
  },
  pepper: (x, y, a, s) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="4" fill="#2a1d16"/><circle cx="12" cy="6" r="3.6" fill="#33241a"/><circle cx="-8" cy="10" r="3.8" fill="#241912"/><circle cx="4" cy="-10" r="3.4" fill="#3b2a1d"/></g>`,
  cinnamon: (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><rect x="-45" y="-7" width="90" height="14" rx="7" fill="#8b4b24"/><path d="M-44 -2 H44 M-44 3 H44" stroke="#6a3517" stroke-width="1.5"/><ellipse cx="45" cy="0" rx="4" ry="7" fill="#b06a3a"/></g>`,
  garlic: (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 -16 C 12 -6 14 10 0 16 C -14 10 -12 -6 0 -16 Z" fill="#f1e6d3"/><path d="M0 -14 C 5 -4 5 8 0 14" stroke="#d8c6a8" stroke-width="1.5" fill="none"/></g>`,
  leaf: (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M-30 0 C -10 -16 16 -16 34 0 C 16 14 -10 14 -30 0 Z" fill="#4f7a3a"/><path d="M-28 0 H32" stroke="#36592a" stroke-width="1.5"/></g>`,
  turmeric: (x, y, a, s, id) => `<circle cx="${x}" cy="${y}" r="${26 * s}" fill="${TURMERIC}" opacity=".55" filter="url(#blur${id})"/>`,
  chillidust: (x, y, a, s, id) => `<circle cx="${x}" cy="${y}" r="${22 * s}" fill="#b3341f" opacity=".5" filter="url(#blur${id})"/>`,
  ginger: (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M-30 -6 C -20 -18 -4 -14 4 -8 C 12 -20 30 -18 34 -4 C 38 10 20 16 6 10 C -6 18 -28 14 -30 -6 Z" fill="#c9a060"/><path d="M-20 -2 C -8 2 8 0 22 -2" stroke="#a37c3f" stroke-width="2" fill="none"/></g>`,
  onion: (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><circle r="26" fill="#9b3b5a"/><circle r="20" fill="none" stroke="#e8c1cf" stroke-width="2"/><circle r="13" fill="none" stroke="#e8c1cf" stroke-width="2"/><circle r="6" fill="none" stroke="#e8c1cf" stroke-width="2"/></g>`,
};

// ---------- bowl fillings ----------
function filling(type, cx, cy, r, rand, color) {
  const parts = [];
  const pt = () => { const t = rand() * Math.PI * 2, d = Math.sqrt(rand()) * r * 0.92; return [cx + Math.cos(t) * d, cy + Math.sin(t) * d]; };
  switch (type) {
    case "paste":
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#d8c08c"/>`);
      for (let i = 0; i < 14; i++) { const [x, y] = pt(); parts.push(`<path d="M${x - 30} ${y} q 15 -12 30 0 t 30 0" stroke="#bfa36b" stroke-width="5" fill="none" opacity=".55" stroke-linecap="round"/>`); }
      parts.push(`<ellipse cx="${cx - r * 0.3}" cy="${cy - r * 0.35}" rx="${r * 0.3}" ry="${r * 0.12}" fill="#fff" opacity=".18"/>`);
      break;
    case "flakes":
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#5c3410"/>`);
      for (let i = 0; i < 260; i++) { const [x, y] = pt(); const c = ["#c27a2c", "#a35f1c", "#dd9a45", "#7a4413", "#e8b060"][i % 5]; parts.push(`<path d="M${x} ${y} q ${6 + rand() * 8} ${-6 - rand() * 6} ${14 + rand() * 10} 0" stroke="${c}" stroke-width="${2.5 + rand() * 2}" fill="none" stroke-linecap="round" transform="rotate(${rand() * 360} ${x} ${y})"/>`); }
      break;
    case "granules":
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color || "#a8461f"}"/>`);
      for (let i = 0; i < 380; i++) { const [x, y] = pt(); parts.push(`<circle cx="${x}" cy="${y}" r="${1 + rand() * 2.2}" fill="${rand() > 0.5 ? "#000" : "#fff"}" opacity="${0.08 + rand() * 0.12}"/>`); }
      parts.push(`<path d="M${cx - r * 0.5} ${cy} C ${cx - r * 0.2} ${cy - r * 0.4}, ${cx + r * 0.3} ${cy - r * 0.3}, ${cx + r * 0.5} ${cy + r * 0.1}" stroke="#000" stroke-width="10" opacity=".08" fill="none"/>`);
      break;
    case "liquid":
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color || "#e2ac2f"}"/>`, `<circle cx="${cx}" cy="${cy}" r="${r * 0.96}" fill="#fff" opacity=".06"/>`, `<ellipse cx="${cx - r * 0.35}" cy="${cy - r * 0.4}" rx="${r * 0.28}" ry="${r * 0.1}" fill="#fff" opacity=".35" transform="rotate(-25 ${cx - r * 0.35} ${cy - r * 0.4})"/>`);
      if (!color) for (let i = 0; i < 90; i++) { const [x, y] = pt(); parts.push(`<circle cx="${x}" cy="${y}" r="${1 + rand() * 2}" fill="#f6d27a" opacity=".6"/>`); }
      break;
    case "tea":
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#2a1a12"/>`);
      for (let i = 0; i < 420; i++) { const [x, y] = pt(); parts.push(`<circle cx="${x}" cy="${y}" r="${1.4 + rand() * 2.4}" fill="${["#3b2418", "#4c2f1e", "#1d120c", "#5a3a24"][i % 4]}"/>`); }
      break;
    case "chunks":
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#9c3c12"/>`);
      for (let i = 0; i < 26; i++) { const [x, y] = pt(); const s = 14 + rand() * 16; parts.push(`<path d="M${x} ${y - s} L${x + s} ${y - s * 0.2} L${x + s * 0.6} ${y + s} L${x - s * 0.7} ${y + s * 0.6} L${x - s} ${y - s * 0.4} Z" fill="${color || ["#e2a33a", "#c97f1f", "#d9b04d"][i % 3]}" stroke="#7a2a0c" stroke-width="2" opacity=".95"/>`); }
      for (let i = 0; i < 40; i++) { const [x, y] = pt(); parts.push(`<circle cx="${x}" cy="${y}" r="${1.5 + rand() * 1.5}" fill="#2d1a10"/>`); }
      parts.push(`<ellipse cx="${cx - r * 0.35}" cy="${cy - r * 0.4}" rx="${r * 0.25}" ry="${r * 0.08}" fill="#fff" opacity=".25"/>`);
      break;
    case "curry":
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color || "#c9481f"}"/>`, `<circle cx="${cx}" cy="${cy}" r="${r * 0.85}" fill="#e0702f" opacity=".35"/>`);
      for (let i = 0; i < 9; i++) { const [x, y] = pt(); const s = 18 + rand() * 8; parts.push(`<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" rx="4" fill="#f3e6c8" transform="rotate(${rand() * 90} ${x} ${y})"/>`); }
      for (let i = 0; i < 8; i++) { const [x, y] = pt(); parts.push(`<path d="M${x - 8} ${y} q 8 -8 16 0 q -8 8 -16 0" fill="#4f8a3a"/>`); }
      for (let i = 0; i < 4; i++) { const [x, y] = pt(); parts.push(`<circle cx="${x}" cy="${y}" r="${4 + rand() * 6}" fill="#f6efe0" opacity=".55"/>`); }
      break;
    case "biryani":
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#efe3c6"/>`);
      for (let i = 0; i < 520; i++) { const [x, y] = pt(); const c = rand() > 0.82 ? (rand() > 0.5 ? "#e88a1a" : "#f2b33d") : "#fbf6ea"; parts.push(`<ellipse cx="${x}" cy="${y}" rx="${5 + rand() * 2}" ry="1.8" fill="${c}" transform="rotate(${rand() * 180} ${x} ${y})"/>`); }
      for (let i = 0; i < 7; i++) { const [x, y] = pt(); parts.push(`<ellipse cx="${x}" cy="${y}" rx="${22 + rand() * 10}" ry="${15 + rand() * 6}" fill="#a2481c" transform="rotate(${rand() * 180} ${x} ${y})"/><ellipse cx="${x - 4}" cy="${y - 4}" rx="10" ry="5" fill="#c86a2e" opacity=".7"/>`); }
      for (let i = 0; i < 60; i++) { const [x, y] = pt(); parts.push(`<path d="M${x} ${y} q 5 -5 11 0" stroke="#8a4a14" stroke-width="3" fill="none" stroke-linecap="round"/>`); }
      for (let i = 0; i < 10; i++) { const [x, y] = pt(); parts.push(`<path d="M${x - 7} ${y} q 7 -7 14 0 q -7 7 -14 0" fill="#3f7a2e"/>`); }
      break;
    case "whole": {
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#3b2416"/>`);
      const keys = ["star", "cardamom", "pepper", "chilli", "cinnamon", "leaf"];
      for (let i = 0; i < Math.round(r / 4); i++) { const [x, y] = pt(); parts.push(spice[keys[i % keys.length]](x, y, rand() * 360, (0.7 + rand() * 0.4) * Math.max(0.6, r / 260))); }
      break;
    }
    case "garlic":
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#d9ccb4"/>`);
      for (let i = 0; i < 34; i++) { const [x, y] = pt(); parts.push(spice.garlic(x, y, rand() * 360, 0.9 + rand() * 0.5)); }
      break;
    case "onion":
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#e9c9d4"/>`);
      for (let i = 0; i < 90; i++) { const [x, y] = pt(); parts.push(`<path d="M${x - 14} ${y} a 14 10 0 0 1 28 0" stroke="${rand() > 0.5 ? "#a8456a" : "#f4e1e8"}" stroke-width="3" fill="none" transform="rotate(${rand() * 360} ${x} ${y})"/>`); }
      break;
    case "chai":
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#c08a5b"/>`, `<circle cx="${cx}" cy="${cy}" r="${r * 0.9}" fill="#b07a4c"/>`, `<path d="M${cx - r * 0.5} ${cy} q ${r * 0.5} ${-r * 0.3} ${r} 0" stroke="#d9ad80" stroke-width="5" fill="none" opacity=".6"/>`);
      break;
  }
  return parts.join("");
}

function bowl(id, b, rand) {
  const { cx, cy, r, type, color } = b;
  return `
  <ellipse cx="${cx + r * 0.12}" cy="${cy + r * 0.16}" rx="${r * 1.22}" ry="${r * 1.18}" fill="url(#bowlShadow${id})"/>
  <circle cx="${cx}" cy="${cy}" r="${r * 1.14}" fill="url(#brass${id})"/>
  <circle cx="${cx}" cy="${cy}" r="${r * 1.04}" fill="#6e4f1a"/>
  <clipPath id="c${id}${Math.round(cx)}${Math.round(cy)}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>
  <g clip-path="url(#c${id}${Math.round(cx)}${Math.round(cy)})">${filling(type, cx, cy, r, rand, color)}<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#inner${id})"/></g>`;
}

function scene({ name, w = 1200, h = 900, bowls, scatter = [], steam = false, seed }) {
  const id = name.replace(/[^a-z0-9]/gi, "").slice(0, 10);
  const rand = rng(seed || name);
  const sc = [];
  for (let i = 0; i < scatter.length * 3; i++) {
    const key = scatter[i % scatter.length];
    let x, y, tries = 0;
    do { x = rand() * w; y = rand() * h; tries++; } while (tries < 20 && bowls.some((b) => Math.hypot(b.cx - x, b.cy - y) < b.r * 1.3));
    sc.push(spice[key](x, y, rand() * 360, 0.8 + rand() * 0.6, id));
  }
  const steamSvg = steam ? bowls.slice(0, 1).map((b) => `<g opacity=".35" filter="url(#steam${id})"><ellipse cx="${b.cx - 40}" cy="${b.cy - b.r * 0.4}" rx="60" ry="120" fill="#fff"/><ellipse cx="${b.cx + 50}" cy="${b.cy - b.r * 0.7}" rx="50" ry="110" fill="#fff"/></g>`).join("") : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice">${defs(id)}
  <rect width="${w}" height="${h}" fill="url(#stone${id})"/>
  <rect width="${w}" height="${h}" fill="#fff" filter="url(#noise${id})" opacity=".35"/>
  ${sc.join("")}
  ${bowls.map((b) => bowl(id, b, rand)).join("")}
  ${steamSvg}
  <rect width="${w}" height="${h}" fill="url(#light${id})"/>
</svg>`;
}

// ---------- packs ----------
function wrapText(text, max) {
  const words = text.split(" "); const lines = []; let line = "";
  for (const wd of words) { if ((line + " " + wd).trim().length > max) { lines.push(line.trim()); line = wd; } else line += " " + wd; }
  if (line.trim()) lines.push(line.trim());
  return lines;
}
const spiceColor = (p) => {
  const map = { "ginger-garlic-paste": "#d8c08c", birista: "#a35f1c", ghee: "#e2ac2f", "chai-patti": "#3b2418", pickles: "#c97f1f", combos: "#8b4b24" };
  if (map[p.category]) return map[p.category];
  const palette = ["#b3341f", "#c9611f", "#8e2f1a", "#a8461f", "#b8741f", "#6f3b1f", "#9a5a2a", "#c4471c"];
  let s = 0; for (const c of p.id) s += c.charCodeAt(0);
  return palette[s % palette.length];
};

function pack(p, bare = false) {
  const W = 800, H = 800, id = p.id.replace(/[^a-z0-9]/g, "").slice(0, 10);
  const isJar = ["ginger-garlic-paste", "pickles", "ghee"].includes(p.category);
  const isBox = p.category === "combos";
  const accent = p.category === "non-veg-masalas" ? RED : p.category === "pickles" ? RED_D : BLUE_D;
  const col = spiceColor(p);
  const nameLines = wrapText(p.name.replace(/\s*\(.*\)/, ""), isJar ? 14 : 15).slice(0, 3);
  const dot = `<rect x="-11" y="-11" width="22" height="22" fill="#fff" stroke="${p.isVeg ? GREEN : RED_D}" stroke-width="2.5"/><circle r="6" fill="${p.isVeg ? GREEN : RED_D}"/>`;
  const size = p.variants[0].size;
  let body;
  if (isJar) {
    const lid = p.category === "pickles" ? RED : p.category === "ghee" ? TURMERIC : BLUE;
    body = `
      <ellipse cx="400" cy="676" rx="190" ry="26" fill="#000" opacity=".16"/>
      <rect x="235" y="230" width="330" height="440" rx="46" fill="${col}"/>
      <rect x="235" y="230" width="330" height="440" rx="46" fill="url(#glass${id})"/>
      <rect x="255" y="170" width="290" height="80" rx="18" fill="${lid}"/>
      <rect x="255" y="226" width="290" height="10" fill="#000" opacity=".12"/>
      <path d="M268 182 H532" stroke="#fff" stroke-width="3" opacity=".25"/>
      <rect x="250" y="330" width="300" height="250" rx="12" fill="${IVORY}"/>
      <rect x="250" y="330" width="300" height="34" rx="12" fill="${accent}"/>
      <text x="400" y="354" font-family="Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="3" fill="#fff" text-anchor="middle">FAMOUS FOODS</text>
      ${nameLines.map((l, i) => `<text x="400" y="${410 + i * 34}" font-family="Georgia, serif" font-size="29" font-weight="700" fill="${INK}" text-anchor="middle">${esc(l)}</text>`).join("")}
      <text x="400" y="556" font-family="Arial, sans-serif" font-size="17" fill="#5b5248" text-anchor="middle">${esc(size)} · Small batch</text>
      <g transform="translate(520 552)">${dot}</g>
      <path d="M262 250 C 262 420 262 560 280 650" stroke="#fff" stroke-width="10" opacity=".22" fill="none" stroke-linecap="round"/>`;
  } else if (isBox) {
    body = `
      <ellipse cx="400" cy="660" rx="260" ry="26" fill="#000" opacity=".16"/>
      <path d="M140 300 L400 220 L660 300 L660 620 L400 690 L140 620 Z" fill="${BLUE_D}"/>
      <path d="M400 220 L660 300 L400 380 L140 300 Z" fill="${BLUE}"/>
      <path d="M400 380 L660 300 L660 620 L400 690 Z" fill="#023f5e"/>
      <path d="M270 260 L530 340 L530 420 L270 340 Z" fill="${RED}" opacity=".95"/>
      <path d="M400 380 L400 690" stroke="${RED}" stroke-width="18"/>
      <g transform="translate(205 410) skewY(17)">
        ${nameLines.map((l, i) => `<text x="65" y="${i * 34}" font-family="Georgia, serif" font-size="28" font-weight="700" fill="${IVORY}" text-anchor="middle">${esc(l)}</text>`).join("")}
        <text x="65" y="${nameLines.length * 34 + 10}" font-family="Arial, sans-serif" font-size="14" letter-spacing="3" fill="${TURMERIC}" text-anchor="middle">FAMOUS FOODS</text>
      </g>
      <g transform="translate(530 470) scale(1.1)">${markPaths(100)}</g>`;
  } else {
    // stand-up pouch
    body = `
      <ellipse cx="400" cy="676" rx="200" ry="24" fill="#000" opacity=".16"/>
      <path d="M220 150 H580 L600 640 Q 400 690 200 640 Z" fill="${IVORY}"/>
      <path d="M220 150 H580 L584 200 H216 Z" fill="${accent}"/>
      <path d="M232 178 H568" stroke="#fff" stroke-width="2" stroke-dasharray="6 6" opacity=".6"/>
      <path d="M206 470 H594 L600 640 Q 400 690 200 640 Z" fill="${col}"/>
      <path d="M206 470 H594" stroke="${TURMERIC}" stroke-width="4"/>
      <g transform="translate(350 210) scale(1)">${markPaths(100)}</g>
      <text x="400" y="332" font-family="Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="4" fill="${accent}" text-anchor="middle">FAMOUS FOODS</text>
      ${nameLines.map((l, i) => `<text x="400" y="${376 + i * 36}" font-family="Georgia, serif" font-size="31" font-weight="700" fill="${INK}" text-anchor="middle">${esc(l)}</text>`).join("")}
      <text x="400" y="540" font-family="Arial, sans-serif" font-size="16" letter-spacing="2" fill="#fff" text-anchor="middle">${p.category.includes("masala") ? "READY TO COOK" : p.category === "birista" ? "FRESH FRIED ONIONS" : "KADAK · STRONG"}</text>
      <text x="400" y="600" font-family="Georgia, serif" font-size="30" font-weight="700" fill="#fff" text-anchor="middle">${esc(size)}</text>
      <g transform="translate(548 236)">${dot}</g>
      <path d="M236 210 C 230 360 226 500 222 620" stroke="#fff" stroke-width="12" opacity=".35" fill="none" stroke-linecap="round"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs>
    <radialGradient id="bg${id}" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#f7f0e4"/><stop offset="1" stop-color="${SAND}"/></radialGradient>
    <linearGradient id="glass${id}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>
  </defs>
  ${bare ? "" : `<rect width="${W}" height="${H}" fill="url(#bg${id})"/>`}
  ${body}
</svg>`;
}

const fillFor = (p) => {
  if (p.category === "ginger-garlic-paste") return { type: "paste", scatter: ["garlic", "ginger", "leaf"] };
  if (p.category === "birista") return { type: "flakes", scatter: ["onion", "chilli", "cardamom"] };
  if (p.category === "ghee") return { type: "liquid", scatter: ["leaf", "cardamom"], steam: true };
  if (p.category === "chai-patti") return { type: "tea", scatter: ["cardamom", "ginger", "cinnamon", "star"], steam: true };
  if (p.category === "pickles") return { type: "chunks", scatter: ["chilli", "garlic", "pepper"], color: p.id.includes("lemon") ? "#e9cf4a" : p.id.includes("chilli") ? "#4f8a3a" : p.id.includes("garlic") ? "#efe4cc" : undefined };
  if (p.category === "combos") return { type: "whole", scatter: ["chilli", "star", "turmeric"] };
  if (/biryani/.test(p.id)) return { type: "biryani", scatter: ["star", "cardamom", "leaf", "cinnamon"] };
  if (/paneer|butter|tikka|65/.test(p.id)) return { type: "curry", scatter: ["chilli", "leaf", "chillidust"] };
  if (/dal|sambhar|rajma|chole|fish|korma|curry|bhaji/.test(p.id)) return { type: "curry", scatter: ["chilli", "turmeric", "leaf"], color: /dal|sambhar/.test(p.id) ? "#d89a2a" : /rajma|chole|korma/.test(p.id) ? "#7a3218" : undefined };
  return { type: "granules", scatter: ["chilli", "pepper", "turmeric"], color: spiceColor(p) };
};

for (const p of products) {
  out(`products/${p.id}.svg`, pack(p));
  const f = fillFor(p);
  out(`products/${p.id}-use.svg`, scene({ name: p.id, w: 800, h: 800, bowls: [{ cx: 400, cy: 410, r: 230, type: f.type, color: f.color }], scatter: f.scatter, steam: f.steam }));
}

// ---------- categories ----------
const cats = {
  "ginger-garlic-paste": [{ type: "paste" }, ["garlic", "ginger"]],
  birista: [{ type: "flakes" }, ["onion", "chilli"]],
  "veg-masalas": [{ type: "curry" }, ["chilli", "leaf", "turmeric"]],
  "non-veg-masalas": [{ type: "biryani" }, ["star", "cardamom", "cinnamon"]],
  pickles: [{ type: "chunks" }, ["chilli", "garlic"]],
  ghee: [{ type: "liquid" }, ["cardamom", "leaf"]],
  "chai-patti": [{ type: "chai" }, ["cardamom", "ginger", "cinnamon"]],
  combos: [{ type: "whole" }, ["chilli", "turmeric", "star"]],
};
for (const [k, [b, s]] of Object.entries(cats)) out(`categories/${k}.svg`, scene({ name: "cat" + k, w: 800, h: 1000, bowls: [{ cx: 400, cy: 500, r: 260, ...b }], scatter: s }));

// ---------- story ----------
const story = {
  "garlic": [{ type: "garlic" }, ["garlic", "ginger"]],
  "paste": [{ type: "paste" }, ["garlic", "leaf"]],
  "onion": [{ type: "onion" }, ["onion"]],
  "birista": [{ type: "flakes" }, ["onion", "chilli"]],
  "whole-spices": [{ type: "whole" }, ["star", "cardamom", "pepper", "cinnamon"]],
  "masala": [{ type: "granules", color: "#a8461f" }, ["chilli", "chillidust", "turmeric"]],
};
for (const [k, [b, s]] of Object.entries(story)) out(`story/${k}.svg`, scene({ name: "story" + k, w: 1000, h: 1000, bowls: [{ cx: 500, cy: 500, r: 320, ...b }], scatter: s }));

// ---------- hero, banners ----------
out("hero/spice-table.svg", scene({ name: "hero", w: 1600, h: 1000, bowls: [
  { cx: 1180, cy: 360, r: 190, type: "biryani" }, { cx: 1340, cy: 760, r: 130, type: "flakes" }, { cx: 960, cy: 800, r: 110, type: "paste" }, { cx: 300, cy: 860, r: 120, type: "granules", color: TURMERIC }, { cx: 160, cy: 180, r: 100, type: "granules", color: "#b3341f" },
], scatter: ["chilli", "star", "cardamom", "pepper", "cinnamon", "leaf", "turmeric"] }));
out("banners/biryani-kit.svg", scene({ name: "kit", w: 1600, h: 800, bowls: [
  { cx: 1080, cy: 400, r: 250, type: "biryani" }, { cx: 1430, cy: 230, r: 120, type: "flakes" }, { cx: 1440, cy: 610, r: 110, type: "liquid" }, { cx: 760, cy: 660, r: 90, type: "paste" },
], scatter: ["star", "cardamom", "leaf", "cinnamon", "chilli"], steam: true }));
out("banners/wholesale.svg", scene({ name: "whole", w: 1600, h: 900, bowls: [
  { cx: 300, cy: 300, r: 200, type: "flakes" }, { cx: 800, cy: 520, r: 230, type: "paste" }, { cx: 1300, cy: 330, r: 210, type: "granules", color: "#a8461f" }, { cx: 1350, cy: 800, r: 140, type: "liquid" },
], scatter: ["chilli", "garlic", "star", "pepper"] }));
out("banners/about.svg", scene({ name: "about", w: 1600, h: 900, bowls: [
  { cx: 420, cy: 450, r: 230, type: "whole" }, { cx: 1000, cy: 330, r: 170, type: "tea" }, { cx: 1250, cy: 680, r: 150, type: "chunks" },
], scatter: ["cardamom", "cinnamon", "star", "leaf"] }));
out("banners/festive.svg", scene({ name: "festive", w: 1600, h: 1000, bowls: [
  { cx: 1150, cy: 420, r: 220, type: "liquid" }, { cx: 1400, cy: 800, r: 120, type: "chai" }, { cx: 850, cy: 800, r: 110, type: "chunks" },
], scatter: ["turmeric", "star", "cardamom", "leaf"] }));

// ---------- recipes ----------
const recipeFill = { "hyderabadi-chicken-dum-biryani": "biryani", "paneer-butter-masala": "curry", "masala-chai": "chai", "punjabi-chole": "curry", "butter-chicken": "curry", "veg-dum-biryani": "biryani" };
for (const r of recipes) out(`recipes/${r.slug}.svg`, scene({ name: "r" + r.slug, w: 1200, h: 900, bowls: [{ cx: 600, cy: 450, r: 300, type: recipeFill[r.slug] || "curry", color: r.slug === "punjabi-chole" ? "#7a3218" : r.slug === "butter-chicken" ? "#d4612a" : undefined }], scatter: ["chilli", "leaf", "cardamom", "star"], steam: true }));

// ---------- people & about ----------
const person = (name, bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000"><defs><linearGradient id="p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3EBDD"/><stop offset="1" stop-color="#E6D8C0"/></linearGradient></defs>
<rect width="800" height="1000" fill="url(#p)"/><circle cx="400" cy="380" r="140" fill="${bg}" opacity=".18"/><path d="M160 1000 C 180 720 300 620 400 620 C 500 620 620 720 640 1000 Z" fill="${bg}" opacity=".18"/>
<text x="400" y="900" font-family="Arial, sans-serif" font-size="22" letter-spacing="5" fill="#6B5E52" text-anchor="middle">${name}</text></svg>`;
out("about/founder.svg", person("FOUNDER PHOTO", BLUE_D));
out("about/next-gen.svg", person("NEXT GENERATION PHOTO", RED_D));
out("about/shop-counter.svg", scene({ name: "counter", w: 1200, h: 900, bowls: [{ cx: 330, cy: 330, r: 170, type: "granules", color: "#a8461f" }, { cx: 760, cy: 300, r: 150, type: "granules", color: TURMERIC }, { cx: 560, cy: 650, r: 170, type: "flakes" }, { cx: 960, cy: 680, r: 130, type: "whole" }], scatter: ["chilli", "star", "pepper"] }));
out("about/sourcing.svg", scene({ name: "src", w: 900, h: 900, bowls: [{ cx: 450, cy: 450, r: 300, type: "whole" }], scatter: ["chilli", "star"] }));
out("about/cleaning.svg", scene({ name: "clean", w: 900, h: 900, bowls: [{ cx: 450, cy: 450, r: 300, type: "garlic" }], scatter: ["garlic", "ginger"] }));
out("about/grinding.svg", scene({ name: "grind", w: 900, h: 900, bowls: [{ cx: 450, cy: 450, r: 300, type: "granules", color: "#b3341f" }], scatter: ["chilli", "chillidust"] }));
out("about/packing.svg", pack({ ...products.find((p) => p.id === "chicken-dum-biryani-masala") }));

// ---------- hero: bestsellers on a beige surface ----------
{
  const byId = Object.fromEntries(products.map((p) => [p.id, p]));
  const inner = (p) => pack(p, true).replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
  const place = (p, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${inner(p)}</g>`;
  out("hero/bestsellers.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1000" width="1200" height="1000">
  <defs><radialGradient id="hb" cx="50%" cy="38%" r="80%"><stop offset="0" stop-color="#FBF5EA"/><stop offset=".65" stop-color="#EFE3CF"/><stop offset="1" stop-color="#E2D1B4"/></radialGradient>
  <linearGradient id="tbl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9DBC3"/><stop offset="1" stop-color="#DCC8A8"/></linearGradient></defs>
  <rect width="1200" height="1000" fill="url(#hb)"/>
  <rect y="690" width="1200" height="310" fill="url(#tbl)"/>
  <path d="M0 690 H1200" stroke="#CDB693" stroke-width="2"/>
  <g opacity=".55">${spice.chilli(160, 820, 20, 1.3)}${spice.cardamom(980, 860, 30, 1.4)}${spice.star(1060, 760, 0, 1.2)}${spice.pepper(260, 900, 0, 1.4)}${spice.leaf(900, 930, -20, 1.3)}${spice.cinnamon(420, 930, 10, 1.1)}</g>
  ${place(byId["chicken-dum-biryani-masala"], 40, 160, 0.78)}
  ${place(byId["pure-desi-cow-ghee"], 300, 70, 0.98)}
  ${place(byId["ginger-garlic-paste"], 640, 150, 0.86)}
  ${place(byId["golden-birista"], 820, 260, 0.62)}
</svg>`);
}
out("about/kitchen.svg", scene({ name: "kitchen", w: 1200, h: 1000, bowls: [{ cx: 380, cy: 360, r: 210, type: "paste" }, { cx: 820, cy: 330, r: 190, type: "flakes" }, { cx: 600, cy: 740, r: 200, type: "granules", color: "#a8461f" }], scatter: ["garlic", "onion", "chilli", "star"] }));
console.log("images written");
