# Sculta Skills benchmarks

These are paired task studies of a small model producing Sculta-Pipe scripts. Each exported GLB is checked independently of the model that wrote it. Results include failures and repairs as well as successful geometry. All studies use GPT‑6‑Luna and the pinned Sculta 0.4.6 WASM CLI.

## Pack vs. language reference alone

The baseline received the brief and Sculta's compact syntax reference. The other condition also received the pack snapshot for that study. The generator returned the script and the same harness executed and scored it. Each failure in the three-repeat studies could receive one repair based on measured feedback.

| Brief | Initial GLBs without / with | First-pass conforming without / with | Repairs without / with | Final conforming without / with |
| --- | ---: | ---: | ---: | ---: |
| [Plate transfer](evaluation/results/luna-sans-skill/BILAN.md), one pair | 1/1 vs. 1/1 | 1/1 vs. 1/1 | 0 vs. 0 | 1/1 vs. 1/1 |
| [Offset mounting assembly](evaluation/results/luna-support-double/BILAN.md), three pairs | 2/3 vs. 2/3 | 2/3 vs. 1/3 | 1 vs. 2 | 3/3 vs. 2/3 |
| [Slide with removable stop](evaluation/results/luna-glissiere/BILAN.md), three pairs | 3/3 vs. 3/3 | 2/3 vs. 3/3 | 1 vs. 0 | 3/3 vs. 3/3 |
| [Save-point terminal](evaluation/results/luna-borne-jeu/BILAN.md), three pairs | 1/3 vs. 2/3 | 0/3 vs. 1/3 | 3 vs. 2 | 1/3 vs. 3/3 |

The first assembly study includes a follow-up check after the pack was revised. That extra run is outside the paired counts. Pack snapshots and briefs differ between studies, so the counts above are presented per study.

The game prop adds a blind assessment of the available initial renders. One reviewer scored three renders using a pre-set rubric. Visual appeal averaged 7/8 in both conditions. Coherence averaged 5/6 without the pack on one render and 5.5/6 with the pack on two. Three attempts produced no initial render. [Blind scoring and assets](evaluation/results/luna-borne-jeu/BILAN.md#beauté-et-cohérence)

## Pack vs. official Sculta skill

The earlier study used a different baseline. Both conditions received Sculta's official skill. The second condition also received this pack, including examples for three of the four briefs.

| Series | First-pass conforming, official / official + pack | Final conforming, official / official + pack |
| --- | ---: | ---: |
| Two repetitions before revisions | 7/8 vs. 5/8 | 8/8 vs. 8/8 |
| One repetition after revisions | 3/4 vs. 4/4 | 3/4 vs. 4/4 |

The fourth brief changed the dimensions and hole positions to test transfer. The [full report](evaluation/BILAN.md#apport-du-pack-sur-gpt-6-luna) records the cases, repairs, and remaining dimensional failure.

## Reproduce the geometry checks

```sh
npm ci --ignore-scripts
npm test
npm run eval -- all
npm run eval -- glissiere evaluation/runs/slide evaluation/fixtures/glissiere.sculta
npm run eval -- borne-jeu evaluation/runs/game-prop evaluation/fixtures/borne-jeu.sculta
```

To re-score a saved candidate, supply a fresh output directory and its source file. This example reproduces an initial game-prop failure and should exit with code 1:

```sh
npm run eval -- borne-jeu evaluation/runs/failure evaluation/results/luna-borne-jeu/avec-2/candidat.sculta
```

The [briefs](evaluation/briefs) set per-object acceptance criteria. The [protocol](evaluation/protocole.md) describes the generation comparison. The `initial` and `reprise` directories include the source, GLB and views when available, Sculta diagnostics, and independent measurements. Costs and token counts were unavailable. Re-scoring a stored script uses the pinned tools. A fresh generation is a new model trial.
