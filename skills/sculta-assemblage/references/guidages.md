# Guidages, logements et butées rectangulaires

1. Note les intervalles en coordonnées mondiales avant de créer les solides. Pour un pavé avec une base imposée, calcule sa hauteur `zmax − zmin` et écris `box(longueur,largeur,hauteur,at=(xc,yc,0),z0=zmin)`. XY vient de la moyenne des bornes. Par exemple, un rail haut de 10 mm posé au sol doit sortir avec Z de 0 à 10. Vérifie les bornes du brut avec `eval --strict` avant la première découpe.
2. Fais une découpe à la fois. Pour une rainure débouchante en X, prolonge le coupeur au-delà des deux extrémités X et au-dessus de la face d'accès. Garde sa face basse sur le plancher demandé. Pour un logement borgne sur ce plancher, mets le bas du coupeur au fond demandé et fais traverser sa face haute au-delà du plancher. Revérifie le profil après chaque coupe.
3. Écris une ligne par paire avec l'axe normal, les deux faces en regard, le jeu signé attendu et une zone témoin où les faces se recouvrent. Pour deux faces ordonnées sur un axe, le jeu est `coordonnée face droite − coordonnée face gauche`. Un jeu nul signale un appui sur la zone commune. Une valeur négative signale une pénétration. Pour un guidage asymétrique, calcule séparément les jeux des deux côtés.
4. Contrôle le rail aux deux extrémités et en son milieu. Inspecte le logement juste au-dessus et juste au-dessous de son fond. Compare le graphe des paires à la liste prévue. Pour confirmer un contact dans le GLB, mesure au moins un point intérieur à la surface d'appui sur l'axe normal. Fais de même sur chaque côté où un jeu est requis. Pour une pose statique, indique la position vérifiée.

| Signal | Correction locale |
| --- | --- |
| Un brut haut de 10 mm va de −5 à 5 alors qu'il doit reposer à Z = 0 | Fixe `z0=0` sur le brut et rejoue les contrôles des coupes. Garde les autres pièces et les fonds des coupeurs dans le même repère. |
| La rainure est ouverte au milieu et bouchée à une extrémité | Allonge le coupeur sur l'axe de la rainure, puis vérifie les deux bouts. |
| Un appui est détecté mais un jeu latéral manque | Mesure les faces en regard de chaque côté et corrige la largeur ou le centre du curseur. |
