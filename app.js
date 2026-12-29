// Tranches de CA du barème de la base minimale (bornes supérieures incluses)
export const TRANCHES = [10000, 32600, 100000, 250000, 500000, Infinity];
export const SEUIL_EXONERATION = 5000;

export function baseMinimum(commune, ca) {
  return commune.bases[TRANCHES.findIndex((s) => ca <= s)];
}

export function calculerCfe(commune, { ca, creation }) {
  const base = baseMinimum(commune, ca);
  const exoneree = creation || ca <= SEUIL_EXONERATION;
  return { base, montant: exoneree ? 0 : Math.round(base * commune.taux) };
}

async function main() {
  const $ = (id) => document.getElementById(id);
  const index = await (await fetch("data/index.json")).json();
  $("dep").innerHTML = index.departements.map((d) => `<option>${d}</option>`).join("");
  let data;
  async function render() {
    if (!data || data.departement !== $("dep").value)
      data = await (await fetch(`data/${$("dep").value}.json`)).json();
    $("msg").hidden = !data.exemple;
    $("msg").textContent = "Données d'exemple : lancez la mise à jour des données pour obtenir les taux réels.";
    const opts = { ca: Number($("ca").value) || 0, creation: $("creation").checked };
    const rows = data.communes
      .map((c) => ({ c, ...calculerCfe(c, opts) }))
      .sort((a, b) => a.montant - b.montant || a.c.nom.localeCompare(b.c.nom));
    $("t").hidden = false;
    $("t").tBodies[0].innerHTML = rows
      .map((r) => `<tr><td>${r.c.nom}</td><td>${(r.c.taux * 100).toFixed(2)} %</td><td>${r.base} €</td><td>${r.montant} €</td></tr>`)
      .join("");
  }
  $("f").addEventListener("input", render);
  render();
}
if (typeof document !== "undefined") main();
