// Diagnostic : affiche les métadonnées et pièces jointes des jeux de données.
const API = "https://data.economie.gouv.fr/api/explore/v2.1/catalog/datasets";
for (const id of process.env.IDS.split(",")) {
  const r = await fetch(`${API}/${id}?include_attachments=true`);
  const j = await r.json();
  console.log(`== ${id}`, r.status, JSON.stringify(j).slice(0, 1800));
}
