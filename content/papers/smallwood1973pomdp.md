---
published: true
order: 48
title: The Optimal Control of Partially Observable Markov Processes over a Finite Horizon
cardTitle: Finite-horizon POMDP control
dek: A belief-state formulation for choosing actions when the underlying state is hidden.
byline: Richard D. Smallwood and Edward J. Sondik
venue: Operations Research
topics: [estimation, optimization]
methods: [pomdp, controller-design]
citation:
  key: smallwood1973pomdp
  kind: article
  authors: ['Richard D. Smallwood', 'Edward J. Sondik']
  year: 1973
  publication: Operations Research
  volume: 21
  number: 5
  pages: 1071--1088
  doi: 10.1287/opre.21.5.1071
  url: https://doi.org/10.1287/opre.21.5.1071
---
## Key idea

The information available to the controller can be represented as a probability distribution over latent states. With known finite-state transition and observation models, the belief is updated after each action and observation.

## Method and assumptions

Finite-horizon dynamic programming operates on the belief simplex. The optimal value is piecewise linear and convex in the belief for a reward-maximization formulation. Each piece represents the value of a candidate contingent policy.

## Critical reading

The mathematical form guides exact algorithms for small problems. The number of candidate pieces can grow quickly. For navigation with uncertain observations, the modeling questions are whether the state captures relevant hidden variables and whether a known observation model is credible.

## Connection

Compare the explicit belief-state policy with [navigation under partial observability](xu2023navrl.md), where memory or learned representations can summarize observations.
