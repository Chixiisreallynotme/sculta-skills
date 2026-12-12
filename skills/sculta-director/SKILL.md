---
name: sculta-director
description: Route a 3D brief to a Sculta workflow for modeling, checking, and exporting an object.
---

# Direct a Sculta workflow

1. Set the acceptance criteria before modeling. Record the use case, format, units, coordinate frame, dimensions or proportions, expected parts, and release-blocking defects. Ask only for essential missing details, such as a functional hole's diameter, its position, or an assembly clearance.
2. Choose the primary workflow for the deliverable.

   | Signal | Workflow |
   | --- | --- |
   | Multiple selectable parts, contacts, or clearances | [Assembly](../sculta-assembly/SKILL.md) |
   | A part with functional dimensions, holes, or a specified thickness | [Dimensioned part](../sculta-dimensioned-part/SKILL.md) |
   | An object defined by its shape or proportions | [Silhouette](../sculta-silhouette/SKILL.md) |

   For a static game prop, also read [Game asset](references/game-asset.md) for profile, readability, and GLB checks.

3. Choose an available interface using the [execution guide](references/execution.md). Default to Z up, centered in XY, with the base at Z = 0. For a decorative object without a specified scale, choose a consistent scale and state it. Use GLB by default for a mesh. When the brief requires another format, verify that the tool can export it and that a compatible reader can open it.
4. Work through **base volumes → details and part relationships → export verification**. Record measurements at each stage. Fix the operation responsible for a defect, then rerun the affected checks. After two attempts to fix the same defect, report the diagnosis and the check that remains blocked.
5. Deliver the source, export, and requested evidence. Use the [delivery review](references/delivery-review.md) to decide whether the result meets the brief.
