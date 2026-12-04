---
published: true
order: 2.1
title: 'DynaBARN: Benchmarking Metric Ground Navigation in Dynamic Environments'
cardTitle: 'DynaBARN: Dynamic ground navigation'
dek: 'A benchmark that varies obstacle geometry and motion patterns in ground robot navigation.'
byline: 'Nair et al.'
venue: 'IEEE SSRR'
topics: [navigation, safe-learning]
citation:
  key: nair2022dynabarn
  kind: inproceedings
  authors: ['Anirudh Nair', 'Fulin Jiang', 'Kang Hou', 'Zifan Xu', 'Shuozhe Li', 'Xuesu Xiao', 'Peter Stone']
  year: 2022
  publication: 'IEEE International Symposium on Safety, Security, and Rescue Robotics (SSRR)'
  doi: '10.1109/SSRR56537.2022.10018758'
  url: 'https://www.cs.utexas.edu/~pstone/Papers/bib2html/b2hd-ssrr22-nair.html'
resources:
  - {type: repo, label: 'Authors’ benchmark repository', url: 'https://github.com/aninair1905/DynaBARN'}
---
## Key idea

A benchmark that varies obstacle geometry and motion patterns in ground robot navigation.

## Evidence and scope

The authors release 60 pre-generated simulation worlds and compare four classical and learning-based systems. Their testbed supports comparisons across prescribed motion profiles.

## Critical reading

Report performance by motion profile, with the timeout policy, sensing, and map access visible. Distinguish preprogrammed obstacles from interactive pedestrians.
