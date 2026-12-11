# Asset statique pour un jeu

## Préparer la silhouette

Consigne l'échelle, le sol, l'axe de la face interactive, le pivot de scène, le budget de triangles et ce que le joueur doit reconnaître à distance. Choisis trois repères visibles, par exemple une assise, une transition du profil et un point focal. Vérifie le profil de face et l'encombrement de côté avant de traiter les arêtes. Pour une silhouette avec profondeur constante, dessine son profil en 2D et extrude-le. Si le profil est dessiné en XY avec l'altitude sur Y, vérifie que `rot(90,0,0)` place la verticale sur Z et que la profondeur d'extrusion devient Y avec le bon signe.

## Construire les interfaces

Pour un panneau fixé sur une coque, note le plan de montage, sa largeur utile et sa hauteur. Contrôle ce plan en plusieurs points dans l'empreinte du panneau, puis fais partir la face arrière du panneau de la même cote. Garde des bords de coque visibles autour de lui. Vérifie séparément le panneau principal et les petits éléments proches de la transition de la coque. Fais les chanfreins après le blocage des volumes et préserve les zones d'appui. Un joli rendu de face peut masquer un jour vu de côté.

## Relire avant livraison

| Contrôle | Preuve |
| --- | --- |
| Silhouette et point focal | Vue de face à petite taille, vue trois-quarts et vue de profil. Vérifie la séparation des grandes masses avant les détails. |
| Cohérence graphique | Couleur dominante sur les masses principales, accent sur la fonction. Contrôle la hiérarchie dans les vues et la présence de marges, puis relis les matériaux du GLB. |
| Cohérence des pièces | Probe les faces en regard sur l'axe normal aux appuis. Si une pièce flotte, corrige le plan de montage ou la forme de la coque avant de déplacer le détail. |
| Livrable de jeu | Relis le GLB à l'échelle cible, contrôle le sol, le pivot, les nœuds, le total de triangles et les matériaux. Si les biseaux répétés font dépasser le budget, réduis d'abord leurs segments ou simplifie les petits détails peu visibles. Revérifie la silhouette et les appuis. Si le brief impose UV, textures, collisions, LOD ou un import dans un moteur, vérifie ces points dans le format et le moteur demandés. |

Donne les défauts visuels par vue et les défauts techniques d'après les mesures. Une note esthétique favorable peut accompagner un échec technique. Si une vue manque, indique le point qui reste en attente.
