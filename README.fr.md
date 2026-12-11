# Sculta Skills

[English](README.md) · [Benchmarks](BENCHMARKS.md) · [Contribuer](CONTRIBUTING.md)

Quatre skills Codex pour passer d'un brief à un GLB relu et contrôlé. Le [directeur](skills/sculta-directeur/SKILL.md) choisit entre [pièce cotée](skills/sculta-piece-cotee/SKILL.md), [silhouette](skills/sculta-silhouette/SKILL.md) et [assemblage](skills/sculta-assemblage/SKILL.md). Chaque parcours utilise Sculta-Pipe, vérifie le volume de base avant les opérations de détail et donne des corrections à partir des mesures.

## Installation locale dans Codex

Ouvrir ce dépôt dans Codex. Pour utiliser le CLI vérifié, lancer `npm ci --ignore-scripts --cache .npm-cache` avec Node.js 18 ou ultérieur. Les dépendances restent dans le dépôt. Si un serveur Sculta est déjà configuré, les skills peuvent l'utiliser pour la modélisation. Le banc de référence utilise la version npm du CLI pour rendre les essais reproductibles.

Copier les quatre dossiers ensemble dans `.agents/skills` du projet, en conservant leur structure. Depuis le dépôt sous PowerShell, pour une première installation locale dans ce projet :

```powershell
New-Item -ItemType Directory -Force .agents/skills | Out-Null
foreach ($skill in (Get-ChildItem -LiteralPath skills -Directory)) {
    $target = Join-Path '.agents/skills' $skill.Name
    if (-not (Test-Path -LiteralPath $target)) {
        Copy-Item -LiteralPath $skill.FullName -Destination $target -Recurse
    }
}
```

Cette commande conserve les dossiers déjà présents. Pour une mise à jour, comparer les différences avant de remplacer une copie personnalisée. Dans Codex, invoquer `$sculta-directeur`. Exemple de demande « Modélise une plaque de 60 × 36 × 6 mm, deux trous traversants de Ø 8 mm aux centres XY (−20, 0) et (20, 0), et livre un GLB vérifié. » Le manifeste [.codex-plugin/plugin.json](.codex-plugin/plugin.json) expose également les quatre skills pour une installation comme plugin local. [Chargement des skills Codex](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

## Premier workflow

Depuis la racine du dépôt, exécuter :

```sh
npm ci --ignore-scripts --cache .npm-cache
npm run sculta -- --version
npm run eval -- plaque
```

Le parcours [plaque](evaluation/briefs/plaque.md) exécute le brut du [script](skills/sculta-piece-cotee/examples/plaque.sculta) et contrôle ses bornes. Il réalise les deux perçages en mode strict, puis relit `model.glb` pour mesurer l'épaisseur, les diamètres, les centres et les débouchés. Le chemin imprimé contient les rapports `base.json`, `sculta.json` et `result.json`, le modèle et quatre PNG. Un échec bloquant donne un code de sortie non nul.

Pour travailler sur une autre plaque, copier le script et ajuster la hauteur du brut, les centres et les rayons. Fixer les nouvelles cotes et tolérances avant le premier essai. Les critères codés du banc restent ceux des briefs fournis.

## Rejouer l’évaluation

```sh
npm run eval -- all
npm test
node evaluation/prompts.mjs
```

La première commande régénère les quatre exemples dans un nouveau dossier. La deuxième vérifie les exports livrés et teste le rejet de défauts connus. La dernière prépare les deux contextes de génération indépendants décrits dans le [protocole A/B](evaluation/protocole.md). Évaluer un script candidat en spécifiant le brief et un dossier encore absent :

```sh
npm run eval -- transfert evaluation/runs/mon-candidat chemin/du/candidat.sculta
```

| Brief | Modèle de référence | Aperçu | Mesures |
| --- | --- | --- | --- |
| [Plaque](evaluation/briefs/plaque.md) | [GLB](evaluation/results/reference/plaque/model.glb) | [4 vues](evaluation/results/reference/plaque/quad.png) | [Rapport](evaluation/results/reference/plaque/result.json) |
| [Tour d’échecs](evaluation/briefs/tour.md) | [GLB](evaluation/results/reference/tour/model.glb) | [4 vues](evaluation/results/reference/tour/quad.png) | [Rapport](evaluation/results/reference/tour/result.json) |
| [Socle et pion](evaluation/briefs/assemblage.md) | [GLB](evaluation/results/reference/assemblage/model.glb) | [4 vues](evaluation/results/reference/assemblage/quad.png) | [Rapport](evaluation/results/reference/assemblage/result.json) |
| [Support à deux logements](evaluation/briefs/support-double.md) | [GLB](evaluation/results/luna-support-double/reference/support-double/model.glb) | [4 vues](evaluation/results/luna-support-double/reference/support-double/quad.png) | [Rapport](evaluation/results/luna-support-double/reference/support-double/result.json) |
| [Transfert](evaluation/briefs/transfert.md) | Artefacts A/B | Voir le bilan | Voir le bilan |
| [Glissière inédite](evaluation/briefs/glissiere.md) | [GLB](evaluation/results/luna-glissiere/reference/glissiere/model.glb) | [4 vues](evaluation/results/luna-glissiere/reference/glissiere/quad.png) | [Comparaison](evaluation/results/luna-glissiere/BILAN.md) |
| [Borne de jeu](evaluation/briefs/borne-jeu.md) | [GLB](evaluation/results/luna-borne-jeu/reference/borne-jeu/model.glb) | [4 vues](evaluation/results/luna-borne-jeu/reference/borne-jeu/quad.png) | [Comparaison visuelle](evaluation/results/luna-borne-jeu/BILAN.md) |

Le [bilan](evaluation/BILAN.md) donne les résultats par brief, la comparaison sur petit modèle et les limites de vérification.

## Sources examinées

- **Sculta.** CLI WASM npm `sculta-3d@0.4.6`. Le code source examiné est à `80bb8a4804d85b1ce427bd185d0b9d6566863871`. Le skill officiel et le guide d'intégration ont servi à vérifier le mode strict, les unités et le scénario MCP. La grammaire a servi pour la syntaxe des expressions, des paramètres nommés et des pipelines. L’exemple `examples/rigid-stack/hinge.sculta` et les tests `npm_smoke.mjs`, `scene_materials_cli.rs`, `clearance_fit.rs`, `feature_extraction.rs` et `units_export.rs` documentent les constructions et les invariants. [Source Sculta](https://github.com/wrong-nebula/sculta/tree/80bb8a4804d85b1ce427bd185d0b9d6566863871)
- **Blender Skills.** Le skill directeur, le workflow du modeleur, les exemples de parcours « Hero Prop » et « Everyday », la référence booléenne et les checklists visuelle et de validation ont guidé le choix du parcours, le contrôle du volume avant détail, les repères par vue et les critères de livraison. [Source Blender Skills](https://github.com/arjun988/blender-skills/tree/7b6c2b12b00c9774d4e504f785db32ce9761f250/.claude/skills)
