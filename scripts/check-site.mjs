import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../public");
const errors = [];
const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.endsWith(".html")) htmlFiles.push(full);
  }
}
walk(root);
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  for (const match of html.matchAll(/(?:href|src)=["']([^"']+)["']/gi)) {
    const value = match[1].trim();
    if (!value || /^(?:https?:|mailto:|tel:|data:|javascript:|#|\/\/)/i.test(value)) continue;
    const pathname = decodeURIComponent(value.split(/[?#]/)[0]);
    if (!pathname) continue;
    const target = pathname.startsWith("/") ? path.resolve(root, pathname.slice(1)) : path.resolve(path.dirname(file), pathname);
    if (!target.startsWith(root + path.sep) && target !== root) {
      errors.push(`${path.relative(root,file)}: path escapes public/: ${value}`);
    } else if (!fs.existsSync(target)) {
      errors.push(`${path.relative(root,file)}: missing local target ${value}`);
    }
  }
}
const dataFile = path.resolve(root, "data/chapters.js");
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(dataFile, "utf8"), sandbox);
const chapters = sandbox.window.AXIOMV_CHAPTERS || [];
const ids = new Set();
for (const c of chapters) {
  if (!c.id || ids.has(c.id)) errors.push(`duplicate or empty chapter id: ${c.id}`);
  ids.add(c.id);
  if (!Array.isArray(c.lessons) || !c.lessons.length) errors.push(`${c.id}: missing topic map`);
  if (!Array.isArray(c.keywords)) errors.push(`${c.id}: missing search keywords`);
}
const counts = chapters.reduce((a,c)=>(a[c.subject]=(a[c.subject]||0)+1,a),{});
if (chapters.length !== 37) errors.push(`expected 37 directory entries, found ${chapters.length}`);
if (counts.physics !== 14 || counts.chemistry !== 9 || counts.mathematics !== 14) errors.push(`unexpected subject counts: ${JSON.stringify(counts)}`);
if (errors.length) {
  console.error("AxiomV checks failed:");
  for (const error of errors) console.error(" - " + error);
  process.exitCode = 1;
} else {
  console.log(`AxiomV checks passed: ${htmlFiles.length} HTML pages, ${chapters.length} chapter records, ${chapters.reduce((n,c)=>n+c.lessons.length,0)} topic-map entries.`);
}
