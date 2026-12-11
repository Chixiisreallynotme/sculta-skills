# Comparer le skill officiel et le pack

## Plan fixé avant les essais

Comparer A (le `SKILL.md` livré avec `sculta-3d@0.4.6`) et B (le même fichier et les quatre skills du pack, exemples compris). Former des paires sur chaque brief. Les exemples livrés correspondent aux trois briefs de référence. Ajouter un brief de transfert pour observer l'adaptation à des cotes inédites. `node evaluation/prompts.mjs` écrit les deux contextes dans `evaluation/runs/model-input`.

1. Utiliser le même petit modèle, la même version Sculta et le même ordre de briefs. Isoler les deux contextes. Charger les documents de la condition assignée et les sections « Brief à donner au modèle ». Garder les critères détaillés, les résultats et le travail de l'autre condition hors du contexte.
2. Donner la même demande dans chaque condition. « Écris un fichier Sculta-Pipe par brief. Respecte le repère, les dimensions, le nombre de pièces et leur nom. La commande d'évaluation fournira les options d'export. » Limiter à une réponse initiale et une éventuelle reprise par brief. Le modèle produit le script avec les ressources documentaires et l'écriture de fichiers. Le banc exécute Sculta dans les deux conditions avec les mêmes commandes.
3. Évaluer les scripts bruts avec `npm run eval -- <id> <nouveau-dossier> <fichier.sculta>`. Relever la réussite d'écriture du GLB, les critères réussis, les causes bloquantes, le nombre de reprises et les tokens ou le coût si le fournisseur les expose. Conserver les scripts de chaque tentative.
4. En cas d'échec, transmettre au même contexte le diagnostic Sculta ou les seuls critères échoués avec les mesures. Demander une correction locale en une réponse. Rejouer le même vérificateur.
5. Si le budget le permet, faire trois répétitions dans de nouvelles sessions et inverser l'ordre de lancement entre répétitions. Comparer les taux initiaux et finaux par brief et le nombre de reprises. Si le pack évolue, distinguer les séries. Rapporter tout critère bloqué comme échec.

Le parcours `npm run eval` sans candidat mesure les exemples maintenus, avec le contrôle du volume de base. Les candidats peuvent écrire leur script sans convention de découpage imposée. Les tests A/B vérifient les invariants Sculta et le livrable final. Les aperçus montrent les mêmes angles dans les deux conditions.
