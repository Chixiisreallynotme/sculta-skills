# Sculta Skills repository guide

The pack helps agents generate and verify static GLB geometry with Sculta. Use `skills/sculta-director/SKILL.md` for workflow routing. The specialized skills contain runnable examples. The benchmark runner and independent GLB verifier are in `evaluation/`; the briefs define tolerances and the results directory contains historical runs.

Use Node.js 24 and run `npm ci --ignore-scripts`, `npm test`, and `npm run eval -- all`. For a fixture outside the default suite, use `npm run eval -- <brief> <new-output-directory> <source.sculta>`. Keep transient runs in `evaluation/runs/`. Record model generation and repairs separately from deterministic export and validation. Preserve historical benchmark inputs and measurements.
