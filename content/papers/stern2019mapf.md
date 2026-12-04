---
published: true
order: 141
title: "Multi-Agent Pathfinding: Definitions, Variants, and Benchmarks"
cardTitle: "MAPF assumptions and benchmarks"
dek: "The authors specify variants of multi-agent pathfinding using distinctions such as which conflicts are forbidden, what happens at a goal, and how path costs are combined."
byline: "Roni Stern et al."
venue: "SoCS"
topics: ["swarms","navigation","optimization"]
methods: ["multi-agent-pathfinding","graph-search"]
citation:
  key: "stern2019mapf"
  kind: "inproceedings"
  authors: ["Roni Stern","Nathan R. Sturtevant","Ariel Felner","Sven Koenig","Hang Ma","Thayne T. Walker","Jiaoyang Li","Dor Atzmon","Liron Cohen","T. K. Satish Kumar","Eli Boyarski","Roman Bartak"]
  year: 2019
  publication: "Proceedings of the International Symposium on Combinatorial Search"
  doi: "10.1609/socs.v10i1.18510"
  url: "https://publications.ri.cmu.edu/multi-agent-pathfinding-definitions-variants-and-benchmarks"
---
## Contribution

The authors specify variants of multi-agent pathfinding using distinctions such as which conflicts are forbidden, what happens at a goal, and how path costs are combined.

## How to compare it

Write down the task model before comparing a centralized solver, a reactive controller, and a decentralized coordination rule. Makespan, sum of costs, and actual clearance answer different evaluation questions.

## Connections

- [Conflict-Based Search](sharon2015cbs.md)
- [ORCA and reciprocal collision avoidance](vandenberg2011orca.md)
