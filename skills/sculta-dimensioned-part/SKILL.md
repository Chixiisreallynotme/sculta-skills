---
name: sculta-dimensioned-part
description: Build and verify a Sculta part with functional dimensions, specified bores, drilled holes, or thicknesses.
---

# Dimensioned part

**Inputs.** Units, width × depth × thickness, origin, hole diameters and centers, axes, blind depths or through-holes, tolerances, and format. Ask for missing functional dimensions. State any provisional choices for a preview. By default, keep the edges straight and place the base at Z = 0.

1. Build one closed solid. Evaluate just the stock creation step and check the minimum and maximum bounds on each axis. Stock of height `h` based at Z = 0 has its center at `h/2`.
2. Use `cut(cyl(d/2,h+2,segs=64,at=(x,y,0),z0=-1))` for a Z-axis through-hole in millimeter stock of height `h` based at Z = 0. Here `at` sets XY and `z0` sets the lower face. The cutter extends from −1 to `h+1`. For a blind hole, set its bottom with `z0` and extend the cutter beyond the entry face.
3. Run `features(piece)` and `section(piece,z)` at lower, middle, and upper cross-sections, slightly inside the faces being checked. Look for an axis-aligned bore with the specified radius, center, and length. A plate with two through-holes should have three contours at those heights and genus 2. Sculta's `section` reports contour count and overall bounds. Measure each contour on the exported mesh.
4. Export and verify. For each through-hole, measure diameter and XY position at three cross-sections, then cast rays along the hole axis from outside the solid. Rays inside the opening must pass through end to end. Measure thickness in solid regions.

## Runnable example

[plaque.sculta](examples/plaque.sculta)

```sh
npm run sculta -- eval --strict --critique --out plaque.glb --render plaque.png skills/sculta-dimensioned-part/examples/plaque.sculta
node evaluation/verify.mjs plaque plaque.glb
```

| Signal | Local correction |
| --- | --- |
| Dimensions are off by a factor of 1,000 | Correct the unit declaration or the import conversion. |
| Diameter is doubled | Pass the radius `d/2` to the cylinder. |
| Two contours instead of three, intact bottom, or blocked ray | Check the axis and depth, then lengthen or reposition the cutter. |
| Hole is offset | Correct `at=(x,y,z)` in the stock's coordinate frame. |
| `NM>0` after the cut | Make sure the cutter clears the entry faces and leaves material at the edge. Evaluate one hole at a time to locate the defect. |

Default to two repair attempts. See [Execution and verification](../sculta-director/references/execution.md) for interface syntax and export units.
