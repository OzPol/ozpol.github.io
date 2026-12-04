---
published: true
order: 2
title: Benchmarking Metric Ground Navigation
cardTitle: 'BARN: Benchmarking ground navigation'
dek: A standardized set of constrained environments for testing how local planners respond to navigation difficulty.
byline: Perille, Truong, Xiao & Stone
venue: IEEE SSRR
topics: [navigation]
keywords: [BARN, Gazebo, dynamic window approach, E-Band, planning, ROS]
citation:
  key: perille2020barn
  kind: inproceedings
  authors: [Daniel Perille, Abigail Truong, Xuesu Xiao, Peter Stone]
  year: 2020
  publication: 2020 IEEE International Symposium on Safety, Security, and Rescue Robotics (SSRR)
  pages: 116--121
  doi: 10.1109/SSRR50563.2020.9292572
  url: https://www.cs.utexas.edu/~xiao/papers/navdiffdataset_ssrr.pdf
resources:
  - {type: dataset, label: Simulation worlds and benchmark files, url: 'https://www.cs.utexas.edu/~xiao/BARN/BARN.html'}
---
## Key idea

A planner that succeeds in an open room can fail in a narrow passage. BARN makes environmental difficulty explicit so planner performance can be examined across a common set of worlds.

## Method and assumptions

The dataset supplies 300 generated environments. The study characterizes routes using five geometric features such as obstacle proximity, visibility, and tortuosity. It uses a Clearpath Jackal and two local planners, Dynamic Window Approach (DWA) and Elastic Band (E-Band).

## Reported evidence

In `IV-A, each planner runs five trials per simulated world with a prebuilt map. The reported normalized traversal times are **3.30 ± 0.50 s/m for DWA** and **3.24 ± 0.38 s/m for E-Band**. The paper adds a 30-second penalty to failed trials. In `IV-B, 50 trials across five physical worlds use a Jackal without a prebuilt map.

## Critical reading

The simulated aggregate differs by 0.06 s/m and includes a failure penalty. To understand when a planner is better, compare paired results by world and report success rate and time on successful trials alongside the penalized metric. The physical trials change both the environment and map availability, which limits what can be attributed to simulation versus reality.

## Connections and questions

- [DynaBARN](nair2022dynabarn.md) extends benchmark evaluation to environments with moving obstacles.
- How sensitive is the ranking to robot footprint, speed limits, and the failure penalty?
- [Navigation evaluation synthesis](../synthesis/measuring-navigation.md) places this result alongside estimation measurements and outlines a comparable protocol.
