# Run and inspect

Use the configured Sculta MCP if available. Otherwise run `npm run sculta -- --version` from the repository root or `sculta --version` for a native CLI. The tested version is Sculta 0.4.6. Use `spec` and `--help` for syntax and capabilities.

With MCP, start a clean session and call `eval` with `strict: true`. For assemblies add `scene: true` and `out: ["model.glb", "quad.png"]`. Use `inspect` with `lint: true` for contacts and `export` with `path`, `view`, and `scene` for views.

Write only Sculta-Pipe statements and # comments in scripts. Apply materials with `piece = piece | mat(...)`. Use `units("mm")` for millimeters. Primitives are centered unless `z0` fixes the lower face. GLB exports meters with Y up; STL and OBJ preserve model-unit numbers. Convert coordinates and scale when reading exports.

Check strict-mode watertightness, non-manifold edges, component count, bounds, positive volume, and expected genus. Use `--critique` for contacts. Reopen GLB with the Khronos validator and a mesh reader. Adapt measurements to the brief. For other formats use an appropriate reader and verify units, solids, and requested properties.
