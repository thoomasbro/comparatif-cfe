// Liste les jeux de données candidats et leurs champs (diagnostic).
const API = "https://data.economie.gouv.fr/api/explore/v2.1/catalog/datasets";
for (const q of ["cfe", "fiscalité locale des entreprises", "cotisation foncière des entreprises"]) {
  const r = await fetch(`${API}?limit=20&where=${encodeURIComponent(`search(title,"${q}") or search(description,"${q}")`)}`);
  const j = await r.json();
  for (const d of j.results ?? []) console.log(`[${q}] ${d.dataset_id} | ${d.metas?.default?.title}`);
}
for (const id of (process.env.IDS ?? "fiscalite-locale-des-entreprises").split(",")) {
  const r = await fetch(`${API}/${id}`);
  if (!r.ok) { console.log(id, "->", r.status); continue; }
  const j = await r.json();
  console.log(`\n== ${id}`, j.fields.map((f) => f.name).join(", "));
  const s = await (await fetch(`${API}/${id}/records?limit=1`)).json();
  console.log(JSON.stringify(s.results?.[0]));
}
