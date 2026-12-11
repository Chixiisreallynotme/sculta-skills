# Contributing

Use the [issue tracker](https://github.com/Chixiisreallynotme/sculta-skills/issues) to report a broken workflow, an export that passes despite a visible or measurable defect, or a brief that exposes a gap in the pack. Include the Sculta version, the smallest Sculta-Pipe script that reproduces the problem, and the expected and measured properties.

## Run the checks

```sh
npm ci --ignore-scripts
npm test
npm run eval -- all
```

In pull requests, show which example or exported property changes. For a new geometry check, include a real defect it catches and a conforming example it accepts. For a new benchmark, fix the brief and tolerances before model generation, record versions and prompts, and preserve failed attempts and repair counts. [Benchmark procedure](evaluation/protocole.md)

For a security concern, use GitHub's private vulnerability reporting when the repository offers it. Keep credentials and private asset data out of public issues.
