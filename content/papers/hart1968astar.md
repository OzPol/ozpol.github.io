---
published: true
order: 133
title: "A Formal Basis for the Heuristic Determination of Minimum Cost Paths"
cardTitle: "A* and minimum-cost paths"
dek: "A* combines the cost accumulated so far with a lower-bound estimate of the remaining cost."
byline: "Peter E. Hart et al."
venue: "IEEE Transactions on Systems Science and Cybernetics"
topics: ["optimization","navigation"]
methods: ["graph-theory","graph-search"]
citation:
  key: "hart1968astar"
  kind: "article"
  authors: ["Peter E. Hart","Nils J. Nilsson","Bertram Raphael"]
  year: 1968
  publication: "IEEE Transactions on Systems Science and Cybernetics"
  volume: "4"
  number: "2"
  pages: "100--107"
  doi: "10.1109/TSSC.1968.300136"
  url: "https://doi.org/10.1109/TSSC.1968.300136"
---
## Contribution

A* combines the cost accumulated so far with a lower-bound estimate of the remaining cost. The choice of heuristic affects how much of the search space needs to be explored.

## How to compare it

Fix the graph, cost, and tie-breaking rule before comparing heuristics. Report path cost and node expansions separately, and make explicit which rule admits reopening a state when a better path is found.

## Connections

- [D* Lite](koenig2002dstarlite.md)
- [Safe Interval Path Planning](phillips2011sipp.md)
