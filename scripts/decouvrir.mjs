// Diagnostic : en-têtes et premières lignes des CSV candidats.
for (const u of [
  "https://emetexpertise.fr/observatoire/cotisation-fonciere-des-entreprises.csv",
]) {
  const r = await fetch(u);
  const t = await r.text();
  console.log("==", u, r.status, t.length);
  console.log(t.split("\n").slice(0, 4).join("\n"));
}
const j = await (await fetch("https://www.data.gouv.fr/api/1/datasets/cfe-minimum-des-micro-entrepreneurs-par-commune-taux-base-minimum-et-montant-estime-2025/")).json();
for (const x of j.resources) console.log("RES", x.format, x.url);
const u = j.resources.find((x) => x.format === "csv")?.url;
if (u) { const t = await (await fetch(u)).text(); console.log("==", u, t.length); console.log(t.split("\n").slice(0, 4).join("\n")); }
