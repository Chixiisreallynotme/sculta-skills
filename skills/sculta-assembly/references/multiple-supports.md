# Multiple interfaces on a base

1. For each pair record XY, platform Z, bore floor Z, stem bottom Z, bore/stem/shoulder diameters, and intended contact. Reuse the same XY for the bore and pin. Axial clearance is stem bottom minus bore floor. Radial clearance is (bore diameter - stem diameter)/2.
2. Model solid stock up to the higher platform. Cut the lower platform with a box whose `z0` is the lower platform height and whose `at=(x,y,0)` sets XY. Extend it beyond the top and relevant side faces. Before drilling, use `features(embase)` and a section between platform heights. In the example the Z=12 section covers X=0 to 32.
3. Create one revolved profile per pin with the radius transition at the matching platform. Set each blind bore cylinder's `z0` to its floor and extend it 1 mm above the platform. Apply materials with `piece = piece | mat(...)`.
4. Evaluate strictly. Statements and # comments are valid; stray words such as `pass` are errors. Export the entire scene, count nodes, and compare the contact graph against expected pairs. Measure each contact and both clearances in the GLB.

If the platform ends at Z=12 instead of 14, a box centered at Z=10 with height 4 spans 8 to 12. Set its lower face to `z0=10`, or cut from stock of height 14. If a contact is missing, check platform height and the pin's shoulder elevation. Fix syntax errors at their reported line.

[Two-level example](../examples/support-double.sculta)

```sh
npm run eval -- support-double
```
