# Glissière ouverte avec butée amovible

## Brief à donner au modèle

Livre un GLB statique contenant exactement trois pièces sélectionnables nommées `rail`, `curseur` et `butee`. Toutes les coordonnées sont en millimètres, Z vers le haut. Les arêtes restent droites et les trois pièces ont des couleurs unies, opaques et distinctes.

- **Rail.** Le brut est un pavé X [−30, 30], Y [−15, 15], Z [0, 10]. Une rainure rectangulaire ouverte en haut et débouchante aux deux bouts X occupe Y [−8, 6]. Son plancher est à Z = 4. Dans ce plancher, un logement borgne rectangulaire occupe X [11,5, 20,5] et Y [−5, 3]. Son fond est à Z = 2.
- **Curseur.** Pavé X [−18, 12], Y [−7,4, 5,6], Z [4, 9]. Il repose sur le plancher dans la position montrée et conserve des jeux Y de 0,6 mm au côté négatif et 0,4 mm au côté positif.
- **Butée.** Pavé X [12, 20], Y [−4,75, 2,75], Z [2, 8]. Elle repose au fond du logement avec 0,5 mm de jeu sur chaque face X et 0,25 mm sur chaque face Y. La face X = 12 de la butée rencontre la face X = 12 du curseur. Les trois appuis prévus sont rail–curseur (Z = 4), rail–butée (Z = 2), curseur–butée (X = 12).

## Acceptation

- GLB valide et autonome. Exactement les trois nœuds convenus. Chaque maillage est connexe, fermé, de genre 0 et orienté vers l'extérieur.
- Bornes, plans de face et volumes mesurés dans le fichier. Tolérance de ±0,05 mm sur les bornes, les parois, les fonds et les appuis. Volumes nominaux de 12 816, 1 950 et 360 mm³ respectivement, à ±0,5 %.
- Rainure ouverte des deux côtés X. Le fond est à Z = 4 et les parois à Y = −8 et 6. Le logement borgne est plein sous Z = 2, ses quatre faces latérales correspondent aux cotes. Vérifier les profils aux sections et par des rayons.
- À plusieurs points intérieurs, mesurer les jeux de 0,60 et 0,40 mm du curseur, de 0,50 et 0,25 mm de la butée, à ±0,05 mm. Contrôler les trois paires d'appui, sans pénétration mesurable au-delà de 0,05 mm. Examiner le graphe Sculta et confirmer les contacts sur le fichier.
- Couleurs opaques distinctes, vues de face, de dessus et isométrique. Tous les contrôles du banc sont bloquants. Cette pose statique ne demande pas de simulation de mouvement.
