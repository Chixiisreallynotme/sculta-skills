# Base and shouldered pin

## Brief for the model

Produce a GLB with two selectable meshes named `socle` and `pion`. The base is 36 × 30 × 10 mm, centered in XY, with its bottom at Z = 0. The centered blind bore opens at the top and measures Ø 12 mm × 7 mm deep. Mount the pin vertically in the bore with a nominal radial clearance of 0.5 mm. Its Ø 11 mm shaft extends down to Z = 4, and its Ø 18 mm shoulder extends from Z = 10 to 15. The shoulder rests on top of the base. The bore floor remains 1 mm below the pin. Use distinct colors to identify the two parts.

## Acceptance criteria

- Valid, self-contained GLB with two mesh nodes using the specified names. Each mesh must be connected, closed, and outward-facing, with genus 0.
- Base bounds [−18, 18] × [−15, 15] × [0, 10] within ±0.05 mm. Bore floor at Z = 3 ±0.10 mm and floor thickness of 3 ±0.10 mm.
- At Z sections of 4.25, 7, and 9.75 mm, the bore diameter is 12 ±0.15 mm and the shaft diameter is 11 ±0.15 mm. At Z = 12, the shoulder diameter is 18 ±0.15 mm. Centers are within ±0.10 mm. Radial clearance is 0.5 ±0.10 mm in all sampled directions.
- Axial clearance at the bottom is 1 ±0.10 mm. The seating plane is Z = 10 ±0.05 mm, with contact at eight points around the bore on a 7.5 mm radius. Check for interpenetration at the test sections.
- Pin top at Z = 15 ±0.05 mm. Distinct opaque colors. Provide front, top, and isometric assembly views.

Every criterion is required. The assembly is rigid and the evaluation uses the mesh at rest.
