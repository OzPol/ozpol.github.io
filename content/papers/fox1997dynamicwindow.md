---
published: true
order: 132
title: "The Dynamic Window Approach to Collision Avoidance"
cardTitle: "Dynamic Window Approach"
dek: "The local planner searches a window of commanded velocities the robot can reach under its motion constraints."
byline: "Dieter Fox et al."
venue: "IEEE Robotics & Automation Magazine"
topics: ["navigation","estimation"]
methods: ["controller-design","mathematical-optimization"]
citation:
  key: "fox1997dynamicwindow"
  kind: "article"
  authors: ["Dieter Fox","Wolfram Burgard","Sebastian Thrun"]
  year: 1997
  publication: "IEEE Robotics & Automation Magazine"
  volume: "4"
  number: "1"
  pages: "23--33"
  doi: "10.1109/100.580977"
  url: "https://doi.org/10.1109/100.580977"
---
## Contribution

The local planner searches a window of commanded velocities the robot can reach under its motion constraints. Feasible candidates are ranked using progress and clearance terms.

## How to compare it

For a BARN reproduction, record the robot footprint, acceleration limits, stopping criterion, and obstacle measurements. These settings matter when comparing traversal rates and failure modes across implementations.

## Connections

- [BARN: Benchmarking ground navigation](perille2020barn.md)
- [BARN Challenge 2022](xiao2022barnchallenge.md)
