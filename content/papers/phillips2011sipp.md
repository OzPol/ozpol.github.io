---
published: true
order: 135
title: "SIPP: Safe Interval Path Planning for Dynamic Environments"
cardTitle: "Safe Interval Path Planning"
dek: "SIPP represents each configuration together with an interval of time during which it is safe to occupy."
byline: "Mike Phillips et al."
venue: "IEEE ICRA"
topics: ["navigation","optimization"]
methods: ["graph-search"]
citation:
  key: "phillips2011sipp"
  kind: "inproceedings"
  authors: ["Mike Phillips","Maxim Likhachev"]
  year: 2011
  publication: "2011 IEEE International Conference on Robotics and Automation (ICRA)"
  pages: "5628--5635"
  doi: "10.1109/ICRA.2011.5980306"
  url: "https://doi.org/10.1109/ICRA.2011.5980306"
---
## Contribution

SIPP represents each configuration together with an interval of time during which it is safe to occupy. Many consecutive valid time instants can be represented by one interval instead of individual search states.

## How to compare it

A comparison with a time-expanded graph needs the same obstacle trajectories and clearance rule. For uncertain motion, test how interval margins affect missed conflicts and unnecessary delays.

## Connections

- [A* and minimum-cost paths](hart1968astar.md)
- [Conflict-Based Search](sharon2015cbs.md)
