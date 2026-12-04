---
published: true
order: 6
title: Resilient State Estimation
dek: Graduate research on localization when an autonomous system’s observations become unreliable.
label: Graduate research in progress
icon: graph
topics: [estimation, resilience, navigation, safe-learning]
---
## Research question

How can a robot measure the reliability of its state estimate when observations become sparse, inconsistent, or unavailable?

## Approach

Represent sensor assumptions in factor graphs. Compare controlled observation loss across simulated camera and lidar configurations. Examine how error, uncertainty calibration, and recovery change as usable observations return.

## Evaluation

Candidate outputs include localization error against an independent reference, time to recover after loss of reliable observations, and estimated service availability throughout the trajectory.

[Factor Graphs for Robot Perception](../papers/dellaert2017factorgraphs.md) · [LIO-SAM](../papers/shan2020liosam.md) · [Navigation measurements and baselines](../synthesis/measuring-navigation.md)
