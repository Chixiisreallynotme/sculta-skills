# Brief

Livre un GLB statique contenant exactement trois pièces sélectionnables nommées `rail`, `curseur` et `butee`. Toutes les coordonnées sont en millimètres, Z vers le haut. Les arêtes restent droites et les trois pièces ont des couleurs unies, opaques et distinctes.

- **Rail.** Le brut est un pavé X [−30, 30], Y [−15, 15], Z [0, 10]. Une rainure rectangulaire ouverte en haut et débouchante aux deux bouts X occupe Y [−8, 6]. Son plancher est à Z = 4. Dans ce plancher, un logement borgne rectangulaire occupe X [11,5, 20,5] et Y [−5, 3]. Son fond est à Z = 2.
- **Curseur.** Pavé X [−18, 12], Y [−7,4, 5,6], Z [4, 9]. Il repose sur le plancher dans la position montrée et conserve des jeux Y de 0,6 mm au côté négatif et 0,4 mm au côté positif.
- **Butée.** Pavé X [12, 20], Y [−4,75, 2,75], Z [2, 8]. Elle repose au fond du logement avec 0,5 mm de jeu sur chaque face X et 0,25 mm sur chaque face Y. La face X = 12 de la butée rencontre la face X = 12 du curseur. Les trois appuis prévus sont rail–curseur (Z = 4), rail–butée (Z = 2), curseur–butée (X = 12).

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
