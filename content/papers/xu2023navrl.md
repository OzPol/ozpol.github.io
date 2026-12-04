---
published: true
order: 13
title: 'Benchmarking Reinforcement Learning Techniques for Autonomous Navigation'
cardTitle: 'Benchmarking RL for navigation'
dek: 'A navigation comparison of memory, safety, model-based learning, and domain randomization.'
byline: 'Xu et al.'
venue: 'IEEE ICRA'
topics: [navigation, safe-learning, optimization]
methods: [mdp, pomdp]
citation:
  key: xu2023navrl
  kind: inproceedings
  authors: ['Zifan Xu', 'Bo Liu', 'Xuesu Xiao', 'Anirudh Nair', 'Peter Stone']
  year: 2023
  publication: 'IEEE International Conference on Robotics and Automation (ICRA)'
  doi: '10.1109/ICRA48891.2023.10160583'
  url: 'https://arxiv.org/abs/2210.04839'
  pages: '9224--9230'
---
## Key idea

A navigation comparison of memory, safety, model-based learning, and domain randomization.

## Evidence and scope

The authors test families of methods on a shared learning benchmark and include physical experiments. Each addresses a different constraint on learning or deployment.

## Critical reading

Match training data and tuning budgets when comparing algorithms. Report collision frequency, traversal time, and transfer conditions separately in simulation and on hardware.
