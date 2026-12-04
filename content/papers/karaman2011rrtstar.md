---
published: true
order: 134
title: "Sampling-based Algorithms for Optimal Motion Planning"
cardTitle: "RRT* and optimal motion planning"
dek: "The paper establishes asymptotically optimal sampling-based planning algorithms, including RRT* and PRM*, under stated regularity assumptions."
byline: "Sertac Karaman et al."
venue: "The International Journal of Robotics Research"
topics: ["navigation","optimization"]
methods: ["sampling-based-planning","mathematical-optimization"]
citation:
  key: "karaman2011rrtstar"
  kind: "article"
  authors: ["Sertac Karaman","Emilio Frazzoli"]
  year: 2011
  publication: "The International Journal of Robotics Research"
  volume: "30"
  number: "7"
  pages: "846--894"
  doi: "10.1177/0278364911406761"
  url: "https://doi.org/10.1177/0278364911406761"
---
## Contribution

The paper establishes asymptotically optimal sampling-based planning algorithms, including RRT* and PRM*, under stated regularity assumptions. Their cost guarantees describe behavior as the sample budget grows.

## How to compare it

Under a fixed compute deadline, compare time to first feasible route, cost at termination, and variation across seeds. Record the collision model and steering assumptions before comparing planners.

## Connections

- [A* and minimum-cost paths](hart1968astar.md)
- [Safe Interval Path Planning](phillips2011sipp.md)
