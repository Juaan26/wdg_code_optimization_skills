#!/usr/bin/env node
// shrink.mjs - make a screenshot cheap for Claude to Read.
// Usage: node shrink.mjs <in.png> [out] [--max 1024] [--budget 800] [--crop x,y,w,h]
//                        [--gray] [--fmt png|jpeg|webp] [--q 85] [--trim]
// Image tokens (Claude vision docs): ceil(w/28) * ceil(h/28); Claude 4.7+ caps at
// long edge 2576 px / 4784 tokens (older: 1568 px / 1568 tokens).
// Format, quality and grayscale do NOT change tokens - only pixel dimensions do.
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

// Auto-install: first run does `npm install` in this folder if sharp is missing.
const here = path.dirname(fileURLToPath(import.meta.url));
let sharp;
try {
  ({ default: sharp } = await import("sharp"));
} catch {
  console.error("shrink.mjs: installing sharp (first run only)...");
  execSync("npm install --silent --no-audit --no-fund", { cwd: here, stdio: ["ignore", "ignore", "inherit"] });
  ({ default: sharp } = await import("sharp"));
}

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(`--${n}`); return i < 0 ? d : (args[i + 1] ?? true); };
const has = (n) => args.includes(`--${n}`);
const pos = args.filter((a, i) => !a.startsWith("--") && !(args[i - 1] ?? "").match(/^--(max|budget|crop|fmt|q)$/));
if (!pos[0]) { console.error("usage: node shrink.mjs <in> [out] [--max N] [--budget T] [--crop x,y,w,h] [--gray] [--fmt png|jpeg|webp] [--q N] [--trim]"); process.exit(1); }

const tok = (w, h) => Math.ceil(w / 28) * Math.ceil(h / 28);
const capped = (w, h) => { // what Claude 4.7+ would actually bill
  let s = Math.min(1, 2576 / Math.max(w, h));
  while (tok(Math.round(w * s), Math.round(h * s)) > 4784) s *= 0.99;
  return tok(Math.round(w * s), Math.round(h * s));
};

const inPath = pos[0];
const fmt = flag("fmt", "png");
const out = pos[1] ?? path.join(path.dirname(inPath), `${path.parse(inPath).name}.small.${fmt === "jpeg" ? "jpg" : fmt}`);
const maxEdge = Number(flag("max", 1024));
const budget = Number(flag("budget", 0));

let img = sharp(inPath);
const meta = await img.metadata();
let w = meta.width, h = meta.height;

const crop = flag("crop", null);
if (crop) {
  const [x, y, cw, ch] = String(crop).split(",").map(Number);
  img = img.extract({ left: x, top: y, width: cw, height: ch }); w = cw; h = ch;
}
if (has("trim")) { // drop uniform borders (e.g. empty page background)
  const buf = await img.png().toBuffer();
  const t = await sharp(buf).trim({ threshold: 10 }).toBuffer({ resolveWithObject: true });
  img = sharp(t.data); w = t.info.width; h = t.info.height;
}

let s = Math.min(1, maxEdge / Math.max(w, h));
if (budget > 0) while (tok(Math.round(w * s), Math.round(h * s)) > budget) s *= 0.98;
const nw = Math.max(1, Math.round(w * s)), nh = Math.max(1, Math.round(h * s));
if (s < 1) img = img.resize(nw, nh, { kernel: "lanczos3" });
if (has("gray")) img = img.grayscale();
const q = Number(flag("q", 85));
img = fmt === "jpeg" ? img.jpeg({ quality: q, mozjpeg: true }) : fmt === "webp" ? img.webp({ quality: q }) : img.png({ compressionLevel: 9, palette: true });
const info = await img.toFile(out);

console.log(`${inPath}: ${meta.width}x${meta.height} ~${capped(meta.width, meta.height)} tok`);
console.log(`${out}: ${info.width}x${info.height} ~${tok(info.width, info.height)} tok, ${(info.size / 1024).toFixed(0)} KB`);
