# Drilled mounting plate

## Brief for the model

Produce a GLB of a single 60 × 36 × 6 mm rectangular plate. Center it along X and Y and put its bottom face at Z = 0. Drill two Ø 8 mm cylindrical through-holes parallel to Z at XY centers (−20, 0) and (20, 0). Preserve straight edges and both flat faces.

## Acceptance criteria

- Valid, self-contained GLB with one connected, closed, outward-facing mesh of genus 2.
- XY bounds of [−30, 30] × [−18, 18] and Z bounds of [0, 6], within ±0.05 mm per bound.
- At sections Z = 0.25, 3, and 5.75 mm, expect two interior circular openings and one exterior contour. Measure diameter and center to within ±0.10 mm at each section. Confirm that both holes open through the full thickness using rays parallel to the drilling axis and inside each opening.
- Axial thickness of 6 ±0.05 mm at test points (0, 0), (0, 10), (−26, 0), and (26, 0). Expect the volume of the box minus both cylinders, within ±1%.

Every criterion is required. The top view shows two symmetric openings and the side view confirms uniform thickness.
