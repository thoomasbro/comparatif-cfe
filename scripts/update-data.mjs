// Télécharge le CSV des taux et bases minimum de CFE par commune (DGFiP REI, Licence Ouverte 2.0,
// compilé par emetexpertise.fr) et génère data/<département>.json.
import { writeFile, mkdir } from "node:fs/promises";

const URL_CSV = process.env.CFE_CSV ?? "https://emetexpertise.fr/observatoire/cotisation-fonciere-des-entreprises.csv";
const num = (v) => (v === "" || v == null ? null : Number(String(v).replace(",", ".")));

const res = await fetch(URL_CSV);
if (!res.ok) throw new Error(`Échec du téléchargement : ${res.status}`);
const [entete, ...lignes] = (await res.text()).split(/\r?\n/).filter(Boolean);
const cols = entete.split(";");
const idx = (n) => {
  const i = cols.indexOf(n);
  if (i < 0) throw new Error(`Colonne absente : ${n}`);
  return i;
};
const I = {
  code: idx("code_insee"), nom: idx("commune"), dep: idx("code_departement"),
  taux: idx("taux_global_hors_zone_activite_pct"),
  annee: cols.findIndex((n) => /ann[ée]e|mill[ée]sime|exercice/i.test(n)),
  bases: [1, 2, 3, 4, 5, 6].map((t) => idx(`base_minimum_tranche_${t}`)),
};

const parDep = {};
let annee = null;
for (const ligne of lignes) {
  const c = ligne.split(";");
  const taux = num(c[I.taux]);
  const bases = I.bases.map((i) => num(c[i]));
  if (taux == null || bases.some((b) => b == null)) continue;
  if (I.annee >= 0) annee = c[I.annee] || annee;
  (parDep[c[I.dep]] ??= []).push({ code: c[I.code], nom: c[I.nom], taux: Number((taux / 100).toFixed(6)), bases });
}
await mkdir("data", { recursive: true });
for (const [dep, communes] of Object.entries(parDep))
  await writeFile(`data/${dep}.json`, JSON.stringify({ departement: dep, annee, communes }));
await writeFile("data/index.json", JSON.stringify({ departements: Object.keys(parDep).sort() }));
console.log(`${Object.keys(parDep).length} départements générés (année ${annee})`);
