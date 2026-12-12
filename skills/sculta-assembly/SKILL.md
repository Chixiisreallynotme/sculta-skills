---
name: sculta-assembly
description: Model named Sculta parts in a common coordinate frame and verify GLB assemblies, contacts, and clearances.
---

# Rigid assembly

**Inputs.** Part names, dimensions, common coordinate frame, seating faces, axes, expected contacts or clearances for each pair, and format. Ask for a missing fit dimension or clearance when it affects the assembly. Default to GLB. Place the base at Z = 0 and use distinct colors when the brief leaves them unspecified.

1. Create a named stock solid for each part. Check world-space bounds and orientation before cutting. For a box with a specified lower height, set `z0` and use `at=(x,y,0)` for the XY center. Check for misplaced or duplicate parts before refining interfaces.
2. List the part pairs and their seating faces, then cut one interface at a time. Verify each cut profile. Use `clearance(a,b)` and `--critique` after positioning. Expect `CONTACT` for a planned contact and measure each local clearance separately. The global minimum can be zero because a single face touches.
3. Export and render with `--scene`. Verify mesh node count, names, world bounds, and fit in the exported file. For a hidden region, use a section or measure the opposing faces.

| Interface | Reference |
| --- | --- |
| Shouldered pin with one or more bores | [Multiple supports](references/multiple-supports.md). Reuse the XY center of each pair, use radial clearance `(bore diameter − pin diameter)/2`, and create one `revolve` profile per pin. |
| Groove, rectangular pocket, or stop | [Guides and stops](references/guides-and-stops.md). Derive primitives from bounds, then measure the clearance at each face. |
| Screen, indicator, or front panel | [Game asset](../sculta-director/references/game-asset.md). Measure the housing's seating surfaces at each component. |

## Runnable example

[assemblage.sculta](examples/assemblage.sculta)

```sh
npm run sculta -- eval --strict --critique --scene --out assemblage.glb --render assemblage.png skills/sculta-assembly/examples/assemblage.sculta
node evaluation/verify.mjs assemblage assemblage.glb
```

| Signal | Local correction |
| --- | --- |
| Only one GLB node | Re-export with `--scene` or `scene: true`. Keep each part assigned separately. |
| Collision in the mounting area | Check the center, shaft diameter, and bore bottom before moving the pin. |
| Correct radial clearance but a gap at the seating face | Align the shoulder's underside to the base face. Recheck the bore bottom. |
| Expected global contact but a blocked bottom | Check the bottom with an axial ray and measure clearance at three heights. |
| `unknown pipeline op 'cylinder'` | For a shouldered pin, use the example's `(radius,z)` list and adjust its two diameters and three heights. |

After two attempts to fix a defect, report the affected pair, measurements, and cause. See [Execution and verification](../sculta-director/references/execution.md) for formats and MCP.
