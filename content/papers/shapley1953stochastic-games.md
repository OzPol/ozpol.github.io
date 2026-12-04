---
published: true
order: 49
title: Stochastic Games
dek: A two-player zero-sum model in which current decisions change both the payoff and the distribution of future states.
byline: Lloyd S. Shapley
venue: PNAS
topics: [optimization, estimation]
methods: [zero-sum-games, mathematical-optimization]
citation:
  key: shapley1953stochasticgames
  kind: article
  authors: ['Lloyd S. Shapley']
  year: 1953
  publication: Proceedings of the National Academy of Sciences
  volume: 39
  number: 10
  pages: 1095--1100
  doi: 10.1073/pnas.39.10.1095
  url: https://doi.org/10.1073/pnas.39.10.1095
---
## Key idea

A stochastic game associates a zero-sum matrix game with each state. The players’ actions determine the current payoff and influence how the state changes. The local game therefore includes expected continuation values.

## Method and assumptions

In the finite model with a positive probability of termination at each stage, using the matrix-game value at every state yields a contraction on the vector of future values. A fixed point gives the game value.

## Critical reading

A zero-sum objective assumes the two players value outcomes in exactly opposite directions. In cooperative scheduling or traffic coordination, agents often share a clearance target and differ in delay or energy costs. Selecting a payoff structure is a modeling choice, with consequences for the solution.

## Connection

The state-value recursion is useful to compare with single-agent sequential decisions such as [finite-horizon POMDP control](smallwood1973pomdp.md).
