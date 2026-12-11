---
name: sculta-silhouette
description: Modélise dans Sculta un objet monobloc reconnaissable et vérifie sa silhouette sous plusieurs angles.
---

# Silhouette

**Entrées.** Type d'objet, vues ou description, trois repères visuels distinctifs, proportions, taille et format. Si une référence impose une asymétrie dont l'orientation reste indéterminée, demande la vue manquante. Par défaut, utilise un matériau mat uniforme et un GLB.

1. Note les repères par vue. Pour un objet de révolution, transforme la vue de profil en liste `(rayon, z)` de bas en haut. Utilise `revolve` avec 64 segments et un rayon positif hors de l'axe. Garde des hauteurs égales uniquement pour les marches horizontales. Vérifie le rapport largeur/hauteur et les largeurs aux altitudes clés avant d'ajouter les détails.
2. Ajoute les grandes découpes après le volume de base. Pour la tour, deux boîtes perpendiculaires dépassent le haut de la couronne et réalisent la croix. Mets leur base à `z0=42` pour que le fond des fentes soit à cette cote. `section(tour,41)` doit donner un contour et `section(tour,45)` quatre. Vérifie que le solide reste en une seule composante.
3. Génère des vues de face, de dessus et en isométrie. Pour chaque repère, relève la mesure de la grille ci-dessous sur l'export ou dans les sections Sculta. Si la comparaison à une image est contractuelle et que les images sont illisibles pour toi, donne les mesures obtenues et marque le jugement visuel en attente.

| Vue | Repère de la tour | Mesure |
| --- | --- | --- |
| Face | Pied large, fût étroit, couronne élargie | Diamètres du profil à Z = 3, 22 et 41 mm, attendus 34, 20 et 28 mm. |
| Dessus | Quatre merlons, croix régulière | Quatre contours à Z = 45 mm, un par quadrant, fentes de 6 mm. |
| Isométrie | Merlons distincts et couronne pleine dessous | Toits à Z = 48 mm, creux à Z = 42 mm et un contour à Z = 41 mm. |

## Exemple exécutable

[tour.sculta](examples/tour.sculta)

```sh
npm run sculta -- eval --strict --critique --out tour.glb --render tour-quad.png --view quad skills/sculta-silhouette/examples/tour.sculta
node evaluation/verify.mjs tour tour.glb
npm run eval -- tour
```

Le dernier appel rejoue le volume de base, l'export et les vues de face, de dessus et en isométrie dans un nouveau dossier.

| Signal | Correction locale |
| --- | --- |
| Rapport socle/fût/couronne hors cible | Corrige seulement les rayons du profil aux altitudes concernées. |
| Moins de quatre contours en haut | Prolonge les boîtes de coupe au-delà des bords de la couronne et du toit. Vérifie que la section se trouve au-dessus du fond des fentes. |
| Plusieurs solides ou couronne séparée | Remonte le fond des coupes et recontrôle la section basse de la couronne. |
| Silhouette arrondie trop facettée | Augmente le nombre de segments puis contrôle l'export. |

Deux reprises maximum par défaut. Pour l'analyse d'une référence complexe ou asymétrique, lis [Repères par vue](references/reperes.md).
