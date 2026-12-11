---
name: sculta-piece-cotee
description: Construit et contrôle une pièce Sculta à cotes fonctionnelles, avec alésages, perçages ou épaisseurs spécifiés.
---

# Pièce cotée

**Entrées.** Unité, largeur × profondeur × épaisseur, origine, diamètre et centre de chaque trou, direction, profondeur ou débouché, tolérances et format. Demande une cote fonctionnelle manquante. Pour une prévisualisation seule, annonce tout choix provisoire. Par défaut, garde les arêtes droites et place la base sur Z = 0.

1. Construis un seul volume fermé. Évalue juste la partie du script qui crée le brut et vérifie ses trois bornes min/max. Pour un brut de hauteur `h` sur Z = 0, son milieu est à `h/2`.
2. Utilise `cut(cyl(d/2,h+2,segs=64,at=(x,y,0),z0=-1))` pour un trou suivant Z dans un brut de hauteur `h` en millimètres posé à Z = 0. Avec ces deux arguments, `at` fixe XY et `z0` fixe la face basse. Le cylindre va de −1 à `h+1`. Pour un trou borgne, fixe la cote du fond avec `z0` et prolonge le coupeur au-delà de la face d'accès.
3. Lance `features(piece)` et `section(piece,z)` en dessous, au milieu et au-dessus de la zone à vérifier, à des hauteurs légèrement intérieures aux faces. Cherche un alésage aligné sur l'axe attendu avec le rayon, le centre et la hauteur voulus. Pour deux trous traversants dans une plaque, attends trois contours à ces hauteurs et un genre 2. `section` donne le nombre de contours et leurs bornes globales. La mesure de chaque contour se fait sur le maillage exporté.
4. Exporte et relis. Pour chaque trou traversant, mesure diamètre et XY dans trois sections, puis trace des rayons parallèles au trou à partir de l'extérieur. Des rayons à l'intérieur de l'ouverture doivent rester libres de bout en bout. Mesure l'épaisseur sur des zones pleines.

## Exemple exécutable

[plaque.sculta](examples/plaque.sculta)

```sh
npm run sculta -- eval --strict --critique --out plaque.glb --render plaque.png skills/sculta-piece-cotee/examples/plaque.sculta
node evaluation/verify.mjs plaque plaque.glb
```

| Signal | Correction locale |
| --- | --- |
| Dimensions trop petites ou trop grandes d'un facteur 1000 | Corrige la déclaration d'unité ou la conversion à la relecture. |
| Diamètre doublé | Donne le rayon `d/2` au cylindre. |
| Deux contours au lieu de trois, fond intact ou rayon obstrué | Contrôle l'axe et la profondeur, puis allonge ou recentre le coupeur. |
| Trou décalé | Corrige le centre `at=(x,y,z)` dans le repère du brut. |
| `NM>0` après coupe | Vérifie que le coupeur traverse franchement les faces d'accès et qu'il reste de la matière au bord. Évalue un trou à la fois pour localiser le défaut. |

Limite de deux reprises par défaut. Pour la syntaxe des interfaces et les unités d'export, lis [Exécution et relecture](../sculta-directeur/references/execution.md).
