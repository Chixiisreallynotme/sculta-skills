---
name: sculta-silhouette
description: Model a recognizable single-piece object in Sculta and verify its silhouette from several angles.
---

# Silhouette

**Inputs.** Object type, reference views or description, three distinctive visual landmarks, proportions, size, and format. If the references show an asymmetry whose orientation is unclear, ask for the missing view. Default to a uniform matte material and GLB.

1. Record the landmarks for each view. For an object of revolution, turn the profile into a list of `(radius, z)` points from bottom to top. Use `revolve` with 64 segments and a positive radius away from the axis. Repeat heights only for horizontal steps. Check the width-to-height ratio and the widths at key heights before adding detail.
2. Add large cuts after the base volume. For the chess rook, two perpendicular boxes extend beyond the crown and form the cross. Set their base to `z0=42` to put the slot floor at that height. `section(tour,41)` should yield one contour and `section(tour,45)` should yield four. Confirm that the solid remains one connected component.
3. Render front, top, and isometric views. Measure each landmark from the export or Sculta sections. If the brief requires comparison to an image and the images cannot be inspected, report the measurements and mark the visual assessment as pending.

| View | Rook landmark | Measurement |
| --- | --- | --- |
| Front | Wide base, narrow stem, flared crown | Profile diameters at Z = 3, 22, and 41 mm should be 34, 20, and 28 mm. |
| Top | Four merlons and a regular cross | Four contours at Z = 45 mm, one per quadrant, with 6 mm slots. |
| Isometric | Distinct merlons with a solid crown below | Tops at Z = 48 mm, slot floors at Z = 42 mm, and one contour at Z = 41 mm. |

## Runnable example

[tour.sculta](examples/tour.sculta)

```sh
npm run sculta -- eval --strict --critique --out tour.glb --render tour-quad.png --view quad skills/sculta-silhouette/examples/tour.sculta
node evaluation/verify.mjs tour tour.glb
npm run eval -- tour
```

The last command reruns the base-volume checks and export, then renders front, top, and isometric views in a new directory.

| Signal | Local correction |
| --- | --- |
| Base, stem, or crown proportions are off | Adjust only the profile radii at the affected heights. |
| Fewer than four contours near the top | Extend the cutting boxes beyond the crown edges and top. Check that the section is above the slot floors. |
| Multiple solids or a detached crown | Raise the cut floors and recheck the lower crown section. |
| Rounded silhouette is too faceted | Increase the segment count and verify the export. |

Default to two repair attempts. For a complex or asymmetric reference, see [Visual landmarks](references/visual-landmarks.md).
