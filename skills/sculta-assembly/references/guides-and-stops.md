# Rectangular guides, pockets, and stops

1. Record world-coordinate intervals before creating solids. For a box with a specified base use `box(length,width,height,at=(xc,yc,0),z0=zmin)`, where height is zmax-zmin and XY are interval midpoints. A 10 mm rail resting on the ground must span Z=0 to 10. Check stock bounds using `eval --strict` before cutting.
2. Cut one interface at a time. Extend a through-groove cutter past both X ends and above the access face, with its bottom at the specified floor. For a blind pocket, set the cutter bottom to the required floor and extend its top past the access face. Recheck the profile after each cut.
3. For each pair record the normal axis, opposing faces, signed clearance, and an interior contact witness. Zero clearance indicates contact, negative indicates penetration. Compute both side clearances separately for an asymmetric guide.
4. Check the rail at both ends and the middle. Inspect the pocket just above and below its floor. Compare contact pairs to the brief. Measure each contact and clearance on the exported GLB.

If 10 mm stock spans Z=-5 to 5 instead of 0 to 10, set `z0=0` and rerun the cuts without shifting other pieces. If the groove is blocked at an end, extend the cutter. If one side clearance is wrong, adjust slider width or center and remeasure both sides.
