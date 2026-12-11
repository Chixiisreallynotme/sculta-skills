# Brief

Livre un GLB comportant exactement trois pièces sélectionnables nommées `embase`, `pion_gauche` et `pion_droit`. Toutes les dimensions sont en mm, avec Z vers le haut.

L'embase rectangulaire a une empreinte de 64 × 36 centrée sur XY, fond plat à Z = 0. Le dessus est en deux demi-plateaux séparés par un ressaut vertical sur X = 0. Le plateau gauche est à Z = 10 et le droit à Z = 14. Les arêtes du brut restent droites.

| Interface | Centre XY | Alésage borgne dans l'embase | Pion monté |
| --- | --- | --- | --- |
| Gauche | (−15, −4) | Ø 10, ouverture à Z = 10, fond à Z = 2 | Tige Ø 9 de Z = 3,2 à 10. Épaulement Ø 16 de Z = 10 à 15. |
| Droite | (16, 5) | Ø 13,5, ouverture à Z = 14, fond à Z = 5,5 | Tige Ø 12 de Z = 6,5 à 14. Épaulement Ø 20 de Z = 14 à 18. |

Chaque tige est coaxiale à son alésage. La face inférieure de chaque épaulement repose sur son plateau sur la couronne située autour du trou. Conserve les jeux nominaux et les fonds pleins. Les trois pièces ont des couleurs unies, opaques et visiblement distinctes.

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
