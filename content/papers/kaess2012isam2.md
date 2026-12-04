---
published: true
order: 1.2
title: 'iSAM2: Incremental Smoothing and Mapping Using the Bayes Tree'
dek: Incremental nonlinear estimation that uses a Bayes tree to update the parts of a sparse factorization affected by new measurements.
byline: Kaess et al.
venue: International Journal of Robotics Research
topics: [estimation, navigation]
methods: [linear-algebra, factor-graphs, state-estimation]
keywords: [Bayes tree, incremental inference, relinearization, SLAM, smoothing]
citation:
  key: kaess2012isam2
  kind: article
  authors: [Michael Kaess, Hordur Johannsson, Richard Roberts, Viorela Ila, John J. Leonard, Frank Dellaert]
  year: 2012
  publication: The International Journal of Robotics Research
  volume: 31
  number: 2
  pages: 216--235
  doi: 10.1177/0278364911430419
  url: https://www.cs.cmu.edu/~kaess/pub/Kaess12ijrr.html
resources:
  - {type: repo, label: GTSAM implementation, url: 'https://github.com/borglab/gtsam'}
---
## Key idea

Reusing unaffected parts of an existing factorization can make it cheaper to update a state estimate as measurements arrive. The Bayes tree expresses the conditional structure that makes those updates possible.

## Method and assumptions

The method combines selective relinearization and incremental variable reordering. Its computational behavior depends on which variables new factors touch, the graph topology, and the current linearization points.

## Evidence and applicability

The paper evaluates incremental inference on SLAM datasets. For a real-time system, measure the distribution of update latency with and without loop closures. Mean update time can obscure the expensive frames that determine whether an estimator meets a control deadline.

## Critical reading

Selective updates save work when changes remain local. A factor that links distant parts of a graph can affect a much larger part of the tree. To characterize this cost, log the number of relinearized variables and factorization updates alongside timing.

## Connections and questions

Use the [factor-graph survey](dellaert2017factorgraphs.md) for notation and elimination. Use [LIO-SAM](shan2020liosam.md) for a system that turns incremental estimation into a sensor-processing pipeline.
