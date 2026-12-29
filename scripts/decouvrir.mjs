// Diagnostic : recherche de jeux de données contenant la base minimum de CFE.
const urls = [
  'https://data.economie.gouv.fr/api/explore/v2.1/catalog/datasets?limit=20&where=' + encodeURIComponent('search(title,"base minimum") or search(description,"base minimum")'),
  "https://www.data.gouv.fr/api/1/datasets/?q=base+minimum+cfe&page_size=10",
  "https://www.data.gouv.fr/api/1/datasets/?q=cfe+bases+minimum+communes&page_size=10",
];
for (const u of urls) {
  const r = await fetch(u);
  const j = await r.json();
  console.log("==", u, r.status);
  for (const d of j.results ?? j.data ?? []) console.log(d.dataset_id ?? d.slug, "|", d.metas?.default?.title ?? d.title, "|", (d.resources ?? []).slice(0, 4).map((x) => x.url).join(" "));
}
