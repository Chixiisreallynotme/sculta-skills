# Open slide with removable stop

## Brief for the model

Deliver a static GLB with exactly three selectable parts named `rail`, `curseur`, and `butee`. All coordinates are in millimeters, with Z up. Preserve straight edges and give the three parts distinct, solid, opaque colors.

- **Rail.** Start with a box spanning X [−30, 30], Y [−15, 15], and Z [0, 10]. A rectangular channel opens at the top and at both X ends. It spans Y [−8, 6], with the floor at Z = 4. Cut a blind rectangular pocket in the floor spanning X [11.5, 20.5] and Y [−5, 3]. Its bottom is at Z = 2.
- **Slider.** A box spanning X [−18, 12], Y [−7.4, 5.6], and Z [4, 9]. It rests on the channel floor in the illustrated position. Its Y clearances are 0.6 mm at the negative side and 0.4 mm at the positive side.
- **Stop.** A box spanning X [12, 20], Y [−4.75, 2.75], and Z [2, 8]. It rests on the pocket bottom with 0.5 mm clearance at each X face and 0.25 mm at each Y face. The stop's X = 12 face meets the slider's X = 12 face. The three intended contacts are rail–slider at Z = 4, rail–stop at Z = 2, and slider–stop at X = 12.

## Acceptance criteria

- Valid, self-contained GLB with exactly the three specified nodes. Each mesh is connected, closed, outward-facing, and genus 0.
- Measure bounds, face planes, and volumes from the file. The tolerance on bounds, walls, bottoms, and seating planes is ±0.05 mm. Nominal volumes are 12,816, 1,950, and 360 mm³ respectively, within ±0.5%.
- The channel opens at both X ends. Its floor is Z = 4 and its walls are Y = −8 and 6. The blind pocket is solid below Z = 2, and its four side faces match the dimensions. Verify the profiles using sections and rays.
- At several interior points, measure slider clearances of 0.60 and 0.40 mm, and stop clearances of 0.50 and 0.25 mm, within ±0.05 mm. Check all three contact pairs for measured interpenetration beyond 0.05 mm. Inspect Sculta's contact graph and confirm the contacts in the file.
- Distinct opaque colors and front, top, and isometric views. All checks are required. The static position does not require motion simulation.
