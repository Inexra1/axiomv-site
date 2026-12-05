/* Chemistry 4 — Chemical Bonding and Molecular Structure. Five 100-mark papers. */
import fs from "node:fs";
import { buildPapers } from "./_shared.mjs";
const SHAPE = [10, 5, 6, 4, 3, 2];
const chunks = (flat) => { const total=SHAPE.reduce((a,b)=>a+b,0); if(!Array.isArray(flat)||flat.length!==total) throw new Error(`chemistry-04: expected ${total} questions, found ${flat?flat.length:0}`); const out=[]; let i=0; for(const n of SHAPE){out.push(flat.slice(i,i+n));i+=n;} return out; };
const load=(n)=>JSON.parse(fs.readFileSync(new URL(`./data/chemistry-04-p${n}.json`,import.meta.url),"utf8"));
export const papers=buildPapers({chapterTitle:"Chemical Bonding and Molecular Structure",subject:"Chemistry",note:"Use the MO bond-order relation BO = ½(N_b − N_a). Treat hybridisation labels such as sp³d and sp³d² as the traditional Class XI model. Show electron counts and reasoning clearly.",instructions:"All questions are compulsory.",sections:[1,2,3,4,5].map(n=>chunks(load(n)))});
