# Plusieurs interfaces sur un socle

1. Écris une ligne par paire. Note XY, Z du plateau, Z du fond, Z sous la tige, diamètres alésage/tige/épaulement et contact attendu. Réutilise les mêmes variables XY pour l'alésage et son pion. Calcule le jeu sous tige avec `Z sous tige − Z fond` et garde le jeu radial `(Ø alésage − Ø tige)/2`.
2. Modélise d'abord l'embase pleine à la hauteur du plateau haut. Pour un ressaut, enlève la zone basse avec une boîte dont `z0` vaut la hauteur du plateau bas. Mets `at=(x,y,0)` pour placer sa face en XY. Fais dépasser le coupeur en haut et sur les faces latérales visées. La face de coupe intérieure fixe le ressaut. Avant les alésages, contrôle les deux plans avec `features(embase)` et une section entre leurs altitudes. Dans l'exemple, la section à Z = 12 doit couvrir uniquement X = 0 à 32.
3. Crée un profil de révolution par pion avec le changement de rayon à l'altitude du plateau correspondant. Pour chaque alésage borgne, fixe le fond au `z0` du cylindre et prolonge sa hauteur jusqu'à 1 mm au-dessus du plateau. Utilise `mat` dans le pipeline de la pièce, sous la forme `piece = piece | mat(...)`.
4. Évalue le fichier proprement en mode strict. Chaque ligne doit être une instruction Sculta-Pipe ou un commentaire commençant par `#`. Un mot de clôture comme `pass` provoque une erreur d'identifiant. Exporte la scène entière, compte ses nœuds, puis compare le graphe de contacts à la liste des paires attendues. Pour chaque paire, relis l'appui et les deux jeux dans le GLB.

| Signal | Correction locale |
| --- | --- |
| Plateau attendu à Z = 14, sommet à Z = 12 | Une boîte de hauteur 4 placée par un centre Z = 10 s'étend de 8 à 12. Fixe sa face basse avec `z0=10`, ou reprends la coupe dans un brut de hauteur 14. |
| Un seul contact sur les deux attendus | Relis d'abord l'altitude du plateau absent du graphe, puis le changement de rayon du profil du pion correspondant. Rejoue les deux appuis après correction. |
| `unknown identifier` ou `mat(): expected mesh` | Corrige la ligne indiquée. Supprime le texte hors DSL et applique `mat` sur la pièce dans son pipeline. |

[Exemple à deux niveaux](../examples/support-double.sculta)

```sh
npm run eval -- support-double
```
