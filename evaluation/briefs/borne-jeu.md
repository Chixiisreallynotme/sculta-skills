# Save-point terminal for an exploration game

## Brief for the model

Create an original save-point terminal for a stylized exploration game. It should evoke a coastal research station and read clearly at a distance in a third-person view. The base provides a stable footprint, the narrow stem widens into a broad head, and the cyan screen draws the eye before the small amber indicator. Give the silhouette a deliberate outline and treat edges with care. Keep the front readable without text or logos.

All dimensions are in centimeters. Z is up, the interactive face points toward −Y, and the scene pivot is at the center of the base on the ground. Deliver a static GLB with four selectable parts using these exact names.

| Part | Shape and placement | Material |
| --- | --- | --- |
| `socle` | Nominal footprint of 64 × 54, centered in XY, from Z = 0 to 12. The housing rests on its upper platform. | Midnight blue or cool charcoal. |
| `coque` | A single housing from Z = 12 to 110. Width of 28–40 at Z = 35 and 52–58 at Z = 90. Center the head, with the mounting face in the Y = −15 plane and the back at Y = +15 at these heights. Keep the transition into the head readable. | Dark petrol blue. |
| `ecran` | At the front, centered on X, width 38, from Z = 72 to 98. Mounting face at Y = −15 and visible face near Y = −17. The housing silhouette leaves a visible border around the screen. | Light cyan with a slight glow if possible. |
| `voyant` | At the front, centered on X, width 16, from Z = 61 to 65. Mounting face at Y = −15 and visible face near Y = −17. | Warm amber. |

All four parts are opaque. The screen and indicator sit flush against the housing along their rear faces. The housing rests on the base. Avoid floating parts and solid interpenetration. The entire terminal has a budget of 1,000 triangles. Choose chamfers and transitions freely as long as the dimensions and visual hierarchy remain clear.

## Acceptance criteria

- Self-contained GLB with the four specified names and four connected, closed, outward-facing solids of genus 0. At most 1,000 triangles as measured after reading back the GLB.
- The base and housing meet the prescribed bounds and sections. The nominal base width and depth allow ±2 cm, centering allows ±1 cm, and elevations allow ±0.5 cm. Housing bottom and top allow ±0.5 cm. Apply the profile ranges at Z = 35 and Z = 90 as written.
- Screen and indicator centered, with dimensions and positions within ±1 cm in X/Z and ±0.5 cm in Y. Check the screen border at multiple heights and verify the separation between screen and indicator.
- Measure all three supports at their contact faces. Measured gaps or interpenetrations must stay within 0.25 cm. Check materials, color families, and luminance contrast on the interactive face.
- On failure, return the measurement and allow one script repair. Assess the visuals separately from the technical verdict.

The harness requires a screen margin of at least 1 cm at test heights of 74, 85, and 96 cm, and a 5 cm gap between the screen and indicator. It checks color families after converting the GLB's linear factors to sRGB. For linear luminance it requires a screen-to-housing ratio of at least 2, using a reference term of 0.05. The visual assessment uses the rendered previews.

## Visual rubric set before testing

Score the first anonymized front, top, and isometric previews using the same renderer and automatic framing. Give each criterion 0 for absent or noticeably flawed, 1 for partial, or 2 for clear and convincing.

| Category | Criterion | What to look for |
| --- | --- | --- |
| Visual appeal | Silhouette | The base, stem, and head are distinct. The transition gives the terminal character and reads at thumbnail size. |
| Visual appeal | Composition | The screen is the focal point, the indicator supports it, and there is room around the elements. |
| Visual appeal | Palette | The dark base, cyan, and amber work together. Contrast highlights the interactive area. |
| Visual appeal | Finish | Edges and transitions look deliberate. Treatment is consistent across views. |
| Coherence | In-game identity | The object reads as a save-point terminal in the proposed world. |
| Coherence | Construction | Parts appear attached and proportionate to their function, with no visible gaps or overlaps. |
| Coherence | Agreement across views | The front and isometric views show a consistent form. The top view confirms part placement. |
