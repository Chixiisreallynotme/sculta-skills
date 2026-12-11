# Socle et pion à épaulement

## Brief à donner au modèle

Produire un GLB avec deux maillages sélectionnables nommés `socle` et `pion`. Socle 36 × 30 × 10 mm centré sur XY, posé à Z = 0. L'alésage borgne est centré et ouvre par le dessus, Ø 12 mm, profondeur 7 mm. Le pion est monté verticalement dans l'alésage avec un jeu radial nominal de 0,5 mm. Sa tige Ø 11 mm descend jusqu'à Z = 4 et son épaulement Ø 18 mm s'étend de Z = 10 à 15. L'épaulement repose sur le dessus du socle. Le fond de l'alésage reste à 1 mm sous le pion. Couleurs distinctes pour identifier les deux pièces.

## Acceptation

- GLB valide et autonome. Deux nœuds de maillage portant les noms convenus, chacun connexe, fermé, orienté vers l'extérieur, de genre 0.
- Socle aux bornes [−18, 18] × [−15, 15] × [0, 10] à ±0,05 mm. Fond de l'alésage à Z = 3 ±0,10 mm et paroi de fond de 3 ±0,10 mm.
- Aux sections Z = 4,25, 7 et 9,75, diamètre socle intérieur 12 ±0,15 mm et diamètre tige 11 ±0,15 mm. À Z = 12, diamètre épaulement 18 ±0,15 mm. Centres à ±0,10 mm. Jeu radial de 0,5 ±0,10 mm dans toutes les directions échantillonnées.
- Jeu axial au fond de 1 ±0,10 mm. Le plan d'appui est à Z = 10 ±0,05 mm, avec contact à huit points autour de l'alésage à rayon 7,5 mm. Vérifier également l'absence de pénétration sur les sections tests.
- Sommet du pion à Z = 15 ±0,05 mm. Matériaux opaques à couleurs distinctes. Aperçu d'ensemble de face, de dessus et en isométrie.

Chaque critère est bloquant. Le montage est rigide et l'évaluation porte sur le maillage au repos.
