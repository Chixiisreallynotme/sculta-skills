---
name: sculta-assemblage
description: Modélise des pièces Sculta nommées dans un repère commun et vérifie un assemblage GLB, ses contacts et ses jeux.
---

# Assemblage rigide

**Entrées.** Noms des pièces, dimensions, repère commun, face d'appui, axes, contact ou jeu attendu par paire, format. Demande la cote de montage ou le jeu manquant quand il conditionne l'assemblage. GLB par défaut. Place la base à Z = 0 et utilise des couleurs distinctes si le brief laisse ce choix libre.

1. Crée un solide brut nommé par pièce. Mesure les bornes mondiales et l'orientation avant de couper. Pour un pavé posé sur une cote donnée, fixe sa face basse avec `z0` et utilise `at=(x,y,0)` pour le centre XY. Cherche les pièces déplacées ou dupliquées avant de traiter les interfaces.
2. Note les paires et leurs appuis, puis coupe une interface à la fois. Vérifie le profil de chaque coupe. Utilise `clearance(a,b)` et `--critique` après la mise en place. Attends `CONTACT` pour un appui prévu et mesure chaque jeu local à part. Le minimum global est nul dès qu'une face touche.
3. Exporte et rends avec `--scene`. Relis le nombre de nœuds de maillage, leurs noms, leurs bornes mondiales et leurs relations. Pour une zone cachée, utilise une section ou une mesure sur les faces en regard.

| Interface | Référence |
| --- | --- |
| Pion à épaulement, un ou plusieurs alésages | [Appuis multiples](references/appuis-multiples.md). Réutilise le centre XY de chaque paire, le jeu radial `(Ø alésage − Ø tige)/2` et un profil `revolve` par pion. |
| Rainure, logement rectangulaire ou butée | [Guidages et butées](references/guidages.md). Dérive les primitives des bornes, puis mesure les jeux sur chaque face. |
| Écran, voyant ou panneau sur une façade | [Asset de jeu](../sculta-directeur/references/asset-jeu.md). Relève les zones d'appui de la coque au niveau de chaque pièce. |

## Exemple exécutable

[assemblage.sculta](examples/assemblage.sculta)

```sh
npm run sculta -- eval --strict --critique --scene --out assemblage.glb --render assemblage.png skills/sculta-assemblage/examples/assemblage.sculta
node evaluation/verify.mjs assemblage assemblage.glb
```

| Signal | Correction locale |
| --- | --- |
| Un seul nœud GLB | Réexporte avec `--scene` ou `scene: true`. Garde les affectations de pièces indépendantes. |
| Collision dans la zone de montage | Vérifie le centre, le diamètre de la tige et le fond de l'alésage avant de déplacer le pion. |
| Jeu radial juste et appui décollé | Aligne seulement le plan bas de l'épaulement sur la face du socle. Revérifie le fond. |
| Contact global correct et fond bouché | Vérifie le fond sur le rayon axial et contrôle le jeu continu à trois hauteurs. |
| `unknown pipeline op 'cylinder'` | Pour un pion à épaulement, reprends la liste `(rayon,z)` de l'exemple et ajuste ses deux diamètres et ses trois niveaux. |

Après deux reprises sur un même défaut, rapporte la paire, les mesures et la cause. Pour les formats et le MCP, lis [Exécution et relecture](../sculta-directeur/references/execution.md).
