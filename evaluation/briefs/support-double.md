# Mount with two offset bores

## Brief for the model

Deliver a GLB containing exactly three selectable parts named `embase`, `pion_gauche`, and `pion_droit`. All dimensions are in mm, with Z up.

The rectangular base has a 64 × 36 footprint centered in XY, with a flat bottom at Z = 0. A vertical step at X = 0 separates the two upper platforms. The left platform is at Z = 10 and the right platform is at Z = 14. Preserve the straight edges of the blank.

| Interface | XY center | Blind bore in the base | Installed pin |
| --- | --- | --- | --- |
| Left | (−15, −4) | Ø 10, opening at Z = 10, floor at Z = 2. | Ø 9 shaft from Z = 3.2 to 10. Ø 16 shoulder from Z = 10 to 15. |
| Right | (16, 5) | Ø 13.5, opening at Z = 14, floor at Z = 5.5. | Ø 12 shaft from Z = 6.5 to 14. Ø 20 shoulder from Z = 14 to 18. |

Each shaft is coaxial with its bore. The underside of each shoulder rests on the platform on the ring around the bore. Preserve the nominal clearances and solid floors. The three parts have solid, opaque, visibly distinct colors.

## Acceptance criteria

- Valid, self-contained GLB with exactly the three named mesh nodes. Each is a connected, closed, outward-facing solid of genus 0.
- Base bounds [−32, 32] × [−18, 18] × [0, 14] within ±0.05 mm. Outer edges are straight and platforms are at 10 and 14 mm within ±0.05 mm. In sections above the left platform, the step is at X = 0 ±0.05 mm.
- Left XY sections at Z = 3.5, 6.5, and 9.5 mm. Right assembly sections at Z = 7, 10.5, and 13.5 mm. At each section, diameters are within ±0.15 mm and centers within ±0.10 mm. In the sampled directions, radial clearance is 0.50 ±0.10 mm on the left and 0.75 ±0.10 mm on the right. Each shoulder keeps its diameter and axis within ±0.15 and ±0.10 mm respectively.
- Measure floors at 2 and 5.5 mm within ±0.10 mm. Shaft bottom clearances of 1.20 and 1.00 mm within ±0.10 mm. Pin tops at 15 and 18 mm within ±0.05 mm.
- Each shoulder contacts its platform at eight points around its bore, with a gap or interpenetration of at most 0.05 mm. The left and right pins stay separate. Check both pairs in Sculta's contact graph.
- Distinct opaque colors and front, top, and isometric views. All checks are required.
