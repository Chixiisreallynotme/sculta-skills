# GPT‑6‑Luna sur un assemblage inédit

L'essai porte sur une [embase à ressaut et deux pions asymétriques](../../briefs/support-double.md). Les deux appuis sont à 10 et 14 mm. Les jeux radiaux visés sont de 0,50 et 0,75 mm. Les deux fonds borgnes et les deux jeux axiaux sont contrôlés séparément. Trois solides nommés doivent rester sélectionnables dans le GLB.

Six sous-agents GPT‑6‑Luna distincts, avec le même niveau d'effort et des contextes isolés, ont reçu le même brief et la sortie de `sculta spec` 0.4.6. Une condition a reçu en plus le pack de départ. Le budget était d'une génération, puis d'une reprise pour chaque échec. La reprise recevait le diagnostic produit par le même banc. Les sous-agents écrivaient le script, puis le banc exportait et relisait le GLB. Les coûts et les tokens n'étaient pas exposés. En sans‑1, une écriture vide a été résolue par un renvoi du script à l'identique, compté comme incident technique.

| Condition au moment de l’essai | GLB produits au premier passage | Conformes au premier passage | Reprises | GLB produits à la fin | Conformes à la fin |
| --- | ---: | ---: | ---: | ---: | ---: |
| Sans pack | 2/3 | 2/3 | 1 | 3/3 | 3/3 |
| Avec le pack de départ | 2/3 | 1/3 | 2 | 3/3 | 2/3 |

| Essai | Premier passage | Après reprise | Défaut observé |
| --- | --- | --- | --- |
| Sans 1 | Aucun GLB | 14/14 | Le matériau ne recevait pas le maillage. La reprise a corrigé les trois appels `mat`. [Initial](sans-1/initial/support-double/result.json) · [Reprise](sans-1/reprise/support-double/result.json) |
| Sans 2 | 14/14 | — | Aucun. [Rapport](sans-2/initial/support-double/result.json) |
| Sans 3 | 14/14 | — | Aucun. [Rapport](sans-3/initial/support-double/result.json) |
| Avec 1 | 11/14 | 14/14 | Le plateau droit culminait à 12 mm au lieu de 14. La reprise a corrigé l'altitude et rétabli le contact. [Initial](avec-1/initial/support-double/result.json) · [Reprise](avec-1/reprise/support-double/result.json) |
| Avec 2 | 14/14 | — | Aucun. [Rapport](avec-2/initial/support-double/result.json) |
| Avec 3 | Aucun GLB | 11/14 | Le mot `pass` bloquait l'analyse du script. Sa suppression a débloqué l'export, mais le plateau droit est resté à 12 mm, sans le second appui. [Initial](avec-3/initial/support-double/result.json) · [Reprise](avec-3/reprise/support-double/result.json) |

Le pack initial a demandé une reprise de plus et a livré un assemblage conforme de moins sur ces trois paires. Lorsque le GLB était absent, les mesures géométriques de ce passage étaient bloquées. Un export lisible avec un appui manquant est compté comme échec.

## Pack révisé

Le [workflow d'appuis multiples](../../../skills/sculta-assemblage/references/appuis-multiples.md) fixe le ressaut en coupant un brut à hauteur maximale, simplifie la distinction entre centre et face basse et impose une mesure des plateaux avant perçage. Il demande ensuite un contrôle par interface et vérifie l'absence de texte hors syntaxe dans le fichier. L'[exemple livré](../../../skills/sculta-assemblage/examples/support-double.sculta) valide le brut puis les 14 groupes de critères sur l'export. Le banc rejette aussi un épaulement ou une tige renflés entre les sections témoins.

Un septième sous-agent GPT‑6‑Luna a rejoué le brief avec le pack révisé et a obtenu **14/14 dès la première génération**. Ce rejeu vérifie le nouveau parcours sur un brief désormais documenté dans le pack. L'effet sur d'autres assemblages inédits reste à mesurer. [Rapport du rejeu](apres/initial/support-double/result.json) · [GLB](apres/initial/support-double/model.glb) · [Isométrie](apres/initial/support-double/iso.png)

Les fichiers [sans.md](sans.md) et [avec.md](avec.md) figent les contextes des six essais. Chaque dossier contient le script candidat et les artefacts exportés lorsque Sculta a abouti. Depuis la racine du dépôt, ces commandes rejouent un candidat existant et l'exemple révisé :

```sh
npm run eval -- support-double evaluation/runs/rejeu-avec-3 evaluation/results/luna-support-double/avec-3/reprise.sculta
npm run eval -- support-double
npm test
```
