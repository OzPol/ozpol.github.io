---
published: true
order: 1
title: Which navigation results are comparable?
dek: Reading planner benchmarks and state-estimation results together requires tracing each metric to the layer, reference, and conditions that produced it.
topics: [navigation, estimation, uav]
---
## One mission, different measurements

A navigation pipeline estimates where the robot is, selects motions, and executes them. An experiment can measure error at the estimator interface or success at the end of a mission. Intermediate and end-to-end measurements answer different questions. Recording both helps identify whether a mission failure came from localization, a blocked route, or execution.

| Source | Measurement | Conditions that govern interpretation |
|---|---|---|
| [BARN](../papers/perille2020barn.md) | Time per meter with a failure penalty | Local planners on the same simulated worlds with prebuilt maps. Physical tests use new worlds without maps. |
| [LIO-SAM](../papers/shan2020liosam.md) | Horizontal translation RMSE with GPS reference | Variants evaluated on the same Park trajectory. One variant uses GPS as an estimator input. |
| [VINS-Mono](../papers/qin2018vinsmono.md) | Visual–inertial estimation and a closed-loop flight demonstration | Different sensor suite and operating conditions. Comparator studies need paired runs with shared ground truth. |

## A quantitative comparison within one study

BARN reports **3.30 s/m for DWA** and **3.24 s/m for E-Band** with the same simulated benchmark and failure penalty. The aggregate gap is **0.06 s/m**, about **1.8%** relative to DWA. Compare paired per-world results to determine where the difference arises, and report how often each planner fails. The paper's reported spread is descriptive and does not supply a confidence interval for the paired gap. [Source, `IV-A](https://www.cs.utexas.edu/~xiao/papers/navdiffdataset_ssrr.pdf).

LIO-SAM's Park ablation addresses a different question. Adding GPS factors changes the reported GPS-referenced horizontal RMSE from **23.96 m** to **1.09 m**. Adding loop closures changes it to **0.96 m** over the same trajectory. With GPS serving as a reference, an independent trajectory would strengthen the test of accuracy. [Source, `IV-F, Table III](https://arxiv.org/abs/2007.00258).

## A shared evaluation protocol

1. Predefine trajectories, environmental conditions, and stopping criteria. Keep robot footprint and constraints fixed for the comparisons that require it.
2. Report localization error with an independent reference and documented alignment. Track failure detection, recovery time, and estimate availability.
3. Report goal success, collisions, traversal time, and the handling of failures. Keep raw mission outcomes available beside any combined score.
4. Record seeds, software versions, sensor configuration, and computation time. Pair runs by scenario where feasible and report uncertainty on paired differences.

## Open question

When does lower trajectory error measurably improve completion or clearance? A useful ablation would pair each estimation configuration with the same planner and record both estimate quality and mission outcomes when the reference remains available.
