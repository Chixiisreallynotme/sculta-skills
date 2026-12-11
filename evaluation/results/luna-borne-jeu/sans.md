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
