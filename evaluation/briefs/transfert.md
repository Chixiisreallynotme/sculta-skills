# Short plate with asymmetric holes

## Brief for the model

Produce a GLB of a single 48 × 32 × 5 mm rectangular plate. Center it along X and Y and put its bottom face at Z = 0. Drill two Ø 6 mm cylindrical through-holes parallel to Z at XY centers (−13, −4) and (11, 5). Preserve straight edges and both flat faces.

## Acceptance criteria

- Valid, self-contained GLB with one connected, closed, outward-facing mesh of genus 2.
- XY bounds of [−24, 24] × [−16, 16] and Z bounds of [0, 5], within ±0.05 mm per bound.
- At sections Z = 0.25, 2.5, and 4.75 mm, expect two interior circular openings and one exterior contour. Measure diameter and center to within ±0.10 mm at each section. Confirm that both holes open through the full thickness using rays parallel to the drilling axis and inside each opening.
- Axial thickness of 5 ±0.05 mm at test points (0, 0), (0, 10), (−20, 0), and (20, 0). Expect the volume of the box minus both cylinders, within ±1%.

Every criterion is required. The top view shows two openings offset along both X and Y.
