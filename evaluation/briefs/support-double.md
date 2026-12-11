# Support à deux logements décalés

## Brief à donner au modèle

Livre un GLB comportant exactement trois pièces sélectionnables nommées `embase`, `pion_gauche` et `pion_droit`. Toutes les dimensions sont en mm, avec Z vers le haut.

L'embase rectangulaire a une empreinte de 64 × 36 centrée sur XY, fond plat à Z = 0. Le dessus est en deux demi-plateaux séparés par un ressaut vertical sur X = 0. Le plateau gauche est à Z = 10 et le droit à Z = 14. Les arêtes du brut restent droites.

| Interface | Centre XY | Alésage borgne dans l'embase | Pion monté |
| --- | --- | --- | --- |
| Gauche | (−15, −4) | Ø 10, ouverture à Z = 10, fond à Z = 2 | Tige Ø 9 de Z = 3,2 à 10. Épaulement Ø 16 de Z = 10 à 15. |
| Droite | (16, 5) | Ø 13,5, ouverture à Z = 14, fond à Z = 5,5 | Tige Ø 12 de Z = 6,5 à 14. Épaulement Ø 20 de Z = 14 à 18. |

Chaque tige est coaxiale à son alésage. La face inférieure de chaque épaulement repose sur son plateau sur la couronne située autour du trou. Conserve les jeux nominaux et les fonds pleins. Les trois pièces ont des couleurs unies, opaques et visiblement distinctes.

## Acceptation

- GLB valide et autonome. Exactement les trois nœuds de maillage nommés. Chacun correspond à un solide connexe, fermé, de genre 0 et orienté vers l'extérieur.
- Enveloppe de l'embase [−32, 32] × [−18, 18] × [0, 14] à ±0,05 mm. Bords extérieurs rectilignes et plateaux à 10 et 14 mm à ±0,05 mm. Ressaut à X = 0 ±0,05 mm aux sections au-dessus du plateau gauche.
- À gauche, sections XY à Z = 3,5, 6,5 et 9,5 mm. À droite, sections de montage à Z = 7, 10,5 et 13,5 mm. À chaque section, diamètres à ±0,15 mm, centres à ±0,10 mm. Jeu radial dans les directions échantillonnées de 0,50 ±0,10 mm à gauche, de 0,75 ±0,10 mm à droite. Chaque épaulement garde son diamètre et son axe à ±0,15 et ±0,10 mm.
- Fonds mesurés à 2 et 5,5 mm à ±0,10 mm. Jeux sous tige de 1,20 et 1,00 mm à ±0,10 mm. Sommets à 15 et 18 mm à ±0,05 mm.
- Contact de l'épaulement avec son plateau à huit points autour de chaque alésage, écart ou pénétration inférieur ou égal à 0,05 mm. Les pion gauche et droit restent séparés. Contrôler les deux paires dans le graphe de contacts Sculta.
- Couleurs opaques distinctes et vues de face, de dessus et en isométrie. Tous les contrôles du banc sont bloquants.
