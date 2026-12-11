# Brief

Crée une borne de sauvegarde originale pour un jeu vidéo d’exploration stylisé. Elle doit évoquer une station de recherche côtière et se lire à distance dans une vue à la troisième personne. Le socle donne une assise stable, le fût étroit s’ouvre sur une tête large, et l’écran cyan attire l’œil avant le petit voyant ambre. Recherche une silhouette dessinée et des arêtes traitées avec intention. Garde la façade lisible sans texte ni logo.

Toutes les cotes sont en centimètres. Z est vertical, la face interactive regarde vers −Y, et le pivot de scène est au centre du socle au sol. Livre un GLB statique de quatre pièces sélectionnables, aux noms exacts suivants :

| Pièce | Forme et position | Matériau |
| --- | --- | --- |
| `socle` | Empreinte nominale 64 × 54, centré en XY, de Z = 0 à 12. Plateau supérieur portant la coque. | Bleu nuit ou anthracite froid. |
| `coque` | Une seule coque de Z = 12 à 110. Largeur de 28 à 40 à Z = 35, de 52 à 58 à Z = 90. Tête centrée, avec la façade de montage dans le plan Y = −15 et le dos à Y = +15 à ces hauteurs. Garde une transition lisible vers la tête. | Bleu pétrole sombre. |
| `ecran` | En façade, centré sur X, largeur 38, de Z = 72 à 98. Face de montage à Y = −15 et face visible vers Y = −17. Une bordure est visible autour de l’écran dans la silhouette de la coque. | Cyan clair, légèrement lumineux si possible. |
| `voyant` | En façade, centré sur X, largeur 16, de Z = 61 à 65. Face de montage à Y = −15 et face visible vers Y = −17. | Ambre chaud. |

Les quatre pièces sont opaques. L’écran et le voyant affleurent la coque par leur face arrière. La coque repose sur le socle. Évite les pièces flottantes et la pénétration entre solides. Budget de 1 000 triangles pour toute la borne. Choisis librement les chanfreins ou les transitions tant que les mesures et la hiérarchie visuelle restent lisibles.

Livre uniquement le script Sculta-Pipe. Le banc exécutera le script et contrôlera le GLB.

# Référence commune du langage

Sculta-Pipe (Z-up, watertight, default m; scalars persist):
name = expr | op (multi-line |; _tmp local; del("name"); def f(a=1)=expr; [e for i in range(n)]; math +-*/ sqrt sin cos tan asin acos atan atan2 abs pi; last exports; pass --scene (CLI) or scene=true (MCP) to export/render ALL parts).
Prims (at=(x,y,z)|[...], z0=Z, rot=(rx,ry,rz)):
box(sx,sy,sz) cyl(r,h,segs=32,axis=z) [6:k*60deg] cone(r0,r1,h) sphere(r) torus(R,r) pipe(ro,ri,h)
revolve([(r,z),...],segs=32) extrude2d([(x,y),...],z0,z1,holes=) loft([(z,[(x,y),...]),...],t=0) sheet([[(x,y,z),...],...],t=0.02,closed=false) gear(z,m=,h=,bore=)
arc_tube(center=,rx=,rz=,start=-90,end=90,r=) tube([(x,y,z),...],r=) thread(r0,r1,pitch,turns) text3d("T",height=,depth=)
Ops (| or op(m,...); add/cut take at=):
add(b,at=) cut(b,at=) intersect(b) mirror(x|y|z) array(n,step) radial(n,r=,axis=z) shell(t,open_top=true) subsurf(levels=1,crease=false)
bevel(edges,w,segs=1) [vertical|top_rim|bottom_rim|outer_rim|sharp|all] extrude(faces,d) inset(faces,amt,depth=0) [top|bottom|sides|all]
move(x,y,z) rot(rx,ry,rz) scale(sx,sy,sz) align(x|y|z,min|center|max,val) on(base) align_z0(z)
mat(name,color=(r,g,b[,a]),metallic=0,roughness=0.5,alpha=1,emissive=(r,g,b),transmission=0,double_sided=false) color(r,g,b[,a]) smooth(angle=35) flat() group(path) inst(p,at=,rot=,group=) units("mm") [m|cm|mm|um|in|ft] clearance(a,b) section(part,z) features(part)
Topics (inspect): deform(solidify,deform) curves(bezier,nurbs,sweep) uv(unwrap,decimate) remesh(remesh,bisect,load) scene(group,inst)

# Pack de skills

## skills/sculta-assemblage/examples/assemblage.sculta

units("mm")
socle = box(36,30,10,z0=0)
pion = revolve([(5.5,4),(5.5,10),(9,10),(9,15)],segs=64)
# detail
socle = socle | cut(cyl(6,9,segs=64,z0=3))
socle = socle | mat("ardoise",color=(0.12,0.24,0.36),roughness=0.7)
pion = pion | mat("laiton",color=(0.76,0.49,0.14),metallic=0.5,roughness=0.4)
features(socle)
section(socle,7)
section(pion,7)
clearance(socle,pion)


## skills/sculta-assemblage/examples/support-double.sculta

units("mm")
xg = -15
yg = -4
xd = 16
yd = 5
embase = box(64,36,14,z0=0) | cut(box(34,38,5,at=(-17,0,0),z0=10))
pion_gauche = revolve([(4.5,3.2),(4.5,10),(8,10),(8,15)],segs=64) | move(xg,yg,0)
pion_droit = revolve([(6,6.5),(6,14),(10,14),(10,18)],segs=64) | move(xd,yd,0)
# detail
embase = embase | cut(cyl(5,9,segs=64,at=(xg,yg,0),z0=2))
embase = embase | cut(cyl(6.75,9.5,segs=64,at=(xd,yd,0),z0=5.5))
embase = embase | mat("ardoise",color=(0.16,0.22,0.30),roughness=0.68)
pion_gauche = pion_gauche | mat("laiton",color=(0.82,0.48,0.12),metallic=0.45,roughness=0.4)
pion_droit = pion_droit | mat("bleu",color=(0.12,0.58,0.72),metallic=0.25,roughness=0.38)
features(embase)
clearance(embase,pion_gauche)
clearance(embase,pion_droit)


## skills/sculta-assemblage/references/appuis-multiples.md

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


## skills/sculta-assemblage/references/guidages.md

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


## skills/sculta-assemblage/SKILL.md

---
name: sculta-assemblage
description: Modélise des pièces Sculta nommées dans un repère commun et vérifie un assemblage GLB, ses contacts et ses jeux.
---

# Assemblage rigide

**Entrées.** Noms des pièces, dimensions, repère commun, face d'appui, axes, contact ou jeu attendu par paire, format. Demande la cote de montage ou le jeu manquant quand il conditionne l'assemblage. GLB par défaut. Place la base à Z = 0 et utilise des couleurs distinctes si le brief laisse ce choix libre.

1. Crée un solide brut nommé par pièce. Mesure les bornes mondiales et l'orientation avant de couper. Pour un pavé posé sur une cote donnée, fixe sa face basse avec `z0` et utilise `at=(x,y,0)` pour le centre XY. Cherche les pièces déplacées ou dupliquées avant de traiter les interfaces.
2. Note les paires et leurs appuis, puis coupe une interface à la fois. Vérifie le profil de chaque coupe. Utilise `clearance(a,b)` et `--critique` après la mise en place. Attends `CONTACT` pour un appui prévu et mesure chaque jeu local à part. Le minimum global est nul dès qu'une face touche.
3. Exporte et rends avec `--scene`. Relis le nombre de nœuds de maillage, leurs noms, leurs bornes mondiales et leurs relations. Pour une zone cachée, utilise une section ou une mesure sur les faces en regard.

| Interface | Référence |
| --- | --- |
| Pion à épaulement, un ou plusieurs alésages | [Appuis multiples](references/appuis-multiples.md). Réutilise le centre XY de chaque paire, le jeu radial `(Ø alésage − Ø tige)/2` et un profil `revolve` par pion. |
| Rainure, logement rectangulaire ou butée | [Guidages et butées](references/guidages.md). Dérive les primitives des bornes, puis mesure les jeux sur chaque face. |

## Exemple exécutable

[assemblage.sculta](examples/assemblage.sculta)

```sh
npm run sculta -- eval --strict --critique --scene --out assemblage.glb --render assemblage.png skills/sculta-assemblage/examples/assemblage.sculta
node evaluation/verify.mjs assemblage assemblage.glb
```

| Signal | Correction locale |
| --- | --- |
| Un seul nœud GLB | Réexporte avec `--scene` ou `scene: true`. Garde les affectations de pièces indépendantes. |
| Collision dans la zone de montage | Vérifie le centre, le diamètre de la tige et le fond de l'alésage avant de déplacer le pion. |
| Jeu radial juste et appui décollé | Aligne seulement le plan bas de l'épaulement sur la face du socle. Revérifie le fond. |
| Contact global correct et fond bouché | Vérifie le fond sur le rayon axial et contrôle le jeu continu à trois hauteurs. |
| `unknown pipeline op 'cylinder'` | Pour un pion à épaulement, reprends la liste `(rayon,z)` de l'exemple et ajuste ses deux diamètres et ses trois niveaux. |

Après deux reprises sur un même défaut, rapporte la paire, les mesures et la cause. Pour les formats et le MCP, lis [Exécution et relecture](../sculta-directeur/references/execution.md).


## skills/sculta-directeur/references/execution.md

# Exécuter et relire

## Choisir une interface

- Si Sculta est déjà configuré dans les outils MCP, vérifie que le serveur expose `eval`, `inspect`, `tx` et `export`. Sinon, teste `sculta --version` dans le terminal. Avec le dépôt et ses dépendances locales, teste `npm run sculta -- --version`. Le parcours rejoué utilise cette dernière commande avec Sculta WASM 0.4.6.
- Les exemples des skills utilisent `npm run sculta --` depuis la racine du dépôt. Sur un CLI natif compatible, remplace ce préfixe par `sculta`. Appelle le même binaire avec `spec` pour la syntaxe et `--help` pour les fonctions présentes. Prépare les chemins de sortie avant l'appel.
- Avec le MCP, utilise une session vide réservée à l'objet. Passe le contenu du fichier dans `eval` avec `strict: true`. Ajoute `scene: true` et `out: ["model.glb", "quad.png"]` pour un assemblage. Pour une vue supplémentaire, appelle `export` avec `path`, `view` et la même valeur de `scene`. Contrôle les invariants retournés. Utilise `inspect` avec `lint: true` pour le graphe de contacts.
- Si aucun moteur ne répond, signale le contrôle bloqué. Demande l'accord avant une installation globale, une modification hors workspace ou une publication.

## Réglages et preuves

- Dans un script coté en millimètres, commence par `units("mm")`. `box` et `cyl` sont centrés par défaut. `z0` fixe la face basse pour les primitives de ces exemples. GLB stocke les mètres et Y vers le haut, donc convertis les axes et l'échelle lors de la relecture. STL et OBJ conservent les valeurs numériques du modèle. La vérification indépendante fournie couvre les GLB statiques de ce pack. Pour un autre format, ouvre le fichier avec un lecteur adapté, contrôle l'échelle, les solides et les propriétés du brief dans le lecteur.
- En mode strict, vérifie aussi le nombre de pièces, `WT=ok`, `NM=0`, le nombre de composantes, les bornes, le volume positif et le genre attendu. `--critique` ajoute des signaux sur la géométrie et les contacts. Une sortie propre de Sculta est le premier contrôle.
- Relis le GLB avec le validateur Khronos et un lecteur de maillage. Contrôle les propriétés dans les coordonnées mondiales du fichier. Le vérificateur de ce pack applique les critères propres aux trois briefs. Pour d'autres objets, adapte les mesures au brief avant de les lancer.
- Les chemins CLI de référence et les schémas MCP proviennent de [Sculta 0.4.6](https://github.com/wrong-nebula/sculta/tree/80bb8a4804d85b1ce427bd185d0b9d6566863871). Dans le dépôt du pack, les exemples et le vérificateur utilisent les mêmes unités et repères.


## skills/sculta-directeur/references/relecture-livraison.md

# Relecture de livraison

Avant le détail, compare les dimensions, l'origine et les axes des volumes bruts au brief. Pour un assemblage, vérifie les noms et la position des volumes dans la même scène avant d'affiner les interfaces. Garde un témoin chiffré par exigence.

Après export, évalue le fichier livré dans cet ordre :

1. **Lecture.** Le format demandé s'ouvre et le fichier contient les pièces attendues. Relève les noms, l'échelle et les bornes mondiales.
2. **Intégrité.** Vérifie composantes, orientation et fermeture lorsque le brief exige des solides. Pour une découpe, mesure aussi le profil et le chemin du vide prévu.
3. **Fonction et apparence.** Vérifie chaque contact ou jeu attendu sur la paire concernée. Mesure les repères visuels demandés et joins des vues qui les exposent. Pour un élément masqué, donne une section ou une mesure.
4. **Décision.** Pour chaque exigence, donne la valeur attendue, la valeur mesurée et le statut conforme, échec ou vérification bloquée. Après une correction, répète l'étape touchée et la relecture du nouvel export. Termine par un verdict de conformité au brief.


## skills/sculta-directeur/SKILL.md

---
name: sculta-directeur
description: Choisit le workflow Sculta pour fabriquer, contrôler et exporter un objet 3D à partir d’un brief.
---

# Piloter une production Sculta

1. Écris les critères avant de dessiner. Note l'usage, le format, l'unité, le repère, les dimensions ou proportions, les pièces attendues et les défauts bloquants. Demande uniquement les données indispensables qui manquent, par exemple le diamètre d'un trou fonctionnel, son implantation ou le jeu d'un montage.
2. Charge un workflow principal selon le livrable.

   | Signal | Workflow |
   | --- | --- |
   | Plusieurs pièces sélectionnables, contact ou jeu | [Assemblage](../sculta-assemblage/SKILL.md) |
   | Une pièce avec des cotes fonctionnelles, des perçages ou une épaisseur imposée | [Pièce cotée](../sculta-piece-cotee/SKILL.md) |
   | Une pièce dont l'identité dépend de la forme ou des proportions | [Silhouette](../sculta-silhouette/SKILL.md) |

3. Utilise l'interface disponible selon la [fiche d'exécution](references/execution.md). Le repère par défaut est Z vers le haut, XY centré, base à Z = 0. Pour un objet décoratif sans échelle imposée, adopte une taille relative cohérente et annonce-la. GLB par défaut pour livrer un maillage. Si le format est imposé, conserve-le et vérifie que l'outil peut le produire puis le relire.
4. Exécute dans l'ordre **volume de base → détails et relations → export relu**. À chaque étape, relève le signal mesuré. Corrige seulement l'opération responsable et rejoue les contrôles suivants. Après deux reprises sur le même défaut, livre le diagnostic et la vérification qui reste bloquée.
5. Rends le fichier source, l'export et les preuves demandées. Applique la [relecture de livraison](references/relecture-livraison.md) pour déclarer le livrable conforme au brief.


## skills/sculta-piece-cotee/examples/plaque.sculta

units("mm")
ep = 6
r = 4
plaque = box(60, 36, ep, z0=0)
# detail
plaque = plaque | cut(cyl(r, ep + 2, segs=64, at=(-20,0,0), z0=-1))
plaque = plaque | cut(cyl(r, ep + 2, segs=64, at=(20,0,0), z0=-1))
features(plaque)
section(plaque, 0.25)
section(plaque, 3)
section(plaque, 5.75)


## skills/sculta-piece-cotee/SKILL.md

---
name: sculta-piece-cotee
description: Construit et contrôle une pièce Sculta à cotes fonctionnelles, avec alésages, perçages ou épaisseurs spécifiés.
---

# Pièce cotée

**Entrées.** Unité, largeur × profondeur × épaisseur, origine, diamètre et centre de chaque trou, direction, profondeur ou débouché, tolérances et format. Demande une cote fonctionnelle manquante. Pour une prévisualisation seule, annonce tout choix provisoire. Par défaut, garde les arêtes droites et place la base sur Z = 0.

1. Construis un seul volume fermé. Évalue juste la partie du script qui crée le brut et vérifie ses trois bornes min/max. Pour un brut de hauteur `h` sur Z = 0, son milieu est à `h/2`.
2. Utilise `cut(cyl(d/2,h+2,segs=64,at=(x,y,0),z0=-1))` pour un trou suivant Z dans un brut de hauteur `h` en millimètres posé à Z = 0. Avec ces deux arguments, `at` fixe XY et `z0` fixe la face basse. Le cylindre va de −1 à `h+1`. Pour un trou borgne, fixe la cote du fond avec `z0` et prolonge le coupeur au-delà de la face d'accès.
3. Lance `features(piece)` et `section(piece,z)` en dessous, au milieu et au-dessus de la zone à vérifier, à des hauteurs légèrement intérieures aux faces. Cherche un alésage aligné sur l'axe attendu avec le rayon, le centre et la hauteur voulus. Pour deux trous traversants dans une plaque, attends trois contours à ces hauteurs et un genre 2. `section` donne le nombre de contours et leurs bornes globales. La mesure de chaque contour se fait sur le maillage exporté.
4. Exporte et relis. Pour chaque trou traversant, mesure diamètre et XY dans trois sections, puis trace des rayons parallèles au trou à partir de l'extérieur. Des rayons à l'intérieur de l'ouverture doivent rester libres de bout en bout. Mesure l'épaisseur sur des zones pleines.

## Exemple exécutable

[plaque.sculta](examples/plaque.sculta)

```sh
npm run sculta -- eval --strict --critique --out plaque.glb --render plaque.png skills/sculta-piece-cotee/examples/plaque.sculta
node evaluation/verify.mjs plaque plaque.glb
```

| Signal | Correction locale |
| --- | --- |
| Dimensions trop petites ou trop grandes d'un facteur 1000 | Corrige la déclaration d'unité ou la conversion à la relecture. |
| Diamètre doublé | Donne le rayon `d/2` au cylindre. |
| Deux contours au lieu de trois, fond intact ou rayon obstrué | Contrôle l'axe et la profondeur, puis allonge ou recentre le coupeur. |
| Trou décalé | Corrige le centre `at=(x,y,z)` dans le repère du brut. |
| `NM>0` après coupe | Vérifie que le coupeur traverse franchement les faces d'accès et qu'il reste de la matière au bord. Évalue un trou à la fois pour localiser le défaut. |

Limite de deux reprises par défaut. Pour la syntaxe des interfaces et les unités d'export, lis [Exécution et relecture](../sculta-directeur/references/execution.md).


## skills/sculta-silhouette/examples/tour.sculta

units("mm")
tour = revolve([(17,0),(17,6),(15,8),(11,10),(9,34),(11,38),(14,40),(14,48)], segs=64)
# detail
tour = tour | cut(box(32,6,8,z0=42)) | cut(box(6,32,8,z0=42))
tour = tour | mat("ivoire",color=(0.78,0.65,0.45),roughness=0.48)
section(tour, 22)
section(tour, 41)
section(tour, 45)


## skills/sculta-silhouette/references/reperes.md

# Repères par vue

1. Définis la face et la verticale. Si le brief comporte des images, relève d'abord leurs angles et leur perspective. Reproduis l'orientation avant de comparer les proportions.
2. Choisis au plus trois repères discriminants par vue. Privilégie un rapport d'enveloppe, la position d'une rupture, le nombre de volumes visibles ou l'ouverture d'un vide. Pour un objet asymétrique, ajoute une vue latérale `--view right` ou arrière `--view back`.
3. Note chacun **conforme**, **hors cible** ou **à vérifier visuellement**, avec l'observation. Réserve le rapprochement des couleurs ou du rendu aux exigences du brief. Vérifie la géométrie de loin avant de détailler les surfaces.


## skills/sculta-silhouette/SKILL.md

---
name: sculta-silhouette
description: Modélise dans Sculta un objet monobloc reconnaissable et vérifie sa silhouette sous plusieurs angles.
---

# Silhouette

**Entrées.** Type d'objet, vues ou description, trois repères visuels distinctifs, proportions, taille et format. Si une référence impose une asymétrie dont l'orientation reste indéterminée, demande la vue manquante. Par défaut, utilise un matériau mat uniforme et un GLB.

1. Note les repères par vue. Pour un objet de révolution, transforme la vue de profil en liste `(rayon, z)` de bas en haut. Utilise `revolve` avec 64 segments et un rayon positif hors de l'axe. Garde des hauteurs égales uniquement pour les marches horizontales. Vérifie le rapport largeur/hauteur et les largeurs aux altitudes clés avant d'ajouter les détails.
2. Ajoute les grandes découpes après le volume de base. Pour la tour, deux boîtes perpendiculaires dépassent le haut de la couronne et réalisent la croix. Mets leur base à `z0=42` pour que le fond des fentes soit à cette cote. `section(tour,41)` doit donner un contour et `section(tour,45)` quatre. Vérifie que le solide reste en une seule composante.
3. Génère des vues de face, de dessus et en isométrie. Pour chaque repère, relève la mesure de la grille ci-dessous sur l'export ou dans les sections Sculta. Si la comparaison à une image est contractuelle et que les images sont illisibles pour toi, donne les mesures obtenues et marque le jugement visuel en attente.

| Vue | Repère de la tour | Mesure |
| --- | --- | --- |
| Face | Pied large, fût étroit, couronne élargie | Diamètres du profil à Z = 3, 22 et 41 mm, attendus 34, 20 et 28 mm. |
| Dessus | Quatre merlons, croix régulière | Quatre contours à Z = 45 mm, un par quadrant, fentes de 6 mm. |
| Isométrie | Merlons distincts et couronne pleine dessous | Toits à Z = 48 mm, creux à Z = 42 mm et un contour à Z = 41 mm. |

## Exemple exécutable

[tour.sculta](examples/tour.sculta)

```sh
npm run sculta -- eval --strict --critique --out tour.glb --render tour-quad.png --view quad skills/sculta-silhouette/examples/tour.sculta
node evaluation/verify.mjs tour tour.glb
npm run eval -- tour
```

Le dernier appel rejoue le volume de base, l'export et les vues de face, de dessus et en isométrie dans un nouveau dossier.

| Signal | Correction locale |
| --- | --- |
| Rapport socle/fût/couronne hors cible | Corrige seulement les rayons du profil aux altitudes concernées. |
| Moins de quatre contours en haut | Prolonge les boîtes de coupe au-delà des bords de la couronne et du toit. Vérifie que la section se trouve au-dessus du fond des fentes. |
| Plusieurs solides ou couronne séparée | Remonte le fond des coupes et recontrôle la section basse de la couronne. |
| Silhouette arrondie trop facettée | Augmente le nombre de segments puis contrôle l'export. |

Deux reprises maximum par défaut. Pour l'analyse d'une référence complexe ou asymétrique, lis [Repères par vue](references/reperes.md).
