# GPT‑6‑Luna sur une glissière inédite

La [glissière à butée amovible](../../briefs/glissiere.md) était absente des exemples du pack. Elle combine une rainure débouchante, un logement borgne, des jeux latéraux asymétriques et trois appuis suivant deux axes. Les critères ont été fixés avant les générations et les mêmes mesures ont été appliquées aux deux conditions.

Six sous-agents GPT‑6‑Luna distincts, avec le même niveau d'effort et des contextes isolés, ont reçu le même brief, la sortie de `sculta spec` 0.4.6 et les mêmes outils de lecture et d'écriture. La condition « avec » a aussi reçu le pack révisé après l'essai du support à deux logements. Les sous-agents ont rendu chacun un script. Le banc a exporté et relu le GLB, puis a transmis les mesures du premier échec pour une reprise locale. Les coûts et les tokens n'étaient pas exposés.

| Condition | GLB produits au premier essai | GLB conformes au premier essai | Reprises | GLB conformes à la fin |
| --- | ---: | ---: | ---: | ---: |
| Sans pack | 3/3 | 2/3 | 1 | 3/3 |
| Avec pack révisé | 3/3 | 3/3 | 0 | 3/3 |

| Essai | Initial | Après reprise | Défaut ou mesure |
| --- | ---: | ---: | --- |
| Sans 1 | 16/16 | — | Les trois appuis et les jeux sont conformes. [Rapport](sans-1/initial/glissiere/result.json) |
| Sans 2 | 10/16 | 16/16 | Rail en Z [−5, 5] au lieu de [0, 10]. À Z = 6, les flancs attendus sont absents. Les deux pièces mobiles et leur contact en X étaient conformes. Replacer le brut sans déplacer les coupeurs ni les pièces mobiles a suffi. [Initial](sans-2/initial/glissiere/result.json) · [Reprise](sans-2/reprise/glissiere/result.json) |
| Sans 3 | 16/16 | — | Les trois appuis et les jeux sont conformes. [Rapport](sans-3/initial/glissiere/result.json) |
| Avec 1 | 16/16 | — | Les trois appuis et les jeux sont conformes. [Rapport](avec-1/initial/glissiere/result.json) |
| Avec 2 | 16/16 | — | Les trois appuis et les jeux sont conformes. [Rapport](avec-2/initial/glissiere/result.json) |
| Avec 3 | 16/16 | — | Les trois appuis et les jeux sont conformes. [Rapport](avec-3/initial/glissiere/result.json) |

Sur cet assemblage inédit, la différence est d'une reprise évitée. Les trois scripts avec le pack placent la base du rail avec `z0=0`. Deux scripts sans pack obtiennent la même position avec un centre à Z = 5. Les deux conditions terminent à trois exports conformes. Trois paires sur une seule géométrie permettent de constater ce gain au premier passage, avec une portée limitée pour d'autres assemblages.

Les [prompts sans pack](sans.md) et [avec pack](avec.md) figent les entrées de l'expérience. Chaque dossier contient le script, le GLB, les observations Sculta, le rapport d'acceptation et les PNG. Une [référence validée](reference/glissiere/result.json) est fournie avec son [GLB](reference/glissiere/model.glb) et ses [quatre vues](reference/glissiere/quad.png).

## Vérification et mise à jour à partir de Blender Skills

Référence examinée au commit `7b6c2b12b00c9774d4e504f785db32ce9761f250`, avec consultation du dépôt GitHub. Les ajouts suivants interviennent après les six générations.

- **Placement du brut avant les détails.** Blender Skills vérifie le repère et les volumes au blocage de la scène. Dans Sculta, le [directeur](../../../skills/sculta-directeur/SKILL.md) et le [workflow d'assemblage](../../../skills/sculta-assemblage/SKILL.md) demandent les bornes mondiales de chaque brut avant les coupes, avec un ancrage explicite de la face basse. [Blender Director](https://github.com/arjun988/blender-skills/blob/7b6c2b12b00c9774d4e504f785db32ce9761f250/.claude/skills/blender-director/SKILL.md) · [Scene Assembly](https://github.com/arjun988/blender-skills/blob/7b6c2b12b00c9774d4e504f785db32ce9761f250/.claude/skills/scene-assembly/SKILL.md)
- **Contrôle des booléens par profil.** Le [guide des guidages](../../../skills/sculta-assemblage/references/guidages.md) reprend le dépassement du coupeur sur les faces ouvertes, puis impose de contrôler les deux extrémités, le centre et la hauteur du fond. Les jeux asymétriques se mesurent face par face. [Boolean Workflow](https://github.com/arjun988/blender-skills/blob/7b6c2b12b00c9774d4e504f785db32ce9761f250/.claude/skills/hard-surface/references/boolean-workflow.md)
- **Décision fondée sur le fichier livré.** La [fiche de relecture](../../../skills/sculta-directeur/references/relecture-livraison.md) reprend l'enchaînement lecture, intégrité, conformité fonctionnelle et verdict. Les booléens, les contacts et les jeux sont contrôlés au moyen de mesures issues du GLB. [QA Review](https://github.com/arjun988/blender-skills/blob/7b6c2b12b00c9774d4e504f785db32ce9761f250/.claude/skills/qa-review/SKILL.md) · [Validation Checklist](https://github.com/arjun988/blender-skills/blob/7b6c2b12b00c9774d4e504f785db32ce9761f250/.claude/skills/references/validation-checklist.md)

Les ajouts au banc rejouent un rail décalé, une rainure fermée aux extrémités, une butée qui pénètre le curseur et un évidement parasite sous la semelle. La relecture des six exports avec les sections renforcées a conservé les mêmes résultats. La glissière reste hors des exemples de skills et le modèle de référence se trouve dans le dossier d'évaluation. Les modifications documentaires postérieures aux essais restent à mesurer sur un autre brief.

```sh
npm run eval -- glissiere evaluation/runs/rejeu-glissiere evaluation/fixtures/glissiere.sculta
npm test
```
