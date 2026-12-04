---
published: true
order: 11
title: From component failure to mission recovery
dek: Follow the thesis sources from network structure to service outcomes, uncertainty, and recovery.
topics: [resilience, cyber-resilience, cybersecurity, optimization]
---
## Define what the system must still do

Start with the [NIST cyber resilience framework](../papers/ross2021cyberresilience.md) and [resilience principles for engineered systems](../papers/jackson2013resilience.md). Specify the mission function, the minimum acceptable service, and the time window. That definition gives the graph and the experiment an outcome to explain.

| Question | Where to start | Evidence to collect |
|---|---|---|
| What connects the observed components and services? | [Graph approaches to network security](../papers/noel2018graphsurvey.md), [CyGraph](../papers/noel2016cygraph.md) | Data sources and edge meanings |
| Which components matter to mission delivery? | [Graph knowledge bases for cyber resilience](../papers/noel2017graphknowledge.md), [CyberGator](../projects/cybergator.md) | Service retained after each component outage |
| How sensitive is the assessment to uncertain information? | [Bayesian risk assessment](../papers/poolsappasit2012bayesrisk.md), [Bayesian network survey](../papers/pappaterra2019bayesiancyber.md) | Probability assumptions, missing observations, and calibration |
| How long does the system stay degraded? | [Finite-state infrastructure models](../papers/engler2020fsm.md), [SDN resilience assessment](../papers/kotenko2023sdnresilience.md) | Minimum service, time below threshold, and recovery time |
| How should a mitigation be evaluated? | [Cost-aware network defense](../papers/wang2006hardening.md), [NIST control catalog](../papers/nist2020sp80053.md) | Mitigation cost and observed change in service outcomes |

## Connect the thesis to the next experiment

The [graph criticality synthesis](graph-structure-and-criticality.md) starts with a question from the thesis. Can two components with similar structural scores have different mission effects? Compare rank-based predictions with observed loss of a named service under a common, controlled outage model. Then check how the answer changes when the recovery policy changes.

The [thesis bibliography](thesis-bibliography.md) keeps the original citation order and links the Atlas notes.
