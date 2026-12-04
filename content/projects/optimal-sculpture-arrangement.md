---
published: true
order: 5
title: Optimal Sculpture Arrangement
dek: Greedy algorithms, counterexamples, and dynamic programming for a fixed-order partitioning problem.
label: COP4533 team project
icon: graph
topics: [optimization]
figure:
  src: sculpture-runtime.png
  alt: Runtime as a function of input size for three dynamic-programming implementations.
  caption: Runtime comparison of Programs 4, 5A, and 5B from the team repository.
resources:
  - {type: repo, label: COP4533 team repository, url: 'https://github.com/OzPol/COP4533_Group_Project'}
  - {type: pdf, label: Dynamic programming project report, url: 'https://github.com/OzPol/COP4533_Group_Project/blob/main/documentation/COP4533_Project_Report_Milestone2.pdf'}
---
## Problem

Partition an ordered sequence of sculptures into contiguous groups so that each platform stays within a width budget. Each platform costs the height of its tallest sculpture. Minimize the total platform cost.

## Methods

I worked on this UF algorithms project with Jessica Lourenco and Zhengxiao Wang. Our team studied greedy policies under restricted height sequences, constructed counterexamples for broader inputs, and implemented dynamic programming for general sequences.

## Evidence

The public repository contains correctness notebooks, reports, implementations, and test data. The runtime plot records behavior on the team's test setup. The proofs and counterexamples describe where the special-case greedy choices preserve optimality.
