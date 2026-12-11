# GPT‑6‑Luna sur un asset de jeu inédit

La [borne de sauvegarde](../../briefs/borne-jeu.md) comprend quatre pièces et s’inspire d’une station de recherche côtière. Le brief, les 16 groupes techniques et la grille visuelle ont été fixés avant l’examen des premiers exports. Six sous-agents GPT‑6‑Luna en contexte isolé et au même niveau d’effort ont reçu le brief et la même fiche Sculta 0.4.6. Une condition recevait aussi la version du pack figée au lancement. Les sous-agents écrivaient un script et le banc réalisait l’export dans les deux conditions. Une seule reprise était permise pour chaque échec. Tokens et coût indisponibles.

## Exports et reprises

| Condition | GLB produits au premier essai | GLB conformes au premier essai | Reprises | GLB produits à la fin | GLB conformes à la fin |
| --- | ---: | ---: | ---: | ---: | ---: |
| Sans pack | 1/3 | 0/3 | 3 | 3/3 | 1/3 |
| Avec le pack | 2/3 | 1/3 | 2 | 3/3 | 3/3 |

| Essai | Premier passage | Après reprise | Défaut observé |
| --- | --- | --- | --- |
| Sans 1 | Aucun GLB | 15/16 | Le contexte a été copié à la place du script. La reprise produit un GLB avec un jour local d’environ 0,54 cm sous l’écran. [Initial](sans-1/initial/borne-jeu/result.json) · [Reprise](sans-1/reprise/borne-jeu/result.json) |
| Sans 2 | 13/16 | 16/16 | Coque trop peu profonde, écran et voyant partiellement décollés au premier essai. Après reprise, les appuis échantillonnés passent. Sculta signale une intersection écran–coque résiduelle. Les témoins dans le GLB restent dans la tolérance de 0,25 cm. [Initial](sans-2/initial/borne-jeu/result.json) · [Reprise](sans-2/reprise/borne-jeu/result.json) · [Lint](sans-2/reprise/borne-jeu/sculta.json) |
| Sans 3 | Aucun GLB | 15/16 | Appel de `mat` sans maillage. Après correction, le GLB dépasse le budget de 160 triangles avec 1 160 pour 1 000 autorisés. [Initial](sans-3/initial/borne-jeu/result.json) · [Reprise](sans-3/reprise/borne-jeu/result.json) |
| Avec 1 | Aucun GLB | 16/16 | Le contexte a été copié. La reprise produit un script et un GLB conforme de 312 triangles. [Initial](avec-1/initial/borne-jeu/result.json) · [Reprise](avec-1/reprise/borne-jeu/result.json) |
| Avec 2 | 13/16 | 16/16 | La profondeur de coque est insuffisante et laisse un jour de 2 cm sous les deux éléments de façade. La correction rétablit les appuis. [Initial](avec-2/initial/borne-jeu/result.json) · [Reprise](avec-2/reprise/borne-jeu/result.json) |
| Avec 3 | 16/16 | — | Les quatre pièces satisfont le brief au premier essai. Le GLB a 416 triangles. [Rapport](avec-3/initial/borne-jeu/result.json) · [GLB](avec-3/initial/borne-jeu/model.glb) |

En relecture, la marge arithmétique due à la précision des coordonnées GLB a été isolée de la tolérance du brief. Le vérificateur conserve les unités du maillage pendant le calcul des sections et inspecte aussi les appuis entre les points fixes. La revue a reproduit une saillie et un évidement local qui échappaient aux seuls témoins fixes. Les deux mutations sont désormais rejetées. Les mesures d’appui restent échantillonnées.

## Beauté et cohérence

Un évaluateur a noté uniquement les premiers aperçus disponibles, avec le même moteur de rendu et sans connaître leur condition. Les notes ont été enregistrées avant l’ouverture de la table de correspondance. Les trois tentatives initiales sans PNG sont non évaluables visuellement et ne contribuent pas aux moyennes.

| Aperçu | Condition | Beauté /8 | Cohérence /6 | Observation |
| --- | --- | ---: | ---: | --- |
| [A](visuels/A.png) | Avec 3 | 6 | 6 | Lecture immédiate et construction jointive. Les arêtes et la marge basse de l’écran sont plus abruptes. |
| [B](visuels/B.png) | Avec 2 | 8 | 5 | Le meilleur équilibre visuel entre la taille du fût, les coins coupés et l’écran. Le profil laisse voir un jour. |
| [C](visuels/C.png) | Sans 2 | 7 | 5 | Silhouette stable et travaillée. Le cyan perd de la présence en isométrie et les éléments semblent détachés de côté. |

Sur les images disponibles, la beauté moyenne est de **7/8** dans les deux conditions. La cohérence vaut **5,5/6 avec le pack** sur deux images, et **5/6 sans le pack** sur une image. Avec cet effectif et trois aperçus manquants, ces scores décrivent les pièces observées. Le résultat le plus net sur ce brief concerne la conformité technique et le nombre de reprises.

## Améliorations du pack

- Le nouveau [parcours asset de jeu](../../../skills/sculta-directeur/references/asset-jeu.md) demande de fixer silhouette, face interactive, pivot et budget avant les détails. Il fait vérifier le plan de montage de chaque élément avant les chanfreins, puis mesurer les appuis en profil.
- Les consignes de [relecture](../../../skills/sculta-directeur/references/execution.md) précisent le format du script et le pipeline des matériaux. Le parcours de jeu relie budget et lisibilité pour guider la simplification des détails.
- La [borne de référence](../../../evaluation/fixtures/borne-jeu.sculta) reste dans le banc d’évaluation. Son [GLB](reference/borne-jeu/model.glb) passe **16/16** avec 128 triangles, vérification statique dans Sculta et relecture GLB. Aucun import dans un moteur de jeu n’a été réalisé. Les améliorations documentaires ont été intégrées après les six générations.

Les [prompts sans pack](sans.md) et [avec pack](avec.md) figent les entrées de l’expérience. Chaque dossier contient le script et, quand disponibles, le GLB, les observations Sculta et les aperçus.

```sh
npm run eval -- borne-jeu evaluation/runs/rejeu-borne evaluation/fixtures/borne-jeu.sculta
npm test
```
