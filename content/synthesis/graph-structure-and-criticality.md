---
published: true
order: 5
title: When does graph structure predict criticality?
dek: Relate structural indicators, functional dependencies, and learned estimates to the labels each method predicts.
topics: [cyber-resilience, cybersecurity, optimization, ml-systems]
---
## Define the target

In the [honors thesis](../projects/cybergator.md), a graph node matters when losing it changes which mission functions can run. A centrality measure describes position in the graph. A Bayesian or learned node score may encode exposure, forecast compromise, or estimate another labeled outcome. The difference matters when choosing a training target.

## What each representation can answer

[CyGraph](../papers/noel2016cygraph.md) represents related observations and dependencies in one graph. The [Bayesian GNN work](../papers/munikoti2021bayesian.md) brings uncertainty into graph predictions. The [scalable GNN study](../papers/munikoti2022scalable.md) gives a starting point for larger graphs. The [thesis bibliography](thesis-bibliography.md) records related work and identifies comparative rows whose labels depend on the original experimental design.

## A functional validation

Create a reference impact label as service loss under specified component-outage scenarios and recovery assumptions. Compare a topology-only score, a function-dependency model, and a learned model on the same network families. Split by network family to test transfer. Report rank quality, calibration where scores are probabilistic, and cases where two similarly positioned nodes have sharply different effects on mission delivery.
