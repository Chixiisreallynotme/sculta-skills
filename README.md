# Sculta Skills

Agent Skills for turning a brief into a **verified 3D model** with [Sculta](https://github.com/wrong-nebula/sculta). Build dimensioned parts, recognizable props, and multi-part assemblies. Reopen the exported GLB to check dimensions, topology, clearances, or the triangle budget.

[Installation](INSTALL.md) · [Benchmarks](BENCHMARKS.md) · [Skill pack](skills/sculta-director/SKILL.md) · [Contributing](CONTRIBUTING.md)

## Try it

Use Node.js 24 and npm. The example runs without an agent or a model API key.

```sh
git clone https://github.com/Chixiisreallynotme/sculta-skills.git
cd sculta-skills
npm ci --ignore-scripts
npm run eval -- plaque
```

The command models and exports a perforated plate, then checks the GLB with the Khronos validator and measures the hole diameters, positions, and openings from the exported mesh. It prints the output directory containing `model.glb`, `quad.png`, and `result.json`.

![Four orthographic and isometric views of an original blue save-point terminal with a cyan screen and an amber indicator](evaluation/results/luna-borne-jeu/reference/borne-jeu/quad.png)

The reference game prop has **128 triangles** and passes all **16 technical checks** in its brief. [Download the GLB](evaluation/results/luna-borne-jeu/reference/borne-jeu/model.glb) · [Read the measurements](evaluation/results/luna-borne-jeu/reference/borne-jeu/result.json)

## Use the skills with your agent

Clone the repository and run `npm ci --ignore-scripts`. Install all four folders in `skills/` together in your agent's skill directory, preserving their sibling layout. The [installation guide](INSTALL.md) covers compatible clients and direct use with any agent that can read files and run Sculta. Ask the agent to read `sculta-director/SKILL.md` and give it a brief such as:

> Make a 60 × 36 × 6 mm plate with two Ø8 mm through-holes at XY (−20, 0) and (20, 0). Export GLB and show how you verified both openings.

| Workflow | Example |
| --- | --- |
| [Dimensioned part](skills/sculta-dimensioned-part/SKILL.md) | [Plate with measurable through-holes](evaluation/briefs/plaque.md) |
| [Silhouette](skills/sculta-silhouette/SKILL.md) | [Chess rook with four merlons](evaluation/briefs/tour.md) |
| [Assembly](skills/sculta-assembly/SKILL.md) | [Two offset mounting interfaces](evaluation/briefs/support-double.md) |
| [Game prop](skills/sculta-director/references/game-asset.md) | [Save-point terminal](evaluation/briefs/borne-jeu.md) |

## Benchmark results

Three independent GPT‑6‑Luna attempts per condition on each of the following briefs. Each failed first attempt could receive one repair. “Without” means the model received the same Sculta language reference as the other condition. The pack evolved between studies.

| Brief | First-pass conforming, without → with | Final conforming, without → with | Repairs, without → with |
| --- | ---: | ---: | ---: |
| [Offset mounting assembly](evaluation/results/luna-support-double/BILAN.md) | 2/3 → 1/3 | 3/3 → 2/3 | 1 → 2 |
| [Slide with removable stop](evaluation/results/luna-glissiere/BILAN.md) | 2/3 → 3/3 | 3/3 → 3/3 | 1 → 0 |
| [Save-point terminal](evaluation/results/luna-borne-jeu/BILAN.md) | 0/3 → 1/3 | 1/3 → 3/3 | 3 → 2 |

The terminal study produced three initial renders that could be scored blind. The available renders averaged **7/8 for visual appeal** in both conditions. These are small, task-specific comparisons. [See the full protocol, failed cases, scripts, exports, and raw reports](BENCHMARKS.md).

## Verify locally

```sh
npm test
npm run eval -- all
```

The main workflows use the pinned Sculta 0.4.6 WASM CLI. The Sculta MCP was also smoke-tested for the two-piece assembly. The benchmark checks static GLB geometry and sampled interfaces. Import into a game engine, physics, and printability were outside these tests.

## Credits

Sculta provides the modeling engine and CLI. Blender Skills informed workflow routing, blockout checks, and delivery review. [Sculta source](https://github.com/wrong-nebula/sculta/tree/80bb8a4804d85b1ce427bd185d0b9d6566863871) · [Blender Skills source](https://github.com/arjun988/blender-skills/tree/7b6c2b12b00c9774d4e504f785db32ce9761f250) · [License and third-party notices](NOTICE.md)
