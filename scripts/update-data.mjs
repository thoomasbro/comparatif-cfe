// Télécharge les données de fiscalité locale (DGFiP / data.economie.gouv.fr)
// et génère data/<département>.json.
// ATTENTION : les noms de champs ci-dessous (CHAMPS) sont à vérifier sur le jeu de données.
import { writeFile, mkdir } from "node:fs/promises";

const DATASET = process.env.CFE_DATASET ?? "fiscalite-locale-des-entreprises";
const BASE = `https://data.economie.gouv.fr/api/explore/v2.1/catalog/datasets/${DATASET}/exports/json`;
const CHAMPS = {
  dep: "dep", code: "insee_com", nom: "libcom", taux: "taux_global_cfe",
  bases: ["base_min_t1", "base_min_t2", "base_min_t3", "base_min_t4", "base_min_t5", "base_min_t6"],
};

const res = await fetch(BASE);
if (!res.ok) throw new Error(`Échec du téléchargement : ${res.status}`);
const lignes = await res.json();
const parDep = {};
for (const l of lignes) {
  if (l[CHAMPS.taux] == null) continue;
  (parDep[l[CHAMPS.dep]] ??= []).push({
    code: l[CHAMPS.code], nom: l[CHAMPS.nom],
    taux: Number(l[CHAMPS.taux]) / 100,
    bases: CHAMPS.bases.map((b) => Number(l[b]) || 0),
  });
}
await mkdir("data", { recursive: true });
for (const [dep, communes] of Object.entries(parDep))
  await writeFile(`data/${dep}.json`, JSON.stringify({ departement: dep, annee: new Date().getFullYear() - 1, communes }));
await writeFile("data/index.json", JSON.stringify({ departements: Object.keys(parDep).sort() }));
console.log(`${Object.keys(parDep).length} départements générés`);
