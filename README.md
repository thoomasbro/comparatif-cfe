# comparatif-cfe
Comparatif des montants de CFE par commune, pour SASU et auto-entrepreneurs (domicile ou domiciliation).

Application web statique : ouvrir `index.html` via un serveur statique (`python3 -m http.server`).

## Calcul
CFE = base minimum (barème selon le CA, fixé par la commune) × taux global. Exonération si création récente ou CA ≤ 5 000 €.

## Données
Source : fichier REI de la DGFiP (Licence Ouverte 2.0), compilé par emetexpertise.fr (`taux_global_hors_zone_activite_pct` et `base_minimum_tranche_1..6`). Le workflow `.github/workflows/update-data.yml` exécute `scripts/update-data.mjs` (mensuel/manuel) et commite `data/*.json`.
Limites : taux hors zone d'activité, sans taxe pour frais de chambre de commerce ni réductions propres aux communes.

## Publication
GitHub Pages, via `.github/workflows/pages.yml` (à chaque push sur `main` et après chaque mise à jour des données).
