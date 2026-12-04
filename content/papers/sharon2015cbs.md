---
published: true
order: 136
title: "Conflict-Based Search for Optimal Multi-Agent Pathfinding"
cardTitle: "Conflict-Based Search"
dek: "CBS separates planning individual routes from searching over constraints that resolve conflicts between routes."
byline: "Guni Sharon et al."
venue: "Artificial Intelligence"
topics: ["swarms","navigation","optimization"]
methods: ["multi-agent-pathfinding","graph-search"]
citation:
  key: "sharon2015cbs"
  kind: "article"
  authors: ["Guni Sharon","Roni Stern","Ariel Felner","Nathan R. Sturtevant"]
  year: 2015
  publication: "Artificial Intelligence"
  volume: "219"
  pages: "40--66"
  doi: "10.1016/j.artint.2014.11.006"
  url: "https://webdocs.cs.ualberta.ca/~nathanst/papers/sharon2015cbsjournal.pdf"
---
## Contribution

CBS separates planning individual routes from searching over constraints that resolve conflicts between routes. Optimality is tied to a stated discrete pathfinding model and cost objective.

## How to compare it

Before comparing solvers, fix the collision definitions, timing model, and objective. In Autracoor, compare discrete schedule conflicts with the continuous arrival and occupancy windows of the crossing model.

## Connections

- [MAPF assumptions and benchmarks](stern2019mapf.md)
- [Safe Interval Path Planning](phillips2011sipp.md)
