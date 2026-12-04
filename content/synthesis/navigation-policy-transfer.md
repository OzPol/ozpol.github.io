---
published: true
order: 2
title: Does navigation performance transfer when obstacles move?
dek: BARN, DynaBARN, and learning-based navigation point to different hypotheses about what survives a change of environment.
topics: [navigation, safe-learning, optimization]
resources:
  - {type: repo, label: DynaBARN benchmark, url: 'https://github.com/aninair1905/DynaBARN'}
  - {type: repo, label: OzPol DynaBARN benchmark fork, url: 'https://github.com/OzPol/dynabarn'}
---
## Benchmarks and their assumptions

[BARN](../papers/perille2020barn.md) supplies 300 static environments. [DynaBARN](../papers/nair2022dynabarn.md) provides 60 simulated environments with moving obstacles. [Xu et al.](../papers/xu2023navrl.md) evaluate design choices for learned navigation under partial observability, including memory, model-based learning, safety, and transfer.

The comparison across papers identifies hypotheses. An observed score difference also reflects changes in layouts, sensors, planners, and scoring rules. [Which navigation results are comparable?](measuring-navigation.md) gives a checklist for drawing conclusions from paired runs.

## A comparison that can isolate obstacle motion

Use the same start–goal pairs, robot footprint, observations, time budget, and scoring code. Pair static and moving obstacle treatments with controlled density and clearance. Run a planner with a fixed policy and a learned policy over the same seeds and held-out layouts. Report success, contact, time per meter among successes, and fraction of timeout runs. Record per-scenario deltas and the cases where planner rankings reverse.

## Related methods

[D* Lite](../papers/koenig2002dstarlite.md) is a baseline for incremental replanning when costs change. [Safe learning in robotics](../papers/brunke2022safelearning.md) offers a vocabulary for specifying constraints and comparing empirical outcomes with analytical guarantees.
