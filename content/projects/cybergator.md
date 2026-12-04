---
published: true
order: 1
title: CyberGator and CyRAM
dek: A graph-based model of how disruption propagates from technical components to mission functions.
label: Honors thesis · Research prototype
icon: layers
topics: [cyber-resilience, cybersecurity, optimization]
resources:
  - {type: repo, label: CyberGator repository, url: 'https://github.com/OzPol/cybergator'}
---
## Research question

How should a resilience model represent the structure of a network alongside the functions that depend on it?

## My role

I developed the graph-theoretic model and initial Dash prototype for my UF Computer Science honors thesis. The senior-project team extended the application. CyRAM is ongoing work on data provenance, scoring variants, and scenario replay.

## Thesis evidence

Table 2 of *Cyber Resilience Assessment Framework Using Graph-Theoretic Analysis of Network Topologies* lists components tied at a composite structural importance score of **0.301** with functional importance ratings of **2** and **3**.

| Example | Composite structural importance | Functional importance rating |
|---|---:|---:|
| Component A | 0.301 | 2 |
| Component B | 0.301 | 3 |

The difference motivates representing mission dependencies explicitly. To assess how well the model generalizes, compare its predictions with observed loss and recovery of specific functions. Record the scoring model and input version with each replay.

## Related reading

[Graph structure and mission criticality](../synthesis/graph-structure-and-criticality.md) · [Honors thesis bibliography](../synthesis/thesis-bibliography.md) · [NIST cyber resilience](../papers/ross2021cyberresilience.md)
