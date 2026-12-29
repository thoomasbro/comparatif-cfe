# comparatif-cfe
Comparatif des montants de CFE par commune, pour SASU et auto-entrepreneurs (domicile ou domiciliation).

Application web statique : ouvrir `index.html` via un serveur statique (`python3 -m http.server`).

## Calcul
CFE = base minimum (barème selon le CA, fixé par la commune) × taux global. Exonération si création récente ou CA ≤ 5 000 €.

## Données
`.github/workflows/update-data.yml` exécute `scripts/update-data.mjs` (mensuel/manuel) et commite `data/*.json`.
⚠️ Les noms de champs du jeu de données DGFiP (`CHAMPS` dans le script) n'ont pas pu être vérifiés (pas d'accès réseau) ; `data/35.json` contient des valeurs d'exemple.
