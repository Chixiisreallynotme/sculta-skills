# Bilan des essais

Essais du 11 décembre 2026 avec Sculta WASM 0.4.6, Node.js 24.13.0 et le validateur Khronos glTF 2.0. Les rapports bruts contiennent les mesures des maillages réouverts et les observations internes de Sculta. Les PNG viennent de Sculta.

## Workflows de référence

| Brief | Résultat et mesures | Défauts restants |
| --- | --- | --- |
| [Plaque](briefs/plaque.md) | **7/7.** 60 × 36 × 6 mm, deux trous à ±20 mm, Ø 8 mm, trois sections conformes et 130 rayons libres. GLB et aperçus générés. [Mesures](results/reference/plaque/result.json) · [GLB](results/reference/plaque/model.glb) · [Dessus](results/reference/plaque/top.png) | Aucun sur les contrôles du brief. |
| [Tour](briefs/tour.md) | **7/7.** Hauteur 48 mm, profil 34 / 20 / 28 mm aux hauteurs témoins 3 / 22 / 41 mm, quatre merlons, fond des fentes à 42 mm. Le profil de face et les quatre merlons sont visibles sur les aperçus. [Mesures](results/reference/tour/result.json) · [GLB](results/reference/tour/model.glb) · [4 vues](results/reference/tour/quad.png) | Aucun sur les contrôles du brief. |
| [Socle et pion](briefs/assemblage.md) | **9/9.** Deux nœuds, fond de 3 mm, jeu radial autour de 0,499–0,500 mm, jeu axial de 1 mm et appui mesuré sur un cercle de rayon 7,5 mm. Le parcours MCP a aussi signalé `CONTACT` et produit un GLB conforme avec deux aperçus. [Mesures CLI](results/reference/assemblage/result.json) · [GLB](results/reference/assemblage/model.glb) · [Isométrie](results/reference/assemblage/iso.png) · [Mesures MCP](results/mcp/result.json) | Aucun sur les contrôles du brief. |
| [Transfert](briefs/transfert.md) | **7/7** pour le candidat B après révision du pack. Les deux ouvertures de Ø 6 mm sont décalées en XY et débouchantes. [Mesures](results/ab/B3/t1-transfert/transfert/result.json) · [GLB](results/ab/B3/t1-transfert/transfert/model.glb) · [Dessus](results/ab/B3/t1-transfert/transfert/top.png) | Aucun sur cet export. |

Une première vérification de la tour de référence avait pris un rayon tangent au fût pour une intersection traversante et supposé de la matière sans interruption sous chaque merlon. Le contrôle mesure désormais le sommet des merlons et place les rayons qui sondent le fond des fentes à l'écart de la tangence. La revue a aussi reproduit trois faux succès dans le banc. Les tests rejettent désormais la plaque chanfreinée, le merlon amputé et le pion transmissif.

## Apport du pack sur GPT-6-Luna

Deux répétitions sur la version initiale et une paire après révision. Chaque paire a utilisé le même modèle, le même temps d'accès aux ressources documentaires, quatre briefs dans le même ordre, une génération initiale et au plus une reprise par brief. Le budget était exprimé en réponses et en accès aux outils. Les tokens et le coût n'étaient pas exposés. Le modèle a produit les scripts et le banc a exécuté Sculta. A correspond au skill officiel seul. B ajoute les quatre skills du pack et leurs exemples. La plaque de transfert a des cotes absentes des exemples.

### Avant la révision du pack

Notation `premier passage → après reprise` en nombre de groupes de critères réussis. Une valeur seule indique qu'aucune reprise n'a été nécessaire.

| Brief | A1 | B1 | A2 | B2 | Observation |
| --- | --- | --- | --- | --- | --- |
| Plaque | 7/7 | 7/7 | 7/7 | 3/7 → 7/7 | B2 a exporté des trous borgnes. La reprise a corrigé la hauteur des coupeurs. [B2](results/ab/B2/t1-plaque/plaque/result.json) |
| Tour | 7/7 | 7/7 | 5/7 → 7/7 | 7/7 | A2 a exporté la tour avec le fond des fentes à 41 mm. La reprise l'a remonté à 42 mm. [A2](results/ab/A2/t1-tour/tour/result.json) |
| Assemblage | 9/9 | 9/9 | 9/9 | Aucun GLB → 9/9 | B2 a employé un constructeur comme opération de pipeline. La reprise a exporté deux pièces valides. [B2](results/ab/B2/t1-assemblage/assemblage/result.json) |
| Transfert | 7/7 | 7/7 | 7/7 | 3/7 → 7/7 | B2 a exporté des trous borgnes. La reprise les a rendus traversants. [B2](results/ab/B2/t1-transfert/transfert/result.json) |

Au premier passage, A a exporté 8 fichiers et validé **7/8** briefs. B a exporté 7 fichiers et validé **5/8** briefs. Après une reprise pour A et trois pour B, les deux conditions atteignent **8/8**. Pour répondre aux défauts constatés, le pack fixe le bas du coupeur avec `z0`, précise l'altitude du fond des fentes et indique d'utiliser un profil unique pour le pion à épaulement.

### Après la révision du pack

| Brief | A3 | B3 | Observation |
| --- | --- | --- | --- |
| Plaque | 7/7 | 7/7 | Deux exports conformes dès la première génération. |
| Tour | 4/7 → 6/7 | 7/7 | A3 a exporté une tête séparée. Après reprise, le solide est connexe, mais le diamètre à Z = 10 reste à 21,43 mm pour 22 ±0,30 mm. [A3 après reprise](results/ab/A3/t2-tour/tour/result.json) · [B3](results/ab/B3/t1-tour/tour/result.json) |
| Assemblage | 9/9 | 9/9 | Deux exports conformes dès la première génération. |
| Transfert | 7/7 | 7/7 | Deux exports conformes dès la première génération avec les cotes inédites. |

A3 et B3 ont exporté les quatre fichiers. A3 reste à **3/4** après une reprise et B3 valide **4/4** dès la première génération. La tour est le seul brief qui départage les deux conditions dans cette paire. Les deux répétitions initiales donnent l'avantage à A au premier passage. Avec une seule paire sur la version révisée et des exemples qui correspondent à trois briefs, les données ne permettent pas d'estimer un gain général sur des objets inédits.

Chaque sous-dossier de [résultats A/B](results/ab) contient le script présenté au banc. Les dossiers `t1-*` et `t2-*` contiennent les rapports, GLB et PNG obtenus à la tentative correspondante. Lorsqu'une erreur Sculta précède l'export, le rapport enregistre le diagnostic et les mesures de ce fichier restent bloquées.

## Essai direct sans skill

Une paire supplémentaire compare GPT‑6‑Luna avec le pack à GPT‑6‑Luna disposant uniquement de la fiche de syntaxe commune. Les deux exports du brief de transfert satisfont les sept critères au premier passage. [Bilan, scripts et GLB](results/luna-sans-skill/BILAN.md)

## Vérifications et limites

- Les trois workflows de référence ont franchi le contrôle avant détail, les invariants Sculta, la validation Khronos et les mesures de l'export. Les quatre frontmatters et les ressources des skills ont été validés sur une copie d'installation isolée.
- Aucune installation dans la configuration Codex active n'a été effectuée. Le parcours CLI a été rejoué pour les trois cas. Le serveur MCP npm a été testé en stdio sur le cas d'assemblage, avec relecture de son GLB.
- Le banc échantillonne des sections et des rayons. Il contrôle la fermeture, l'orientation et les composantes des maillages exportés. Une analyse générale des auto-intersections, des contraintes d'impression ou des formats autres que GLB reste hors des essais.

## Assemblage inédit à deux appuis

Trois paires sur GPT‑6‑Luna comparent le pack initial à la fiche de syntaxe seule sur une embase à deux hauteurs et deux pions. Le pack initial valide 2/3 assemblages après deux reprises, contre 3/3 après une reprise sans le pack. Un essai supplémentaire avec le pack révisé valide les 14 groupes de critères dès la première tentative sur le même brief. [Bilan par essai et exports](results/luna-support-double/BILAN.md)

## Glissière inédite avec le pack révisé

Sur trois nouvelles paires GPT‑6‑Luna, le pack révisé valide 3/3 assemblages dès le premier passage, contre 2/3 pour la fiche de syntaxe seule. Les deux conditions terminent à 3/3. Le bilan décrit les ajouts inspirés de Blender Skills après l'expérience. [Bilan détaillé et exports](results/luna-glissiere/BILAN.md)

## Asset de jeu inédit

Sur une borne de sauvegarde en quatre pièces, le pack donne trois GLB conformes après deux reprises, contre un après trois reprises sans pack. La note moyenne de beauté est identique sur les trois premiers aperçus disponibles. [Notation à l’aveugle, défauts et livrables](results/luna-borne-jeu/BILAN.md)
